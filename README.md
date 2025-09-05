# TourTrackr iFrame Demo

A Next.js application demonstrating TourTrackr integration with JWT authentication.

## Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

## Installation

1. Clone the repository and navigate to the project directory

2. Install dependencies:

```bash
pnpm install
# or
npm install
```

## Environment Setup

Create a `.env` file in the root directory:

```env
TOURTRACKR_API_KEY=your_api_key_here
```

**Required Variables:**

- `TOURTRACKR_API_KEY` - Your TourTrackr API key for JWT signing

## Running the Project

### Development

```bash
pnpm dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Production Build

```bash
pnpm build
pnpm start
# or
npm run build
npm start
```

## Available Scripts

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## API Endpoints

- `/api/trpc/[trpc]` - tRPC endpoint
- Test page available at `/test-trpc`
