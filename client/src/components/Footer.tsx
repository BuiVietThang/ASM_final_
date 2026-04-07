import React from 'react';
import { Building2, Facebook, Instagram, Linkedin, Youtube, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 flex items-center justify-center bg-white/5 rounded-xl border border-white/10">
                <svg viewBox="0 0 100 100" className="w-8 h-8">
                  <defs>
                    <linearGradient id="goldGradientFooter" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F27D26" />
                      <stop offset="50%" stopColor="#FFD700" />
                      <stop offset="100%" stopColor="#F27D26" />
                    </linearGradient>
                  </defs>
                  <path 
                    d="M20 20 L40 80 L60 20" 
                    fill="none" 
                    stroke="url(#goldGradientFooter)" 
                    strokeWidth="8" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                  <path 
                    d="M55 35 L85 35 M70 35 L70 80" 
                    fill="none" 
                    stroke="url(#goldGradientFooter)" 
                    strokeWidth="8" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-2xl font-bold font-serif text-white">
                Viet Thang <span className="text-accent">Real Estate</span>
              </span>
            </div>
            <p className="leading-relaxed">
              Leading real estate connection platform in Vietnam. We bring the best housing and investment solutions to our customers.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight size={14} /> Apartments</a></li>
              <li><a href="#" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight size={14} /> Townhouses & Villas</a></li>
              <li><a href="#" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight size={14} /> Land Plots</a></li>
              <li><a href="#" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight size={14} /> Resort Real Estate</a></li>
              <li><a href="#" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight size={14} /> Offices for Rent</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-wider">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Workflow</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-wider">Newsletter</h4>
            <p className="mb-6">Subscribe to receive the latest information about potential projects.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-accent transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-accent text-primary font-bold px-4 rounded-xl hover:bg-accent/90 transition-all">
                Send
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-sm">
          <p>© {new Date().getFullYear()} Viet Thang Real Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
