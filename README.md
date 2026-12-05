# Midterm Assignment No. 4: Dynamic Routes, Loading and Error

### Why do we await params in Next.js 16?
`params` is asynchronous in Next.js 16, so we await it before reading the route values such as `slug`.

### When do loading.tsx and error.tsx show?
`loading.tsx` appears while a route is loading. `error.tsx` appears when that route throws an error, such as the broken project demo.

### Why must error.tsx start with "use client"?
Error boundaries use client-side features such as button click handlers and retrying the failed route, so the file must be a Client Component.

### Implemented Features
- Dynamic project routes using project slugs.
- Individual project detail pages.
- Loading screen using loading.tsx.
- Error handling using error.tsx.
- Custom 404 page using not-found.tsx.
- Nested projects layout (Bonus).