# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Expert Career Management System - a React-based web application for managing expert profiles, certifications, projects, and applications. The system supports multiple user roles (experts, organizations, and administrators) with comprehensive functionality for career management and certification verification.

## Development Commands

- `npm i` - Install dependencies
- `npm run dev` - Start development server on port 3000
- `npm run build` - Build for production

## Tech Stack & Dependencies

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite 6.3.5 with SWC plugin
- **UI Framework**: Radix UI components with Tailwind CSS
- **State Management**: React hooks (useState, useEffect)
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Charts**: Recharts
- **Notifications**: Sonner

## Project Architecture

### Directory Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components (shadcn/ui style)
│   └── *.tsx           # Feature-specific components
├── lib/                # Utilities and mock data
├── styles/             # Styling files
├── types/              # TypeScript type definitions
├── main.tsx           # Application entry point
└── App.tsx            # Main application component
```

### Core Components Architecture

The application uses a component-based architecture with:

- **App.tsx**: Central orchestrator managing global state (userRole, activeTab, dialogs)
- **Role-based dashboards**: Separate dashboard components for expert, organization, and admin roles
- **UI components**: Comprehensive set of reusable Radix UI-based components in `src/components/ui/`
- **Feature components**: Domain-specific components like ExpertCard, ProjectCard, CertificateVerification

### Key Application Features

**Expert Role:**
- Profile management and certification applications
- Project discovery and matching
- Certificate management and verification
- Document upload with status tracking

**Organization Role:**
- Expert search and evaluation
- Project management and posting
- Expert performance evaluation
- Certificate verification

**Admin Role:**
- Member management across all roles
- Certificate application review and approval
- System settings and configuration
- Support ticket management

### Data Models

Key TypeScript interfaces defined in `src/types/index.ts`:

- **Expert**: Profile information, education, experience, certifications
- **Project**: Project listings with requirements and status
- **Certificate**: Expert certifications with verification details
- **CertificateApplication**: Application workflow with document management
- **SupportTicket**: Customer support system
- **ProjectApplication**: Project application tracking
- **CorrectionRequest**: Certificate correction workflow

### State Management

The application uses React's built-in state management:
- Global state managed in App.tsx with useState
- Role-based UI rendering based on userRole state
- Dialog states for modals and forms
- Tab-based navigation with activeTab state

### Mock Data

Mock data is provided in `src/lib/mock-data.ts` for development and testing, including sample experts, projects, certificates, and applications.

### UI Component System

The project uses a comprehensive shadcn/ui component library with:
- 30+ Radix UI-based components in `src/components/ui/`
- Consistent design system with Tailwind CSS
- Accessible components with proper ARIA support
- Form components integrated with React Hook Form

## Development Notes

- The application uses Vite path aliases with `@/` pointing to `src/`
- UI components follow the shadcn/ui pattern with Radix UI primitives
- All dependency versions are explicitly aliased in vite.config.ts for consistency
- The app supports multiple user roles with different feature sets and permissions
- Internationalization support is built-in with multiple languages in expert profiles
- Toast notifications use Sonner library with proper import aliasing
- Mobile-responsive design with collapsible navigation sidebar
- Korean language UI with English secondary labels