/**
 * Breadcrumb labels only (Phase 9). Breadcrumbs render in the app shell on
 * every page; importing planningToolsData/blueprintsData there pulled both
 * datasets (~180 KB source) into the initial bundle just to label two crumb
 * types. These maps carry the exact same labels. If a category/blueprint is
 * renamed or its toolCount changes, update the matching line here — the
 * prerendered breadcrumb text is checked by verify:seo href/title gates and
 * visible in dist HTML.
 */
export const PLANNING_CATEGORY_CRUMB_LABELS: Record<string, string> = {
  'agile-project-management': 'Agile Project Management (10)',
  'flowchart': 'Flowchart (6)',
  'gantt-chart': 'Gantt Chart (5)',
  'it-project-management': 'IT Project Management (3)',
  'job-costing': 'Job Costing (3)',
  'kanban-tools': 'Kanban Tools (3)',
  'pim': 'PIM (Product Information Management) (3)',
  'production-scheduling': 'Production Scheduling (2)',
  'product-management': 'Product Management (2)',
  'product-roadmap': 'Product Roadmap (2)',
  'professional-services-automation': 'Professional Services Automation (PSA) (2)',
  'project-management': 'Project Management (7)',
  'project-portfolio-management': 'Project Portfolio Management (PPM) (2)',
  'requirements-management': 'Requirements Management (2)',
  'strategic-planning': 'Strategic Planning (2)',
  'task-management': 'Task Management (3)',
  'team-management': 'Team Management (2)',
  'time-tracking': 'Time Tracking (7)',
};

export const BLUEPRINT_CRUMB_LABELS: Record<string, string> = {
  'speed-to-lead-5-minute-auto-responder': "The 5-Minute Speed-to-Lead Auto-Responder Protocol",
  'kanban-listing-escrow-contingency-engine': "Visual Kanban Closing & Condition Pipeline Engine",
  'pinterest-viral-pin-traffic-lead-funnel': "The Pinterest Viral Real Estate Traffic & Lead Funnel",
  '365-day-homeversary-client-referral-engine': "The 365-Day Homeversary Client Referral Engine",
  'open-house-qr-lead-capture-segmentation': "Open House QR Lead Capture & Rapid Segmentation",
  'ai-prompt-formula-listing-descriptions-client-nurture': "The Solo Agent AI Prompt & Follow-Up Formula",
};
