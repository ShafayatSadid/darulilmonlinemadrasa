// components/home/CTASection.jsx
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";
import { Button } from "@heroui/react";

export default function CTASection() {
  return (
    <section className="w-full bg-surface py-16 md:py-24 relative overflow-hidden">
      
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-gradient-to-br from-primary to-primary-deep rounded-3xl p-8 md:p-14 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Pattern Overlay (Optional) */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              আজই শুরু করুন আপনার <br className="hidden md:block" />
              <span className="text-secondary">কুরআন শিক্ষার</span> যাত্রা
            </h2>
            
            <p className="text-white/80 text-base md:text-lg mb-8 max-w-2xl mx-auto">
              কোনো ঝামেলা ছাড়াই ঘরে বসে অভিজ্ঞ শিক্ষকদের সাথে ফ্রি ট্রায়াল ক্লাস করে দেখুন। আপনার সন্তানের জন্য সেরা শিক্ষক খুঁজে নিন আজই।
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Primary CTA */}
              <Link href="/free-trial" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-secondary hover:bg-secondary/90 text-white font-bold px-8 py-4 rounded-full text-lg shadow-lg transition-transform duration-200 hover:scale-105">
                  ফ্রি ট্রায়াল ক্লাস বুক করুন
                </Button>
              </Link>

              {/* Secondary CTA (WhatsApp) */}
              <a 
                href="https://wa.me/8801616204627" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold px-8 py-4 rounded-full text-lg backdrop-blur-sm transition-all duration-200"
              >
                <FaWhatsapp className="w-5 h-5 text-green-400" />
                হোয়াটসঅ্যাপে কথা বলুন
              </a>
            </div>

            {/* Trust Indicator */}
            <p className="mt-6 text-sm text-white/60 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              ১০০% ফ্রি ট্রায়াল | কোনো অগ্রিম পেমেন্ট নেই
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}