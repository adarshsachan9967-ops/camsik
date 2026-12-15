'use client';
import React, { useState } from 'react';
import {
  Smartphone,
  ClipboardCheck,
  Banknote,
  Calendar,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  ShoppingBag,
  Laptop,
  Camera,
  Zap,
} from 'lucide-react';
import Link from 'next/link';

const tabs = [
  { id: 'tab-sell', label: 'Sell Tech & Gear', icon: Zap },
  { id: 'tab-buy', label: 'Buy Certified Refurbished', icon: ShoppingBag },
  { id: 'tab-exchange', label: 'Exchange & Upgrade', icon: RefreshCw },
];

const flows: Record<
  string,
  {
    icon: React.ElementType;
    stepNumber: string;
    title: string;
    desc: string;
    highlight: string;
  }[]
> = {
  'tab-sell': [
    {
      icon: Smartphone,
      stepNumber: '01',
      title: 'Select Device & Get AI Quote',
      desc: 'Pick your Smartphone, MacBook, Windows Laptop, Tablet, DSLR, Mirrorless camera, or Lens model and answer quick condition questions.',
      highlight: 'Instant AI Quote in 60s',
    },
    {
      icon: Calendar,
      stepNumber: '02',
      title: 'Schedule Free Doorstep Pickup',
      desc: 'Choose your preferred date and time slot. Our certified technical evaluation specialist arrives at your home, office, or studio.',
      highlight: 'Available in 200+ Cities',
    },
    {
      icon: Banknote,
      stepNumber: '03',
      title: 'Get Instant Bank Payment',
      desc: 'Quick 15-minute diagnostic test and certified DoD data wipe. Payout transferred directly to your bank account or UPI on the spot before handover.',
      highlight: 'Zero Commission or Hidden Fees',
    },
  ],
  'tab-buy': [
    {
      icon: Laptop,
      stepNumber: '01',
      title: 'Browse 45-Point Certified Tech',
      desc: 'Explore pre-owned iPhones, Samsung Galaxy, MacBooks, iPads, DSLRs, and pro lenses tested through rigorous hardware and optical inspections.',
      highlight: '100% Genuine Certified',
    },
    {
      icon: ShieldCheck,
      stepNumber: '02',
      title: 'Select Condition Grade & Warranty',
      desc: 'Choose between Superb, Good, and Fair grades with transparent inspection reports, verified battery health, and 6 to 12 months warranty.',
      highlight: 'Up to 12-Month Warranty',
    },
    {
      icon: Banknote,
      stepNumber: '03',
      title: 'Insured Delivery & 7-Day Trial',
      desc: 'Enjoy secure checkout with zero-cost EMI options. Receive fast, insured doorstep delivery backed by our 7-day hassle-free replacement policy.',
      highlight: '100% Transit Insured',
    },
  ],
  'tab-exchange': [
    {
      icon: Smartphone,
      stepNumber: '01',
      title: 'Evaluate Existing Gadget',
      desc: 'Provide details of your old phone, laptop, or camera to calculate guaranteed trade-in credit plus our exclusive exchange bonus.',
      highlight: 'Extra ₹5,000 Exchange Bonus',
    },
    {
      icon: ClipboardCheck,
      stepNumber: '02',
      title: 'Pick Your Upgraded Model',
      desc: 'Browse our flagship smartphones, M-series MacBooks, iPads, or mirrorless bodies to replace your aging tech with zero stress.',
      highlight: 'Wide Selection in Stock',
    },
    {
      icon: RefreshCw,
      stepNumber: '03',
      title: '1-Step Doorstep Swap',
      desc: 'Our technician brings your upgraded device, verifies your old gear at your doorstep, and you pay only the remaining balance (or get cash back!).',
      highlight: 'Same-Day Swap Experience',
    },
  ],
};

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState('tab-sell');
  const steps = flows[activeTab] || flows['tab-sell'];

  return (
    <section id="how-it-works" className="py-7 lg:py-10 bg-gradient-to-b from-white via-slate-50 to-white relative">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="text-center max-w-2xl mx-auto mb-5">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            How <span className="bg-gradient-to-r from-emerald-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Camsik</span> Works
          </h2>
          <p className="text-slate-600 mt-1 text-xs sm:text-sm">
            Sell for instant cash, buy certified refurbished, or swap at your doorstep in 3 simple steps.
          </p>
        </div>

        {/* Tab Buttons (Sell / Buy / Exchange) */}
        <div className="flex items-center justify-center gap-2 mb-6 flex-wrap">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? tab.id === 'tab-sell'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : tab.id === 'tab-buy'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-purple-600 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={`${activeTab}-${step.stepNumber}`}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm relative flex flex-col justify-between group"
              >
                <div className="absolute top-4 right-4 text-2xl font-black text-slate-100 select-none">
                  {step.stepNumber}
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 ${
                        activeTab === 'tab-sell'
                          ? 'bg-gradient-to-br from-emerald-500 to-teal-600'
                          : activeTab === 'tab-buy'
                          ? 'bg-gradient-to-br from-indigo-500 to-blue-600'
                          : 'bg-gradient-to-br from-purple-500 to-fuchsia-600'
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        activeTab === 'tab-sell'
                          ? 'text-emerald-700 bg-emerald-50'
                          : activeTab === 'tab-buy'
                          ? 'text-indigo-700 bg-indigo-50'
                          : 'text-purple-700 bg-purple-50'
                      }`}
                    >
                      {step.highlight}
                    </span>
                  </div>

                  <h3 className="font-black text-base text-slate-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-snug line-clamp-2">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Action Button */}
        <div className="mt-6 text-center">
          {activeTab === 'tab-sell' && (
            <Link
              href="/sell-device-get-quote"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              <Smartphone size={15} />
              Check Resale Value Now &rarr;
            </Link>
          )}
          {activeTab === 'tab-buy' && (
            <Link
              href="/buy-refurbished"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              <ShoppingBag size={15} />
              Browse Refurbished Store &rarr;
            </Link>
          )}
          {activeTab === 'tab-exchange' && (
            <Link
              href="/exchange-device"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              <RefreshCw size={15} />
              Calculate Exchange Value &rarr;
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}