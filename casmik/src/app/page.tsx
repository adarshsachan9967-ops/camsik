import React from 'react';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import HeroBannerCarousel from '@/app/components/HeroBannerCarousel';
import QuickActionHub from '@/app/components/QuickActionHub';
import CameraCategoryBar from '@/app/components/CameraCategoryBar';
import HowItWorks from '@/app/components/HowItWorks';

export default function CustomerHomePage() {
  return (
    <main className="min-h-screen bg-background flex flex-col overflow-x-hidden w-full max-w-full">
      <CustomerHeader />

      {/* 1. Hero Banner Carousel with Search */}
      <HeroBannerCarousel />

      {/* 2. Quick Action Hub: Sell, Buy, Exchange & Rent */}
      <QuickActionHub />

      {/* 3. Device Categories */}
      <CameraCategoryBar />

      {/* 4. Simple 3-Step Process */}
      <HowItWorks />

      <CustomerFooter />
    </main>
  );
}