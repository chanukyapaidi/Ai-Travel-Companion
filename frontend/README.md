# AI Travel Companion - Frontend

Modern React + Vite + TypeScript frontend for AI-powered travel planning.

## Tech Stack

- **Framework**: React 18 with Hooks
- **Build Tool**: Vite 4
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Routing**: React Router v6
- **State Management**: Zustand
- **HTTP Client**: Axios
- **UI Components**: Custom Shadcn-inspired components
- **Notifications**: React Hot Toast
- **Charts**: Recharts
- **Icons**: Lucide React

## Features

- ✅ Modern, responsive UI
- ✅ Dark/Light mode support
- ✅ User authentication flow
- ✅ Trip management interface
- ✅ AI itinerary generation UI
- ✅ Expense tracking
- ✅ Interactive chat interface
- ✅ Favorites management
- ✅ Smooth animations
- ✅ Loading states & skeletons
- ✅ Form validation
- ✅ Toast notifications

## Project Structure

```
frontend/
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Skeleton.tsx
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── pages/                   # Page components
│   │   ├── Landing.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Trips.tsx
│   │   ├── Explore.tsx
│   │   ├── Chat.tsx
│   │   ├── Favorites.tsx
│   │   ├── Expenses.tsx
│   │   ├── Settings.tsx
│   │   └── Profile.tsx
│   ├── hooks/                   # Custom React hooks
│   │   ├── useAuth.ts
│   │   └── useTrip.ts
│   ├── context/                 # State management (Zustand)
│   │   └── store.ts
│   ├── services/                # API integration
│   │   └── index.ts
│   ├── types/                   # TypeScript types
│   │   └── index.ts
│   ├── utils/                   # Utility functions
│   │   ├── api.ts               # Axios instance
│   │   ├── auth.ts              # Auth helpers
│   │   ├── format.ts            # Formatting utilities
│   │   └── cn.ts                # Classname utility
│   ├── styles/
│   │   └── globals.css          # Global styles
│   ├── App.tsx                  # Main app & router
│   └── main.tsx                 # Entry point
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── .env.example
└── README.md
```

## Installation

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=AI Travel Companion
```

4. **Start development server**
```bash
npm run dev
```

Frontend will be available at `http://localhost:5173`

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Linting
npm run lint
```

## Build & Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Set environment variables
4. Deploy automatically on push

### Manual Build
```bash
npm run build
# Output in /dist directory
```

### Environment for Production
Update `.env.prod`:
```env
VITE_API_URL=https://api.yourdomain.com
```

## Component Architecture

### Naming Conventions
- Components: PascalCase (e.g., `UserProfile.tsx`)
- Utilities: camelCase (e.g., `formatCurrency.ts`)
- Custom Hooks: `use*` prefix (e.g., `useAuth.ts`)

### Component Patterns
- Functional components with hooks
- Props interfaces defined in component file
- Refs with `React.forwardRef` for UI components
- Proper TypeScript typing throughout

## State Management (Zustand)

### Auth Store
```typescript
const { user, token, logout } = useAuthStore();
```

### UI Store
```typescript
const { theme, setTheme, sidebarOpen } = useUIStore();
```

## API Integration

### Using Services
```typescript
import { authService, tripService } from '@/services';

// Login
const response = await authService.login({ email, password });

// Get trips
const trips = await tripService.getTrips();
```

## Styling with Tailwind

- Utility-first approach
- Custom colors in `tailwind.config.ts`
- Dark mode support via `dark:` prefix
- Responsive design with breakpoints

## Animations with Framer Motion

- Entrance animations for pages
- Hover effects on cards
- Smooth transitions
- Staggered animations

## Type Safety

- Full TypeScript coverage
- Strict mode enabled
- Type definitions in `src/types/`
- Interface for all data models

## Performance Optimization

- Code splitting via React Router
- Lazy loading of components (future)
- Image optimization
- Bundle analysis available

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance

## Future Features

- [ ] Real-time notifications with WebSocket
- [ ] File uploads for receipts
- [ ] Advanced map integration
- [ ] Export itineraries (PDF)
- [ ] Social sharing
- [ ] Multi-language support
- [ ] Progressive Web App (PWA)
- [ ] Offline mode

## Known Limitations

- Map integration placeholder (requires implementation)
- Some pages are scaffold/placeholder
- Payment integration pending

## Troubleshooting

### Port 5173 already in use
```bash
npm run dev -- --port 3000
```

### TypeScript errors
```bash
npm run type-check
```

### Build failing
```bash
rm -rf node_modules dist
npm install
npm run build
```

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit PR

## License

MIT

## Support

For issues, create a GitHub issue with:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
