'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import Button from '@/components/ui/Button';

const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[#0B0F19]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-[#4F46E5]/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-20 left-1/4 w-[400px] h-[400px] bg-[#7C3AED]/10 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-[300px] h-[300px] bg-[#06B6D4]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4F46E5]/10 border border-[#4F46E5]/20 mb-8">
            <span className="w-2 h-2 bg-[#4F46E5] rounded-full animate-pulse" />
            <span className="text-sm text-[#818CF8] font-medium">
              New: AI-Powered Analytics Dashboard
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
            Build Better Products{' '}
            <span className="bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
              Faster Than Ever
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            The all-in-one platform that helps teams collaborate, track progress,
            and deliver exceptional results. Start building today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/signup">
              <Button
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" />}
                className="w-full sm:w-auto px-8"
              >
                Start Free Trial
              </Button>
            </Link>
            <button className="inline-flex items-center gap-2 px-6 py-3 text-gray-300 hover:text-white transition-colors font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded-lg">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <Play className="w-4 h-4 ml-0.5" />
              </div>
              Watch Demo
            </button>
          </div>

          {/* Hero Image/Dashboard Preview */}
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#4F46E5]/20 via-[#7C3AED]/20 to-[#06B6D4]/20 rounded-2xl blur-2xl" />
            
            {/* Dashboard Preview */}
            <div className="relative bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-xl border border-gray-700/50 p-1 backdrop-blur-sm">
              <div className="bg-[#0B0F19] rounded-lg overflow-hidden">
                {/* Browser Chrome */}
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-800/50 border-b border-gray-700/50">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="w-full max-w-md mx-auto h-6 bg-gray-700/50 rounded-md" />
                  </div>
                </div>
                
                {/* Dashboard Content */}
                <div className="p-6 space-y-4">
                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: 'Total Revenue', value: '$45,231', change: '+20.1%' },
                      { label: 'Active Users', value: '2,350', change: '+15.3%' },
                      { label: 'Conversion', value: '12.5%', change: '+4.7%' },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/30"
                      >
                        <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                        <p className="text-xl font-bold text-white">{stat.value}</p>
                        <span className="text-xs text-green-400">{stat.change}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Chart Placeholder */}
                  <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/30 h-48">
                    <div className="flex items-end justify-between h-full gap-2 pt-8">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((height, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-[#4F46E5] to-[#7C3AED] rounded-t-sm opacity-80"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
