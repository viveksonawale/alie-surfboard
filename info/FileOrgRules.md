# ALIE SURFBOARDS  PROJECT FILE ORGANIZATION RULES

You must follow these rules EVERY TIME you create, modify, or move files in this project.

## 1. Application Routes
Location: `src/app/`

- Pages and routes go inside their respective route folders.
- Storefront routes must remain inside `src/app/(store)/`.
- Storefront shared layout goes in `(store)/layout.js` or `.tsx`.
- Homepage goes in `(store)/page.js` or `.tsx`.
- Root layout stays in `src/app/layout.js` or `.tsx`.
- Never create duplicate routes.
- Keep Next.js special files in their appropriate locations.

## 2. Components
Location: `src/components/`

- `ui/`  Reusable UI primitives such as Button, Input, Modal and Badge.
- `layout/`  Navbar, Footer, AnnouncementBar and navigation.
- `shared/`  Components reused across multiple features.

## 3. Feature-Specific Components
Location: `src/features/`

Organize components by business feature:

- `home/components/`  Homepage sections.
- `products/components/`  Product cards, gallery and details.
- `collections/components/`  Collection sections.
- `cart/components/`  Cart UI.
- `checkout/components/`  Checkout UI.
- `auth/components/`  Authentication UI.

Keep feature-specific services, hooks and types inside their respective feature folders.

## 4. Static Assets
Location: `public/`

- `images/branding/`  Alie logos and brand assets.
- `images/icons/interface/`  Interface icons.
- `images/icons/social/`  Social media icons.
- `images/decorative/`  Background textures and decorative artwork.
- `images/placeholders/`  Actual fallback images.
- `fonts/`  Only locally stored font files.
- `videos/`  Small, static website videos.

Use `next/font/google` for Google Fonts when appropriate.

## 5. Dynamic Product Media

Never store product images or product videos inside the Next.js repository.

Product images and videos must be stored in external object storage/CDN.

Spring Boot will manage uploads, media metadata and product associations.

Next.js should consume media URLs returned by backend APIs.

## 6. API and Business Logic
Location: `src/lib/` and `src/features/`

- `lib/api/`  API clients and endpoint configuration.
- `lib/utils/`  Shared utility functions.
- `lib/constants/`  Shared constants.
- `lib/validations/`  Shared validation schemas.
- Feature `services/`  Feature-specific API operations.
- Feature `types/`  Feature-specific TypeScript types.

Never put API calls randomly inside UI components.

## 7. Global Files

- `src/app/globals.css`  Global styles.
- `src/hooks/`  Application-wide React hooks.
- `src/types/`  Shared TypeScript types.
- `src/config/`  Application configuration.
- `.env.local`  Local environment variables.
- `.env.example`  Documented environment variable names without secrets.
- `README.md`  Project documentation.

## 8. Mandatory Development Rules

1. Always inspect the existing structure before creating files.
2. Never create duplicate components, pages or utilities.
3. Reuse existing components wherever possible.
4. Never place unrelated code in one file.
5. Follow consistent naming conventions.
6. Use Server Components by default.
7. Use Client Components only when interaction requires them.
8. Do not create unnecessary folders or empty files.
9. Never delete or move existing files without checking their dependencies.
10. Preserve existing functionality when modifying files.
11. Keep TypeScript strict and imports organized.
12. Run lint and build checks after significant changes.

## 9. Before Completing Every Task

Report:
- Files created.
- Files modified.
- Files moved or deleted.
- Reason for each important structural change.
- Lint and build results.

IMPORTANT: These are permanent architecture rules for the Alie Surfboards project. Follow them in all future development tasks.