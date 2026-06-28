# Swifty Companion — Build Roadmap

Step-by-step guide. You write the code, agent explains concepts.

Each phase has: **Goal**, **Concepts**, **Steps**, **Verify**.

---

## Phase 0 — Fix Bugs & Cleanup

### 0.1 Fix `(tabs)/_layout.tsx`

Current code is broken:
```tsx
export default function TabLayout({}: TabLayoutProps = {}) {
  return;                              // ← BUG: returns undefined
  <NativeTabs>                         // ← never reached
    ...
    <NativeTabs.Trigger name="settings">  // ← BUG: no settings.tsx exists
```

**Fix:**
- Remove the bare `return;`
- Change `name="settings"` → `name="search"` (matches the `search/` folder)
- Remove the `LoginProps` type and `styles` if unused

### 0.2 Delete `example/` folder

Leftover from `create-expo-app`. Dead weight:
```sh
rm -rf example/
```

### 0.3 Verify app still runs

```sh
npm run android
```
Should still see tabs. Now `search` tab should work too.

---

## Phase 1 — Login & OAuth Flow

**Goal:** User taps "Login with 42" → browser opens → logs in → token saved → app navigates to tabs.

**Concepts you'll learn:**
- OAuth2 authorization code flow
- Deep linking (app catches `swifty-companion://oauth?code=...`)
- PKCE (Proof Key for Code Exchange)
- SecureStore for token persistence
- `useAuthRequest` hook from `expo-auth-session`

### 1.1 Create `src/services/auth.ts`

Token storage helpers wrapping `expo-secure-store`.

**Functions to write:**
```ts
// Save token + expiry
saveToken(accessToken: string, expiresAt: number): Promise<void>
// Get token, returns null if missing/expired
getToken(): Promise<string | null>
// Check if stored token is still valid
isTokenValid(): Promise<boolean>
// Clear token (for logout)
clearToken(): Promise<void>
```

**Concepts:**
- `SecureStore.setItemAsync(key, value)` / `getItemAsync(key)`
- Keys can have `.`, `-`, `_` — use something like `42_access_token`
- Store `expires_at` as a separate key or JSON object with both
- `expiresAt = Date.now() + (expiresIn * 1000)` — convert seconds to ms

### 1.2 Write `src/app/login.tsx`

The login screen. Replaces the current placeholder.

**What it does:**
1. On mount: check if token exists in SecureStore. If yes → `router.replace('/(tabs)')`
2. Show "Login with 42" button
3. On tap: open 42's auth page in browser
4. User logs in on 42's page
5. 42 redirects back: `swifty-companion://oauth?code=<AUTH_CODE>`
6. Exchange code for token
7. Save token in SecureStore
8. Navigate to `/(tabs)`

**Imports you need:**
```tsx
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import * as SecureStore from 'expo-secure-store';
import { useRouter } from 'expo-router';
```

**The auth request setup:**

42 is NOT an OpenID Connect provider. No discovery endpoint. You provide the URLs manually:

```tsx
const discovery = {
  authorizationEndpoint: 'https://api.intra.42.fr/oauth/authorize',
  tokenEndpoint: 'https://api.intra.42.fr/oauth/token',
};
```

Build the request with `useAuthRequest`:
```tsx
const [request, response, promptAsync] = AuthSession.useAuthRequest(
  {
    clientId: process.env.EXPO_PUBLIC_42_CLIENT_ID!,
    clientSecret: process.env.EXPO_PUBLIC_42_CLIENT_SECRET!,
    redirectUri: AuthSession.makeRedirectUri({
      scheme: 'swifty-companion',
      path: 'oauth',
    }),
    scopes: ['public', 'projects'],
    // usePKCE: false,  // try without this first; if 42 rejects, uncomment
  },
  discovery
);
```

**Handle the response:**

`useEffect` watching `response`:
```tsx
useEffect(() => {
  if (response?.type === 'success') {
    const { code } = response.params;
    // exchange code for token
    exchangeCode(code);
  }
}, [response]);
```

**Exchange code:**
```tsx
async function exchangeCode(code: string) {
  try {
    const tokenResponse = await AuthSession.exchangeCodeAsync(
      {
        code,
        clientId: process.env.EXPO_PUBLIC_42_CLIENT_ID!,
        clientSecret: process.env.EXPO_PUBLIC_42_CLIENT_SECRET!,
        redirectUri: AuthSession.makeRedirectUri({
          scheme: 'swifty-companion',
          path: 'oauth',
        }),
      },
      discovery
    );
    // tokenResponse.accessToken, tokenResponse.expiresIn
    // Save to SecureStore
    // Navigate to /(tabs)
  } catch (err) {
    // Show error
  }
}
```

**Key gotchas:**
- `WebBrowser.maybeCompleteAuthSession()` — call at top of component (needed for web, no-op on native, but harmless)
- `redirectUri` MUST match what's registered on 42's OAuth app: `swifty-companion://oauth`
- `makeRedirectUri({ scheme: 'swifty-companion', path: 'oauth' })` produces `swifty-companion://oauth` in a dev build. Verify by logging it.
- PKCE: 42's Doorkeeper may not support it. If the auth URL fails, set `usePKCE: false` in the config.

### 1.3 Verify Phase 1

- [x] App shows login screen on first launch
- [x] Tapping login opens 42's login page in browser
- [x] After login, redirects back to app
- [x] Token saved in SecureStore (log it to verify)
- [x] App navigates to tabs screen
- [x] Relaunching app skips login (token still valid)

`adb shell am start -a android.intent.action.VIEW -d "swifty-companion://oauth?code=fakecode`

---

## Phase 2 — API Layer & Real Data

**Goal:** Make a real API call, see the actual JSON, build types from it.

