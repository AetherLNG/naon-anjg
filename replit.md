# replit.md

## Overview

This is a single-page landing website for a gaming/community platform built with a React frontend and Express backend. The application showcases team members (staff) and partner organizations with a modern, dark-themed UI inspired by Discord/gaming aesthetics. It features smooth scroll navigation, animated sections using Framer Motion, and data persistence via PostgreSQL.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with CSS variables for theming
- **Component Library**: shadcn/ui (Radix UI primitives with custom styling)
- **Animations**: Framer Motion for scroll animations and micro-interactions
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite with path aliases (`@/` for client src, `@shared/` for shared code)

### Backend Architecture
- **Framework**: Express 5 on Node.js
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful endpoints under `/api/` prefix
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Validation**: Zod with drizzle-zod integration

### Data Storage
- **Database**: PostgreSQL (connection via `DATABASE_URL` environment variable)
- **Schema Location**: `shared/schema.ts` defines tables for `staff` and `partners`
- **Migrations**: Drizzle Kit with output to `./migrations` directory
- **Storage Pattern**: Repository pattern via `server/storage.ts` abstracting database operations

### Project Structure
```
├── client/           # React frontend application
│   └── src/
│       ├── components/   # UI components including shadcn/ui
│       ├── hooks/        # Custom React hooks (data fetching, utilities)
│       ├── pages/        # Page components
│       └── lib/          # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Database operations
│   └── db.ts         # Database connection
├── shared/           # Code shared between client and server
│   ├── schema.ts     # Drizzle database schema
│   └── routes.ts     # API route type definitions
└── script/           # Build scripts
```

### Key Design Decisions

1. **Shared Schema Pattern**: Database schema and API types are defined in `shared/` directory, ensuring type safety across frontend and backend.

2. **Dark Theme First**: Uses CSS custom properties for theming with a premium dark palette suitable for gaming communities.

3. **Placeholder Data Fallback**: Frontend displays placeholder data when database is empty, with auto-seeding on server startup.

4. **Single Page Application**: Client-side routing with server fallback to `index.html` for SPA support.

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection string via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database operations with automatic schema inference

### UI Framework
- **Radix UI**: Accessible component primitives (dialog, dropdown, tooltip, etc.)
- **shadcn/ui**: Pre-styled component library built on Radix

### Frontend Libraries
- **TanStack React Query**: Server state management and caching
- **Framer Motion**: Animation library for scroll effects
- **Lucide React**: Icon library

### Build & Development
- **Vite**: Frontend build tool with HMR
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development