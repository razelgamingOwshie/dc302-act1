This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Lab Answers

**Why do we await params in Next.js 16?**

In Next.js 16, `params` is a Promise, so you must `await params` to get the actual route parameters (like `slug`). This allows Next.js to support async route parameters and better streaming behavior.

**When does loading.tsx show, and when does error.tsx show?**

`loading.tsx` shows immediately while the parent route segment is loading (for example, during the 2-second delay in the dynamic project page). `error.tsx` shows when an error is thrown while rendering a route segment in that part of the tree (for example, visiting `/projects/broken`).

**Why must error.tsx start with "use client"?**

`error.tsx` is an error boundary that handles runtime errors and provides interactive recovery (retry). Error boundaries use React hooks and event handlers, which only work in Client Components, so it must be marked `"use client"`.

**Which of your files are Client Components, and why?**

`app/projects/ProjectSearch.tsx` and `app/projects/[slug]/favorite-button.tsx` are Client Components because they use React state (`useState`) and event handlers (`onChange`, `onClick`), which only work in the browser.

**Why is your /projects page not a Client Component?**

`app/projects/page.tsx` is a Server Component because it only needs to read data and render HTML on the server. It does not use any browser APIs or interactive state, so keeping it on the server avoids sending unnecessary JavaScript to the client.

**How does the list get from the server page to the search box?**

The server page imports the `projects` array from `lib/projects.ts` and passes it as a plain data prop to the `ProjectSearch` Client Component. The client component then filters that data locally using `useState` for the search input.
