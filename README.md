# Corpverse UAE — website

React + Vite multi-page site for Corpverse UAE, Dubai's corporate sports community.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## Pages
`/` Home · `/tournaments` · `/tournaments/:slug` · `/for-companies` · `/about` · `/media` · `/contact`

## Edit content
Everything (text, events, sports, partners, Instagram links, contact details) is in `src/data/content.js`.
Add a new tournament by adding an object to `events` — its page is created automatically.

## Photos & videos
See `public/media/README.md`.

## Enquiry form
Copy `.env.example` to `.env` and add a free Web3Forms key (https://web3forms.com) to receive enquiries by email.
Without a key, submitting opens WhatsApp with the enquiry pre-filled.

## Deploy
Static `dist/`. SPA routing is configured for Vercel (`vercel.json`) and Netlify (`public/_redirects`).
