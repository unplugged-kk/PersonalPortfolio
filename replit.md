# Kishore Kumar Behera Portfolio Website

## Overview

This is a full-stack web application serving as a professional portfolio for Kishore Kumar Behera, a Senior Platform Engineer at Maersk. The application is built using a modern tech stack with React frontend and Express.js backend, featuring a responsive design with shadcn/ui components and Tailwind CSS styling.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query for server state management
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: PostgreSQL-based session storage
- **API Design**: RESTful API structure with `/api` prefix

### Development Environment
- **Runtime**: Node.js with ES modules
- **Development Server**: Vite dev server with HMR
- **Build Process**: Vite for frontend, esbuild for backend
- **Type Checking**: TypeScript with strict configuration

## Key Components

### Frontend Components
- **Navigation**: Fixed navigation with smooth scrolling
- **Hero Section**: Professional introduction with contact CTAs
- **About Section**: Career overview and achievements
- **Skills Section**: Technical expertise categorized by domain
- **Experience Section**: Professional work history with detailed descriptions
- **Achievements Section**: Awards and certifications
- **Contact Section**: Contact form with validation
- **Theme Provider**: Dark/light mode support

### Backend Components
- **Storage Interface**: Abstracted storage layer with in-memory implementation
- **Route Registration**: Centralized route management
- **Error Handling**: Global error middleware
- **Static File Serving**: Production-ready static file serving

### Database Schema
- **Users Table**: Basic user management with username/password
- **Schema Validation**: Zod schemas for type-safe database operations

## Data Flow

1. **Development Mode**: Vite serves the React application with hot module replacement
2. **API Requests**: Frontend communicates with backend through `/api` endpoints
3. **Database Operations**: Drizzle ORM handles database queries with type safety
4. **Session Management**: PostgreSQL-based session storage for user authentication
5. **Production Build**: Static files served by Express with optimized bundles

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **drizzle-orm**: Type-safe database ORM
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Accessible UI component primitives
- **react-hook-form**: Form state management
- **zod**: Schema validation
- **tailwindcss**: Utility-first CSS framework

### Development Dependencies
- **vite**: Frontend build tool
- **typescript**: Type checking
- **esbuild**: Backend bundling
- **tsx**: TypeScript execution

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React app to `dist/public`
2. **Backend Build**: esbuild bundles server code to `dist/index.js`
3. **Database Migration**: Drizzle Kit handles schema migrations

### Environment Configuration
- **DATABASE_URL**: PostgreSQL connection string (required)
- **NODE_ENV**: Environment mode (development/production)
- **REPL_ID**: Replit-specific environment detection

### Production Deployment
- **Static Files**: Served from `dist/public` directory
- **API Routes**: Express server handles API requests
- **Database**: Serverless PostgreSQL on Neon Database
- **Build Artifacts**: Optimized bundles with external package handling

## Recent Changes

### December 12, 2025 - Updated Resume Integration (v2)
- Updated title to "Infrastructure Engineering Lead" emphasizing team leadership
- Updated phone number to 8763496629
- Added $500K+ cost optimization achievement prominently
- Emphasized team management: 5-7 engineers across multiple time zones
- Added Leadership Highlights section replacing Awards (no awards in new resume)
- Updated summary to focus on team building and product development lifecycle
- Added Java Microservices and Spring Boot to skills
- Enhanced achievements section with Key Business Impact metrics
- Restructured About section with Leadership Philosophy

### December 12, 2025 - Complete Resume Data Integration
- Updated all sections with accurate data from Kishore's resume PDF
- Added complete work history including Tech Mahindra (June 2014 - December 2016)
- Updated experience dates: Maersk (January 2024 - Present), Salesforce (October 2021 - December 2024), SAP Labs (April 2018 - October 2021)
- Added all 18+ professional certifications organized by category
- Added accurate key metrics: 50+ microservices, 20+ Terraform modules, 5+ data center builds
- Integrated profile photo with proper Vite asset handling
- Enhanced skills section with 8 categories matching resume
- Updated contact information with correct email and phone

### July 02, 2025 - Portfolio Enhancement
- Updated experience to reflect 11+ years of DevOps expertise
- Enhanced Maersk role with current technologies:
  - Added Crossplane, HashiCorp Vault/Boundary
  - Included Komoplane, Helm Dashboard, Capacitor UI
  - Added service mesh and observability tools
- Implemented EmailJS integration for contact form functionality
- Added fallback email client method for GitHub Pages compatibility
- Prepared profile photo integration system
- Created deployment guides for GitHub Pages
- Enhanced skills section with monitoring and observability tools

## Changelog

- December 12, 2025. Complete resume data integration and profile photo
- July 02, 2025. Initial setup and portfolio enhancement

## User Preferences

Preferred communication style: Simple, everyday language.