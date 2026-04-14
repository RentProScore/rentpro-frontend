const ACCESS_TOKEN_KEY = "rentpro_access_token";
const REFRESH_TOKEN_KEY = "rentpro_refresh_token";
const USER_ROLE_KEY = "rentpro_user_role";

export function setTokens(
  accessToken: string,
  refreshToken: string,
  role?: string
) {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);

  if (role) {
    localStorage.setItem(USER_ROLE_KEY, role);
  }
}

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setUserRole(role: string) {
  localStorage.setItem(USER_ROLE_KEY, role);
}

export function getUserRole() {
  return localStorage.getItem(USER_ROLE_KEY);
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_ROLE_KEY);
}

export function isAuthenticated() {
  return !!getAccessToken();
}