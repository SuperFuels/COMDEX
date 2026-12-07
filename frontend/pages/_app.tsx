// /workspaces/COMDEX/frontend/pages/_app.tsx
import "@/lib/api";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import "katex/dist/katex.min.css";

// Client-only wrappers (prevents SSR/prerender crashes)
const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: false });
const HUDOverlay = dynamic(() => import("@/components/HUD/HUDOverlay"), { ssr: false });

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const scrollableLanding = ["/for", "/for/[trade]", "/setup"].includes(router.pathname);
  const immersive =
    router.pathname.startsWith("/glyphnet") ||
    router.pathname.startsWith("/pilot/mobile") ||
    router.query.embed === "tessaris";

  return (
    <div className={`flex bg-bg-page text-text-primary font-sans ${scrollableLanding ? "h-dvh" : "min-h-screen"}`}>
      {!immersive && <HUDOverlay />}

      <div className="flex-1 flex flex-col">
        {!immersive && <Navbar />}

        {/* These landing pages scroll below the header because the global CSS locks document scrolling. */}
        <main
          className={`flex-1 relative ${scrollableLanding ? "min-h-0 overflow-y-auto" : ""}`}
          tabIndex={scrollableLanding ? 0 : undefined}
        >
          <Component {...pageProps} />
        </main>
      </div>
    </div>
  );
}
