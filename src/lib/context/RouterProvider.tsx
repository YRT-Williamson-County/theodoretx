// React
import { lazy, Suspense } from "react";

// Router
import {
  createBrowserRouter,
  RouterProvider as ReactRouter,
} from "react-router";

// Components
import { App } from "@/app/App";
import { HomePage } from "@/app/components/HomePage";

// The home page is the first paint, so it ships in the main bundle.
// Everything else is split out.
const NotFound = lazy(() => import("@/app/components/NotFound"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "*",
        element: (
          <Suspense>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },
]);

export const RouterProvider = () => <ReactRouter router={router} />;
