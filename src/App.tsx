import { useState, useEffect, lazy, Suspense } from 'react';
import Layout from './components/Layout';
// Route-level code splitting (Phase 9): every page is its own chunk, loaded
// only when its route renders, instead of one 1.2 MB bundle on every page.
// The prerenderer renders the same App through tsx + act(), which flushes
// these dynamic imports before serializing (verified by the SEO gates and
// prerendered word counts).
const Home = lazy(() => import('./pages/Home'));
const ReviewDetail = lazy(() => import('./pages/ReviewDetail'));
const ComparisonDetail = lazy(() => import('./pages/ComparisonDetail'));
const GuideDetail = lazy(() => import('./pages/GuideDetail'));
const BlogList = lazy(() => import('./pages/BlogList'));
const StaticPages = lazy(() => import('./pages/StaticPages'));
const ROICalculator = lazy(() => import('./components/ROICalculator'));
const FeatureChecklist = lazy(() => import('./components/FeatureChecklist'));
const Directory = lazy(() => import('./pages/Directory').then(m => ({ default: m.Directory })));
const BuyerGuide = lazy(() => import('./pages/BuyerGuide').then(m => ({ default: m.BuyerGuide })));
const BlueprintsPage = lazy(() => import('./pages/BlueprintsPage'));
const PlanningToolsHub = lazy(() => import('./pages/PlanningToolsHub').then(m => ({ default: m.PlanningToolsHub })));
const PlanningCategoryDetail = lazy(() => import('./pages/PlanningCategoryDetail').then(m => ({ default: m.PlanningCategoryDetail })));
import ErrorBoundary from './components/ErrorBoundary';
import { useSEO, resetSeoTitlePriority } from './lib/seo';
import { getReviews, getComparisons, getGuides, getBlogPosts } from './lib/storage';
import { CRMReview, CRMComparison, CRMGuide, BlogPost } from './types';
import { Calculator, Eye, HelpCircle, ArrowRight, Award } from 'lucide-react';

interface RouteFallback {
  match: (path: string) => boolean;
  title: string;
  description: string;
  keywords: string[];
}

const DEFAULT_ROUTE_FALLBACK: Omit<RouteFallback, 'match'> = {
  title: 'Best Real Estate CRM Software Directory (2026)',
  description: 'Browse, compare, and filter top Real Estate Customer Relationship Management (CRM) tools. Read our buyer reviews, pricing models, and feature checklists.',
  keywords: ['real estate crm', 'real estate software directory', 'agent crm reviews', 'crm pricing', 'pipedrive', 'follow up boss', 'streak']
};

