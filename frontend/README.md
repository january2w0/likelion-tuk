This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
pnpm dev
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

## Notion webhook

The site keeps a five-minute cache as a fallback and revalidates Notion-backed pages when `POST /api/notion/webhook` receives a verified event.
For a small deployment this webhook is optional; without it, Notion changes appear after the cache expires.

1. Deploy the site to a public HTTPS URL.
2. In the Notion connection settings, create a webhook subscription for page content and property changes using `https://your-domain/api/notion/webhook`.
3. Read the one-time verification token from the deployment logs and paste it into Notion to verify the subscription.
4. Set the same token as `NOTION_WEBHOOK_VERIFICATION_TOKEN` in the deployment environment and redeploy.

The wiki save endpoint revalidates the edited member page immediately. The webhook invalidates the home, docs, archive, projects, and wiki routes; the next visit rebuilds them from Notion.
