// Router
import { Outlet } from "react-router";

// Components
import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader } from "./components/layout/SiteHeader";

// Layout shell: header, the current route, footer.
export const App = () => (
  <div className="bg-base-100 text-base-content flex min-h-screen flex-col font-sans">
    <SiteHeader />
    <main className="flex-1">
      <Outlet />
    </main>
    <SiteFooter />
  </div>
);
