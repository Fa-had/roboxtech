"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Mail,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  Terminal,
} from "lucide-react";

const contactMethods = [
  {
    icon: <Mail className="w-5 h-5" />,
    title: "EMAIL",
    value: "connect@robxtech.io",
    desc: "Response within 2 hours",
    color: "text-cyan-400",
  },
  {
    icon: <MessageSquare className="w-5 h-5" />,
    title: "CHANNEL",
    value: "#robxtech-support",
    desc: "24/7 on encrypted channel",
    color: "text-green-400",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "LOCATION",
    value: "San Francisco, CA",
    desc: "HQ: Cyber District, Level 12",
    color: "text-amber-400",
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "HOURS",
    value: "24/7 OPERATIONAL",
    desc: "Automated responses always online",
    color: "text-cyan-400",
  },
];

export default function ContactPage() {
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
          <div className="absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 container mx-auto px-4">
          {/* Header */}
          <div className="max-w-4xl mx-auto text-center mb-16 pt-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded border border-cyan-500/20 bg-cyan-500/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-mono text-cyan-400 tracking-[0.2em]">
                  SYS.CONTACT // CHANNEL OPEN
                </span>
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold font-mono mb-6">
                <span className="text-gray-500">{"//"}</span>
                <span className="text-white"> GET IN </span>
                <span className="bg-gradient-to-r from-cyan-400 via-amber-400 to-green-400 bg-clip-text text-transparent">
                  TOUCH
                </span>
              </h1>
              <p className="text-gray-500 font-mono text-sm max-w-xl mx-auto leading-relaxed">
                /* Our communication channels are encrypted and monitored 24/7.
                Expect a response within 2 cycles. */
              </p>
            </motion.div>
          </div>

          {/* Contact methods */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
          >
            {contactMethods.map((method) => (
              <div
                key={method.title}
                className="group bg-[#0d0e12] border border-gray-800/60 hover:border-cyan-500/30 rounded-lg p-6 transition-all duration-500"
              >
                <div className={`${method.color} mb-4`}>{method.icon}</div>
                <h3 className="text-[10px] font-mono text-gray-500 tracking-widest mb-2">
                  {method.title}
                </h3>
                <p className="text-sm font-mono text-white mb-1">
                  {method.value}
                </p>
                <p className="text-[10px] font-mono text-gray-600">
                  {method.desc}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Form + Terminal */}
          <div ref={sectionRef} className="max-w-5xl mx-auto pb-20">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-[#0d0e12] border border-gray-800/60 rounded-lg p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono text-cyan-400">
                      TRANSMIT_MESSAGE
                    </span>
                  </div>

                  <form className="space-y-5">
                    <div>
                      <label className="block text-[10px] font-mono text-gray-500 tracking-widest mb-2">
                        IDENTIFIER
                      </label>
                      <input
                        type="text"
                        placeholder="your@id.io"
                        className="w-full px-4 py-3 text-xs font-mono bg-[#0a0b0e] border border-gray-800 rounded focus:outline-none focus:border-cyan-500/50 text-gray-300 placeholder-gray-700 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-500 tracking-widest mb-2">
                        SUBJECT
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., SUPPORT_REQUEST / PARTNERSHIP"
                        className="w-full px-4 py-3 text-xs font-mono bg-[#0a0b0e] border border-gray-800 rounded focus:outline-none focus:border-cyan-500/50 text-gray-300 placeholder-gray-700 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-500 tracking-widest mb-2">
                        MESSAGE_BODY
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Enter your message..."
                        className="w-full px-4 py-3 text-xs font-mono bg-[#0a0b0e] border border-gray-800 rounded focus:outline-none focus:border-cyan-500/50 text-gray-300 placeholder-gray-700 transition-colors resize-none"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full py-3 text-xs font-mono bg-gradient-to-r from-cyan-500/20 to-transparent border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/30 rounded transition-all duration-300 flex items-center justify-center gap-2 tracking-wider"
                    >
                      <Send className="w-3.5 h-3.5" />
                      TRANSMIT &gt;
                    </motion.button>
                  </form>
                </div>
              </motion.div>

              {/* Terminal / Status */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                <div className="bg-[#0d0e12] border border-gray-800/60 rounded-lg p-8 h-full">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-mono text-green-400">
                      SYSTEM_STATUS // ONLINE
                    </span>
                  </div>

                  <div className="space-y-4 font-mono">
                    {[
                      {
                        label: "API_STATUS",
                        value: "OPERATIONAL",
                        color: "text-green-400",
                      },
                      {
                        label: "RESPONSE_TIME",
                        value: "42ms AVG",
                        color: "text-cyan-400",
                      },
                      {
                        label: "ACTIVE_CHANNELS",
                        value: "4 / 4",
                        color: "text-amber-400",
                      },
                      {
                        label: "QUEUE_DEPTH",
                        value: "0 PENDING",
                        color: "text-green-400",
                      },
                      {
                        label: "UPTIME",
                        value: "99.98%",
                        color: "text-cyan-400",
                      },
                      {
                        label: "ENCRYPTION",
                        value: "AES-256",
                        color: "text-amber-400",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex justify-between items-center py-2 border-b border-gray-800/30"
                      >
                        <span className="text-[10px] text-gray-600 tracking-wider">
                          {item.label}
                        </span>
                        <span className={`text-[10px] ${item.color}`}>
                          {item.value}
                        </span>
                      </div>
                    ))}

                    {/* Live terminal feed */}
                    <div className="mt-6 pt-4 border-t border-gray-800/30">
                      <div className="text-[10px] text-gray-700 mb-3 tracking-wider">
                        LIVE_FEED
                      </div>
                      <div className="space-y-1.5">
                        {[
                          "> [OK] CHANNEL_ENCRYPTION_ESTABLISHED",
                          "> [OK] ROUTE_OPTIMIZED: LATENCY 12ms",
                          "> [IDLE] AWAITING_INPUT...",
                        ].map((line, i) => (
                          <p
                            key={i}
                            className="text-[10px] text-gray-600 font-mono"
                          >
                            {line}
                          </p>
                        ))}
                        <motion.p
                          className="text-[10px] text-cyan-500 font-mono"
                          animate={{ opacity: [0, 1, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          _ TRANSMIT_READY
                        </motion.p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
