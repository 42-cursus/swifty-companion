import { API_BASE } from "@/constant/settings";
import type { User } from "@/types/user";

export class AuthError extends Error {
  constructor(message = "Token expired") {
    super(message);
    this.name = "AuthError";
  }
}

export class NotFoundError extends Error {
  constructor(message = "Login not found") {
    super(message);
    this.name = "NotFoundError";
  }
}

export class ApiError extends Error {
  constructor(status: number) {
    super(`API error: ${status}`);
    this.name = "ApiError";
  }
}

export class NetworkError extends Error {
  constructor(message = "Network error") {
    super(message);
    this.name = "NetworkError";
  }
}

async function authedFetch(path: string, token: string): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    throw new NetworkError();
  }

  if (res.status === 401) throw new AuthError();
  if (res.status === 404) throw new NotFoundError();
  if (!res.ok) throw new ApiError(res.status);
  return res;
}

export async function fetchMe(token: string): Promise<User> {
  const res = await authedFetch(`/v2/me`, token);
  // const res = await authedFetch(
  //   `/v2/users/${encodeURIComponent("loginhere")}`,
  //   token,
  // );
  const data = await res.json();
  console.log("[api] fetchMe response:", JSON.stringify(data, null, 2));
  return data as User;
}

export async function fetchUser(token: string, login: string): Promise<User> {
  const res = await authedFetch(
    `/v2/users/${encodeURIComponent(login)}`,
    token,
  );
  const data = await res.json();
  return data as User;
}
