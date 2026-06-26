# Architecture Guide

```
src/app/
├── _layout.tsx              # Root layout
├── login.tsx                # Login screen (42 OAuth)
└── (tabs)/                  # Main app after login
    ├── _layout.tsx          # Tab bar layout
    ├── index.tsx            # My Profile (logged-in user)
    └── search/
        ├── _layout.tsx      # Search stack layout
        ├── index.tsx        # Search bar + suggestions
        └── [login].tsx      # Searched user's profile
```

---

## `_layout.tsx` — Root layout

Wraps everything in a Stack navigator. All screens stack on top of each other.

**Needs:**
- Import `Stack` from `expo-router`
- Render `<Stack />`
- (Optional later: check token on mount to redirect to login or tabs)

```
login.tsx ──router.replace──→ (tabs)/
                                  │
                                  ├── index.tsx (my profile)
                                  │
                                  └── search/
                                        ├── index.tsx
                                        │     (search bar)
                                        │
                                        └── [login].tsx
                                              (profile)
```

---

## `login.tsx` — Login screen

First thing user sees. Handles the **42 OAuth flow**.

**Needs to do:**
1. Show "Login with 42" button
2. On tap → open 42's auth page (`/oauth/authorize`)
3. User logs in on 42's page
4. 42 redirects back to app with `?code=...`
5. POST that code + client_secret to 42's `/oauth/token`
6. Save the returned `access_token` in `expo-secure-store`
7. Navigate to `/(tabs)` via `router.replace('/(tabs)')`

**Libraries needed:**
- `expo-auth-session` — `useAuthRequest`, `exchangeCodeAsync`, `makeRedirectUri`
- `expo-web-browser` — `WebBrowser.maybeCompleteAuthSession()`
- `expo-secure-store` — `setItemAsync` / `getItemAsync`
- `expo-router` — `useRouter` for navigation

**Also:** On mount, check if a token already exists in SecureStore. If yes, skip straight to `/(tabs)`.

---

## `(tabs)/_layout.tsx` — Tab bar

Creates a bottom tab navigator.

**Needs:**
- Import `Tabs` from `expo-router`
- Register `index` as first tab (title: "My Profile")
- Register `search` as second tab (title: "Search")
- The search group has its own internal stack for push navigation

---

## `(tabs)/index.tsx` — My Profile

First tab. Shows the **logged-in user's own profile**.

**Needs to do:**
1. Get the stored access token from SecureStore
2. Fetch the logged-in user's data:
   - Call `GET /oauth/token/info` to get `resource_owner_id`
   - OR just fetch `GET /v2/users/me` (if 42 supports it)
   - OR store user login during the token exchange
3. Display same profile layout as `search/[login].tsx`
4. (Could reuse a shared Profile component)

---

## `(tabs)/search/index.tsx` — Search bar

Second tab. User types a 42 login, gets suggestions, taps to view profile.

**Needs to do:**
1. `TextInput` for login
2. On submit → `router.push('/search/' + login)`
3. (Optional) Fetch user suggestions as user types

---

## `search/_layout.tsx` — Search stack layout

Wraps the search tab in a Stack so that navigating to `[login].tsx` shows a back button.

**Needs:**
- Import `Stack` from `expo-router`
- Render `<Stack>` — `[login].tsx` pushes on top of `search/index.tsx`

---

## `search/[login].tsx` — Profile screen

Displays the fetched 42 user profile. The second "view" the subject requires.

**Needs to do:**
1. Read `login` param from route: `const { login } = useLocalSearchParams()`
2. Fetch `GET /v2/users/:login` with the stored access token
3. Display:
   - Profile picture
   - At least 4 user details (login, email, level, location, wallet, etc. — see API.md)
   - Skills with level + percentage
   - Projects (include failed ones)
4. Handle errors: 404 "login not found", network error, 401 token expired

---

## Data flow summary

```
SecureStore
    │
    ▼
login.tsx ──GET token?──→ if exists ──→ router.replace('/(tabs)')
    │                                    │
    │                    ┌───────────────┼───────────────┐
    │                    ▼               ▼               ▼
    │              index.tsx        search/           search/
    │            (my profile)      index.tsx        [login].tsx
    │                    │            (search bar)    (profile)
    │                    │               │               │
    │                    ▼               ▼               ▼
    │              GET token/info   router.push     GET /v2/users/:login
    │              → resource_id   '/search/:login'
    │              GET /v2/users/id
    ▼
POST /oauth/token
(returns access_token)
    │
    ▼
SecureStore.store
```
