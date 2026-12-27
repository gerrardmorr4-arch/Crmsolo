/**
 * Original editorial deep-dives for the category pages that earn the most
 * search impressions. Written from the evaluation criteria and vendor
 * documentation for each category — no testimonials, no invented statistics,
 * and no claim of first-hand lab testing (see /methodology).
 */
export interface CategoryGuide {
  heading: string;
  intro: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  checklist: string[];
  mistakes: string[];
}

export const CATEGORY_GUIDES: Record<string, CategoryGuide> = {
  'job-costing': {
    heading: 'How to choose job costing software without overbuying',
    intro:
      'Job costing software answers one question while there is still time to act on it: is this job making money, and if not, which cost line moved? A spreadsheet can answer that after the fact. The reason contractors pay for dedicated software is timing — labour, materials, subcontractor commitments and change orders land in one place during the job, so a margin problem shows up in week three instead of at final account. That only works if the tool matches how your business actually bills, so the buying decision should start with your billing model, not with a feature list.',
    sections: [
      {
        heading: 'Start with how you bill: progress, fixed price, or cost-plus',
        paragraphs: [
          'Commercial contractors who bill by percentage of completion need work-in-progress (WIP) reporting: how much cost has been incurred, how much has been billed, and whether the job is over- or under-billed against its stage of completion. That is the world of AIA-style progress billing, retainage tracking and commitment management, and it is where a platform such as Procore Financial Management is aimed. Residential builders and remodelers usually bill differently — deposits, stage payments and client-approved selections — so a tool built around client portals, allowances and change-order approval, such as Buildertrend, often fits better even though both are labelled "job costing".',
          'If you work cost-plus, the critical feature is neither of those: it is a clean audit trail from every receipt, timesheet and subcontractor invoice to the invoice you send the client. Ask any vendor to show you, in a demo with sample data, how a single material purchase travels from purchase order to client billing. If that path needs manual re-entry, the software will not save the time it promises.',
        ],
      },
      {
        heading: 'Labour burden is where estimates quietly die',
        paragraphs: [
          'The most common reason a job that looked profitable on paper loses money is labour burden: wages are only part of the cost of an hour on site once payroll taxes, insurance, benefits and overtime rules are added. Software that multiplies hours by the bare wage rate flatters every estimate. When you evaluate a platform, check whether burden can be set per employee, per trade or as a blended rate, and whether overtime is costed at the rate you actually pay. Then compare one recent finished job: enter its real hours and see whether the software reproduces the margin you actually made. That single exercise tells you more than any feature comparison.',
          'The same discipline applies to materials. Prices move between estimate and purchase, so look for committed-cost tracking — purchase orders and subcontractor agreements recorded when they are signed, not when the invoice arrives. A budget-versus-actual report that only knows about paid invoices will always look healthier than the job really is.',
        ],
      },
      {
        heading: 'Accounting sync matters more than dashboards',
        paragraphs: [
          'Every platform in this category promises integration with accounting suites such as QuickBooks Online, Xero or Sage, but "integration" ranges from a one-way export to genuine two-way sync of cost codes, vendors and bills. Two-way sync is what prevents the classic failure mode: the field team trusts the job costing tool, the bookkeeper trusts the ledger, and the two disagree at month end. Before signing, confirm which objects sync in which direction, how cost codes map between systems, and what happens when someone edits a bill in the accounting package after it has synced.',
          'Also check who has to do daily data entry. Job costing is only as current as the last timesheet. If your crews will not log time in an app every day, a simpler tool they will actually use beats a powerful one fed with week-old guesses. Mobile timecards, photo receipts and offline entry are not conveniences here; they are the difference between live margins and archaeology.',
        ],
      },
      {
        heading: 'When you do not need job costing software yet',
        paragraphs: [
          'If you run one or two jobs at a time, bill fixed prices, and already reconcile every job in your accounting package, dedicated software may add cost without adding insight. The trigger to buy is usually one of three things: you cannot tell which jobs made money until months later, change orders are approved verbally and disputed at the end, or a second crew makes spreadsheet tracking fall behind. Until then, disciplined cost codes in your existing accounting tool are a reasonable holding position — and they make migration easier later, because your cost structure is already clean.',
        ],
      },
    ],
    checklist: [
      'Rebuild one finished job in the trial and check the software reproduces its real margin, including labour burden.',
      'Confirm two-way sync with your accounting package, object by object: cost codes, vendors, bills, payments.',
      'Check committed costs: purchase orders and subcontractor agreements must hit the budget when signed, not when invoiced.',
      'Test daily entry with the people who will do it — timesheets and receipts from a phone, offline if your sites have poor signal.',
      'Price the whole contract, not the headline: per-user fees for field staff, implementation, and what happens at renewal.',
    ],
    mistakes: [
      'Buying commercial progress-billing software for a residential stage-payment business, or the reverse.',
      'Costing labour at the wage rate and forgetting burden, then blaming the software for thin margins.',
      'Letting the field tool and the accounting ledger drift apart because sync was one-way.',
      'Signing an annual enterprise contract before a single real job has been run through the system.',
    ],
  },
  'project-management': {
    heading: 'How to choose project management software that your team will keep using',
    intro:
      'Most project management software does not fail on features. It fails in the third week, when updating the board feels like extra work and people drift back to messages and spreadsheets. The platforms compared here — Monday.com, Asana and ClickUp — can all run a serious workload, so the useful question is narrower: which one matches the way your work actually arrives, who needs to see it, and how much structure your team will tolerate before it starts working around the tool?',
    sections: [
      {
        heading: 'Match the tool to the shape of your work',
        paragraphs: [
          'If your work is a pipeline — leads, listings, orders, cases moving through stages — a visual board with custom columns is the natural fit, and Monday.com is built around exactly that: boards that behave like flexible tables, with automations when a status changes. If your work is a web of dependencies, where one task belongs to several projects and deadlines cascade, Asana\'s model of tasks that can live in multiple projects without duplication is the differentiator. If your problem is tool sprawl — tasks in one app, documents in another, goals in a third — ClickUp\'s bet is consolidation, at the cost of a denser interface to learn.',
          'A practical test: take your five most common recurring workflows and rebuild each one in a free trial, exactly as it happens today, including the awkward parts — client approvals, handovers, the spreadsheet someone insists on keeping. The platform where the awkward parts need the fewest workarounds is usually the right one, whatever the feature comparison says.',
        ],
      },
      {
        heading: 'Automations and views: useful, until they are not',
        paragraphs: [
          'Every platform here offers no-code automations: when a status changes, notify someone, create a task, set a date. Used sparingly, these remove the chasing messages that eat a manager\'s day. Used enthusiastically, they create a system nobody understands, where tasks appear and move for reasons no one can explain. A good rule is that every automation should replace a message a human currently sends every week; if it does not, it is decoration. The same applies to views. List, board, calendar, Gantt and workload views of the same data are genuinely valuable — different people think differently — but each view someone maintains by hand is a liability. Views should be generated from the data, never updated separately.',
          'Permissions deserve the same scrutiny. Solo operators and small teams often need clients or contractors to see part of a project without seeing everything. Check guest access carefully: what a guest can view, whether guests cost a seat, and whether sharing a board shares its automations and files too. This is where pricing tiers quietly bite, because the plan that fits your team size may not be the plan that allows the sharing you need.',
        ],
      },
      {
        heading: 'Pricing: count seats the way the vendor counts them',
        paragraphs: [
          'Headline per-user prices are the least useful number on a pricing page. Some platforms sell seats in packs, so a team of four pays for five. Some charge for guests, some do not. Automations, dashboards and storage often have monthly allowances that a busy team can exhaust, pushing you up a tier for one feature. Before committing, price your real configuration: every staff seat, every regular guest, the tier that includes the automations and permissions you tested in the trial, billed the way you will actually pay. Then check what renewal looks like, because introductory and annual-billing discounts can make year two a surprise.',
          'For a solo agent or a very small team, be honest about scale. A free tier or a single-seat plan of a general tool, or even a CRM with a built-in pipeline, may cover listing-to-closing work without a separate project platform at all. Project management software earns its keep when several people, or several parallel workstreams, need one shared picture of who is doing what by when.',
        ],
      },
      {
        heading: 'Rollout: one workflow, one owner, thirty days',
        paragraphs: [
          'The rollouts that stick share a pattern. Start with one workflow that hurts — transaction coordination, content production, client onboarding — and move only that into the tool. Name one owner who keeps statuses honest and deletes stale tasks. Agree that if it is not in the tool, it is not agreed, and hold that line for a month. Only then add the next workflow. Teams that migrate everything at once spend their first month configuring instead of working, and the tool gets blamed for the disruption.',
        ],
      },
    ],
    checklist: [
      'Rebuild your five most common workflows in the trial, including client approvals and handovers.',
      'Price the real configuration: staff seats, guest seats, seat-pack rounding, and the tier your automations need.',
      'Check guest permissions by actually inviting an external email address during the trial.',
      'Confirm data export — tasks, comments, files and custom fields — before your history lives in the tool.',
      'Start with one workflow and one named owner for the first thirty days.',
    ],
    mistakes: [
      'Choosing on feature count, then discovering the team only uses the board view.',
      'Building automations nobody can explain, so tasks move and nobody trusts the board.',
      'Forgetting guest and seat-pack pricing until the first invoice.',
      'Migrating every workflow at once instead of proving value on one.',
    ],
  },
  'agile-project-management': {
    heading: 'Agile software: what the boards do, and what they cannot do for you',
    intro:
      'Agile project management software — Jira, Linear and ClickUp in this category — exists to make a simple loop visible: a prioritised backlog, a short cycle of work, and an honest picture of what got finished. The tools differ in how much ceremony they impose and how deeply they connect to the code itself. Choosing well means deciding how your team really works first, because software can enforce a process, but it cannot invent one.',
    sections: [
      {
        heading: 'Scrum, Kanban, or a hybrid you will actually follow',
        paragraphs: [
          'Scrum suits teams that can commit to a fixed sprint: plan a batch of work, protect it from interruption, review what shipped. Kanban suits work that arrives continuously — support, operations, marketing requests — where the discipline is limiting how much is in progress at once rather than batching it. Many small teams run a hybrid: a weekly planning rhythm with a Kanban board and no story points. That is legitimate. What does not work is buying a tool configured for full Scrum, with estimation, velocity charts and sprint ceremonies, when the team\'s real rhythm is "whatever the client asked for this morning". The board will be abandoned within a month, and the team will conclude that agile does not work for them.',
          'Jira is the most configurable of the three and the deepest in engineering workflows — issue types, permission schemes, marketplace apps, and tight links to repositories and deployments. Linear takes the opposite bet: a fast, opinionated interface with cycles and roadmaps, minimal configuration, and keyboard-first navigation that product teams tend to adopt quickly. ClickUp sits between them, offering sprints and points alongside documents and goals, which suits hybrid teams that do client work and product work in the same place.',
        ],
      },
      {
        heading: 'Estimation and velocity: planning aids, not performance scores',
        paragraphs: [
          'Story points and velocity charts are forecasting tools. They help a team say "at our recent pace, this backlog is about six weeks of work" with some evidence behind it. They stop working the moment they are used to judge individuals: estimates inflate, hard tickets get avoided, and the numbers become theatre. If you adopt estimation, keep it coarse, review it at team level, and expect the first few cycles to be calibration rather than commitment. Teams that skip points entirely and forecast from completed-item counts are not doing agile wrong; they are using a simpler instrument for the same job.',
          'Burndown and cumulative-flow charts earn their place when they start a conversation early — work piling up in review, for example, usually means review capacity, not developer effort, is the constraint. If nobody looks at the chart in the weekly review, turn it off and keep the board simple.',
        ],
      },
      {
        heading: 'Integration with the work itself',
        paragraphs: [
          'For software teams, the decisive feature is often not the board but the plumbing: branches and pull requests linked to issues automatically, deployments updating ticket status, and bug reports arriving with context attached. Jira and Linear both do this well, with different trade-offs in configurability versus speed. For non-software teams, the equivalent plumbing is forms, email-to-task, calendar and document links — the routes by which work enters the board without someone retyping it. Evaluate the two or three integrations your team will touch daily, in the trial, with real accounts. A marketplace of thousands of apps is worth less than one integration that works the way you need.',
          'Data residency and permissions matter once clients or regulated work are involved. Check where data is hosted, what guest and client roles can see, and whether audit logs exist on the tier you will buy. These are unglamorous questions that are cheap to ask before migration and expensive to discover afterwards.',
        ],
      },
      {
        heading: 'When agile software is the wrong purchase',
        paragraphs: [
          'If you are a solo operator or a two-person team, a simple board in a general tool — or the pipeline already inside your CRM — will usually carry the workload without sprint machinery. Agile platforms pay off when several people share a backlog, priorities change weekly, and someone needs a defensible forecast. Buying one to look organised, without a planning rhythm to feed it, produces a beautifully structured backlog that nobody trusts.',
        ],
      },
    ],
    checklist: [
      'Decide Scrum, Kanban or hybrid from your real work rhythm before configuring anything.',
      'Run one real cycle in the trial with the whole team, not a demo project.',
      'Test the two integrations you will use daily — repository, forms, calendar or documents.',
      'Check guest/client visibility and data-hosting region on the tier you will actually buy.',
      'Agree how forecasts will be used, and that velocity is never an individual performance score.',
    ],
    mistakes: [
      'Configuring full Scrum ceremony for work that arrives continuously.',
      'Using story points and velocity to rank individuals, which corrupts every estimate.',
      'Choosing on marketplace size instead of the integrations used every day.',
      'Buying sprint software for a solo workload a simple board would cover.',
    ],
  },
};
