# Copilot / AI Agent Instructions for fast_food

This file gives focused, actionable guidance for AI coding agents working on this Expo + React Native project.

**Project Overview:**
- **Platform:** Expo (managed) app using `expo-router` and file-based routing (see the `app/` directory).
- **Styling:** Tailwind via `nativewind`; `className` is used in components and Tailwind classes are defined in `tailwind.config.js`.
- **State & Assets:** Shared constants, images, and simple mock data live in `constants/index.ts`.
- **Backend / Integrations:** Appwrite integration config is in `lib/appwrite.ts` and expects public env vars `EXPO_PUBLIC_APPWRITE_ENDPOINT` and `EXPO_PUBLIC_APPWRITE_PROJECT_ID`.

**How to run / dev commands:**
- Install: `npm install`
- Start (interactive): `npx expo start` or `npm start`
- Platform quick commands: `npm run android`, `npm run ios`, `npm run web`
- Reset starter scaffold: `npm run reset-project` (moves starter code to `app-example` and creates a blank `app`)
- Lint: `npm run lint`

**Key patterns & conventions (do not break):**
- Routing: The `app/` directory is file-based routing (`expo-router`). Route groups are used: `app/(tabs)` for authenticated app screens and `app/(auth)` for `sign-in` / `sign-up`. See `app/(tabs)/_layout.tsx` for the auth gate (simple redirect pattern).
- Fonts & Splash: Custom fonts are loaded in `app/_layout.tsx` via `useFonts` and the splash screen is hidden once fonts load. Avoid moving font loading logic out without preserving splash behavior.
- Styling: `nativewind` + `tailwind.config.js` — component classes use `className` and sometimes `clsx` (imported as `cn`) to conditionally apply classes (example: `components/CustomButton.tsx` and `app/(tabs)/index.tsx`). Keep class names that match `tailwind.config.js` tokens (e.g., `primary`, `quicksand-*`).
- Module alias: `@/*` is configured in `tsconfig.json`. Import using `@/components`, `@/constants`, etc.
- Assets & constants: Images and app mock data are centralized in `constants/index.ts` (use the exported `images`, `offers`, `CATEGORIES`, etc.).

**Files to inspect when changing behavior:**
- Routing & layout: `app/_layout.tsx`, `app/(tabs)/_layout.tsx`, `app/(auth)/sign-in.tsx`, `app/(auth)/sign-up.tsx`
- Styling/tooling: `tailwind.config.js`, `babel.config.js`, `metro.config.js`
- Environment & integrations: `lib/appwrite.ts`
- Constants and assets: `constants/index.ts`
- Example components: `components/CartButton.tsx`, `components/CustomButton.tsx`, `components/Custominput.tsx`

**Environment & secrets:**
- Uses Expo public env variables (prefixed `EXPO_PUBLIC_`). Do not add non-public secrets into source. Appwrite endpoint and project ID are read from `process.env` in `lib/appwrite.ts`.

**TypeScript & linting:**
- `tsconfig.json` extends `expo/tsconfig.base` and enables `strict: true`. Respect type signatures and update `type.d.ts` or `expo-env.d.ts` when adding global types.

**Small examples:**
- Conditional Tailwind via `clsx`: `className={cn('offer-card', isEven ? 'flex-row-reverse': 'flex-row')}` in `app/(tabs)/index.tsx`.
- Appwrite config reference: `lib/appwrite.ts` expects `EXPO_PUBLIC_APPWRITE_ENDPOINT` and `EXPO_PUBLIC_APPWRITE_PROJECT_ID`.

**What to avoid / watch outs:**
- Don't change file-based routing semantics or rename route files without updating any redirect/links.
- Avoid introducing non-nativewind CSS practices; the project expects Tailwind utility classes to style components.
- When adding dependencies that require native modules, ensure they are supported by the Expo managed workflow or provide clear migration steps.

If anything in these instructions is unclear or you want more detail (for example, authentication flow, Appwrite usage examples, or adding platform-specific native modules), say which area and I'll expand the doc with examples.
