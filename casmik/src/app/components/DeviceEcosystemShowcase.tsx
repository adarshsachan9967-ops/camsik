'use client';
import React from 'react';
import Link from 'next/link';
import {
  Smartphone,
  Laptop,
  Camera,
  Tablet,
  ArrowRight,
  Sparkles,
  Zap,
  ShoppingBag,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

const pillars = [
  {
    id: 'eco-phone',
    icon: Smartphone,
    category: 'Smartphones & Flagships',
    headline: 'iPhones, Galaxy & Pixels',
    description: 'Sell your iPhone 16/15 Pro, Samsung S24, or Pixel for top cash, or buy certified pre-owned with 12M warranty.',
    brands: ['Apple iPhone', 'Samsung Galaxy', 'Google Pixel', 'OnePlus'],
    sellUrl: '/sell-device-get-quote?cat=cat-smartphone',
    buyUrl: '/buy-refurbished',
    exchangeUrl: '/exchange-device',
    color: 'from-blue-600 to-indigo-700',
    borderGlow: 'hover:border-blue-400',
    tag: '⚡ 60s AI Quote',
  },
  {
    id: 'eco-laptop',
    icon: Laptop,
    category: 'Laptops & MacBooks',
    headline: 'MacBook M-Series, Dell & HP',
    description: 'Enterprise DoD 5220.22-M certified data wipe on all SSDs. Fair evaluation for MacBook Air/Pro, Dell XPS & ThinkPads.',
    brands: ['MacBook Pro / Air', 'Dell XPS', 'Lenovo ThinkPad', 'HP Spectre'],
    sellUrl: '/sell-device-get-quote?cat=cat-laptop',
    buyUrl: '/buy-refurbished',
    exchangeUrl: '/exchange-device',
    color: 'from-violet-600 to-purple-700',
    borderGlow: 'hover:border-purple-400',
    tag: '🛡️ Certified Data Wipe',
  },
  {
    id: 'eco-camera',
    icon: Camera,
    category: 'DSLR & Mirrorless Optics',
    headline: 'Sony, Canon, Nikon & Lenses',
    description: 'Specialized laser sensor testing, exact shutter count readout, and optical fungus check with doorstep cash.',
    brands: ['Sony Alpha', 'Canon EOS R', 'Nikon Z-Mount', 'Sigma & GM Lenses'],
    sellUrl: '/sell-device-get-quote?cat=cat-dslr',
    buyUrl: '/buy-refurbished',
    exchangeUrl: '/exchange-device',
    color: 'from-emerald-600 to-teal-700',
    borderGlow: 'hover:border-emerald-400',
    tag: '🔬 Digital Shutter Check',
  },
  {
    id: 'eco-tablet',
    icon: Tablet,
    category: 'Tablets & iPads',
    headline: 'iPad Pro, Air & Galaxy Tabs',
    description: 'Upgrade your digital studio or liquidate unused tablets. Doorstep screen diagnostics and instant IMPS payment.',
    brands: ['iPad Pro M4', 'iPad Air', 'Galaxy Tab S9', 'Drawing Tablets'],
    sellUrl: '/sell-device-get-quote?cat=cat-tablet',
    buyUrl: '/buy-refurbished',
    exchangeUrl: '/exchange-device',
    color: 'from-amber-600 to-orange-700',
    borderGlow: 'hover:border-amber-400',
    tag: '✨ Battery & Screen QA',
  },
];

export default function DeviceEcosystemShowcase() {
  return (
    <section className="py-7 lg:py-10 bg-white border-b border-slate-100 relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            One Platform to <span className="bg-gradient-to-r from-emerald-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Sell, Buy &amp; Exchange</span>
          </h2>
          <p className="text-slate-600 mt-1 text-xs sm:text-sm">
            Smartphones, laptops, cameras, and tablets with instant quotes and warranty.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group ${item.borderGlow}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center`}>
                      <Icon size={20} />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-slate-900 mb-1">
                    {item.headline}
                  </h3>
                  <p className="text-xs text-slate-600 leading-snug line-clamp-2 mb-3">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-100 grid grid-cols-3 gap-1.5 text-center">
                  <Link href={item.sellUrl} className="py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-[11px] font-bold transition-colors">
                    Sell
                  </Link>
                  <Link href={item.buyUrl} className="py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-[11px] font-bold transition-colors">
                    Buy
                  </Link>
                  <Link href={item.exchangeUrl} className="py-1.5 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 text-[11px] font-bold transition-colors">
                    Swap
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
