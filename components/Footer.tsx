"use client";

import { FaLocationArrow, FaMapPin } from "react-icons/fa6";
import { socialMedia } from "@/data";

import MagicButton from "@/components/MagicButton"; // Option 1 (most likely)


const Footer = () => {
  return (
    <footer
      className="w-full pt-20 pb-12  relative overflow-hidden"
      id="contact"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
        <img
          src="/footer-grid.svg"
          alt="grid"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Heading + Button */}
        <div className="flex flex-col items-center text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
            Ready to take <span style={{ color: "goldenrod" }}>your</span>{" "}
            digital
            <br className="hidden md:block" /> presence to the next level?
          </h1>

          <p
            className="text-lg text-gray-300 max-w-2xl mb-10"
            style={{ color: "goldenrod" }}
          >
            Reach out to us today and let&apos;s discuss how we can help you
            achieve your goals.
          </p>
        </div>

        {/* Contact + Map */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                <FaMapPin className="text-amber-400" />
                Get in Touch
              </h3>

              <div className="space-y-6 text-gray-300">
                <div>
                  <p className="text-sm uppercase tracking-widest text-gray-500 mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:support@.services"
                    className="text-lg hover:text-amber-300 transition-colors"
                  >
                     tinytoddstherapycare@gmail.com
                  </a>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-widest text-gray-500 mb-1">
                    Phone
                  </p>
                  <a
                    href="tel:+824844444"
                    className="text-lg hover:text-amber-300 transition-colors"
                  >
                    +91 89258 32518
                  </a>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">
                    Location
                  </p>
                  <p className="text-base leading-relaxed">
                    TTTC Software Solutions
                    <br />
                    Chennai, Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="rounded-3xl overflow-hidden border border-[#3a2f1e] shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.0!2d80.0!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x4b8ef9640f8bfdb2!2sTTTC+SOFTWARE+SOLUTIONS!5e0!3m2!1sen!2sin!4v1710000000000"
              width="100%"
              height="360"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TTTC Software Solutions Location"
            />
            <div className="p-4 bg-[#13162D] text-center">
              <a
                href="https://www.google.com/maps?cid=5444563207690386866&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYASAA&hl=en-IN&source=embed"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 hover:text-amber-400 text-sm flex items-center justify-center gap-2"
              >
                <FaMapPin /> Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col mt-20 items-center text-center mb-16">
          <a
            href="mailto:support@TTTCSoftwareSolutions.services"
            className="mb-8"
          >
            <MagicButton
              title="Let's get in touch"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
        </div>
        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-[#3a2f1e] flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-400">
          <p>Copyright © 2026 TTTC Software Solutions. All Rights Reserved.</p>

          <div className="flex items-center gap-4">
            {socialMedia.map((info) => (
              <a
                key={info.id}
                href={info.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex justify-center items-center backdrop-blur-lg bg-black/70 hover:bg-amber-400/10 border border-[#3a2f1e] hover:border-amber-400 rounded-xl transition-all"
              >
                <img src={info.img} alt="social" width={20} height={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
