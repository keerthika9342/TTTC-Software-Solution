"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "./ui/CanvasRevealEffect";

const MyProduct = () => {
  return (
    <section className="w-full py-20" id="Products">
      <h1
        className="text-center font-bold tracking-tight mb-16 px-4"
        style={{
          color: "goldenrod",
          fontSize: "clamp(2.2rem, 5.5vw, 3.8rem)",
        }}
      >
        Our Products
      </h1>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Card 1 */}
          <Card
            title="Complete ERP Solution"
            des="End-to-end enterprise resource planning system that streamlines operations, boosts efficiency, and drives business growth."
            features={[
              "Inventory Management",
              "HR & Payroll",
              "Accounting",
              "CRM Integration",
            ]}
          >
            <CanvasRevealEffect
              animationSpeed={5.1}
              containerClassName="bg-[#0f172a] rounded-3xl overflow-hidden"
            />
          </Card>

          {/* Card 2 */}
          <Card
            title="E-Commerce Platform"
            des="Powerful ready-to-launch online store with seamless payments, order management, and scalable infrastructure."
            features={[
              "Product Catalog",
              "Payment Gateway",
              "Order Management",
              "Analytics Dashboard",
            ]}
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-[#1e1b4b] rounded-3xl overflow-hidden"
              colors={[
                [99, 102, 241],
                [165, 180, 252],
              ]}
              dotSize={2}
            />
          </Card>

          {/* Card 3 */}
          <Card
            title="School Management System"
            des="Comprehensive digital platform to manage students, staff, attendance, fees, and daily school operations efficiently."
            features={[
              "Student Portal",
              "Attendance Tracking",
              "Fee Management",
              "Reports & Analytics",
            ]}
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-[#0f172a] rounded-3xl overflow-hidden"
              colors={[[96, 165, 250]]}
            />
          </Card>

          {/* Card 4 */}
          <Card
            title="Billing & POS Software"
            des="Fast and reliable Point of Sale solution for retail stores and restaurants with real-time inventory and insights."
            features={[
              "Quick Billing",
              "Inventory Sync",
              "Real-time Reports",
              "Analytics Dashboard",
            ]}
          >
            <CanvasRevealEffect
              animationSpeed={3.5}
              containerClassName="bg-[#0f172a] rounded-3xl overflow-hidden"
              colors={[
                [59, 130, 246],
                [147, 197, 253],
              ]}
            />
          </Card>

          {/* Card 5 */}
          <Card
            title="Professional Website"
            des="Modern, responsive business website with CMS, SEO optimization, and seamless user experience."
            features={[
              "Responsive Design",
              "SEO Optimized",
              "CMS Integration",
              "Contact Forms",
            ]}
          >
            <CanvasRevealEffect
              animationSpeed={3.2}
              containerClassName="bg-[#0f172a] rounded-3xl overflow-hidden"
              colors={[
                [59, 130, 246],
                [191, 219, 254],
              ]}
            />
          </Card>
        </div>
      </div>
    </section>
  );
};

export default MyProduct;

const Card = ({
  title,
  children,
  des,
  features,
}: {
  title: string;
  children?: React.ReactNode;
  des: string;
  features: string[];
}) => {
  const [hovered, setHovered] = React.useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative w-full h-[280px] rounded-3xl overflow-hidden border border-[#3a2f1e]
                 bg-gradient-to-br from-[#0a0a1f] to-[#13162D] hover:border-[#d4af37]
                 transition-all duration-500 hover:shadow-2xl hover:shadow-[#d4af37]/20 flex flex-col"
    >
      {/* Canvas Reveal Effect - Only on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-20 flex flex-col p-7 gap-5">
        {/* Title - always visible */}
        <h2
          className="text-base font-bold text-white text-center leading-snug
                     transition-colors duration-300 group-hover:text-amber-300"
        >
          {title}
        </h2>

        {/* Description - visible only when NOT hovered */}
        <AnimatePresence mode="wait">
          {!hovered && (
            <motion.p
              key="desc"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="text-sm text-gray-300 text-center leading-relaxed"
            >
              {des}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Features - visible only when hovered */}
        <AnimatePresence mode="wait">
          {hovered && (
            <motion.div
              key="features"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="flex flex-col gap-3"
            >
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.2 }}
                  className="flex items-center gap-2.5 text-sm text-amber-100/90"
                >
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-400/20 flex items-center justify-center">
                    <span className="text-amber-400 text-[10px] font-bold">
                      ✔
                    </span>
                  </span>
                  <span className="leading-tight">{feature}</span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
