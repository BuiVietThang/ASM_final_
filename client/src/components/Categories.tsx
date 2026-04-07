import React from 'react';
import { Building2, Key, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

const categories = [
  {
    title: 'Buy & Sell',
    description: 'Own your dream home with a diverse list from apartments to villas.',
    icon: Building2,
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    title: 'Rent',
    description: 'Find the ideal living space or business premises that suit your needs.',
    icon: Key,
    color: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    title: 'Invest',
    description: 'Attractive profit opportunities with potential projects and high returns.',
    icon: TrendingUp,
    color: 'bg-amber-50',
    iconColor: 'text-amber-600',
  }
];

export default function Categories() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Services</h2>
          <div className="w-20 h-1 bg-accent mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className={`${cat.color} p-10 rounded-3xl border border-transparent hover:border-accent/20 transition-all cursor-pointer group`}
            >
              <div className={`${cat.iconColor} mb-6 inline-block p-4 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform`}>
                <cat.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-800">{cat.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {cat.description}
              </p>
              <a 
                href="#explorer"
                className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
              >
                View Details <span className="text-accent">→</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
