# LINGUA

Native-language-first language learning web app built with Next.js, TypeScript, and Tailwind CSS — ready to deploy directly to Vercel with zero external database or third-party login required.

## Features

- **Simple Username & Password Account Gate**: Create any username and password immediately — no Google sign-in, no email verification, no Supabase required.
- **Native-Language-First Experience**: Choose your native language (**Telugu / తెలుగు**, **English**, **Hindi / हिन्दी**, **Tamil / தமிழ்**, **Spanish / Español**, **French / Français**) and the entire interface, categories, upcoming lessons, grammar tips, pronunciation guides, and spoken audio switch immediately.
- **Learn Any Target Language in Your Native Language**: For example, select Telugu as your native language and English as your target language to learn English with Telugu instructions, Telugu phonetic guides, and bilingual audio.
- **Automatic Lesson Progression & Flashcards**: Completing a lesson (>= 70%) immediately saves your progress and advances to the next lesson, with SM-2 spaced repetition flashcards for saved words.

## Deploying to Vercel

1. Connect this repository to Vercel (no database integration required).
2. Add an optional `AUTH_SECRET` environment variable in Vercel Project Settings (a long random string so signed session cookies remain valid across serverless deployments).
3. Deploy — `npm run build` produces a standalone Next.js production bundle.
