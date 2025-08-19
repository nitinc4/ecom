import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <div className="bg-gradient-to-br from-athletic-900 via-athletic-800 to-athletic-900 py-16 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 border-2 border-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 border-2 border-white rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center relative z-10">
          <div className="bg-gradient-to-r from-energy-500 to-energy-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Mail className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Join the Champions Circle
          </h2>
          <p className="text-athletic-200 text-lg mb-8 max-w-2xl mx-auto">
            Get exclusive access to new gear launches, training tips from pro athletes, 
            and special discounts on performance equipment.
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for exclusive access"
                className="flex-1 px-6 py-4 rounded-lg border-0 focus:ring-2 focus:ring-energy-500 focus:outline-none text-gray-900 shadow-lg"
                required
              />
              <button
                type="submit"
                disabled={isSubscribed}
                className="bg-gradient-to-r from-energy-500 to-energy-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-energy-600 hover:to-energy-700 transition-all transform hover:scale-105 flex items-center justify-center space-x-2 disabled:from-victory-500 disabled:to-victory-600 shadow-lg"
              >
                {isSubscribed ? (
                  <>
                    <Check size={20} />
                    <span>Welcome!</span>
                  </>
                ) : (
                  <span>Join Now</span>
                )}
              </button>
            </div>
          </form>
          
          <p className="text-athletic-300 text-sm mt-4">
            No spam, just performance. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;