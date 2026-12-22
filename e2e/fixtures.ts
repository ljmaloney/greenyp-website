import { test as base, expect, type Page, type Request } from '@playwright/test';
import * as data from './mockData';

const API_HOST = 'services.greenyp.com';

// Stands in for Square's card form, so no payment service is ever contacted.
const SQUARE_STUB = `
  const card = {
    attach: async (el) => {
      const node = typeof el === 'string' ? document.querySelector(el) : el;
      if (node) node.append('Test card form');
    },
    addEventListener() {}, removeEventListener() {}, configure: async () => {}, destroy: async () => true,
    tokenize: async () => ({ status: 'OK', token: 'e2e-card-token', details: {} }),
  };
  window.Square = { payments: () => ({ card: async () => card, setLocale: async () => {}, verifyBuyer: async () => ({ token: 'e2e-verification' }) }) };
`;

type Reply = { status?: number; body: unknown };

// Read-only endpoints. Anything not listed here fails the test, so no request reaches a real service unnoticed.
const routes: [RegExp, unknown, boolean?][] = [
  [/^\/reference\/lob$/, data.categories],
  [/^\/reference\/lob\/[^/]+\/service$/, []],
  [/^\/reference\/subscription$/, data.subscriptions],
  [/^\/reference\/classified\/categories$/, data.classifiedCategories],
  [/^\/reference\/classified\/ad\/types$/, data.adPackages],
  [/^\/classified\/mostRecent$/, [data.classified]],
  [/^\/classified\/search$/, { responseList: [data.classified], totalCount: 1, currentPage: 0, totalPages: 1 }],
  [/^\/classified\/[^/]+\/customer$/, { classified: data.classified, customer: data.customer }],
  [/^\/classified\/[^/]+\/image\/gallery$/, []],
  [/^\/classified\/[^/]+$/, data.classified],
  [/^\/v2\/search$/, data.searchResults, true],
  [/^\/producer\/profiles$/, [{ ...data.profile, producerLocationId: data.LOCATION_ID }]],
  [/^\/producer\/profile\/[^/]+$/, data.profile],
  [/^\/producer\/[^/]+\/gallery$/, []],
  [/^\/producer\/[^/]+\/location\/[^/]+\/products$/, [data.product]],
  [/^\/producer\/[^/]+\/location\/[^/]+\/services$/, [data.service]],
  [/^\/producer\/[^/]+\/locations$/, [data.location]],
  [/^\/producer\/[^/]+\/contacts$/, [data.contact]],
  [/^\/producer\/[^/]+\/search\/users$/, [data.authorizedUser]],
  [/^\/invoice\/producer\/[^/]+\/search$/, [data.invoice]],
  [/^\/payment\/producer\/[^/]+$/, data.paymentMethod],
  [/^\/account\/check-email\/[^/]+$/, { exists: false }],
  [/^\/account(\/user)?\/[^/]+$/, data.account],
];

export type Api = {
  /** Write requests (POST, PUT, DELETE) the page sent. */
  writes: { method: string; path: string; body: unknown }[];
  /** Allow a write request, which otherwise fails the test. */
  allowWrite: (method: string, path: RegExp, reply?: Reply) => void;
};

type Fixtures = { api: Api; signIn: (role: 'GreenPages-Subscriber' | 'GreenPages-Admin') => Promise<void> };

const parseBody = (request: Request) => {
  try {
    return request.postDataJSON();
  } catch {
    return request.postData();
  }
};

export const test = base.extend<Fixtures>({
  api: [async ({ page, baseURL }, use) => {
    const problems: string[] = [];
    const allowed: { method: string; path: RegExp; reply: Reply }[] = [];
    const api: Api = {
      writes: [],
      allowWrite: (method, path, reply = { body: {} }) => { allowed.push({ method, path, reply }); },
    };

    page.on('pageerror', (error) => problems.push(`Uncaught error: ${error.message}`));

    await page.route((url) => url.origin !== new URL(baseURL!).origin, async (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.hostname.endsWith('squarecdn.com')) {
        return route.fulfill({ contentType: 'text/javascript', body: SQUARE_STUB });
      }
      // Third-party scripts, fonts, images and map tiles are never needed.
      if (url.hostname !== API_HOST) return route.abort();

      const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
      const method = request.method();
      if (method === 'OPTIONS') return route.fulfill({ status: 204, headers });

      if (method === 'GET') {
        const match = routes.find(([pattern]) => pattern.test(url.pathname));
        if (match) {
          return route.fulfill({ headers, json: match[2] ? match[1] : { response: match[1], errorMessageApi: null } });
        }
      } else {
        api.writes.push({ method, path: url.pathname, body: parseBody(request) });
        const match = allowed.find((w) => w.method === method && w.path.test(url.pathname));
        if (match) {
          return route.fulfill({ status: match.reply.status ?? 200, headers, json: { response: match.reply.body, errorMessageApi: null } });
        }
      }
      problems.push(`Unmocked API request: ${method} ${url.pathname}`);
      return route.fulfill({ status: 404, headers, json: { response: null } });
    });

    await use(api);
    expect(problems, 'uncaught errors or unmocked API requests').toEqual([]);
  }, { auto: true }],

  signIn: async ({ page }, use) => {
    await use(async (role) => {
      await page.addInitScript((userRole) => {
        const user = JSON.stringify({
          access_token: 'e2e-token', token_type: 'Bearer', scope: 'openid profile email',
          expires_at: Math.floor(Date.now() / 1000) + 24 * 3600,
          profile: { sub: 'user-1', email: 'robin@example.com', name: 'Robin Green', roles: [userRole] },
        });
        const key = 'oidc.user:http://localhost:9011:e2e-client';
        sessionStorage.setItem(key, user);
        localStorage.setItem(key, user);
      }, role);
    });
  },
});

export const expectPageRendered = async (page: Page) => {
  await expect(page.locator('#root > *').first()).toBeVisible();
  await expect(page.getByText('Authentication Error')).toHaveCount(0);
};

export { expect };
