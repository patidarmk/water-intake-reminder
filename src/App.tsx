import * as React from 'react'
import { 
  createRouter, 
  RouterProvider, 
  createRootRoute, 
  createRoute as createTanStackRoute, 
  Outlet 
} from '@tanstack/react-router'
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Index from "./pages/Index";
import History from "./pages/History";
import Reminders from "./pages/Reminders";
import { MadeWithApplaa } from "@/components/made-with-applaa";

const queryClient = new QueryClient();

// Create root route
const rootRoute = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Outlet />
        <MadeWithApplaa />
      </TooltipProvider>
    </QueryClientProvider>
  ),
})

// Create routes
const indexRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Index,
})

const historyRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/history',
  component: History,
})

const remindersRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/reminders',
  component: Reminders,
})

// Create route tree
const routeTree = rootRoute.addChildren([indexRoute, historyRoute, remindersRoute])

// Create router
const router = createRouter({ 
  routeTree,
  defaultPreload: 'intent' as const,
  defaultPreloadStaleTime: 0,
  notFoundRoute: createTanStackRoute({
    getParentRoute: () => rootRoute,
    path: '*',
    component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-100">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
          <a href="/" className="text-blue-500 hover:underline">Go Home</a>
        </div>
      </div>
    ),
  }),
})

// Register for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const App = () => <RouterProvider router={router} />

export default App;