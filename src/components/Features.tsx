import React from 'react';
import { Truck, Shield, HeadphonesIcon, RotateCcw, Award, Zap } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Truck,
      title: 'Lightning Fast Delivery',
      description: 'Free express shipping on orders over 150 RS. Get your gear in 24-48 hours.',
    },
    {
      icon: Award,
      title: 'Pro-Grade Quality',
      description: 'Equipment trusted by professional athletes and Olympic champions.',
    },
    {
      icon: HeadphonesIcon,
      title: 'Expert Support',
      description: 'Get advice from certified trainers and sports specialists 24/7.',
    },
    {
      icon: Zap,
      title: 'Performance Guarantee',
      description: '60-day performance guarantee or your money back, no questions asked.',
    },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center group hover:transform hover:scale-110 transition-all duration-300 cursor-pointer"
            >
              <div className="bg-gradient-to-br from-white to-gray-50 w-16 h-16 mx-auto rounded-full flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all mb-4 border-2 border-transparent group-hover:border-athletic-200">
                <feature.icon className="h-8 w-8 text-athletic-600 group-hover:text-energy-500 transition-colors transform group-hover:scale-110" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;