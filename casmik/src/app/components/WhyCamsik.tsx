'use client';
import React from 'react';
import { 
  TrendingUp, 
  Zap, 
  Truck, 
  ShieldCheck, 
  FileCheck2, 
  EyeOff, 
  Smartphone, 
  Sparkles, 
  Scale, 
  Clock,
  RefreshCw,
  Award
} from 'lucide-react';

const reasons = [
  {
    id: 'why-price',
    icon: TrendingUp,
    title: 'Objective AI Valuation',
    desc: 'Our dynamic pricing engine factors in current cosmetic grade, battery cycles, hardware health, and market liquidity to give you up to 25% higher value than offline shops.',
    badge: 'Best Market Price',
    color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  },
  {
    id: 'why-payment',
    icon: Zap,
    title: 'Instant Bank Payout',
    desc: 'Receive funds directly into your bank account or UPI within 2 minutes of doorstep verification — strictly before handing over your device.',
    badge: 'Instant UPI/IMPS',
    color: 'bg-amber-50 text-amber-600 border-amber-200',
  },
  {
    id: 'why-pickup',
    icon: Truck,
    title: 'Free Doorstep Service in 200+ Cities',
    desc: 'Trained technicians visit your home, office, or studio across 200+ cities in India. Free doorstep pickup, refurbished delivery, and trade-in swaps.',
    badge: '200+ Cities',
    color: 'bg-blue-50 text-blue-600 border-blue-200',
  },
  {
    id: 'why-inspection',
    icon: Smartphone,
    title: 'Automated 45-Point Diagnostics',
    desc: 'Transparent digital hardware checks for OLED screens, camera sensors, battery health, and mechanical parts right in front of you without subjective bias.',
    badge: 'Zero Deduction Bias',
    color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
  },
  {
    id: 'why-data',
    icon: EyeOff,
    title: 'Certified DoD 5220.22-M Data Wipe',
    desc: 'Military-grade data purging on smartphones, MacBooks, laptops, and cameras ensuring 100% privacy protection of photos, personal accounts, and documents.',
    badge: '100% Privacy Secure',
    color: 'bg-purple-50 text-purple-600 border-purple-200',
  },
  {
    id: 'why-invoice',
    icon: FileCheck2,
    title: 'Legal Bill of Sale & Liability Indemnity',
    desc: 'Receive a legally binding purchase invoice and indemnity certificate relieving you of all future ownership liability once the device is handed over.',
    badge: 'Full Legal Indemnity',
    color: 'bg-teal-50 text-teal-600 border-teal-200',
  },
  {
    id: 'why-exchange',
    icon: RefreshCw,
    title: '1-Step Doorstep Exchange',
    desc: 'Trade any old phone, laptop, or camera for a modern flagship at your doorstep. Get an extra trade bonus up to ₹5,000 and pay only the difference.',
    badge: 'Extra ₹5,000 Bonus',
    color: 'bg-fuchsia-50 text-fuchsia-600 border-fuchsia-200',
  },
  {
    id: 'why-warranty',
    icon: Award,
    title: '6 to 12 Months Refurbished Warranty',
    desc: 'Every pre-owned certified device sold through Camsik comes with comprehensive warranty coverage, genuine parts verification, and 7-day easy replacement.',
    badge: 'Certified Warranty',
    color: 'bg-cyan-50 text-cyan-600 border-cyan-200',
  },
  {
    id: 'why-transparent',
    icon: Scale,
    title: '7-Day Price Lock & Zero Haggling',
    desc: 'Lock in your device valuation online for up to 7 days. Skip the spam calls, time-wasters, and stressful negotiations of open classifieds.',
    badge: '7-Day Price Lock',
    color: 'bg-rose-50 text-rose-600 border-rose-200',
  },
];

export default function WhyCamsik() {
  return (
    <section id="why-us" className="py-7 lg:py-10 bg-white relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Why 2.5 Lakh+ Customers Trust <span className="text-primary">Camsik</span>
          </h2>
          <p className="text-slate-600 mt-1 text-xs sm:text-sm">
            Safe, fast, and transparent tech trade-in with instant payouts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reasons.slice(0, 6).map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.id}
                className="flex items-start gap-3.5 p-4 rounded-2xl border border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-md transition-all"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${reason.color}`}>
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-bold text-slate-900 text-sm truncate">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-snug line-clamp-2">
                    {reason.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
