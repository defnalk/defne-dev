import FlowsheetCanvas from "@/components/FlowsheetCanvas";
import MobileFlowsheet from "@/components/MobileFlowsheet";
import HUD from "@/components/HUD";
import Home from "@/components/sections/Home";
import About from "@/components/sections/About";
import Research from "@/components/sections/Research";
import Projects from "@/components/sections/Projects";
import Writing from "@/components/sections/Writing";
import Contact from "@/components/sections/Contact";

export default function Page() {
  return (
    <main className="relative">
      {/* Background flowsheet — desktop 3D, mobile SVG */}
      <FlowsheetCanvas />
      <div className="md:hidden fixed inset-0 -z-0 pointer-events-none">
        <MobileFlowsheet />
      </div>

      {/* Foreground HUD */}
      <HUD />

      {/* Sections — each is min-h-screen so scroll progress maps cleanly */}
      <div className="relative z-10">
        <Home />
        <About />
        <Research />
        <Projects />
        <Writing />
        <Contact />
      </div>
    </main>
  );
}
