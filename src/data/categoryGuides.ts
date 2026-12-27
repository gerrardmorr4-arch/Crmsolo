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

  'task-management': {
    heading: 'How to choose task management software that people actually update',
    intro: 'Task management software fails in a predictable way: it is bought to create clarity, then quietly becomes a second inbox that nobody trusts because half the real work lives in chat, email and memory. The tool that wins is rarely the one with the most views. It is the one where capturing a task takes seconds, ownership is unambiguous, and a manager can see what is blocked without asking for a status meeting. Judge every platform in this category against those three tests before you look at automations or dashboards.',
    sections: [
      { heading: 'Capture speed beats feature depth', paragraphs: [
        'Most tasks are born in a conversation, not at a desk. If adding one means opening an app, choosing a project, setting three fields and dismissing a template prompt, people will keep using sticky notes and messages instead. Look for fast capture from where work already happens: a keyboard shortcut, an email-to-task address, a chat integration, or a mobile quick-add that works offline. Then test it honestly — time how long it takes a non-technical teammate to add a task with an owner and a due date. Under fifteen seconds is a good sign; anything that needs training for basic capture will decay within a month.',
        'The opposite trap is a tool so flexible that every team invents its own system. Custom fields, statuses and tags are useful, but unlimited flexibility produces five incompatible workflows in one account, and reporting across them becomes meaningless. Prefer sensible defaults you can adjust slightly over a blank canvas you must design.',
      ]},
      { heading: 'One owner, one due date, visible blockers', paragraphs: [
        'A task with three assignees has no owner. Whatever platform you choose, enforce a house rule the software should make easy: exactly one accountable person, a due date that means something, and a way to flag blocked work that surfaces to whoever can unblock it. Check how the tool handles dependencies and waiting-on states, because a list of red overdue tasks with no reason attached teaches people to ignore red.',
        'Recurring work deserves the same scrutiny. If your team runs weekly reports, monthly closes or regular client check-ins, test how recurrences behave when someone completes a task late or skips a cycle. Some tools spawn duplicates, others silently drop the next occurrence — both erode trust in the list.',
      ]},
      { heading: 'What to watch in 2027', paragraphs: [
        'Expect AI assistance to move from summarising tasks to drafting them: turning meeting notes and message threads into assigned, dated tasks for human approval. That is genuinely useful for capture, but check the controls before enabling it — who approves AI-created tasks, what data leaves your workspace, and whether the feature is included or a per-seat add-on. Prices in this category also keep drifting upward as vendors bundle goals, docs and automation; in 2027, compare the tier you will actually need in a year, not the entry tier in the advertisement, and confirm renewal pricing in writing.',
      ]},
    ],
    checklist: [
      'Time a non-technical teammate adding a task with owner and due date; it should take seconds, not training.',
      'Enforce one owner per task and test how blocked or waiting work surfaces.',
      'Test recurring tasks completed late and skipped, and check for duplicates or silent drops.',
      'Confirm guest and client visibility on the tier you will buy, not the tier in the demo.',
      'Price the second year: per-seat growth, AI add-ons and renewal terms.',
    ],
    mistakes: [
      'Buying the most flexible tool and letting every team invent an incompatible system.',
      'Assigning tasks to groups, which means nobody is accountable.',
      'Letting due dates become decorative by never reviewing overdue work.',
      'Paying for goals, docs and automation bundles the team never opens.',
    ],
  },
  'kanban-tools': {
    heading: 'Kanban tools: when a board is enough, and when it is not',
    intro: 'A kanban board is the simplest honest picture of work: columns for stages, cards for jobs, movement left to right. That simplicity is exactly why kanban tools spread — and why they disappoint when a team quietly needs dependencies, deadlines across projects, or reporting a board cannot give. The buying question is not which board looks best. It is whether your work is a flow to be visualised or a plan to be scheduled, because those need different software.',
    sections: [
      { heading: 'Work-in-progress limits are the point', paragraphs: [
        'Kanban is not a to-do list drawn as columns; its discipline is limiting how much is in progress at once so work finishes instead of starting. Check whether the tool supports column limits and makes breaches visible, and whether cards can show age — how long a card has sat in a column is usually more revealing than how many cards there are. A board where everything is in progress and nothing moves is a wall of good intentions.',
        'Also test what a card can carry without becoming a document: checklists, attachments, comments and due dates should be one click away, and moving a card should not require opening it. If updating the board feels like paperwork, the board will lag reality by days and stop being trusted in meetings.',
      ]},
      { heading: 'Boards versus plans', paragraphs: [
        'Boards answer "where is everything?" They do not answer "will we hit the date?" If your work has hard deadlines, dependencies between teams, or capacity limits, you need timeline views, dependency handling and workload reporting alongside the board — or a different category of tool altogether. Many kanban products now add those views on higher tiers, so check which tier unlocks them before assuming the entry price is your price.',
        'Swimlanes, filtering and saved views matter more than they sound once a board passes fifty cards. Test the board at your real volume, with your real card titles, and see whether a new joiner can find their work in under a minute.',
      ]},
      { heading: 'What to watch in 2027', paragraphs: [
        'Boards are absorbing automation and AI triage: auto-assigning cards, suggesting due dates, flagging stale work. Useful, provided a human can see and override what the automation did. In 2027 also watch pricing fences — timeline views, guests and automation runs are the features most often moved up a tier at renewal. If your workflow depends on one of them, get the tier and price confirmed for the contract term, and keep an export of your boards so switching stays possible.',
      ]},
    ],
    checklist: [
      'Set work-in-progress limits in the trial and see whether breaches are visible at a glance.',
      'Load the board with realistic volume and test filtering, swimlanes and card age.',
      'Check which tier unlocks timeline views, dependencies and automation runs.',
      'Confirm guests and clients see only their cards, on the tier you will buy.',
      'Export a board and confirm the data is usable outside the tool.',
    ],
    mistakes: [
      'Using columns as a prettier to-do list with no work-in-progress limits.',
      'Letting one board grow to hundreds of cards nobody can scan.',
      'Buying a board when the real problem is deadlines and dependencies.',
      'Discovering at renewal that the timeline view moved to a higher tier.',
    ],
  },
  'gantt-chart': {
    heading: 'Gantt chart software without the false precision',
    intro: 'A Gantt chart promises certainty: bars, dependencies and a finish date. Used well, it is the clearest way to show a client or a team how work sequences and where a delay actually matters. Used badly, it is a beautiful fiction updated the night before the meeting. The difference is rarely the software. It is whether dependencies are real, durations are honest, and someone owns keeping the plan current. Choose a tool that makes those three things easy, and be suspicious of any demo with a perfectly cascading plan.',
    sections: [
      { heading: 'Dependencies and the critical path', paragraphs: [
        'The value of a Gantt chart is the dependency chain: if the foundations slip a week, what else moves? Test how the tool handles the four dependency types, lags and leads, and whether it highlights the critical path — the sequence with no slack. Then break the plan on purpose: drag a predecessor late and watch whether successors move, whether conflicts are flagged, and whether the finish date updates honestly or silently absorbs the delay.',
        'Baselines matter just as much. You need to compare today\u2019s plan against the original commitment, or every slip quietly becomes the new normal. Check that baselines are available on your tier and that variance reporting is readable by someone who did not build the plan.',
      ]},
      { heading: 'Who updates it, and how often', paragraphs: [
        'A Gantt chart is only as current as its last update, so the real evaluation is effort: can the people doing the work update progress from where they already are, or does one planner re-type everyone\u2019s status every Friday? Tools that connect tasks to the chart — complete the task, the bar moves — survive. Standalone charting tools fed by manual entry decay into presentation graphics.',
        'Resource views deserve a test too. A plan that needs one person in three places at once is not a plan. Check overallocation warnings and how easily work can be levelled or reassigned without breaking dependencies.',
      ]},
      { heading: 'What to watch in 2027', paragraphs: [
        'Expect more AI scheduling assistance: suggested durations from past projects, automatic rescheduling around absences, risk flags on tasks likely to slip. Treat these as prompts for a human planner, not as truth — the model does not know your client, your weather or your inspector. In 2027, also check data portability before committing: a multi-year programme locked in a proprietary format is expensive to move, so confirm export to common formats and what happens to your plans if you cancel.',
      ]},
    ],
    checklist: [
      'Break the plan in the trial: move a predecessor and verify successors, conflicts and finish date update honestly.',
      'Confirm baselines and variance reporting are on the tier you will buy.',
      'Test resource overallocation warnings with one person double-booked.',
      'Check that completing tasks updates the chart without manual re-entry.',
      'Confirm export formats and what happens to plans on cancellation.',
    ],
    mistakes: [
      'Drawing bars with no real dependencies, producing a picture instead of a plan.',
      'Reporting percentage complete that nobody can verify.',
      'Letting one planner re-type status weekly until updates stop.',
      'Presenting the finish date as certain when durations were guesses.',
    ],
  },
  'time-tracking': {
    heading: 'Time tracking software: accurate hours without surveillance creep',
    intro: 'Time tracking sits on a fault line: businesses need accurate hours for billing, payroll and costing, while the people being tracked reasonably ask what else is being watched. The tools that work long term are the ones that make honest entry effortless and keep the purpose narrow and transparent. If your team experiences the software as surveillance, the data will be gamed, late or fictional — and you will have paid for numbers you cannot trust.',
    sections: [
      { heading: 'Entry friction decides data quality', paragraphs: [
        'The best predictor of accurate timesheets is how little effort entry takes. Timers that start from the task, calendar or job the person is already looking at beat a separate portal visited on Friday afternoon. Test the mobile experience where work actually happens, including offline entry for sites with poor signal, and check how corrections work — people will forget to stop timers, and a humane edit flow with an audit trail beats rigid locking that encourages rounding everything to whole hours.',
        'Rounding rules, minimum increments and approval flows should match how you bill and pay. If clients are billed in six-minute units or payroll runs weekly with overtime thresholds, confirm the tool models that natively rather than exporting to a spreadsheet for surgery every cycle.',
      ]},
      { heading: 'Purpose, privacy and trust', paragraphs: [
        'Decide in writing what the data is for — client billing, job costing, payroll, capacity planning — and configure the tool to collect that and no more. Screenshot capture, keystroke logging and always-on location tracking change the relationship with your team and, in many jurisdictions, carry legal obligations. If a vendor\u2019s headline feature is monitoring, ask whether you need it, and how you would explain it to the people being monitored.',
        'Visibility cuts both ways: let people see their own data, their billable ratio and how their hours were used. Transparency is what separates a costing tool from a spying tool in practice, whatever the brochure says.',
      ]},
      { heading: 'What to watch in 2027', paragraphs: [
        'Automatic time capture from calendars, documents and app usage will keep improving, and AI-drafted timesheets for human approval are becoming normal. The questions to ask in 2027 are about consent and correction: what is captured, where is it processed, who can see the raw activity, and how easily can a person fix a wrong entry? Also watch per-seat pricing as tracking gets bundled into broader suites — a cheap timer that forces a suite upgrade for reporting is not cheap.',
      ]},
    ],
    checklist: [
      'Test entry where work happens, including mobile and offline, and time it.',
      'Confirm rounding, overtime and approval rules match billing and payroll exactly.',
      'Write down the purpose of tracking and disable collection beyond it.',
      'Check employees can see and correct their own data with an audit trail.',
      'Verify exports into your accounting and payroll systems before signing.',
    ],
    mistakes: [
      'Buying monitoring features you cannot justify to the team.',
      'Expecting Friday-afternoon recall to produce billable accuracy.',
      'Locking timesheets so corrections become rounding and guesswork.',
      'Tracking hours that nobody reviews or uses for costing.',
    ],
  },
  'product-management': {
    heading: 'Product management software: roadmaps people can trust',
    intro: 'Product management tools promise one home for feedback, roadmaps, prioritisation and release planning. The failure mode is a roadmap that looks authoritative and means nothing: dates nobody committed to, priorities set by whoever shouted last, and customer feedback filed where it never influences a decision. Software cannot fix that, but the right tool makes the honest workflow the easy workflow — evidence linked to decisions, and a roadmap that distinguishes commitment from intention.',
    sections: [
      { heading: 'Feedback to decision, visibly', paragraphs: [
        'Test the full loop: a customer request arrives, gets tagged and deduplicated, accumulates evidence, and eventually influences a prioritised item whose status the customer can be told about. If feedback lives in one module and the roadmap in another with no link between them, you have bought two filing cabinets. Check how duplicates merge, how revenue or segment weighting works if you use it, and whether sales and support can contribute without full licences.',
        'Prioritisation frameworks — scoring models, opportunity trees, simple stack ranking — are only useful if the inputs are visible. A score nobody can interrogate becomes a rubber stamp. Prefer tools where the reasoning sits next to the ranking.',
      ]},
      { heading: 'Roadmaps: now, next, later beats fake dates', paragraphs: [
        'Date-based roadmaps for work that is genuinely exploratory create broken promises. Look for horizon views — now, next, later — alongside date views for committed releases, and check audience controls: the board view, the sales view and the public view should come from one source with different detail, not three manually maintained copies. When dates do appear, the tool should make confidence and dependencies visible rather than implying certainty.',
        'Release and launch coordination is the other half: checklists, stakeholder updates and changelog drafting. If launches still run from a spreadsheet, ask why before buying more roadmap features.',
      ]},
      { heading: 'What to watch in 2027', paragraphs: [
        'AI summarisation of feedback at scale is the headline feature everywhere, and it is useful for clustering themes across thousands of requests. In 2027, interrogate it: can you trace a summary back to the underlying customer words, correct a misclassification, and keep sensitive feedback out of training data? Also expect continued consolidation — product tools being absorbed into broader work suites — so check export quality for feedback and roadmap data before a multi-year commitment.',
      ]},
    ],
    checklist: [
      'Run one real customer request through capture, dedupe, prioritisation and status update.',
      'Confirm board, sales and public roadmap views come from one source.',
      'Check horizon planning alongside dates, with confidence made visible.',
      'Verify feedback contributors in sales and support do not need full licences.',
      'Test export of feedback and roadmap data in a usable format.',
    ],
    mistakes: [
      'Publishing date roadmaps for exploratory work and breaking promises quarterly.',
      'Collecting feedback that never visibly influences a decision.',
      'Maintaining separate roadmap copies for every audience by hand.',
      'Letting an opaque priority score replace an actual decision.',
    ],
  },
  'team-management': {
    heading: 'Team management software: visibility without micromanagement',
    intro: 'Team management software bundles goals, workload, one-to-ones, feedback and sometimes performance reviews into one place. Bought well, it replaces scattered documents and gives managers a fair, current picture. Bought badly, it becomes a reporting burden where people perform activity for the dashboard. The evaluation question is whether the tool reduces the cost of good management — clear goals, balanced workload, regular conversations — or merely digitises status theatre.',
    sections: [
      { heading: 'Workload first, goals second', paragraphs: [
        'The most immediately useful view in this category is honest workload: who is overloaded, who has capacity, and what happens to deadlines when someone is away. Test how workload is calculated — task counts flatter, estimated hours are better, and both need a way to account for meetings and non-project work. If the tool cannot show that one person is carrying three critical paths, its goal dashboards are decoration.',
        'Goals and OKRs then need to connect to the work itself. A goal that updates only when someone remembers to type a percentage will be stale at review time. Prefer goals linked to projects or metrics that move on their own, with a lightweight check-in rhythm the tool prompts rather than polices.',
      ]},
      { heading: 'Conversations and fairness', paragraphs: [
        'One-to-one notes, feedback and review cycles involve sensitive data. Check permissions carefully: who can see notes, what happens when a manager changes, what an employee can see about themselves, and how data exports if someone leaves. In many jurisdictions employees have rights over this data; the tool should make honouring them straightforward, not a support ticket.',
        'Also test the manager\u2019s weekly cost. If keeping the system current takes longer than the conversations it supports, managers will batch-update before reviews and the data will describe the review, not the work.',
      ]},
      { heading: 'What to watch in 2027', paragraphs: [
        'AI drafting of reviews, summaries of one-to-ones and sentiment signals from messages are spreading fast in this category. In 2027, treat each as a policy decision before a feature toggle: what is analysed, who sees it, can employees opt out or correct it, and does it comply with employment and privacy law where your team works? Vendors will also keep bundling engagement surveys and recognition into suites; buy the modules you will run properly rather than the bundle that demos well.',
      ]},
    ],
    checklist: [
      'Test workload views with realistic hours, meetings and absence included.',
      'Confirm goals update from linked work or metrics, not manual percentages.',
      'Audit permissions for one-to-one notes, feedback and review data.',
      'Time the manager\u2019s weekly upkeep; it must cost less than the conversations.',
      'Check employee data export and deletion handling before rollout.',
    ],
    mistakes: [
      'Measuring activity instead of workload, outcomes and fairness.',
      'Launching OKRs with no link to actual projects or metrics.',
      'Collecting sensitive feedback with unclear visibility rules.',
      'Buying the full suite and running none of it properly.',
    ],
  },
};
