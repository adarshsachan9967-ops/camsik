'use client';
import React from 'react';
import Link from 'next/link';
import {
  Zap,
  ShieldCheck,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Smartphone,
  Laptop,
  Camera,
  Tablet,
  TrendingUp,
  Percent,
  Coins,
  Truck,
  Video,
  Film,
} from 'lucide-react';

export default function QuickActionHub() {
  const actions = [
    {
      badge: 'Instant Cash',
      badgeColor: 'bg-emerald-50 border-emerald-200/80 text-emerald-700',
      borderHover: 'hover:border-emerald-500/70',
      title: 'Sell Old Tech & Gear',
      desc: '60-second AI quote, free pickup & instant UPI payout.',
      bullets: ['Instant IMPS / UPI transfer', 'Certified DoD data wipe'],
      bulletColor: 'text-emerald-600',
      cta: 'Sell Devices Now',
      href: '/sell-device-get-quote',
      btnGradient: 'from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700',
      icon: Zap,
    },
    {
      badge: 'Up to 70% Off',
      badgeColor: 'bg-indigo-50 border-indigo-200/80 text-indigo-700',
      borderHover: 'hover:border-indigo-500/70',
      title: 'Buy Refurbished',
      desc: '45-point certified phones, laptops & cameras with warranty.',
      bullets: ['6–12 months warranty', '7-day replacement & EMI'],
      bulletColor: 'text-indigo-600',
      cta: 'Shop Store',
      href: '/buy-refurbished',
      btnGradient: 'from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700',
      icon: Sparkles,
    },
    {
      badge: 'Up to ₹5,000 Bonus',
      badgeColor: 'bg-purple-50 border-purple-200/80 text-purple-700',
      borderHover: 'hover:border-purple-500/70',
      title: 'Exchange & Upgrade',
      desc: '1-step doorstep swap towards any newer device.',
      bullets: ['Extra trade-in bonus', 'Zero-downtime doorstep swap'],
      bulletColor: 'text-purple-600',
      cta: 'Start Exchange',
      href: '/exchange-device',
      btnGradient: 'from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700',
      icon: ArrowLeftRight,
    },
    {
      badge: 'From ₹499/day',
      badgeColor: 'bg-rose-50 border-rose-200/80 text-rose-700',
      borderHover: 'hover:border-rose-500/70',
      title: 'Rent Pro Cameras',
      desc: 'Cinema bodies, mirrorless, lenses & gimbals delivered.',
      bullets: ['2 OEM batteries & card', 'Insured doorstep delivery'],
      bulletColor: 'text-rose-600',
      cta: 'Explore Rentals',
      href: '/rental-cameras',
      btnGradient: 'from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700',
      icon: Camera,
    },
  ];

  return (
    <section className="relative z-20 -mt-5 sm:-mt-7 mb-6 sm:mb-8 px-4 sm:px-6 lg:px-8 xl:px-10 max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className={`group rounded-2xl bg-white border border-slate-200/90 ${item.borderHover} p-5 shadow-md hover:shadow-xl transition-all duration-200 flex flex-col justify-between`}
            >
              <div>
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-black uppercase tracking-wider mb-3 ${item.badgeColor}`}>
                  <Icon size={11} />
                  {item.badge}
                </span>

                <h3 className="text-lg font-black text-slate-900 tracking-tight mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-snug mb-3">
                  {item.desc}
                </p>

                <div className="space-y-1.5 mb-4 pt-2.5 border-t border-slate-100 text-xs font-medium text-slate-700">
                  {item.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-1.5">
                      <CheckCircle2 size={13} className={`${item.bulletColor} shrink-0`} />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={item.href}
                className={`w-full py-2.5 px-4 rounded-xl bg-gradient-to-r ${item.btnGradient} text-white font-bold text-xs shadow-sm flex items-center justify-center gap-1.5 transition-all`}
              >
                <span>{item.cta}</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
