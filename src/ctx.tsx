import {
  createContext,
  use,
  useCallback,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";
import * as SecureStore from "expo-secure-store";

const KEY = "42_auth";

type AuthData = { accessToken: string; expiresAt: number };

async function readToken(): Promise<string | null> {
  const raw = await SecureStore.getItemAsync(KEY);
  if (!raw) return null;
  try {
    const data: AuthData = JSON.parse(raw);
    if (Date.now() >= data.expiresAt) {
      await SecureStore.deleteItemAsync(KEY);
      return null;
    }
    return data.accessToken;
  } catch {
    return null;
  }
}

async function writeToken(accessToken: string, expiresAt: number): Promise<void> {
  await SecureStore.setItemAsync(KEY, JSON.stringify({ accessToken, expiresAt }));
}

async function clearToken(): Promise<void> {
  await SecureStore.deleteItemAsync(KEY);
}

type Session = {
  signIn: (token: string, expiresAt: number) => Promise<void>;
  signOut: () => Promise<void>;
  token: string | null;
  isLoading: boolean;
};

const AuthContext = createContext<Session | null>(null);

export function useSession(): Session {
  const ctx = use(AuthContext);
  if (!ctx) throw new Error("useSession must be inside <SessionProvider>");
  return ctx;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    readToken().then((t) => {
      setToken(t);
      setLoading(false);
    });
  }, []);

  const signIn = useCallback(async (tok: string, expiresAt: number) => {
    await writeToken(tok, expiresAt);
    setToken(tok);
  }, []);

  const signOut = useCallback(async () => {
    await clearToken();
    setToken(null);
  }, []);

  return (
    <AuthContext.Provider value={{ token, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}