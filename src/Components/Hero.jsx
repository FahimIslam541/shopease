import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white rounded-3xl overflow-hidden shadow-xl">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* Left Side: Text & CTA Buttons */}
          <div className="space-y-6 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 text-indigo-100 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-400" />
              New Season Arrivals 2026
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Upgrade Your Lifestyle with <span className="text-amber-400">ShopEase</span>
            </h1>
            
            <p className="text-indigo-100 text-base sm:text-lg max-w-xl mx-auto md:mx-0 leading-relaxed">
              Explore curated electronics, trendy fashion, and home essentials at unbeatable prices with fast doorstep delivery.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold px-8 py-3.5 rounded-xl shadow-lg transition transform hover:-translate-y-0.5"
              >
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#featured"
                className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-3.5 rounded-xl transition"
              >
                Explore Featured
              </a>
            </div>
          </div>

          {/* Right Side: Featured Product Showcase */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/15 bg-white/5">
              <img
                src="/images/p1.jpg"
                alt="Featured Product"
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-gray-900/85 backdrop-blur-md p-3.5 rounded-xl border border-white/10 flex justify-between items-center">
                <div>
                  <p className="text-xs text-amber-400 font-semibold uppercase tracking-wide">Trending Now</p>
                  <p className="text-sm font-bold text-white">Exclusive Season Deal</p>
                </div>
                <span className="bg-amber-400 text-gray-900 text-xs font-extrabold px-2.5 py-1 rounded-md">
                  20% OFF
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
