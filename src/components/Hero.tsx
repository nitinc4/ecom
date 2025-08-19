import React from 'react';
import { ArrowRight, Star, Zap, Trophy, Target } from 'lucide-react';

interface HeroProps {
  onNavigateToProducts: () => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigateToProducts }) => {
  return (
    <div className="relative bg-gradient-to-br from-athletic-50 via-gray-50 to-victory-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-energy-200 rounded-full opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-victory-200 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-athletic-200 rounded-full opacity-25 animate-pulse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left relative z-10">
            <div className="flex items-center justify-center lg:justify-start space-x-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
              <span className="text-sm text-gray-600 ml-2">4.9/5 from 10,000+ athletes</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Unleash Your
              <span className="text-athletic-900 block bg-gradient-to-r from-athletic-600 to-energy-500 bg-clip-text text-transparent">Athletic Potential</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-lg">
              Premium sports gear and athletic equipment designed for champions. 
              Performance you can trust, results you'll achieve.
            </p>
            
            <div className="flex items-center justify-center lg:justify-start space-x-6 mb-8">
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-energy-500" />
                <span className="text-sm font-medium text-gray-700">High Performance</span>
              </div>
              <div className="flex items-center space-x-2">
                <Trophy className="h-5 w-5 text-victory-500" />
                <span className="text-sm font-medium text-gray-700">Pro Quality</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="h-5 w-5 text-athletic-500" />
                <span className="text-sm font-medium text-gray-700">Precision Fit</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={onNavigateToProducts}
                className="bg-gradient-to-r from-athletic-600 to-athletic-700 text-white px-8 py-4 rounded-lg font-semibold hover:from-athletic-700 hover:to-athletic-800 transition-all transform hover:scale-105 flex items-center justify-center space-x-2 group shadow-lg"
              >
                <span>Shop All Products</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
             
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-athletic-100 to-energy-100 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img
                src="https://images.pexels.com/photos/2294361/pexels-photo-2294361.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Athletic Performance Gear"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-r from-energy-500 to-energy-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transform rotate-12 animate-bounce-in">
              🔥 New Gear
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white px-6 py-4 rounded-2xl shadow-xl border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-victory-100 rounded-full flex items-center justify-center">
                  <span className="text-victory-600 font-bold text-lg">⚡</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Fast Delivery</p>
                  <p className="text-sm text-gray-600">Get gear in 24-48hrs</p>
                </div>
              </div>
            </div>
            
            {/* Performance Badge */}
            <div className="absolute top-6 left-6 bg-gradient-to-r from-victory-500 to-victory-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              Pro Grade ⭐
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;