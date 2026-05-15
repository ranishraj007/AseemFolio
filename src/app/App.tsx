import { useLayoutEffect } from "react";
import { Navigation } from "./components/Navigation";
import { BackgroundIridescence } from "./components/BackgroundIridescence";
import { Hero } from "./components/Hero";
import { Artifacts } from "./components/Artifacts";
import { Connection } from "./components/Connection";

export default function App() {
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const CurrentYear = new Date().getFullYear();
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-cyan-500/30 selection:text-white">
      <BackgroundIridescence />
      <Navigation />

      <main className="relative z-10 flex flex-col">
        <Hero />
        <Artifacts />
        <Connection />
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 text-center mix-blend-difference mt-32">
        <p className="text-white/30 text-xs font-mono tracking-widest uppercase">
          © {CurrentYear} FROM DARKNESS TO VOID. ALL RIGHTS REVERSED
        </p>
      </footer>
    </div>
  );
}
