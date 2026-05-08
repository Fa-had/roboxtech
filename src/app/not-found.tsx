"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0b0e] text-white">
      <Navbar />
      <main className="relative pt-24">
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
          <div className="max-w-4xl mx-auto text-center pt-32 pb-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded border border-red-500/20 bg-red-500/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] font-mono text-red-400 tracking-[0.2em]">
                  SYS.ERROR // 404
                </span>
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold font-mono mb-6">
                <span className="text-gray-500">&lt;</span>
                <span className="text-white"> 404 </span>
                <span className="bg-gradient-to-r from-red-400 via-orange-400 to-amber-400 bg-clip-text text-transparent">
                  LOST
                </span>
                <span className="text-gray-500"> /&gt;</span>
              </h1>
              <p className="text-gray-500 font-mono text-sm max-w-xl mx-auto leading-relaxed mb-8">
                /* The requested resource could not be located on this server.
                The link may be broken, the page may have been moved, or you may
                not have clearance. */
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-3 px-6 py-3 text-sm font-mono border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-all duration-300 tracking-wider group"
              >
                <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
                  &larr;
                </span>
                RETURN_TO_HOME
              </Link>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
