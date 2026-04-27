# GitHub Copilot Instructions

## Project Overview

This is a Next.js 16 project with breaking changes from previous versions. Always consult the official Next.js 16 documentation before making assumptions based on older Next.js patterns.

## Critical Rules

### Next.js 16 Specific

- **This is NOT the Next.js you know**: Next.js 16 has breaking changes. APIs, conventions, and file structure may differ from training data.
- **Always check documentation**: Read relevant guides in `node_modules/next/dist/docs/` before writing code.
- **Heed deprecation notices**: Pay attention to all deprecation warnings.

### File Structure Conventions

```
app/
├── (auth)/           # Authentication routes (route groups)
│   └── login/
├── (dashboard)/      # Dashboard routes (route groups)
├── api/              # API routes
├── components/       # Shared components
├── posts/            # Posts feature
├── layout.tsx        # Root layout
└── globals.css       # Global styles

hooks/                # Custom React hooks
lib/
└── api/              # API utilities
public/               # Static assets
```

### Coding Standards

#### TypeScript

- Use TypeScript for all new files
- Prefer type inference where possible
- Use strict mode settings from `tsconfig.json`
- Define proper types for API responses and props
- **NEVER use `any` type** - Use specific types, `unknown`, or proper type guards
  - ❌ Bad: `catch (error: any)`
  - ✅ Good: `catch (error: unknown)` with type guards
  - For Prisma errors, use `unknown` and check properties:
    ```typescript
    catch (error: unknown) {
      if (error && typeof error === "object" && "code" in error) {
        // Now safe to access error.code
      }
    }
    ```
- Use union types instead of `any` when multiple types are possible
- Use generics when the type should be flexible but type-safe
- Enable `noImplicitAny` in tsconfig.json

#### React/Next.js

- Use Server Components by default (no `"use client"` unless necessary)
- Add `"use client"` directive only when:
  - Using React hooks (useState, useEffect, etc.)
  - Using browser-only APIs
  - Adding event handlers
- Use the App Router conventions (not Pages Router)
- Follow Next.js 16 file naming conventions:
  - `page.tsx` for pages
  - `layout.tsx` for layouts
  - `route.ts` for API routes
  - `loading.tsx` for loading states
  - `error.tsx` for error boundaries

#### Component Patterns

- Keep components small and focused
- Extract reusable logic into custom hooks (see `hooks/`)
- Use async Server Components for data fetching
- Place shared components in `app/components/`
- Place route-specific components within the route folder

#### UI Libraries

- Use `react-modal` for modal dialogs instead of custom implementations
- Always set `Modal.setAppElement("#root")` for accessibility (never use `"body"`)
  - Requires a root div with `id="root"` wrapping app content in layout
  - Prevents aria-hidden errors on the body element
- Configure modal props properly:
  - `contentLabel` for screen readers
  - `shouldCloseOnOverlayClick` and `shouldCloseOnEsc` for UX
  - Custom `className` and `overlayClassName` for styling
- Prefer established libraries over custom components when available

#### API Routes

- Define API routes in `app/api/` directory
- Use `route.ts` for API handlers
- Return `Response` objects with proper status codes
- Handle errors with try-catch blocks
- Use TypeScript for request/response types

#### Styling

- Use Tailwind CSS for styling (configured in project)
- Global styles in `app/globals.css`
- Keep inline styles minimal
- Use CSS modules sparingly if needed

### Best Practices

1. **Data Fetching**
   - Prefer Server Components for data fetching
   - Use fetch with proper caching strategies
   - Handle loading and error states

2. **Performance**
   - Use dynamic imports for heavy components
   - Optimize images with Next.js Image component
   - Implement proper caching strategies

3. **Security**
   - Validate all user inputs
   - Sanitize data before displaying
   - Use environment variables for sensitive data
   - Follow Next.js middleware patterns for auth

4. **Error Handling**
   - Use error boundaries (`error.tsx`)
   - Provide meaningful error messages
   - Log errors appropriately
   - Handle edge cases

### Code Examples

#### Server Component (default)

```typescript
// app/posts/page.tsx
export default async function PostsPage() {
  const posts = await fetch('https://api.example.com/posts')
    .then(res => res.json())

  return (
    <div>
      {posts.map(post => (
        <article key={post.id}>{post.title}</article>
      ))}
    </div>
  )
}
```

#### Client Component (when needed)

```typescript
// app/components/search.tsx
"use client"

import { useState } from 'react'

export default function Search() {
  const [query, setQuery] = useState('')

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  )
}
```

#### API Route

```typescript
// app/api/posts/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const posts = await fetchPosts();
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 },
    );
  }
}
```

### File References

When suggesting code changes:

- Reference existing patterns in the workspace
- Check `hooks/useDebounceSearch.ts` for custom hook examples
- Review `app/layout.tsx` for layout patterns
- Consult API utilities in `lib/api/`

### Important Notes

- Always provide file paths in code blocks
- Use 4 backticks for code blocks with file paths
- Add `// ...existing code...` comments to show context
- Link to relevant Next.js 16 documentation when applicable
- Test suggestions against Next.js 16 breaking changes
