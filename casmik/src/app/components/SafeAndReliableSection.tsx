'use client';
import React from 'react';
import { ShieldCheck, Lock, FileCheck2, Cpu, CheckCircle2, Award, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const safetyPillars = [
  {
    icon: Cpu,
    title: '45-Point Diagnostics',
    description: 'Calibrated hardware, battery & optical checks right at your doorstep.',
  },
  {
    icon: Zap,
    title: 'Instant Payout Guarantee',
    description: 'IMPS / UPI transfer verified in your account before device handover.',
  },
  {
    icon: Lock,
    title: 'Certified Data Wipe',
    description: 'DoD 5220.22-M sanitization for 100% privacy on every device.',
  },
  {
    icon: FileCheck2,
    title: 'Digital Bill & Indemnity',
    description: 'Instant GST purchase invoice and legal serial-number transfer.',
  },
];

export default function SafeAndReliableSection() {
  return (
    <section className="py-7 lg:py-10 bg-slate-50 border-y border-slate-200/80 relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white shadow-lg border border-slate-800">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Safe &amp; Reliable Guarantee
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white mb-2">
                100% Insured Doorstep Trade-In
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-4">
                No risky meetups with strangers—verified technicians, instant payment, and full transit protection.
              </p>

              <Link
                href="/sell-device-get-quote"
                className="inline-flex items-center justify-center w-full py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm transition-all"
              >
                <span>Trade Safely Now</span>
                <ArrowRight size={15} className="ml-2" />
              </Link>
            </div>
          </div>

          {/* Right Column: 4 Pillars */}
          <div className="lg:col-span-7">
            <div className="mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                4 Pillars of Camsik Protection
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {safetyPillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-sm flex items-start gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-900 shrink-0">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 mb-0.5">{pillar.title}</h3>
                      <p className="text-xs text-slate-600 leading-snug">{pillar.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
