"use client";

import { FaLocationArrow } from "react-icons/fa6";
import MagicButton from "./MagicButton";
import { logo } from "@/data";

const Hero = () => {
  return (
    <div
      className="pb-20 pt-10 min-h-screen flex items-center relative"
      id="Home"
    >
      <div className="flex justify-center mt-20 relative w-full z-10">
        <div className="max-w-[90vw] md:max-w-2xl lg:max-w-[70vw] flex flex-col items-center justify-center text-center">
          {/* Circular Logo */}
          <div className="relative mb-10 group">
            <div className="w-36 h-36 md:w-64 md:h-34 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-[#d4af37] shadow-2xl shadow-[#d4af37]/30 transition-all duration-500 group-hover:scale-105 group-hover:border-[#fcd34d] group-hover:shadow-[#d4af37]/50">
              <img
                src={logo}
                alt="TTTC Software Solutions"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Subtle outer glow ring */}
            <div className="absolute inset-0 rounded-full border border-[#d4af37]/30 -z-10 scale-110" />
          </div>

          {/* Main Headings */}
          <div className="space-y-4 mb-8">
            <h1 className="heading1 text-white">TTTC</h1>

            <h1 className="heading text-white">Software Solutions</h1>
          </div>


          <a
  href="https://www.tinytoddstherapycare.com/"
  target="_blank"
  rel="noopener noreferrer"
  className="group inline-flex items-center gap-3 px-6 py-3 mb-12 rounded-full border border-amber-400/40 bg-black/40 backdrop-blur-md shadow-lg hover:shadow-amber-400/30 transition-all duration-300 hover:scale-105"
>
  {/* Green dot */}
  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>

  {/* ONE LINE TEXT */}
  <span className="text-amber-300 tracking-wide text-sm md:text-base group-hover:text-amber-200">
    division-of-tiny-todds-therapy-care
  </span>

  {/* Arrow */}
  <span className="text-amber-400 group-hover:translate-x-1 transition-transform">
    →
  </span>
</a>

          {/* CTA Button */}
          <a href="#Products">
            <MagicButton
              title="Show My Products"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
