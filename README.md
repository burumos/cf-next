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

## sqlite

ローカルは `.wrangler/state/v3/d1/miniflare-D1DatabaseObject/*.sql` がSQL DBファイル

```bash
# ローカル環境でsqlを実行
npx wrangler d1 execute cf-next --local --command="SELECT * FROM journals"
# 本番環境でsqlを実行
npx wrangler d1 execute cf-next --remote --command="SELECT * FROM journals"
# sqlファイルを実行
npx wrangler d1 execute cf-next --local --file=./schema.sql
```

links
- [Auth.js | Error](https://authjs.dev/guides/pages/error)
- [Environment variables · Cloudflare Workers docs](https://developers.cloudflare.com/workers/configuration/environment-variables/)
- [Getting started · Cloudflare D1 docs](https://developers.cloudflare.com/d1/get-started/)