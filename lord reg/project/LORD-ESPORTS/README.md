# LORD ESPORTZ — Premium Esports Tournament Website

A complete, responsive esports tournament platform built with **vanilla HTML5, CSS3, and JavaScript**. Dark gaming theme with fire-red aesthetics, glassmorphism cards, glowing borders, animated embers, and a custom cursor.

## Features

- **40+ fully linked pages** across frontend and player dashboard
- Dark battlefield theme with floating ember particles
- Glassmorphism cards with blur and glowing red borders
- Sticky transparent navbar that turns solid on scroll
- Loading screen, custom gaming cursor, back-to-top button
- Scroll reveal animations (fade-up, zoom, slide)
- Live countdown timer for tournaments
- FAQ accordion, gallery with filter + lightbox
- Dashboard with sidebar, animated stat counters, bar chart
- Payment flow with UPI QR, screenshot upload, and confirmation
- Fully responsive (desktop, laptop, tablet, mobile, landscape)

## Tech Stack

- HTML5
- CSS3 (custom — no Bootstrap, no Tailwind)
- Vanilla JavaScript (no frameworks)
- Font Awesome 6 icons (CDN)
- Google Fonts: Orbitron + Poppins

## Project Structure

```
LORD-ESPORTS/
├── frontend/
│   ├── index.html              # Home page
│   ├── login.html              # Login
│   ├── signin.html             # Signup / Register
│   ├── about.html              # About us
│   ├── announcement.html       # Public announcements
│   ├── privateannouncement.html# Player-only announcements
│   ├── news.html               # Esports news
│   ├── contact.html            # Contact form
│   ├── gallery.html            # Photo gallery + lightbox
│   ├── halloffame.html         # Champions & MVPs
│   ├── download.html           # App + posters download
│   ├── faq.html                # FAQ accordion
│   ├── privacypolicy.html      # Privacy policy
│   ├── terms.html              # Terms + refund + fair play
│   ├── matchschedule.html      # Upcoming matches + countdown
│   ├── registertournament.html # Tournament registration cards
│   ├── tournamentrules.html    # Rules + ban policy
│   ├── results.html            # Winners + points table
│   ├── team.html               # All teams + create/join
│   ├── teamranking.html        # Weekly/monthly rankings
│   ├── dashboard/
│   │   ├── dashboard.html      # Main dashboard
│   │   ├── profile.html        # Player profile
│   │   ├── settings.html       # Account settings
│   │   ├── forgotpassword.html # OTP password reset
│   │   ├── createteam.html     # Create a team
│   │   ├── jointeam.html       # Join a team
│   │   ├── myteam.html         # Team members + stats
│   │   ├── leaderboard.html    # Top players ranking
│   │   ├── notification.html   # Notifications
│   │   ├── partner.html        # Sponsors + partners
│   │   ├── payment.html        # UPI payment flow
│   │   ├── support.html        # Support ticket form
│   │   ├── tournamentdetails.html # Tournament details
│   │   ├── tournaments.html    # All tournaments (filtered)
│   │   └── wallet.html         # Wallet + transactions
│   ├── css/
│   │   ├── style.css           # Global theme + components
│   │   ├── dashboard.css       # Dashboard sidebar + layout
│   │   ├── login.css           # Auth pages
│   │   ├── profile.css         # Profile page
│   │   ├── tournament.css      # Tournament pages
│   │   └── responsive.css      # All breakpoints
│   ├── js/
│   │   ├── app.js              # Shared: navbar, footer, loader, cursor, reveal, countdown, FAQ, gallery, forms, dashboard sidebar
│   │   ├── login.js            # Password toggle, strength, OTP, forgot password steps
│   │   ├── dashboard.js        # Counter animation, bar chart
│   │   ├── payment.js           # UPI copy, QR, upload, steps
│   │   ├── tournament.js        # Tab filter, registration steps, match countdowns
│   │   └── notification.js      # Mark read, filter
│   ├── img/                    # Image folders (logo, banners, etc.)
│   ├── fonts/
│   └── assets/
├── README.md
└── package.json
```

## How to Run

This is a static website — no build step required.

1. Navigate to the `frontend/` folder.
2. Open `index.html` in any modern browser.

Or serve it locally with a simple HTTP server:

```bash
cd frontend
npx serve .
```

Then visit `http://localhost:3000`.

## Pages Overview

| Page | Description |
|------|-------------|
| Home | Hero, countdown, tournaments, prize pool, players, gallery, testimonials, FAQ |
| Login / Signup | Gaming auth cards with social login, password strength |
| Dashboard | Stats, chart, quick actions, registered tournaments, upcoming matches |
| Profile | Player stats, achievements, tournament history |
| Wallet | Balance, earnings, withdraw, transaction history |
| Payment | 4-step UPI flow with QR and screenshot upload |
| Tournaments | Filter by Solo/Duo/Squad/Custom/Upcoming/Completed |
| Leaderboard | Top players and teams with rankings |
| Gallery | Filterable grid with lightbox popup |

## Theme

| Token | Value |
|-------|-------|
| Primary | `#ff0000` |
| Secondary | `#111111` |
| Accent | `#ff5500` |
| Text | White |
| Background | Dark battlefield `#0a0a0a` |

## License

© 2026 LORD ESPORTZ. All rights reserved.