**Concepts:**
- Authenticated fetch with Bearer token
- TypeScript interfaces from real API responses
- Error handling (401, 404, network)

### 2.1 Create `src/services/api.ts`

**Functions:**
```ts
// Get authenticated user's profile
fetchMe(): Promise<User>
// Get any user by login
fetchUser(login: string): Promise<User>
```

**Pattern:**
```ts
const API_BASE = 'https://api.intra.42.fr';

async function authedFetch(path: string): Promise<Response> {
  const token = await getToken();  // from auth.ts
  if (!token) throw new Error('Not authenticated');

  const res = await fetch(`${API_BASE}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 401) throw new AuthError('Token expired');
  if (res.status === 404) throw new NotFoundError('Login not found');
  if (!res.ok) throw new ApiError(`API error: ${res.status}`);
  return res;
}
```

### 2.2 Create `src/types/user.ts`

**First: discover the real shape.**

In `api.ts`, temporarily log the raw response:
```ts
async function fetchMe(): Promise<User> {
  const res = await authedFetch('/v2/users/me');
  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));  // ← see real shape
  return data;
}
```

Call it once, read the log, then build types from what you see.

**Minimum types (based on docs/API.md):**
```ts
interface User {
  login: string;
  email: string;
  phone: string | null;
  location: string | null;
  wallet: number;
  correction_point: number;
  image: { link: string; versions: { small: string } };
  cursus_users: CursusUser[];
  projects_users: ProjectUser[];
}

interface CursusUser {
  level: number;
  grade: string;
  cursus: { name: string; slug: string };
  skills: Skill[];
}

interface Skill {
  name: string;
  level: number;
}

interface ProjectUser {
  final_mark: number | null;
  status: string;
  'validated?': boolean | null;
  project: { name: string; slug: string };
}
```

### 2.3 Verify Phase 2

- [x] `fetchMe()` returns real user data
- [ ] `fetchUser('someLogin')` works for other users
- [ ] 404 on bad login throws `NotFoundError`
- [ ] Network offline throws a catchable error

---

## Phase 3 — Profile Display

**Goal:** Show your own profile in `(tabs)/index.tsx`.

**Concepts:**
- `useEffect` for data fetching
- Loading / error / success states
- `expo-image` for profile picture
- FlatList or ScrollView for skills/projects
- Reusable components

### 3.1 Create shared components

**`src/components/ProfileCard.tsx`** — takes a `User`, renders:
- Profile picture (`expo-image`)
- User details: login, email, level, location, wallet, correction points
- Skills section: name + level + percentage
- Projects section: name + final_mark + status (passed/failed/in progress)

**`src/components/SkillBar.tsx`** — skill name, level number, progress bar (level / 20 * 100 = %, or whatever 42 uses)

**`src/components/ProjectRow.tsx`** — project name, mark, status badge

### 3.2 Write `(tabs)/index.tsx`

```tsx
// Pseudocode structure
export default function MyProfile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchMe()
      .then(setUser)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen message={error} />;
  if (!user) return null;

  return <ProfileCard user={user} />;
}
```

### 3.3 Verify Phase 3

- [ ] Shows your profile picture
- [ ] Shows at least 4 user details
- [ ] Skills show name + level + percentage
- [ ] Projects show name + mark + status
- [ ] Failed projects are visible
- [ ] Loading state shows while fetching
- [ ] Error state shows if fetch fails

---

## Phase 4 — Search & Navigation

**Goal:** Search for any 42 user, view their profile, navigate back.

### 4.1 Write `search/_layout.tsx`

Stack navigator so `[login].tsx` pushes on top with a back button:
```tsx
import { Stack } from 'expo-router';
export default function SearchLayout() {
  return <Stack />;
}
```

### 4.2 Write `search/index.tsx`

TextInput for login. On submit:
```tsx
router.push(`/search/${login}`);
```

### 4.3 Write `search/[login].tsx`

- `const { login } = useLocalSearchParams();`
- Fetch `fetchUser(login as string)`
- Handle 404 → "login not found"
- Handle network error → "network error"
- Reuse `<ProfileCard>` from Phase 3

### 4.4 Verify Phase 4

- [ ] Search tab shows input
- [ ] Typing login + submit navigates to profile
- [ ] Back button returns to search
- [ ] Nonexistent login shows "login not found"
- [ ] Network off shows "network error"

---

## Phase 5 — Token Refresh (BONUS)

**Only after mandatory is 100% working.**

42's OAuth2 does NOT return a `refresh_token`. So "refresh" means:
- Detect token expiry before each API call
- If expired: re-trigger the auth flow (silently if possible, or prompt user)

**Approach:**
- Store `expires_at` alongside token
- In `authedFetch()`, check `isTokenValid()` first
- If expired: throw a specific error, catch it in the UI, redirect to login

This is simpler than a full refresh flow because 42 doesn't support it.

---

## Quick Reference

### Env vars (already in .env)
```
EXPO_PUBLIC_42_CLIENT_ID       # UID from 42 OAuth app
EXPO_PUBLIC_42_CLIENT_SECRET   # Secret from 42 OAuth app
EXPO_PUBLIC_42_REDIRECT_URI    # swifty-companion://oauth
```

### API endpoints
```
GET  /oauth/authorize          # Auth page (browser)
POST /oauth/token              # Exchange code for token
GET  /v2/users/me              # Current user's profile
GET  /v2/users/:login          # Any user's profile
GET  /oauth/token/info         # Check token validity
```

### SecureStore keys
```
42_access_token    # The bearer token
42_expires_at      # Timestamp (ms) when token expires
```

### Run commands
```sh
npm run android       # Build & install dev client
npm run start         # Start Metro bundler
npm run start:mcp     # Start with MCP server (for agent tools)
npm run lint          # Run ESLint
```
