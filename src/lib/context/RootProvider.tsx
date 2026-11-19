// React
import { StrictMode } from "react";

// Providers
import { RouterProvider } from "./RouterProvider";

export const RootProvider = () => (
  <StrictMode>
    <RouterProvider />
  </StrictMode>
);
