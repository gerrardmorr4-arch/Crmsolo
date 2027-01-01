import NavLink from '../components/NavLink';
import React, { useState } from 'react';
import { Mail, Shield, ShieldCheck, Heart, User, Sparkles, Send, Check } from 'lucide-react';
import { useSEO } from '../lib/seo';

interface StaticPagesProps {
  pageType: 'about' | 'methodology' | 'contact' | 'privacy' | 'affiliate' | 'terms';
  onUpdateCMS: () => void;
  onNavigate: (path: string) => void;
}

export default function StaticPages({ pageType, onUpdateCMS, onNavigate }: StaticPagesProps) {
  // Derived from the route, not component state: each tab is its own indexable
  // URL, so its content has to be present in the prerendered HTML.
  const activeTab = pageType === 'methodology' ? 'methodology' : 'about';

  let seoTitle = 'About Us';
  let seoDescription = 'Learn how CRMsolo evaluates real estate CRM software, who writes our reviews, and the editorial standards behind every rating.';
  let seoKeywords = ['about crmsolo', 'crm reviewers', 'agent tool reviews'];

  if (pageType === 'contact') {
    seoTitle = 'Contact Us';
    seoDescription = 'Get in touch with the CRMsolo editorial team for review corrections, partnership questions, or advertising enquiries.';
    seoKeywords = ['contact crmsolo', 'agent crm questions', 'advertise'];
  } else if (pageType === 'privacy') {
    seoTitle = 'Privacy Policy';
    seoDescription = 'Our clear, transparent commitments to protecting your personal data and privacy.';
    seoKeywords = ['privacy policy', 'data protection', 'GDPR compliance'];
  } else if (pageType === 'methodology') {
    seoTitle = 'Review Methodology & Editorial Standards';
    seoDescription = 'How CRMsolo evaluates real estate CRM software: the scoring criteria, the weighting, and what our ratings do and do not claim to be.';
    seoKeywords = ['crm review methodology', 'editorial standards', 'how we rate crm software'];
  } else if (pageType === 'terms') {
    seoTitle = 'Terms of Service';
    seoDescription = 'The terms governing your use of crmsolo.online, including our content, affiliate links, and limitations of liability.';
    seoKeywords = ['terms of service', 'website terms', 'affiliate links'];
  } else if (pageType === 'affiliate') {
    seoTitle = 'Affiliate & Advertising Disclosure';
    seoDescription = 'How we finance our reviews. Read our transparency and advertising standards.';
    seoKeywords = ['affiliate disclosure', 'honest advertising', 'referral links'];
  }

  useSEO({
    title: seoTitle,
    description: seoDescription,
    keywords: seoKeywords,
    ogType: 'website'
  }, [pageType]);
  
  // Contact Form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('General Query');
  const [contactMessage, setContactMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName && contactEmail && contactMessage) {
      // No form backend is connected: open the visitor's email app with the
      // message pre-filled instead of pretending it was sent.
      const subject = encodeURIComponent(`CRMsolo contact: ${contactSubject}`);
      const body = encodeURIComponent(
        `Name: ${contactName}\nEmail: ${contactEmail}\nTopic: ${contactSubject}\n\n${contactMessage}`
      );
      window.location.href = `mailto:Eugeneboniface4@yahoo.com?subject=${subject}&body=${body}`;
      setFormSubmitted(true);
    }
  };

  if (pageType === 'about' || pageType === 'methodology') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        
        {/* Tab Buttons: separate indexable routes, so rendered as real links */}
        <div className="flex border-b border-gray-200">
          <NavLink
            to="/about"
            onNavigate={onNavigate}
            className={`px-6 py-3 text-sm font-bold border-b-2 transition ${
              activeTab === 'about' ? 'border-accent text-primary' : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            👤 About CRMsolo
          </NavLink>
          <NavLink
            to="/methodology"
            onNavigate={onNavigate}
            className={`px-6 py-3 text-sm font-bold border-b-2 transition ${
              activeTab === 'methodology' ? 'border-accent text-primary' : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            ⚖️ Scoring Methodology
          </NavLink>
        </div>

        {/* Tab 1: About */}
        {activeTab === 'about' && (
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold text-primary font-display">
                About CRMsolo &amp; Our Mission
              </h1>
              <p className="text-gray-400 text-xs font-mono">
                AN INDEPENDENT EDITORIAL SITE FOR SOLO AGENTS
              </p>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              Real estate is a high-volume, personal relationship business. But when newly licensed or established solo agents look for software to manage their leads, they are met with bloated, confusing enterprise tools built for 50-person agencies. These systems require full-time administrators to configure and cost hundreds of dollars a month.
            </p>

            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col md:flex-row gap-5 items-center">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent text-2xl font-black shrink-0 border border-accent/30 font-display">
                EB
              </div>
              <div className="space-y-1 text-center md:text-left">
                <h2 className="font-bold text-primary font-display text-base">Eugene Boniface, Founder &amp; Editor</h2>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Eugene Boniface founded CRMsolo and edits its reviews. Based in Ferrol, Spain, he researches CRM and planning software from vendor documentation, published pricing, and release notes, and writes for solo agents who need practical tools without enterprise bloat. CRMsolo does not claim first-hand lab testing: ratings are editorial assessments, as explained on the methodology page.
                </p>
                <div className="pt-2 text-[11px] text-gray-500 font-mono flex flex-wrap justify-center md:justify-start gap-4">
                  <span>📍 Avenida de Esteiro 161, Ferrol, Spain</span>
                  <span>✉️ <a href="mailto:Eugeneboniface4@yahoo.com" className="text-accent hover:underline font-bold">Eugeneboniface4@yahoo.com</a></span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-lg text-primary">How CRMsolo works:</h2>
              <ul className="space-y-2.5 text-xs text-gray-600">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span><strong>We research tools directly:</strong> We work from vendor documentation, published pricing, release notes, and user-reported behaviour. Our ratings are editorial assessments, not first-hand lab tests.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span><strong>Plain scoring:</strong> We score mobile usefulness, real-estate fit, pricing transparency, and everyday ease of use — the criteria and weights are published on the methodology page.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span><strong>No gated calculators:</strong> Our ROI estimator works completely without requiring an email unlock.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
              <h2 className="font-display font-bold text-lg text-primary">Editorial policy</h2>
              <p>
                Reviews are written from vendor documentation, published pricing pages, release notes, and
                user-reported behaviour. Where pricing or features have changed since a review was updated,
                the vendor's current page is the source of truth — please tell us via the contact page and we
                will correct the review. Scores are our editorial judgement for a solo-agent use case, not a
                measurement, and no vendor can pay to change a score.
              </p>
              <p>
                The site is funded by tracked referral links for a small number of vendors (currently Pipedrive,
                Streak and EngageBay) and, if approved, advertising. That funding is disclosed on the affiliate
                disclosure page and next to referral calls to action. Other vendor links are direct links
                that earn CRMsolo nothing.
              </p>
              <p>
                We do not publish customer testimonials, aggregate ratings, or first-hand testing claims we
                cannot support. If you spot a claim on this site that looks unsupported, contact us and we
                will review it.
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Methodology */}
        {activeTab === 'methodology' && (
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-6">
            <h1 className="text-3xl font-extrabold text-primary font-display">
              Scoring Methodology &amp; E-E-A-T Criteria
            </h1>
            
            <p className="text-gray-600 text-sm leading-relaxed">
              CRMsolo ratings are an editorial assessment, not a controlled or independently audited benchmark. We determine each 0-10 score by weighing four criteria for how well a tool fits a solo real estate agent:
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Sources are vendor documentation, published pricing, release notes, and user-reported behaviour.
              We do not claim hands-on lab testing, timed measurements, or customer surveys. Pricing is
              checked against the vendor's published tiers at update time and can change afterwards, so
              confirm the current price and trial terms with the vendor before buying. Where sources conflict,
              the review says so rather than asserting a single figure.
            </p>

            <div className="divide-y divide-gray-100">
              <div className="py-4 space-y-1">
                <h2 className="font-display font-bold text-primary text-sm">1. Mobile Utility (30% Weight)</h2>
                <p className="text-xs text-gray-500">
                  Solo agents work on the move. We assess, from documented features, whether the mobile app supports offline notes, quick call logging, and pipeline updates away from a desk. We do not run latency or tap-count measurements.
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h2 className="font-display font-bold text-primary text-sm">2. Real Estate Customization Fit (25% Weight)</h2>
                <p className="text-xs text-gray-500">
                  CRMs are built for corporate SaaS teams by default. We assess how easily you can add residential property variables (appraisal conditions, listing references, listing addresses) without paying for enterprise developer upgrades.
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h2 className="font-display font-bold text-primary text-sm">3. Value for Money / Tier Transparency (25% Weight)</h2>
                <p className="text-xs text-gray-500">
                  We look at the exact cost of the email sync and automatic follow-up templates tiers. We highlight and warn agents against "pricing traps" where adding basic contact features triggers severe, unexpected price jumps.
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h2 className="font-display font-bold text-primary text-sm">4. Ease of Daily Habit Formation (20% Weight)</h2>
                <p className="text-xs text-gray-500">
                  The best CRM is the one you actually use. We assess visual clutter, cognitive load, and whether updating deal boards feels intuitive or like tedious data-entry chores.
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
              <h2 className="font-display font-bold text-lg text-primary">Corrections and updates</h2>
              <p>
                Each review shows when it was last updated. If a price, feature, or claim here is wrong,
                contact us with the vendor source and we will correct it. Referral relationships do not
                change scores; they are disclosed on the affiliate disclosure page.
              </p>
            </div>
          </div>
        )}

      </div>
    );
  }

  if (pageType === 'contact') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-6">
          <div className="space-y-3 text-center">
            <h1 className="text-3xl font-extrabold text-primary font-display">Contact CRMsolo &amp; Founder</h1>
            <p className="text-gray-500 text-sm">Have a question about a review or a custom CRM suggestion? Get in touch with Eugene Boniface directly.</p>
            
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-xs text-gray-600 flex flex-col md:flex-row justify-around gap-2 font-mono">
              <div>📍 <strong>Address:</strong> Avenida de Esteiro 161 Ferrol, Spain</div>
              <div>✉️ <strong>Direct Email:</strong> <a href="mailto:Eugeneboniface4@yahoo.com" className="text-accent font-bold hover:underline">Eugeneboniface4@yahoo.com</a></div>
            </div>
          </div>

          {formSubmitted ? (
            <div className="p-6 bg-success/15 border border-success/30 rounded-2xl text-center space-y-3 animate-in zoom-in duration-150">
              <span className="text-4xl">📬</span>
              <h2 className="text-lg font-bold text-primary font-display">Your email app should now be open</h2>
              <p className="text-xs text-gray-600 max-w-sm mx-auto">
                Your message has not been sent yet — please press send in your email app. If no app opened, email Eugeneboniface4@yahoo.com directly. We reply as soon as we can; no response time is guaranteed.
              </p>
              <button 
                onClick={() => setFormSubmitted(false)}
                className="px-4 py-2 bg-primary text-white font-bold text-xs rounded-xl"
              >
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-600 block">Your Name</label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl text-sm bg-gray-50 focus:bg-white"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-600 block">Your Email</label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl text-sm bg-gray-50 focus:bg-white"
                    placeholder="john@agent.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 block">Topic Subject</label>
                <select
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  className="w-full px-3 py-2.5 border rounded-xl text-sm bg-gray-50 focus:bg-white"
                >
                  <option value="General Query">General Query</option>
                  <option value="CRM Correction / Feedback">CRM Correction / Feedback</option>
                  <option value="Affiliate Partnership">Affiliate Partnership</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 block">Message Body</label>
                <textarea
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl text-sm bg-gray-50 focus:bg-white h-32"
                  placeholder="Tell us what is on your mind..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-accent hover:bg-accent/90 text-primary font-bold text-sm rounded-xl flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Open email app to send &rarr;
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  if (pageType === 'privacy') {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-5 text-sm text-gray-600 leading-relaxed">
          <h1 className="text-3xl font-extrabold text-primary font-display">Privacy Policy</h1>
          <p className="text-xs text-gray-400 font-mono">LAST UPDATED: DECEMBER 2026</p>

          <p>
            This policy explains what data crmsolo.online ("CRMsolo", "we") processes, why, and the choices
            you have. The site is operated by Eugene Boniface in Ferrol, Spain. Questions or requests:
            <a href="mailto:Eugeneboniface4@yahoo.com" className="text-accent font-bold hover:underline"> Eugeneboniface4@yahoo.com</a>.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">1. Data you give us</h2>
          <p>
            There is no account system and no form backend on this site. The contact and newsletter forms
            open your own email app with a pre-filled message; nothing you type into them is stored on our
            servers. If you send that email, we receive your name, email address, and message, and we use
            them only to reply or to add you to a future mailing list if you asked for that. You can ask us
            to delete that email at any time.
          </p>
          <p>
            Interactive tools such as the ROI calculator, checklist, and quiz run in your browser. Inputs
            are not transmitted to us. Some preferences (for example checklist or filter choices and your
            cookie-consent choice) are stored in your browser's local storage so the site can remember them
            on your device; you can clear them in your browser settings.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">2. Cookies, analytics, and consent</h2>
          <p>
            Analytics and advertising storage are denied by default (Google Consent Mode). In the EEA, UK
            and Switzerland, consent is collected by Google Privacy &amp; messaging, a Google-certified
            consent management platform; elsewhere our own banner asks. Only if you accept do we enable
            Google Analytics 4 cookies (measurement ID G-S6ZRMGXZRN) and load the AgentLane analytics
            snippet. They may process pages visited, approximate location, device and browser information,
            and similar site-activity data using cookies or similar technologies. If you reject, analytics
            cookies stay off. You can change your choice at any time with the "Cookie settings" link in
            the footer.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">3. Advertising</h2>
          <p>
            Our ads.txt file declares Google as an authorized seller for potential Google AdSense
            advertising. If ad serving is enabled, third-party vendors, including Google, use cookies to
            serve ads based on your prior visits to this or other websites. Google's use of advertising
            cookies enables it and its partners to serve ads to you based on your visit to this site and/or
            other sites on the internet. You may opt out of personalized advertising by visiting
            <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener" className="text-accent font-bold hover:underline"> Google Ads Settings</a>,
            and you can opt out of some third-party vendors' use of cookies for personalized advertising at
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener" className="text-accent font-bold hover:underline"> aboutads.info</a>.
            For visitors in the EEA, UK and Switzerland, consent for personalised ads is collected through
            Google Privacy &amp; messaging, a Google-certified consent management platform integrated with
            the IAB Transparency and Consent Framework.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">4. Outbound and referral links</h2>
          <p>
            Some outbound links are tracked referral links (currently Pipedrive, Streak and EngageBay); the vendor may
            set cookies to attribute a signup. Other vendor links are direct links. Once you leave this
            site, the vendor's own privacy policy applies.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">5. Processors and retention</h2>
          <p>
            Hosting is provided by Vercel, which processes standard server logs (such as IP address and
            request data) to deliver and secure the site. If you consent to analytics, Google and AgentLane
            process analytics data under their own terms. Emails you send us are kept only as long as needed
            to handle your request or maintain a mailing list you joined, and are then deleted.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">6. Your rights</h2>
          <p>
            If you are in the EEA or UK, you have rights to access, correct, delete, restrict, or object to
            processing of your personal data, and to data portability. To exercise them, email
            Eugeneboniface4@yahoo.com. You also have the right to complain to your data-protection authority
            (in Spain, the AEPD). We do not sell personal data.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">7. Changes</h2>
          <p>
            If we add analytics, advertising, or a mailing-list provider, this policy will be updated to
            name it before or when it starts processing data.
          </p>
        </div>
      </div>
    );
  }

  if (pageType === 'affiliate') {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-6 text-sm text-gray-600 leading-relaxed">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <span className="text-2xl">🤝</span>
            <h1 className="text-3xl font-extrabold text-primary font-display">Affiliate Disclosure Statement</h1>
          </div>
          
          <p>
            In compliance with the Federal Trade Commission (FTC) guidelines, CRMsolo (crmsolo.online) maintains full disclosure and transparency regarding our monetization partners.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">Our Affiliate Partnerships</h2>
          <p>
            CRMsolo operates as an independent editorial review platform. To fund our research, server operations, and free diagnostic tools, we participate in several software referral programs:
          </p>

          <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-500">
            <li><strong>Pipedrive referral link:</strong> tracked link; we may earn compensation if you sign up through it.</li>
            <li><strong>Streak referral link:</strong> tracked link; we may earn compensation if you sign up through it.</li>
            <li><strong>EngageBay referral link:</strong> tracked link; we may earn compensation if you sign up through it.</li>
            <li><strong>All other vendor links</strong> (including HubSpot, Zoho, Follow Up Boss, and the planning-tool directory) are direct links to the vendor. They are not tracked referral links and earn CRMsolo nothing.</li>
          </ul>
          <p>
            Tracked referral links are marked with rel="sponsored" in the page code and are identified near
            the call to action where practical. If we join further programs, this page will be updated to
            name them.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">Why This Does Not Affect Rankings</h2>
          <p>
            Partnership status does not determine our scores. Overall ratings and scorecard breakdowns reflect the editorial judgement described on our methodology page, and the CRM ROI Calculator applies the same formulas and pricing tiers to every system regardless of who pays referral splits. For example, our reviews document HubSpot's higher-tier pricing jump and Zoho's setup complexity even though neither link earns us anything.
          </p>

          <div className="p-4 bg-accent/5 border border-accent/20 rounded-xl flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
            <span className="text-xs text-primary font-semibold">
              If you use a tracked referral link, it costs you nothing extra and helps fund the site. Thank you.
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (pageType === 'terms') {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-5 text-xs text-gray-600 leading-relaxed">
          <h1 className="text-3xl font-extrabold text-primary font-display">Terms of Service</h1>
          <p className="text-gray-400 text-[11px] font-mono">LAST UPDATED: SEPTEMBER 2026</p>

          <p>
            These terms govern your use of crmsolo.online (the "site"). By using the site you accept them. If you do not accept them, please do not use the site.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">Content and accuracy</h2>
          <p>
            The site publishes editorial assessments of real estate software. Our ratings and comparisons reflect our own judgement against the criteria described on our{' '}
            <NavLink to="/methodology" onNavigate={onNavigate} className="text-accent font-bold hover:underline">methodology page</NavLink>. They are opinions, not statements of fact, and they are not a controlled or independently audited benchmark.
          </p>
          <p>
            Software pricing, features and terms change frequently and are set by the vendors, not by us. Information here may become out of date, and we do not warrant that it is accurate, complete or current. Always confirm pricing and feature availability with the vendor before purchasing.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">Affiliate links</h2>
          <p>
            Some outbound links are affiliate links, and we may earn a commission if you sign up through them. This does not change what you pay. See our{' '}
            <NavLink to="/affiliate-disclosure" onNavigate={onNavigate} className="text-accent font-bold hover:underline">affiliate disclosure</NavLink>{' '}
            for detail on how the site is funded.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">Third-party names</h2>
          <p>
            Product and company names mentioned on the site are trademarks of their respective owners. Their use here is for identification and editorial comment only, and does not imply any affiliation with or endorsement by those owners.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">Acceptable use</h2>
          <p>
            You may read, cite and link to the site. You may not scrape it at scale, republish substantial portions as your own, attempt to disrupt it, or use it in a way that breaks applicable law.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">Limitation of liability</h2>
          <p>
            The site is provided "as is" and without warranties of any kind. To the extent permitted by law, we are not liable for any loss arising from your use of the site or from decisions you make based on it, including software purchasing decisions. Nothing here limits liability that cannot lawfully be limited.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">Changes</h2>
          <p>
            We may update these terms. The current version is always the one published on this page.
          </p>

          <h2 className="font-display font-bold text-primary text-base mt-4">Contact</h2>
          <p>
            Questions about these terms: <a href="mailto:Eugeneboniface4@yahoo.com" className="text-accent font-bold hover:underline">Eugeneboniface4@yahoo.com</a>, or see our{' '}
            <NavLink to="/contact" onNavigate={onNavigate} className="text-accent font-bold hover:underline">contact page</NavLink>.
          </p>
        </div>
      </div>
    );
  }

  return null;
}
