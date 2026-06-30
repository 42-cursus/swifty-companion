# Swifty Companion (42 Mobile)

![42 School](https://img.shields.io/badge/School%20project-000000?style=for-the-badge&logo=42&logoColor=white)
![Mobile](https://img.shields.io/badge/Android-34C759?style=for-the-badge&logo=android&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![42 API](https://img.shields.io/badge/42_API-000000?style=for-the-badge&logo=42&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

> 42 School project: a mobile app that authenticates via 42 OAuth2 and displays 42 user profiles — showing user details, skills, and projects.

## Overview

Swifty Companion is a React Native (Expo) application that consumes the 42 API to search for and display 42 student profiles. Users authenticate via Intra OAuth2, then can view their own profile or search for any 42 user by login.

- **Subject:** `en.subject.pdf` in the project root.
- **Deliverables:** Full Expo/React Native mobile project with OAuth2 authentication, profile display (user details, skills, projects), and error handling.

## Tech Stack

| Component     | Technology                        |
| ------------- | --------------------------------- |
| Language      | TypeScript                        |
| Framework     | React Native 0.83 + Expo SDK 55   |
| Navigation    | Expo Router (file-based routing)  |
| Auth          | 42 API OAuth2 (expo-auth-session) |
| Token Storage | expo-secure-store                 |
| Styling       | React Native Stylesheets          |

## Structure

```
src/
├── app/                    # Expo Router pages
│   ├── _layout.tsx         # Root stack layout
│   ├── login.tsx           # 42 OAuth2 login screen
│   ├── oauth.tsx           # OAuth redirect handler
│   └── (tabs)/             # Main tab navigator
│       ├── _layout.tsx     # Bottom tab layout
│       ├── index.tsx       # My Profile (logged-in user)
│       └── search/
│           ├── _layout.tsx # Search stack layout
│           ├── index.tsx   # Search bar
│           └── [login].tsx # Searched user profile
├── components/             # Reusable UI components
│   ├── AppButton.tsx
│   ├── AppError.tsx
│   ├── AppLoading.tsx
│   ├── Profile.tsx         # Main profile component
│   ├── ThemedText.tsx
│   └── profile/            # Sub-components
│       ├── DetailRow.tsx
│       ├── ProfileHeader.tsx
│       ├── ProjectRow.tsx
│       ├── Projects.tsx
│       ├── Section.tsx
│       ├── SkillBar.tsx
│       └── index.ts
├── constant/
│   ├── settings.ts         # App constants (API base, etc.)
│   └── theme.ts            # Color palette
├── services/
│   └── api.ts              # 42 API client + error classes
├── types/
│   └── user.ts             # TypeScript interfaces (User, etc.)
└── ctx.tsx                 # React context for auth state
```

## Requirements

- Node.js >= 18
- npm >= 11
- Expo CLI (`npx expo`)
- 42 API credentials (register an app at https://profile.intra.42.fr/oauth/applications)
- Android emulator / iOS simulator / physical device with Expo Go or development build

## Getting Started

1. **Clone and install dependencies:**

   ```bash
   git clone <repo-url>
   cd 42-swifty-companion
   npm install
   ```

2. **Configure environment variables:**

   ```bash
   cp .env.example .env
   ```

   Fill in your 42 API `UID` and `SECRET` in `.env`.

3. **Start the dev server:**

   ```bash
   npx expo start
   ```

4. **Run on a device:**
   - Scan the QR code with Expo Go, or
   - Press `a` for Android emulator, `i` for iOS simulator.

## Screenshots

|                                         |                                               |
| --------------------------------------- | --------------------------------------------- |
| ![Homepage](screenshots/homepage.png)   | ![My Profile](screenshots/my-profile.png)     |
| ![My Skills](screenshots/my-skills.png) | ![My Projects](screenshots/my-projects.png)   |
| ![Search](screenshots/search.png)       | ![User Profile](screenshots/user-profile.png) |

## Documentation

- [Architecture Guide](docs/ARCHITECTURE.md) — File structure and data flow
- [API Reference](docs/API.md) — 42 API endpoints, OAuth2 flow, and error handling
- [Roadmap](docs/ROADMAP.md) — Project progress and planned features

## License

This project is part of the 42 School curriculum.
