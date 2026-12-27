import React, { useState } from 'react';
import { Mail, Sparkles } from 'lucide-react';

// Honest capture: no mailing-list provider is connected, so this opens the
// visitor's email app instead of claiming a subscription or dispatch.
export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    const subject = encodeURIComponent('CRMsolo updates signup request');
    const body = encodeURIComponent(
      `Please add ${cleanEmail} to the CRMsolo updates list when it launches.`
    );
    window.location.href = `mailto:Eugeneboniface4@yahoo.com?subject=${subject}&body=${body}`;
  };

  return (
    <div id="newsletter-signup-container" className="bg-primary text-white p-8 rounded-3xl border-2 border-accent relative overflow-hidden shadow-md">
      <div className="relative z-10 max-w-xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/25 px-3 py-1 rounded-full text-accent text-[10px] font-black uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> CRMsolo updates
        </div>
        <div className="space-y-2">
          <h3 className="text-xl md:text-3xl font-black font-display uppercase tracking-tight">
            Get CRM updates by email
          </h3>
          <p className="text-gray-300 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
            Our mailing list is not automated yet. This opens your email app with a pre-filled signup
            request to the editor — nothing is stored on this site and nothing is sent automatically.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <div className="relative flex-grow">
              <span className="absolute left-3.5 top-3.5 text-gray-400"><Mail className="w-4 h-4" /></span>
              <input
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
                className="w-full pl-10 pr-4 py-3 bg-white/10 focus:bg-white focus:text-primary border border-white/20 focus:border-accent rounded-xl focus:outline-none text-xs font-semibold placeholder-gray-400 text-white"
              />
            </div>
            <button type="submit" className="px-6 py-3 bg-accent hover:bg-accent/90 text-primary font-black uppercase tracking-widest text-xs rounded-xl cursor-pointer shrink-0">
              Email request
            </button>
          </div>
          {error && <p className="text-red-400 text-[10px] font-mono font-semibold">{error}</p>}
        </form>
      </div>
    </div>
  );
}
