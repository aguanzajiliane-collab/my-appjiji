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

## Performance Task No. 2 – Searchable Projects Page

### 1. Which of your files are Client Components, and why?
`app/projects/search-projects.tsx` is a Client Component because it uses `useState` to track search text, and `app/projects/[slug]/favorite-button.tsx` uses `useState` to toggle the Favorite button. The existing `app/projects/error.tsx` is also a Client Component because Next.js error boundaries need client-side retry behavior.

### 2. Why is your `/projects` page not a Client Component?
The page only reads the project list and passes it to the search component. It does not need browser state or click handling, so it can remain a Server Component.

### 3. How does the list get from the server page to the search box?
The server page imports the `projects` list from `lib/projects.ts` and passes it to `SearchProjects` with the `projects` prop. The search component filters that list based on the text entered.
