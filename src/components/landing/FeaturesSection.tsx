'use client';

import React from 'react';
import {
  Zap,
  Shield,
  BarChart3,
  Users,
  Globe,
  Layers,
} from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description:
        'Experience blazing fast performance with our optimized infrastructure. Load times under 100ms guaranteed.',
      color: 'from-[#F59E0B] to-[#F97316]',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption and security protocols keep your data safe. SOC 2 Type II certified.',
      color: 'from-[#10B981] to-[#059669]',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description:
        'Gain deep insights with our AI-powered analytics. Track, measure, and optimize everything.',
      color: 'from-[#4F46E5] to-[#7C3AED]',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description:
        'Work together seamlessly with real-time collaboration features. Comments, mentions, and more.',
      color: 'from-[#EC4899] to-[#F43F5E]',
    },
    {
      icon: Globe,
      title: 'Global CDN',
      description:
        'Deliver content fast to users worldwide with our global edge network spanning 200+ locations.',
      color: 'from-[#06B6D4] to-[#0EA5E9]',
    },
    {
      icon: Layers,
      title: 'API First',
      description:
        'Build anything with our comprehensive API. RESTful endpoints with GraphQL support coming soon.',
      color: 'from-[#8B5CF6] to-[#A855F7]',
    },
  ];

  return (
    <section id="features" className="py-20 lg:py-32 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#4F46E5]/10 text-[#818CF8] text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
              Scale
            </span>
          </h2>
          <p className="text-lg text-gray-400">
            Powerful features designed to help your business grow. From analytics
            to security, we&apos;ve got you covered.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative bg-gray-800/30 hover:bg-gray-800/50 rounded-2xl p-6 lg:p-8 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300"
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} mb-5`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[#818CF8] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover gradient */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
