"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Cpu, Shield, Radio, Gauge } from "lucide-react";

const timeline = [
  {
    year: "2019",
    event: "FOUNDATION",
    desc: "RoboXTech established with a vision to redefine human-tech interaction through cybernetic innovation.",
  },
  {
    year: "2021",
    event: "QUANTUM_LEAP",
    desc: "First neural-integrated processor prototype achieving 3.2GHz with 16 parallel cores.",
  },
  {
    year: "2023",
    event: "MARKET_ENTRY",
    desc: "Launched flagship product line. Achieved 10K+ active users within first quarter.",
  },
  {
    year: "2025",
    event: "GLOBAL_EXPAND",
    desc: "Expanded to 12 countries. Opened R&D labs in Silicon Valley, Tokyo, and Berlin.",
  },
  {
    year: "2026",
    event: "NEXT_FRONTIER",
    desc: "Holo-display technology unveiled. Quantum mesh networking deployed.",
  },
];

const values = [
  {
    icon: <Cpu className="w-5 h-5" />,
    title: "INNOVATION",
    desc: "Pushing boundaries of what wearable technology can achieve.",
    color: "text-cyan-400",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "SECURITY",
    desc: "256-bit encryption and zero-trust architecture by default.",
    color: "text-green-400",
  },
  {
    icon: <Radio className="w-5 h-5" />,
    title: "CONNECTIVITY",
    desc: "Seamless integration across all devices and platforms.",
    color: "text-amber-400",
  },
  {
    icon: <Gauge className="w-5 h-5" />,
    title: "PERFORMANCE",
    desc: "Optimized for speed, efficiency, and reliability.",
    color: "text-cyan-400",
  },
];

export default function AboutPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-white">
      <Navbar />
      <main className="relative pt-24">
        {/* Background */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,240,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4">
          {/* Hero section */}
          <div className="max-w-4xl mx-auto text-center mb-20 pt-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded border border-cyan-500/20 bg-cyan-500/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                <span className="text-[10px] font-mono text-cyan-400 tracking-[0.2em]">
                  SYS.ABOUT // v2.4
                </span>
              </div>
              <h1 className="text-2xl sm:text-5xl md:text-7xl font-bold font-mono mb-6">
                <span className="text-gray-500">&lt;</span>
                <span className="text-white"> ABOUT </span>
                <span className="bg-gradient-to-r from-cyan-400 via-amber-400 to-green-400 bg-clip-text text-transparent">
                  ROBOXTECH
                </span>
                <span className="text-gray-500"> /&gt;</span>
              </h1>
              <p className="text-gray-500 font-mono text-sm max-w-2xl mx-auto leading-relaxed">
                /* We engineer the future of wearable technology. From neural
                processors to holographic displays, every product is built at
                the intersection of cutting-edge hardware and intelligent
                software. */
              </p>
            </motion.div>
          </div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
          >
            {[
              {
                value: "50K+",
                label: "DEVICES_SHIPPED",
                color: "text-cyan-400",
              },
              { value: "12", label: "COUNTRIES", color: "text-amber-400" },
              { value: "99.9%", label: "UPTIME", color: "text-green-400" },
              { value: "4.9", label: "AVG_RATING", color: "text-cyan-400" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[#0d0e12] border border-gray-800/60 rounded-lg p-6 text-center group hover:border-cyan-500/30 transition-all duration-500"
              >
                <div
                  className={`text-3xl md:text-4xl font-bold font-mono ${stat.color} mb-2`}
                >
                  {stat.value}
                </div>
                <div className="text-[10px] font-mono text-gray-600 tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Timeline */}
          <div ref={sectionRef} className="max-w-3xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-amber-500/20 bg-amber-500/5 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span className="text-[10px] font-mono text-amber-400 tracking-[0.2em]">
                  TIMELINE
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-mono">
                <span className="text-gray-500">[</span>
                <span className="text-white"> EVOLUTION </span>
                <span className="text-amber-400">LOG</span>
                <span className="text-gray-500"> ]</span>
              </h2>
            </motion.div>

            <div className="space-y-6">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="relative pl-8 border-l border-gray-800 group hover:border-cyan-500/40 transition-colors duration-300"
                >
                  <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-[#0a0b0e] border-2 border-gray-700 group-hover:border-cyan-500 transition-colors duration-300" />
                  <div className="mb-1 flex items-center gap-3">
                    <span className="text-[10px] font-mono text-cyan-500">
                      {item.year}
                    </span>
                    <span className="text-xs font-mono text-gray-500">//</span>
                    <span className="text-xs font-mono text-amber-400 tracking-wider">
                      {item.event}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 font-mono leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="max-w-5xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-green-500/20 bg-green-500/5 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-[10px] font-mono text-green-400 tracking-[0.2em]">
                  CORE_VALUES
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-mono">
                <span className="text-gray-500">{"{"}</span>
                <span className="text-white"> PRINCIPLES </span>
                <span className="text-green-400">SYSTEM</span>
                <span className="text-gray-500">{"}"}</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="group bg-[#0d0e12] border border-gray-800/60 hover:border-cyan-500/30 rounded-lg p-6 transition-all duration-500"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2.5 rounded border border-gray-800 group-hover:border-current ${value.color} transition-colors`}
                    >
                      {value.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-mono text-white mb-1">
                        {value.title}
                      </h3>
                      <p className="text-xs text-gray-500 font-mono leading-relaxed">
                        {value.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
