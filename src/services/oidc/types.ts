import type { User } from 'oidc-client-ts';
export interface UserInfo {
  sub: string;
  email: string;
  name: string;
  roles?: string[];
}

export interface OIDCEventHandlers {
  onUserLoaded: (user: User) => void;
  onUserUnloaded: () => void;
  onAccessTokenExpired: () => void;
  onAccessTokenExpiring: () => void;
}
