import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Users, Award, Building } from 'lucide-react';

export default function AboutSection() {
  const stats = [
    { icon: <Building size={24} />, label: 'Distributed Projects', value: '50+' },
    { icon: <Users size={24} />, label: 'Happy Customers', value: '2,000+' },
    { icon: <Award size={24} />, label: 'Years of Experience', value: '10+' },
  ];

  const features = [
    'Transparent and clear legal advice',
    'Support for bank loans with preferential interest rates',
    'Team of experts with deep market knowledge',
    'Professional and dedicated workflow',
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/office-team/800/1000" 
                alt="Viet Thang Team" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-accent/10 rounded-full -z-0 blur-3xl"></div>
            <div className="absolute -top-8 -left-8 w-48 h-48 bg-primary/5 rounded-full -z-0 blur-2xl"></div>
            
            {/* Floating Stat Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 -left-8 z-20 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">100%</p>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Trust & Transparency</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              About Us
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight font-serif">
              Viet Thang Real Estate - <span className="text-accent">A Trusted Partner</span> for Every Home
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              With over 10 years of experience in the real estate sector, Viet Thang is proud to be a pioneer in providing effective housing and investment solutions in Vietnam. We don't just sell houses; we create sustainable living values.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-accent/20 text-accent rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-slate-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-slate-100">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center lg:text-left">
                  <div className="text-accent mb-2 flex justify-center lg:justify-start">{stat.icon}</div>
                  <p className="text-2xl font-bold text-primary mb-1">{stat.value}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
