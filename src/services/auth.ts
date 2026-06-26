import * as SecureStore from "expo-secure-store";

const KEY = "42_auth";

// Save token + expiry
export async function saveToken(
  accessToken: string,
  expiresAt: number,
): Promise<void> {
  return SecureStore.setItemAsync(
    KEY,
    JSON.stringify({ accessToken, expiresAt }),
  );
}

// Get token, returns null if missing/expired
export async function getToken(): Promise<string | null> {
  const raw = await SecureStore.getItemAsync(KEY);
  if (!raw) return null;

  const data = JSON.parse(raw);
  if (Date.now() >= data.expiresAt) {
    await clearToken();
    return null;
  }

  return data.accessToken;
}

// Check if stored token is still valid
export async function isTokenValid(): Promise<boolean> {
  return (await getToken()) !== null;
}

// Clear token (for logout)
export async function clearToken(): Promise<void> {
  return SecureStore.deleteItemAsync(KEY);
}
