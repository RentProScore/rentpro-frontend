const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from "@/lib/auth";

type RefreshResponse = {
  accessToken: string;
  refreshToken?: string;
  role?: string;
};

async function refreshAccessToken() {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    clearTokens();
    throw new Error("No refresh token available.");
  }

  const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refreshToken }),
  });

  if (!response.ok) {
    clearTokens();
    throw new Error("Session expired. Please log in again.");
  }

  const data: RefreshResponse = await response.json();

  if (!data.accessToken) {
    clearTokens();
    throw new Error("Refresh failed. Missing access token.");
  }

  setTokens(data.accessToken, data.refreshToken || refreshToken, data.role);

  return data.accessToken;
}

function buildHeaders(options: RequestInit = {}, token?: string) {
  const headers = new Headers(options.headers || {});

  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return headers;
}

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {},
  retry = true
) {
  let accessToken = getAccessToken();

  let response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: buildHeaders(options, accessToken || undefined),
  });

  if (response.status === 401 && retry) {
    try {
      accessToken = await refreshAccessToken();

      response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: buildHeaders(options, accessToken),
      });
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("Authentication failed.");
    }
  }

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
}

export async function uploadFiles(files: File[]) {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append("files", file);
  });

  const doUpload = async (token?: string) => {
    const headers = new Headers();

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return fetch(`${API_BASE_URL}/documents/upload`, {
      method: "POST",
      body: formData,
      headers,
    });
  };

  let accessToken = getAccessToken();
  let response = await doUpload(accessToken || undefined);

  if (response.status === 401) {
    accessToken = await refreshAccessToken();
    response = await doUpload(accessToken);
  }

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.status}`);
  }

  return response.json();
}