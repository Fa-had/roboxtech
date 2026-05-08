"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/e-commerce/Hero";
import { Features } from "@/components/e-commerce/Features";
import { FeaturedProducts } from "@/components/e-commerce/FeaturedProducts";
import { products } from "@/lib/productData.json";

function CircuitBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Main grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Diagonal circuit traces */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.02]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="circuit"
            x="0"
            y="0"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M10 10 L30 10 L30 30 L50 30"
              stroke="#00f0ff"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M70 50 L70 70 L90 70"
              stroke="#00f0ff"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M40 80 L60 80 L60 60"
              stroke="#00f0ff"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="30" cy="30" r="2" fill="#00f0ff" />
            <circle cx="70" cy="70" r="2" fill="#00f0ff" />
            <circle cx="50" cy="30" r="1.5" fill="#00f0ff" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />
      </svg>

      {/* Scanline overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 240, 255, 0.3) 2px, rgba(0, 240, 255, 0.3) 4px)",
          backgroundSize: "100% 4px",
          animation: "scanline 8s linear infinite",
        }}
      />

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px] animate-pulse" />
      <div
        className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] animate-pulse"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="absolute top-3/4 left-1/2 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-[100px] animate-pulse"
        style={{ animationDelay: "5s" }}
      />
    </div>
  );
}

export default function Homepage() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const circuitOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.6, 0.3, 0.1],
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen bg-[#0a0b0e] text-white overflow-x-hidden font-sans"
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 via-amber-500 to-green-500 origin-left z-[100]"
        style={{ scaleX: scaleY }}
      />

      {/* Layered Background */}
      <motion.div
        className="fixed inset-0 z-0"
        style={{ y: bgY, opacity: circuitOpacity }}
      >
        <CircuitBackground />
      </motion.div>

      {/* Foreground Content */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <FeaturedProducts products={products} />
        </main>
        <Footer />
      </div>

      {/* Global keyframes */}
      <style jsx global>{`
        @keyframes scanline {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(100vh);
          }
        }
        @keyframes flicker {
          0%,
          100% {
            opacity: 1;
          }
          92% {
            opacity: 1;
          }
          93% {
            opacity: 0.8;
          }
          94% {
            opacity: 1;
          }
          96% {
            opacity: 0.9;
          }
          97% {
            opacity: 1;
          }
        }
        @keyframes pulse-glow {
          0%,
          100% {
            box-shadow:
              0 0 5px rgba(0, 240, 255, 0.3),
              0 0 20px rgba(0, 240, 255, 0.1);
          }
          50% {
            box-shadow:
              0 0 10px rgba(0, 240, 255, 0.5),
              0 0 40px rgba(0, 240, 255, 0.2);
          }
        }
        @keyframes data-stream {
          0% {
            background-position: 0% 0%;
          }
          100% {
            background-position: 200% 0%;
          }
        }
        ::selection {
          background: rgba(0, 240, 255, 0.3);
          color: #00f0ff;
        }
      `}</style>
    </motion.div>
  );
}
