# Enterprise React Boilerplate

A production-ready, Vite-based React + TypeScript frontend boilerplate with Tailwind CSS that follows modern best practices. This boilerplate is modular, scalable, and serves as a reusable base for enterprise-grade and simple web applications.

## Features

- **Modern Tech Stack**
  - React 18
  - TypeScript
  - Vite
  - Tailwind CSS
  - Shadcn/ui components

- **Authentication & Authorization**
  - Sign In / Sign Up / Forgot Password / Reset Password
  - Role-based access control (User & Admin)
  - Protected routes
  - Authentication context

- **Architecture**
  - Modular folder structure
  - Component-based architecture
  - Context API for state management
  - React Router v6 for routing

- **UI/UX**
  - Responsive design (mobile/tablet/desktop)
  - Clean, modern interface
  - Toast notification system
  - Form validation with Zod
  - Error boundaries

- **Features**
  - Dashboard (User & Admin)
  - Profile page
  - Settings page with password reset
  - SMTP configuration

- **Environment Configuration**
  - Configurable via environment variables
  - Optional login requirement via `VITE_ENABLE_LOGIN`
  - Optional PWA support via `VITE_ENABLE_PWA`

## Folder Structure

```
src/
├── assets/       # Static assets like images, fonts, etc.
├── components/   # Reusable UI components
│   └── ui/       # Shadcn/ui components
├── config/       # Configuration from environment variables
├── contexts/     # React contexts for state management
├── hooks/        # Custom React hooks
├── layouts/      # Layout components
├── lib/          # Utility libraries
├── pages/        # Page components
└── utils/        # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 16+
- pnpm (recommended) or npm

### Installation

1. Clone the repository
```bash
git clone https://github.com/RAKESHKRAJEEV90/react-boilerplate.git
cd react-boilerplate
```

2. Install dependencies
```bash
pnpm install
```

3. Create a `.env` file based on `.env.example`
```bash
cp .env.example .env
```

4. Start the development server
```bash
pnpm run dev
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_ENABLE_LOGIN` | Enable authentication | `true` |
| `VITE_API_URL` | Backend API URL | `http://localhost:3000/api` |
| `VITE_ENABLE_PWA` | Enable PWA support | `false` |

## Available Scripts

- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run lint` - Run ESLint
- `pnpm run preview` - Preview production build locally

## Authentication

By default, the boilerplate uses a mock authentication system that stores user data in localStorage. In a real application, you would replace this with your actual authentication API.

To disable authentication and make all routes public, set `VITE_ENABLE_LOGIN=false` in your `.env` file.

## Customization

### Theming

The UI theme is defined in `src/index.css` using Tailwind CSS variables. Modify these variables to customize the look and feel of your application.

### Adding New Pages

1. Create a new page component in `src/pages/`
2. Add the page to the routes in `src/App.tsx`

### Adding New API Endpoints

Extend the API client in `src/utils/api.ts` to add new endpoints.

## License

MIT License