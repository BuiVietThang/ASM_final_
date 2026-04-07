import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { contactService } from '../services/api';

export default function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    interest: 'Buy Apartment',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await contactService.sendRequest(formData);
      setIsSuccess(true);
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        interest: 'Buy Apartment',
        message: ''
      });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full -ml-48 -mb-48" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-100">
          
          {/* Contact Info */}
          <div className="lg:w-2/5 bg-primary p-12 text-white">
            <h2 className="text-3xl font-bold mb-8 font-serif">Consultation</h2>
            <p className="text-slate-300 mb-12 leading-relaxed">
              Our team of experts is always ready to help you find the best investment and settlement opportunities.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-2xl">
                  <Phone size={24} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold">Hotline 24/7</p>
                  <p className="text-xl font-bold">+84 788 431 446</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-2xl">
                  <Mail size={24} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold">Email</p>
                  <p className="text-xl font-bold">bentley.x.1807@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-2xl">
                  <MapPin size={24} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold">Office</p>
                  <p className="text-xl font-bold">Thu Thiem, District 2, HCMC</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-white/10">
              <div className="flex gap-4">
                {['FB', 'LN', 'IG', 'YT'].map(social => (
                  <div key={social} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-xs font-bold hover:bg-accent hover:border-accent transition-all cursor-pointer">
                    {social}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-3/5 p-12">
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
              >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-3xl font-bold text-primary font-serif">Request Sent!</h2>
                <p className="text-slate-500 max-w-[320px]">
                  Thank you for your interest. Our consultant will contact you shortly via the provided phone number.
                </p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-6 text-accent font-bold hover:underline"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="+84 788 431 446"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email (Optional)</label>
                  <input 
                    type="email" 
                    placeholder="bentley.x.1807@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Interested in?</label>
                  <select 
                    value={formData.interest}
                    onChange={(e) => setFormData({...formData, interest: e.target.value})}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none appearance-none cursor-pointer"
                  >
                    <option>Buy Apartment</option>
                    <option>Buy House/Villa</option>
                    <option>Invest in Land</option>
                    <option>Office for Rent</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Message</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="I want to receive a quote for..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-500 text-sm font-medium">{error}</p>
                )}

                <button 
                  disabled={isLoading}
                  className="w-full bg-accent hover:bg-accent/90 text-primary font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-accent/20 disabled:opacity-70"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <>
                      Send Request Now
                      <Send size={20} />
                    </>
                  )}
                </button>
                
                <p className="text-center text-xs text-slate-400">
                  By clicking send, you agree to our Terms & Privacy Policy.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
