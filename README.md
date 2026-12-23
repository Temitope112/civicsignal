# CivicSignal

**Community issues. Visible progress.**

CivicSignal is a community-focused civic reporting interface designed to help people document neighbourhood issues, explore reported concerns, and follow the progress of individual reports.

It is a responsive frontend prototype featuring issue reporting, report discovery, individual report details, and reference-based tracking.

**Live Application:** [https://civicsignal-pi.vercel.app/](https://civicsignal-pi.vercel.app/)

**GitHub Repository:** [https://github.com/Temitope112/civicsignal](https://github.com/Temitope112/civicsignal)

---

## Overview

CivicSignal explores how a clear, accessible digital experience can make neighbourhood concerns easier to record and follow.

Visitors can submit reports, browse existing reports, filter by category or status, and track individual reports using their reference numbers.

The current release combines illustrative demonstration reports with reports submitted in the visitor's browser. Neither should be treated as verified community-wide information.

## Features

- **Issue Reporting:** A guided three-step form for submitting neighbourhood issues.
- **Input Validation:** Required-field checks and limits for report details and uploaded images.
- **Photo Evidence:** Optional image attachment with preview.
- **Issue Discovery:** Search reports by title, description, location, or reference.
- **Filtering:** Filter reports by category and status.
- **Report Details:** View individual report information, evidence, and progress.
- **Reference Tracking:** Find reports using their unique reference numbers.
- **Community Overview:** View report summaries and category/status breakdowns.
- **Responsive Interface:** Layouts and navigation designed for desktop and mobile.
- **Local Persistence:** Submitted reports remain available in the same browser after refresh.

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Community overview and recent reports |
| `/explore` | Browse, search, and filter reports |
| `/report` | Submit a neighbourhood issue |
| `/track` | Track a report using its reference |
| `/issues/[reference]` | View individual report details |

## Technology Stack

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)
- Browser localStorage
- [Vercel](https://vercel.com/)

## Getting Started

### Requirements

- Node.js 20.9 or later
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/Temitope112/civicsignal.git
cd civicsignal
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |

## Project Structure

```text
civicsignal/
├── public/
├── src/
│   ├── app/
│   │   ├── explore/
│   │   ├── issues/
│   │   │   └── [reference]/
│   │   ├── report/
│   │   └── track/
│   ├── components/
│   │   ├── features/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   └── types/
├── package.json
└── README.md
```

## Data and Persistence

CivicSignal currently operates without a backend or database.

- Demonstration reports are included with the application.
- New reports are stored in the browser's localStorage under the `civicsignal-community-issues` key.
- Locally submitted reports can be explored and tracked in that same browser.
- Data is specific to the browser and device. Clearing site data or switching devices will not transfer locally submitted reports.
- Uploaded photos are stored as browser data alongside the local report.
- Reports are not transmitted to public authorities or any external reporting service.

There is currently no account system, shared reporting feed, authority notification, or government-service integration.

Report statuses and dashboard summaries are illustrative prototype information, not confirmation of real-world action.

## Design Direction

CivicSignal uses an editorial, map-inspired visual direction built around:

- Deep ink tones
- A warm, neutral canvas
- Coral accents
- Clear typography and generous spacing
- Responsive layouts and purposeful interface motion

The goal is to make community reporting feel straightforward, readable, and approachable.

## Future Improvements

Potential areas for future development include:

- Backend API and database integration.
- User accounts and report ownership.
- Secure remote photo storage.
- Moderation and report-management workflows.
- Verified status updates from authorised teams.
- Broader automated accessibility and functional testing.

These are future possibilities, not features of the current prototype.

## Deployment

CivicSignal is deployed on Vercel.

**Live Website:** [https://civicsignal-pi.vercel.app/](https://civicsignal-pi.vercel.app/)

The current frontend prototype does not require application-specific environment variables.

---

Built by [Temitope112](https://github.com/Temitope112).
