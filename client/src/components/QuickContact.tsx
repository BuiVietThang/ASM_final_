import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function QuickContact() {
  const contacts = [
    {
      name: 'Zalo',
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 12.8c-.23.58-.85.88-1.43.65l-2.21-.88c-.58-.23-.88-.85-.65-1.43l.88-2.21c.23-.58.85-.88 1.43-.65l2.21.88c.58.23.88.85.65 1.43l-.88 2.21zM12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
        </svg>
      ),
      color: 'bg-[#0068ff]',
      link: 'https://zalo.me/0788431446',
    },
    {
      name: 'Messenger',
      icon: <MessageCircle size={24} />,
      color: 'bg-[#0084ff]',
      link: 'https://m.me/vietthangrealestate',
    },
    {
      name: 'Call',
      icon: <Phone size={24} />,
      color: 'bg-[#4CAF50]',
      link: 'tel:+84788431446',
    },
    {
      name: 'Email',
      icon: <Mail size={24} />,
      color: 'bg-[#EA4335]',
      link: 'https://mail.google.com/mail/?view=cm&fs=1&to=bentley.x.1807@gmail.com',
    },
    {
      name: 'Map',
      icon: <MapPin size={24} />,
      color: 'bg-[#4285F4]',
      link: 'https://maps.google.com/?q=Viet+Thang+Real+Estate',
    },
  ];

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-4">
      {contacts.map((item, index) => (
        <motion.a
          key={item.name}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`group relative flex items-center justify-center w-12 h-12 rounded-full text-white shadow-lg transition-all hover:scale-110 ${item.color}`}
          title={item.name}
        >
          {item.icon}
          
          {/* Tooltip */}
          <span className="absolute right-full mr-3 px-3 py-1.5 bg-slate-800 text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
            {item.name}
            <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 bg-slate-800 rotate-45" />
          </span>

          {/* Ripple effect for phone */}
          {item.name === 'Call' && (
            <span className="absolute inset-0 rounded-full bg-[#4CAF50] animate-ping opacity-20 pointer-events-none" />
          )}
        </motion.a>
      ))}
    </div>
  );
}
