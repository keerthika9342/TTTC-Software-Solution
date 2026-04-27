"use client";

import { navItems } from "@/data";

import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import Founder from "@/components/Founder";
import MyProduct from "@/components/MyProduct";
import ServiceProvided from "@/components/ServiceProvided";
import RecentWork from "@/components/RecentWork";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import SplashCursor from "@/components/ui/SplashCursor";

const Home = () => {
  return (
    <main
      style={{ backgroundColor: "black" }}
      className="relative flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5"
    >
<SplashCursor
  SIM_RESOLUTION={64}        // was 128 — halved, big performance win
  DYE_RESOLUTION={512}       // was 1440 — major reduction
  DENSITY_DISSIPATION={4}    // was 3.5 — fades faster, less to render
  VELOCITY_DISSIPATION={3}   // was 2 — clears faster
  PRESSURE_ITERATIONS={10}   // was 20 — half the iterations
  SPLAT_RADIUS={0.15}        // was 0.2 — smaller splat
  SPLAT_FORCE={4000}         // was 6000 — lighter force
  SHADING={false}            // was true — shading is expensive, turn off
  CURL={2}                   // was 3 — less vorticity calculation
/>
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        <Hero />
        <RecentWork />
        <Founder />
        <ServiceProvided />
        <MyProduct />
        <Footer />
      </div>
    </main>
  );
};

export default Home;