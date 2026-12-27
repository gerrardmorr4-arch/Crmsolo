import React, { useState } from 'react';
import { Mail, Sparkles, ArrowRight } from 'lucide-react';

interface JoinAgentNewsletterProps {
  className?: string;
  source?: string;
}

// There is no mailing-list provider wired up yet, so this does not pretend
// to subscribe anyone. It opens the visitor's email app with a pre-filled
// message to the editor; nothing is stored on this site.
export default function JoinAgentNewsletter({ className = '', source = 'Footer Newsletter' }: JoinAgentNewsletterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const subject = encodeURIComponent('CRMsolo newsletter signup request');
    const body = encodeURIComponent(
      `Please add ${cleanEmail} to the CRMsolo newsletter list when it launches.\n\nSource: ${source}`
    );
    window.location.href = `mailto:Eugeneboniface4@yahoo.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className={`bg-slate-950 text-white border-t-4 border-accent py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden ${className}`}>
      <div className="max-w-3xl mx-auto relative z-10 space-y-6 text-center">
        <div className="inline-flex items-center gap-2 bg-accent/15 border border-accent/30 text-accent text-[11px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full">
          <Sparkles className="w-3.5 h-3.5" /> CRMsolo updates
        </div>
        <h2 className="text-2xl sm:text-3xl font-black font-display uppercase tracking-tight">
          Get CRM pricing and workflow updates by email
        </h2>
        <p className="text-slate-300 text-sm leading-relaxed max-w-2xl mx-auto">
          Our mailing list is not automated yet. Enter your email and we will open your email app with a
          pre-filled signup request to the editor — nothing is added to a database on this site, and no
          workbook is sent automatically. You can ask to be removed at any time by replying.
        </p>
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-3 text-left">
          <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
            Email address
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-grow">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="agent@youragency.com"
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-700 rounded-xs text-white placeholder-slate-500 text-xs focus:outline-none focus:border-accent"
              />
            </div>
            <button type="submit" className="px-5 py-3 bg-accent hover:bg-accent/90 text-slate-950 font-black uppercase tracking-widest text-xs rounded-xs flex items-center justify-center gap-2 cursor-pointer shrink-0">
              Email signup request <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {error && <p className="text-red-300 text-xs">{error}</p>}
        </form>
      </div>
    </section>
  );
}
