import { lazy, Suspense, type ReactNode } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
const Profile = lazy(() => import("./pages/Profile"));
const Forbidden = lazy(() => import("./pages/Forbidden"));
const NotFound = lazy(() => import("./pages/NotFound"));

const withSuspense = (node: ReactNode) => (
  <Suspense fallback={<div className="bg-bg h-dvh w-full" aria-hidden="true" />}>
    {node}
  </Suspense>
);

const router = createBrowserRouter([
  { path: "/", element: withSuspense(<Home />) },
  { path: "/403", element: withSuspense(<Forbidden />) },
  { path: "/404", element: withSuspense(<NotFound />) },
  { path: "/:user", element: withSuspense(<Profile />) },
  { path: "*", element: withSuspense(<NotFound />) },
]);

export const AppRouter = () => <RouterProvider router={router} />;
