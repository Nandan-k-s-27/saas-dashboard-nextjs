'use client';

import React from 'react';
import { Star } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      content:
        'SaaSify has transformed how our team works. The analytics are incredible and the interface is so intuitive. We saw a 40% increase in productivity within the first month.',
      author: 'Sarah Chen',
      role: 'CEO at TechFlow',
      avatar: 'SC',
      rating: 5,
    },
    {
      content:
        'The best investment we\'ve made for our startup. The real-time collaboration features have made remote work seamless. Customer support is also top-notch!',
      author: 'Michael Roberts',
      role: 'CTO at StartupXYZ',
      avatar: 'MR',
      rating: 5,
    },
    {
      content:
        'Finally, a SaaS platform that actually delivers on its promises. The API is well-documented and the integrations just work. Highly recommended!',
      author: 'Emily Davis',
      role: 'Lead Developer at DevCorp',
      avatar: 'ED',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#4F46E5]/10 text-[#818CF8] text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Loved by{' '}
            <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
              Thousands
            </span>
          </h2>
          <p className="text-lg text-gray-400">
            See what our customers have to say about their experience with SaaSify.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="bg-gray-800/30 rounded-2xl p-6 lg:p-8 border border-gray-700/50 hover:border-gray-600/50 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <p className="text-white font-medium">{testimonial.author}</p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
