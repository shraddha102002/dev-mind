# DevMind — AI Coding Agent for India

> India's first AI coding agent. Write, review, debug, and ship code in Hindi or English. Starting at ₹499/month.

![DevMind](https://img.shields.io/badge/DevMind-v1.0.0-7c5cfc?style=flat-square)
![Node](https://img.shields.io/badge/Node.js-18+-green?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Hero, features, demo, market stats, testimonials, waitlist |
| Features | `/features` | All 9 features with filter tabs + competitive comparison |
| Pricing | `/pricing` | 4 plans with monthly/annual toggle + FAQ accordion |
| Docs | `/docs` | Full documentation with sidebar navigation |
| About | `/about` | Team, mission, values, timeline, careers |
| Contact | `/contact` | Contact form + enterprise inquiry section |

## Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: Vanilla HTML/CSS/JS (no framework — fast, simple, deployable anywhere)
- **Storage**: JSON file-based (swap for PostgreSQL/MongoDB in production)
- **Fonts**: Google Fonts (Syne + DM Mono + DM Sans)

## Getting Started

### Prerequisites
- Node.js 18+

### Install & Run

```bash
# Clone the repo
git clone https://github.com/yourusername/devmind-website.git
cd devmind-website

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create a `.env` file:

```env
PORT=3000
NODE_ENV=development
```

## Project Structure

```
devmind/
├── server.js              # Express server + API routes
├── package.json
├── .env.example
├── data/                  # Auto-created: stores waitlist & contact JSON
│   ├── waitlist.json
│   └── contacts.json
└── public/
    ├── index.html         # Homepage
    ├── features.html      # Features page
    ├── pricing.html       # Pricing page
    ├── docs.html          # Documentation
    ├── about.html         # About page
    ├── contact.html       # Contact page
    ├── styles/
    │   └── global.css     # Shared styles
    └── js/
        ├── app.js         # Shared JS utilities
        └── partials.js    # HTML partials (nav/footer)
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/waitlist` | Join waitlist |
| `GET`  | `/api/waitlist/count` | Get waitlist count |
| `POST` | `/api/contact` | Submit contact form |
| `GET`  | `/api/pricing` | Get pricing plans |
| `GET`  | `/api/features` | Get features list |

## Deploy to Vercel (Free)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts → your site is live in 60 seconds
```

## Deploy to Railway / Render

Both support Node.js apps with zero config. Push to GitHub, connect your repo, and it deploys automatically.

## Customization

1. **Brand name**: Replace `DevMind` globally across all HTML files
2. **Colors**: Edit CSS variables in `public/styles/global.css`
3. **Pricing**: Update prices in `server.js` `/api/pricing` endpoint
4. **Waitlist storage**: Replace file-based JSON with PostgreSQL using `pg` npm package

## Production Checklist

- [ ] Replace JSON file storage with a real database (PostgreSQL recommended)
- [ ] Add email notifications for waitlist signups (Nodemailer + SendGrid)
- [ ] Set up a real domain and SSL
- [ ] Add rate limiting to API endpoints (`express-rate-limit`)
- [ ] Add input sanitization (`express-validator`)
- [ ] Set up error monitoring (Sentry)
- [ ] Add Google Analytics or Plausible

## License

MIT — free to use for any purpose.

---

Built with ❤️ in Bangalore 🇮🇳
