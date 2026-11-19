// React
import { createRoot } from "react-dom/client";

// Styles
import "@/app/index.css";

// Providers
import { RootProvider } from "@/lib/context/RootProvider";

createRoot(document.getElementById("root")!).render(<RootProvider />);