const ROUTE_FALLBACKS: RouteFallback[] = [
  {
    match: p => p === '/directory' || p === '/category/crm' || p === '/category',
    title: 'Best CRM for Solo Real Estate Agents (2026 Comparison)',
    description: 'Compare the best CRMs for solo real estate agents — no team bloat, zero tech setup. See 2026 pricing, speed-to-lead scores, and pick yours in minutes.',
    keywords: ['best crm for solo real estate agent', 'real estate crm for single agent', 'independent broker crm comparison', 'solo agent crm pricing', 'crm without admin team']
  },
  {
    match: p => p === '/buyer-guide' || p === '/buyers-guide',
    title: "Real Estate CRM Buyer's Guides & Frameworks (2026)",
    description: 'In-depth procurement guides, pricing breakdowns, speed-to-lead automation workflows, and CRM checklists for independent agents.',
    keywords: ['crm buyer guide', 'real estate software guide', 'crm pricing evaluation', 'speed to lead automation']
  },
  {
    match: p => p === '/calculator',
    title: 'CRM ROI Savings Calculator for Solo Agents',
    description: 'Calculate exactly how many weekly hours you can save and your deal recovery value by automating workflows in Pipedrive, Streak, or Follow Up Boss.',
    keywords: ['crm calculator', 'agent roi calculator', 'real estate automation savings']
  },
  {
    match: p => p === '/checklist',
    title: 'Solo Agent CRM Feature Checklist',
    description: 'Interactive feature comparisons checklist specifically for independent real estate brokers. Filter by Pipedrive, Streak, and Follow Up Boss.',
    keywords: ['crm feature checklist', 'solo agent crm comparison', 'agent tools grid']
  },
  {
    match: p => p === '/reviews',
    title: 'CRM Reviews for Solo Agents (2027 Pricing & Scores)',
    description: 'Read our honest verdicts and detailed reviews of Pipedrive, Streak, Follow Up Boss, Copper, and Wise Agent.',
    keywords: ['crm reviews', 'honest crm review', 'pipedrive review', 'streak review', 'follow up boss review']
  },
  {
    match: p => p === '/compare' || p === '/comparisons',
    title: 'Real Estate CRM Head-to-Head Comparisons (2027)',
    description: 'Side-by-side CRM comparisons for solo agents: Pipedrive vs Streak, Follow Up Boss vs Real Geeks, and more, scored on pricing, pipelines, and lead conversion.',
    keywords: ['crm comparison', 'pipedrive vs streak', 'follow up boss vs real geeks', 'real estate crm comparison']
  },
  {
    match: p => p === '/guides' || p === '/guide',
    title: 'Real Estate CRM Guides & Workbooks for Solo Agents',
    description: 'Practical CRM selection guides, pricing breakdowns, onboarding workbooks, and lead automation playbooks written for independent agents.',
    keywords: ['real estate crm guide', 'crm selection guide', 'agent workflow guide', 'crm onboarding workbook']
  },
  {
    match: p => p === '/blog',
    title: 'Real Estate CRM & Automation Blog for Solo Agents',
    description: 'Actionable articles on real estate CRM workflows, speed-to-lead automation, SEO for agents, and solo agent productivity.',
    keywords: ['real estate crm blog', 'agent automation blog', 'real estate seo', 'solo agent productivity']
  },
  {
    match: p => p === '/blueprints' || p.startsWith('/blueprints/'),
    title: 'Real Estate CRM Automation Blueprints (2026)',
    description: 'Actionable step-by-step CRM automation workflows, speed-to-lead scripts, Kanban closing tracking, and Pinterest traffic blueprints for solo agents.',
    keywords: ['real estate crm blueprints', 'agent automation workflow', 'speed to lead scripts', 'closing kanban board']
  },
  {
    match: p => p === '/planning-tools' || p.startsWith('/planning-tools/'),
    title: 'Top Planning Tools & Project Management Software Directory (2026 Index)',
    description: 'Compare planning and project management software — Agile, Gantt, time tracking, job costing and more — on 2026 pricing, pros and cons.',
    keywords: ['planning tools', 'project management directory', 'agile tools', 'gantt chart software', 'time tracking software']
  }
];

