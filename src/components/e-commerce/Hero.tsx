"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const terminalLines = [
  "> INITIALIZING_CORE_SYSTEMS... OK",
  "> NEURAL_INTERFACE: CONNECTED",
  "> QUANTUM_PROCESSOR: 3.2GHz | 16 CORES",
  "> HOLO_DISPLAY: CALIBRATED",
  "> Ready.",
];

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-24"
    >
      {/* Background layer: Deep tech grid */}
      <div className="absolute inset-0 z-0">
        {/* Main grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 240, 255, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 240, 255, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Secondary grid offset */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 106, 0, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 106, 0, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px",
            backgroundPosition: "10px 10px",
          }}
        />
        {/* Gradient edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0a0b0e] to-transparent z-[1]" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0a0b0e] to-transparent z-[1]" />
      </div>

      {/* Midground: Animated circuit lines */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[20%] left-0 right-0 h-[1px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #00f0ff 50%, transparent 100%)",
            opacity: 0.3,
          }}
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-[40%] left-0 right-0 h-[1px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #ff6a00 50%, transparent 100%)",
            opacity: 0.2,
          }}
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-[65%] left-0 right-0 h-[1px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #00ff41 50%, transparent 100%)",
            opacity: 0.15,
          }}
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Foreground: Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left: Terminal-like content */}
          <div className="flex-1">
            {/* Terminal intro */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
              className="mb-8 font-mono"
            >
              <div className="inline-block border border-cyan-500/30 bg-cyan-500/5 rounded px-4 py-3 mb-6 backdrop-blur-sm">
                {terminalLines.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                    className={`text-xs md:text-sm ${
                      line.startsWith(">") ? "text-green-400" : "text-cyan-400"
                    }`}
                  >
                    <span className="text-gray-600">$ </span>
                    {line}
                  </motion.p>
                ))}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: [0, 1, 0, 1] } : {}}
                  transition={{
                    delay: 0.9,
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                  className="text-cyan-400 text-xs mt-2"
                >
                  <span className="text-gray-600">$ </span>SYSTEM_READY. WELCOME
                  TO ROBOXTECH.
                </motion.p>
              </div>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight mb-6"
            >
              <span
                className="font-mono text-3xl md:text-4xl text-cyan-400 block mb-2 tracking-widest"
                style={{ animation: "flicker 4s infinite" }}
              >
                [SYS.SHOP]
              </span>
              <span className="text-white">PREMIUM</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-amber-400 to-green-400 bg-clip-text text-transparent">
                TECH_CORE
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-base md:text-lg text-gray-400 max-w-xl mb-8 font-mono leading-relaxed"
            >
              <span className="text-cyan-500">&lt;</span>
              &nbsp;High-quality electronics and accessories — engineered for
              those who demand the best.&nbsp;
              <span className="text-cyan-500">/&gt;</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Link href="/products">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-amber-500 rounded-lg blur-md opacity-40 group-hover:opacity-70 transition-opacity duration-300" />
                  <button className="relative px-8 py-4 bg-[#0a0b0e] border border-cyan-500/50 rounded-lg font-mono text-sm text-cyan-400 hover:text-white transition-colors duration-300 flex items-center gap-3 overflow-hidden">
                    <span className="relative z-10 flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      INITIATE_ORDER
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </button>
                </motion.div>
              </Link>

              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-4 border border-gray-700 hover:border-amber-500/50 rounded-lg font-mono text-sm text-gray-400 hover:text-amber-400 transition-all duration-300 flex items-center gap-3 bg-[#0a0b0e]/50 backdrop-blur-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  SYS.INFO
                </motion.button>
              </Link>
            </motion.div>

            {/* Data stream stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap gap-6 md:gap-10"
            >
              {[
                {
                  value: "10K+",
                  label: "ACTIVE_USERS",
                  color: "text-cyan-400",
                },
                {
                  value: "500+",
                  label: "PRODUCT_LINES",
                  color: "text-amber-400",
                },
                { value: "99%", label: "UPTIME", color: "text-green-400" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <motion.div
                    className={`text-3xl md:text-4xl font-bold font-mono ${stat.color}`}
                    animate={{
                      textShadow: [
                        `0 0 5px currentColor`,
                        `0 0 15px currentColor`,
                        `0 0 5px currentColor`,
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-[10px] text-gray-600 font-mono mt-1 tracking-widest">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Holographic product display */}
          <div className="flex-1 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative"
            >
              {/* Holographic frame */}
              <div className="relative w-[340px] md:w-[420px]">
                {/* Corner brackets */}
                <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-cyan-500/60" />
                <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-cyan-500/60" />
                <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-cyan-500/60" />
                <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-cyan-500/60" />

                {/* Frame label */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-[10px] text-cyan-500/60 font-mono tracking-[0.3em] whitespace-nowrap">
                  HOLO_PREVIEW v2.0
                </div>

                {/* Product image with effects */}
                <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-cyan-500/10 to-amber-500/5 border border-cyan-500/20">
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      background:
                        "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,240,255,0.1) 3px, rgba(0,240,255,0.1) 6px)",
                    }}
                  />

                  <motion.img
                    src="images/monitor.jpg"
                    alt="Featured Product"
                    className="w-full relative z-[1]"
                    animate={{
                      filter: [
                        "brightness(1) contrast(1.1)",
                        "brightness(1.1) contrast(1.2)",
                        "brightness(1) contrast(1.1)",
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />

                  {/* Holographic grid overlay */}
                  <div
                    className="absolute inset-0 z-[2] pointer-events-none"
                    style={{
                      background: `
                        linear-gradient(rgba(0,240,255,0.05) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0,240,255,0.05) 1px, transparent 1px)
                      `,
                      backgroundSize: "30px 30px",
                    }}
                  />

                  {/* Bottom scan line */}
                  <motion.div
                    className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-[3]"
                    animate={{ top: ["0%", "100%"] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </div>

                {/* Floating data badges */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute z-[2] -right-16 top-8 bg-[#0a0b0e]/90 border border-green-500/30 rounded px-3 py-2 backdrop-blur-sm"
                >
                  <div className="text-[10px] font-mono text-green-400">
                    ONLINE
                  </div>
                  <div className="text-xs font-mono text-green-500">
                    LATENCY: 2ms
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [5, -5, 5] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute -left-16 bottom-12 bg-[#0a0b0e]/90 border border-amber-500/30 rounded px-3 py-2 backdrop-blur-sm"
                >
                  <div className="text-[10px] font-mono text-amber-400">
                    SIGNAL
                  </div>
                  <div className="text-xs font-mono text-amber-500">STRONG</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
