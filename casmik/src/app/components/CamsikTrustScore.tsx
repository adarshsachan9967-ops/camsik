'use client';
import React from 'react';
import { IndianRupee, Smartphone, MapPin, Star, ShieldCheck, Award, Laptop, Camera, RefreshCw } from 'lucide-react';

const stats = [
  {
    id: 'stat-cash',
    icon: IndianRupee,
    value: '₹18,400+ Cr',
    label: 'Total Cash Disbursed',
    subtext: 'Direct instant bank & UPI payouts to sellers',
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    id: 'stat-devices',
    icon: Smartphone,
    value: '3,40,000+',
    label: 'Devices Handled',
    subtext: 'Smartphones, MacBooks, DSLRs, iPads & lenses',
    color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    id: 'stat-cities',
    icon: MapPin,
    value: '200+',
    label: 'Cities Across India',
    subtext: 'Free doorstep pickup, delivery & trade swap',
    color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    id: 'stat-rating',
    icon: Star,
    value: '4.9 / 5.0',
    label: 'Customer Trust Rating',
    subtext: 'Based on 68,000+ verified customer reviews',
    color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
];

export default function CamsikTrustScore() {
  return (
    <section className="py-6 lg:py-8 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Trusted by 2.5+ Lakh Creators &amp; Tech Users
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Instant payout • 45-point testing • Certified DoD data wipe
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 text-xs font-bold text-emerald-400">
            <Award size={18} className="text-amber-400" />
            <span>ISO 9001:2015 Certified</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4 hover:border-slate-600 transition-all"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${item.color}`}>
                    <Icon size={17} />
                  </div>
                  <p className="text-xl sm:text-2xl font-black tracking-tight text-white">
                    {item.value}
                  </p>
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-200">{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