export default function App() {
  // Routing state
  const [currentPath, setCurrentPath] = useState<string>(window.location.pathname);

  // Dynamic CMS state loaded from storage
  const [reviews, setReviews] = useState<CRMReview[]>(getReviews());
  const [comparisons, setComparisons] = useState<CRMComparison[]>(getComparisons());
  const [guides, setGuides] = useState<CRMGuide[]>(getGuides());
  const [blogs, setBlogs] = useState<BlogPost[]>(getBlogPosts());

  // Route-level fallback metadata for non-component routes and global defaults.
  // Page components refine these values via their own useSEO call; the fallback
  // flag keeps this lower-priority so it never clobbers a page's own metadata.
  const routeFallback = ROUTE_FALLBACKS.find(f => f.match(currentPath)) ?? DEFAULT_ROUTE_FALLBACK;

  useSEO({
    title: routeFallback.title,
    description: routeFallback.description,
    keywords: routeFallback.keywords,
    ogType: 'website',
    fallback: true
  }, [currentPath]);

  // Intercept browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      resetSeoTitlePriority();
      setCurrentPath(window.location.pathname);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Custom navigation handler
  const handleNavigate = (path: string) => {
    resetSeoTitlePriority();
    window.history.pushState(null, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  // Callback to reload data when the CMS dashboard modifies the local storage database
  const reloadCmsData = () => {
    setReviews(getReviews());
    setComparisons(getComparisons());
    setGuides(getGuides());
    setBlogs(getBlogPosts());
  };

  // Determine custom sticky CTAs based on currentPath
  const getStickyCta = () => {
    if (currentPath.includes('/reviews/pipedrive-for-real-estate-agents')) {
      const pipedrive = reviews.find(r => r.id === 'pipedrive');
      const score = pipedrive ? pipedrive.overallScore : 9.2;
      return {
        text: "Pipedrive's visual pipelines help solo agents close more deals.",
        linkText: "See Pipedrive Pricing",
        rating: score / 2,
        ratingLabel: `${score}/10 Score`,
        onLinkClick: () => {
          if (pipedrive) window.open(pipedrive.affiliateLink, '_blank', 'noopener');
        }
      };
    }
    if (currentPath.includes('/reviews/streak-for-real-estate-agents')) {
      const streak = reviews.find(r => r.id === 'streak');
      const score = streak ? streak.overallScore : 8.8;
      return {
        text: "Evaluate Streak's Gmail-native pipelines ($49/user/month; free plan is email tools only).",
        linkText: "See Streak pricing",
        rating: score / 2,
        ratingLabel: `${score}/10 Score`,
        onLinkClick: () => {
          if (streak) window.open(streak.affiliateLink, '_blank', 'noopener');
        }
      };
    }
    if (currentPath.includes('/reviews/followupboss-for-real-estate-agents')) {
      const followupboss = reviews.find(r => r.id === 'followupboss');
      const score = followupboss ? followupboss.overallScore : 9.4;
      return {
        text: "Activate Follow Up Boss for industry-leading lead conversion tools.",
        linkText: "Get Follow Up Boss Trial",
        rating: score / 2,
        ratingLabel: `${score}/10 Score`,
        onLinkClick: () => {
          if (followupboss) window.open(followupboss.affiliateLink, '_blank', 'noopener');
        }
      };
    }
    if (currentPath.includes('/compare/best-crm-for-solo-real-estate-agents') || currentPath.includes('/compare/pipedrive-vs-streak')) {
      return {
        text: "Ready to test Pipedrive vs Streak with your local market leads?",
        linkText: "Launch ROI Calculator",
        ratingLabel: "Editorial comparison",
        onLinkClick: () => handleNavigate('/calculator')
      };
    }
    return null;
  };

  // Routing Logic
  const renderContent = () => {
    // 1. Home
    if (currentPath === '/' || currentPath === '/index.html') {
      return (
        <Home 
          reviews={reviews} 
          guides={guides} 
          blogs={blogs} 
          onNavigate={handleNavigate} 
        />
      );
    }

    // 2. Calculator Page (standalone viewport)
    if (currentPath === '/calculator') {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 space-y-8">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-accent text-xs font-bold tracking-wider uppercase px-3 py-1 bg-accent/10 border border-accent/25 rounded-full inline-block">
              Full Calculator Interface
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary font-display tracking-tight uppercase">
              CRM ROI & Revenue Recovery Calculator
            </h1>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed">
              Adjust your monthly lead volume, average deal commissions, lead response times, and administrative hours to calculate projected annual revenue gains and identify your optimal real estate CRM.
            </p>
          </div>
          <ROICalculator reviews={reviews} onNavigateToCRM={(slug) => handleNavigate(`/reviews/${slug}`)} />
        </div>
      );
    }

    // 2.5 Checklist Page
    if (currentPath === '/checklist') {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <FeatureChecklist reviews={reviews} onNavigateToCRM={(slug) => handleNavigate(`/reviews/${slug}`)} />
        </div>
      );
    }

    // Admin tooling is intentionally not shipped in the public bundle.
    if (currentPath === '/admin' || currentPath === '/settings') {
      return (
        <div className="max-w-md mx-auto text-center py-20 space-y-4">
          <h1 className="text-2xl font-bold text-primary font-display">Not available</h1>
          <p className="text-gray-500 text-sm">This page is not part of the public site.</p>
          <button onClick={() => handleNavigate('/')} className="px-5 py-2.5 bg-primary text-white font-bold text-xs rounded-xl">Return to home page</button>
        </div>
      );
    }

    // 2.9 GetApp-Style Software Directory Page
    if (currentPath === '/directory' || currentPath === '/category/crm' || currentPath === '/category') {
      return (
        <Directory 
          reviews={reviews}
          onNavigateToReview={(slug) => handleNavigate(`/reviews/${slug}`)}
          onNavigateToGuide={(slug) => handleNavigate(`/guides/${slug}`)}
          onNavigateToComparisons={() => handleNavigate('/compare')}
        />
      );
    }

    // 2.95 Buyer's Guide & Frameworks Hub
    if (currentPath === '/buyer-guide' || currentPath === '/buyers-guide') {
      return (
        <BuyerGuide 
          guides={guides}
          onSelectGuide={(slug) => handleNavigate(`/guides/${slug}`)}
          onNavigateToDirectory={() => handleNavigate('/directory')}
        />
      );
    }

    // 2.96 Real Estate Automation Blueprints Hub
    if (currentPath === '/blueprints' || currentPath.startsWith('/blueprints/')) {
      const slug = currentPath === '/blueprints' ? null : currentPath.replace('/blueprints/', '');
      return (
        <BlueprintsPage 
          blueprintSlug={slug}
          onNavigate={handleNavigate}
        />
      );
    }

    // 2.97 Planning Tools Directory & Category Reviews
    if (currentPath === '/planning-tools') {
      return (
        <PlanningToolsHub onNavigate={handleNavigate} />
      );
    }

    if (currentPath.startsWith('/planning-tools/')) {
      // Slug resolution lives in the lazy page so the planning dataset stays
      // out of the initial bundle; unknown slugs render its Not Found state.
      const slug = currentPath.replace('/planning-tools/', '');
      return (
        <PlanningCategoryDetail
          categorySlug={slug}
          onNavigate={handleNavigate}
        />
      );
    }

    // 3. Reviews list & details
    if (currentPath === '/reviews') {
      return (
        <Directory 
          reviews={reviews}
          onNavigateToReview={(slug) => handleNavigate(`/reviews/${slug}`)}
          onNavigateToGuide={(slug) => handleNavigate(`/guides/${slug}`)}
          onNavigateToComparisons={() => handleNavigate('/compare')}
        />
      );
    }

    if (currentPath.startsWith('/reviews/')) {
      const slug = currentPath.replace('/reviews/', '');
      const selectedCrm = reviews.find(r => r.slug === slug || r.id === slug);
      if (selectedCrm) {
        return <ReviewDetail crm={selectedCrm} onNavigate={handleNavigate} />;
      }
    }

    // 4. Comparisons list & details
    if (currentPath === '/compare' || currentPath === '/comparisons' || currentPath.startsWith('/compare/') || currentPath.startsWith('/comparison/')) {
      const rawSlug = currentPath.replace('/compare/', '').replace('/comparison/', '').replace('/compare', '').replace('/comparisons', '');
      const slug = rawSlug && rawSlug !== '' ? rawSlug : null;
      return (
        <ComparisonDetail 
          comparisonSlug={slug}
          comparisons={comparisons}
          reviews={reviews}
          onNavigate={handleNavigate}
        />
      );
    }

    // 5. Guides list & details
    if (currentPath === '/guides' || currentPath.startsWith('/guides/') || currentPath === '/guide' || currentPath.startsWith('/guide/')) {
      const rawSlug = currentPath.replace('/guides/', '').replace('/guide/', '').replace('/guides', '').replace('/guide', '');
      const slug = rawSlug && rawSlug !== '' ? rawSlug : null;
      return (
        <GuideDetail 
          guideSlug={slug}
          guides={guides}
          onNavigate={handleNavigate}
        />
      );
    }

    // 6. Blog List & details (/blogs is a legacy plural alias; Vercel
    // redirects it on direct load, this covers in-app navigation)
    if (currentPath === '/blog' || currentPath.startsWith('/blog/') || currentPath === '/blogs' || currentPath.startsWith('/blogs/')) {
      const slug = currentPath === '/blog' || currentPath === '/blogs'
        ? null
        : currentPath.replace(/^\/(blog|blogs)\//, '');
      return (
        <BlogList 
          blogSlug={slug}
          blogs={blogs}
          onNavigate={handleNavigate}
        />
      );
    }

    // 7. Static Pages
    if (currentPath === '/about') {
      return <StaticPages pageType="about" onUpdateCMS={reloadCmsData} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/methodology' || currentPath === '/about/methodology') {
      return <StaticPages pageType="methodology" onUpdateCMS={reloadCmsData} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/contact') {
      return <StaticPages pageType="contact" onUpdateCMS={reloadCmsData} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/privacy-policy' || currentPath === '/privacy') {
      return <StaticPages pageType="privacy" onUpdateCMS={reloadCmsData} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/terms' || currentPath === '/terms-of-service') {
      return <StaticPages pageType="terms" onUpdateCMS={reloadCmsData} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/affiliate-disclosure' || currentPath === '/affiliate') {
      return <StaticPages pageType="affiliate" onUpdateCMS={reloadCmsData} onNavigate={handleNavigate} />;
    }

    // 404 Fallback
    return (
      <div className="max-w-md mx-auto text-center py-20 space-y-4">
        <span className="text-5xl">🧭</span>
        <h1 className="text-2xl font-bold text-primary font-display">Page Not Found</h1>
        <p className="text-gray-500 text-sm">We couldn't locate the directory or file slug you requested. Let's return to safety.</p>
        <button 
          onClick={() => handleNavigate('/')}
          className="px-5 py-2.5 bg-primary hover:bg-primary/95 text-white font-bold text-xs rounded-xl"
        >
          Return to home page
        </button>
      </div>
    );
  };

  return (
    <Layout 
      currentPath={currentPath} 
      onNavigate={handleNavigate}
      stickyCta={getStickyCta()}
    >
      <ErrorBoundary key={currentPath} onReset={reloadCmsData} onNavigateHome={() => handleNavigate('/')}>
        <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20 text-center text-sm text-gray-400">Loading…</div>}>
          {renderContent()}
        </Suspense>
      </ErrorBoundary>
    </Layout>
  );
}
