## Insta Managers Bot

Insta Managers Bot is a deployment-ready Next.js workspace that helps Instagram teams automate scheduling, inbox triage, and analytics storytelling. It ships with:

- AI-powered assistant for captions, replies, and growth playbooks
- Visual campaign scheduler with recommended posting windows
- Comment & DM triage board to flag, resolve, or reopen conversations
- Growth intelligence dashboard summarizing performance spikes

Built on the Next.js App Router with Tailwind CSS, fully optimized for Vercel.

## Local Development

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the dashboard.

## Production Build

```bash
npm run build
npm run start
```

## Deploy

Deploy instantly on Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-48522420
```

Once DNS propagates, verify with:

```bash
curl https://agentic-48522420.vercel.app
```
