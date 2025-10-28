# ChaosPro (Monorepo)
Frontend: /nextjs (Next.js 14 App Router + Tailwind + shadcn + Framer Motion)  
Backend: /backend (Strapi v4)

Dev:
1) `cd backend && npm i && npm run develop`
2) `cd nextjs && npm i && npm run dev`
3) Frontend: http://localhost:3000 — Backend: http://localhost:1337
4) In Strapi: maak een Read-Only API Token → voeg toe in `/nextjs/.env.local` als `STRAPI_API_TOKEN=...`


