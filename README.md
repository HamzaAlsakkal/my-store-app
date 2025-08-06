# E-Commerce App

A clean and simple React e-commerce application with authentication and product catalog.

## Features

- ✅ User Authentication (Login/Logout)
- ✅ Protected Routes
- ✅ Product Catalog Display
- ✅ Responsive Material-UI Design
- ✅ Clean Architecture

## Project Structure

```
src/
├── api/                    # API functions
│   ├── authAPI.js         # Authentication endpoints
│   └── productsAPI.js     # Product endpoints
├── components/            # React components
│   ├── Login.jsx          # Login form
│   ├── Products.jsx       # Product catalog
│   └── ProtectedRoute.jsx # Route protection
├── config/                # Configuration
│   └── axios.js           # HTTP client setup
├── context/               # State management
│   └── AuthContext.jsx    # Authentication context
├── App.jsx               # Main application
└── main.jsx              # Entry point
```

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Login Credentials**
   - Email: `superadmin@gmail.com`
   - Password: `12345678`

## Technologies Used

- **React 18+** - UI Framework
- **Vite** - Build Tool
- **Material-UI** - Component Library
- **React Router** - Navigation
- **Axios** - HTTP Client
- **React Context** - State Management

## API Endpoints

- **Base URL**: `https://api.ecommerce.qafdev.com`
- **Login**: `POST /auth/login`
- **Products**: `GET /products`
```

## Directory Explanations

### `/api` - API Layer
Contains domain-specific API functions organized by business logic. Each file handles HTTP requests for a specific domain (auth, products, cart, etc.). This separation provides:
- Better maintainability
- Clear separation of concerns
- Easy testing and mocking
- Reusable API functions

### `/components` - UI Components
React components organized by functionality. Includes both feature-specific components (Cart, Products) and utility components (ErrorBoundary, SkeletonLoader).

### `/config` - Configuration Files
Application-level configuration including:
- HTTP client setup (axios configuration)
- API base URLs and interceptors
- Authentication token handling

### `/context` - State Management
React Context providers for global state management:
- Authentication state
- Theme preferences
- Other app-wide state

### `/assets` - Static Resources
Images, icons, and other static files used throughout the application.

### `/utils` - Utility Functions
Helper functions and utilities that can be used across components.

## Getting Started

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

### Technologies Used

- **React 19** - UI framework
- **Vite** - Build tool and development server
- **Material-UI** - UI component library
- **Axios** - HTTP client
- **React Router** - Client-side routing
- **ESLint** - Code linting

## Development

### Adding New API Endpoints
1. Add functions to the appropriate API file in `/api`
2. Follow the existing patterns for error handling
3. Update components to use the new API functions

### Adding New Components
1. Create components in `/components`
2. Follow the existing naming conventions
3. Use Material-UI components for consistency
4. Include proper prop types and error handling

### State Management
- Use React Context for global state
- Keep component-level state for local UI state
- Use the AuthContext for authentication state