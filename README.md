# Free QR Code Generator

A free, no-login static QR code generator built with Next.js and React, live at [freeqrcode.patmac.ca](https://freeqrcode.patmac.ca). Everything runs in the browser: the content you encode and any logo you upload never leave your device.

## Features

- **Live QR preview**: type a URL, email, phone number, Wi-Fi string or plain text and the code updates as you type. Bare domains, emails and phone numbers get a one-click `https://`, `mailto:` or `tel:` suggestion.
- **Colors with a scannability check**: pick a preset or custom hex colors; a contrast check warns when the code may be hard to scan.
- **Center logo**: upload a PNG, SVG, JPG or WebP logo. Codes use Level H error correction and clear the modules behind the logo.
- **Export**: download a 1024 px PNG or a vector SVG, or copy the PNG to the clipboard.
- **Static and permanent**: the content is encoded directly in the code, with no redirect service, so codes never expire and have no scan limit.
- **No sign-up**: no account, no watermark.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) and React
- [Tailwind CSS](https://tailwindcss.com) v4
- [qrcode.react](https://github.com/zpao/qrcode.react) for QR rendering
- [lucide-react](https://lucide.dev) icons
- [Biome](https://biomejs.dev) for linting and formatting
- [Bun](https://bun.sh) as the package manager
- Deployed on Vercel with Vercel Analytics and Speed Insights

## Getting started

```bash
git clone https://github.com/Pmacdon15/free-qrcode.git
cd free-qrcode
bun install
bun run dev
```

Then open http://localhost:3000.

## Scripts

- `bun run dev`: start the development server
- `bun run build`: build for production (includes the TypeScript check)
- `bun run start`: serve the production build
- `bun run lint`: run Biome checks and apply safe and unsafe fixes
- `bun run format`: format the code with Biome

CI (GitHub Actions) runs `biome ci` and a production build on every pull request and push to `main`.

## Project structure

```text
src/
├── app/
│   ├── layout.tsx                # Root layout and site-wide metadata
│   ├── page.tsx                  # Home page (the generator)
│   ├── qr-code-with-logo/        # Landing page: QR codes with a logo
│   ├── permanent-qr-code/        # Landing page: permanent static QR codes
│   ├── opengraph-image.tsx       # Generated social images
│   ├── twitter-image.tsx
│   ├── manifest.ts, robots.ts, sitemap.ts
│   └── globals.css
├── components/                   # Generator UI and page sections
└── lib/                          # Color, input detection, export and SEO helpers
```

## License

MIT. See [LICENSE](LICENSE).
