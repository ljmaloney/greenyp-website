# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/9014c8cd-7de1-486f-b107-23c0c8ba35fe

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/9014c8cd-7de1-486f-b107-23c0c8ba35fe) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

Use Node.js 26.15.1 and npm 12.2.3 (Node.js can be installed with [nvm](https://github.com/nvm-sh/nvm#installing-and-updating)). Install the required npm version with `npm install -g npm@12.2.3`.

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/9014c8cd-7de1-486f-b107-23c0c8ba35fe) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)

## Automated checks

Every pull request runs these checks (`.github/workflows/pull-request-checks.yml`). To run them locally:

```sh
npm run typecheck      # TypeScript
npm run lint           # ESLint
npm run check:unused   # unused files and dependencies (knip)
npm run test:e2e       # browser smoke tests (Playwright)
```

Before the first browser test run, install the browser with `npx playwright install chromium`.

The browser tests build the site and replace every API, login and Square request with test data, so they never
contact a live service. A request without test data in `e2e/fixtures.ts` fails the test.
