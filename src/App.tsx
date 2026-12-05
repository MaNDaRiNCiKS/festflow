import { lazy, Suspense } from 'react';
import { createBrowserRouter, Outlet, ScrollRestoration } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { Toaster } from '@/components/ui/toaster';
import { RouteError } from '@/components/shared/RouteError';
import HomePage from '@/pages/HomePage';
import CatalogPage from '@/pages/CatalogPage';
import FestivalDetailPage from '@/pages/FestivalDetailPage';
import ProfilePage from '@/pages/ProfilePage';
import NotFoundPage from '@/pages/NotFoundPage';
import InfoPage from '@/pages/InfoPage';

// Charts + QR scanner are heavy and only organizers need them.
const AdminPage = lazy(() => import('@/pages/AdminPage'));

function RootLayout() {
  return (
    // Honour the OS "reduce motion" setting for every framer-motion animation.
    <MotionConfig reducedMotion="user">
      <AppShell>
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </AppShell>
      <Toaster />
      {/* New pages open at the top; Back/Forward restore where the user was. */}
      <ScrollRestoration />
    </MotionConfig>
  );
}

// Data router: needed for ScrollRestoration and useBlocker (the booking leave guard).
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/catalog', element: <CatalogPage /> },
      { path: '/festival/:slug', element: <FestivalDetailPage /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '/admin', element: <AdminPage /> },
      { path: '/info/:slug', element: <InfoPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
