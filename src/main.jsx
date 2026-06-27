import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ClerkProvider } from "@clerk/clerk-react";

gsap.registerPlugin(ScrollTrigger);

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

console.log(import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider publishableKey={clerkPubKey}>
      <App />
    </ClerkProvider>
  </StrictMode>,
);
