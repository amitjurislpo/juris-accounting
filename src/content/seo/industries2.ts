import type { SeoPageContent } from "./types";

export const industries2SeoPages: SeoPageContent[] = [
  {
    path: "/industries/construction-trades",
    title: "Construction Accounting Services | Juris CFO",
    metaDescription:
      "Construction accounting services with job costing, WIP schedules and retainage tracking so you see which jobs earn money. Book a call with Juris CFO.",
    h1: "Construction Accounting Services",
    answer:
      "Construction accounting services track revenue, cost and cash by job instead of by month. Juris CFO provides job-costed books, work-in-progress schedules and retainage tracking so contractors can see which projects are profitable and which are losing money.",
    sections: [
      {
        eyebrow: "Job Costing",
        heading: "What do construction accounting services include?",
        paragraphs: [
          "Construction accounting services code every labor, material and subcontractor cost to a job, then compare actual cost with the estimate. Construction bookkeeping services also keep overhead separate, so job margins are not blurred.",
          "Job costing for contractors, reviewed monthly, catches miscoded items before they distort a job report, which is the point of contractor bookkeeping.",
        ],
      },
      {
        eyebrow: "Revenue And Cash",
        heading: "Percentage of completion and retainage",
        paragraphs: [
          "Percentage of completion accounting recognizes revenue as work progresses, using costs to date against estimated total cost. Retainage accounting tracks held-back amounts separately, as retainage receivable and payable.",
        ],
        bullets: [
          "Job cost reports: estimate vs actual vs cost to complete",
          "WIP schedule showing overbilling and underbilling",
          "Retainage receivable and payable tracked apart",
          "Change orders recorded when approved",
        ],
      },
    ],
    faqs: [
      {
        question: "How does percentage of completion accounting work?",
        answer:
          "Under the common cost-to-cost method, you divide costs incurred to date by estimated total cost and apply that percentage to the contract price to get revenue earned. It relies on accurate monthly cost-to-complete estimates. Confirm method choice with your tax advisor.",
      },
      {
        question: "What is retainage in construction accounting?",
        answer:
          "Retainage is a portion of each progress billing that a customer holds back until completion. It is recorded as retainage receivable on your side and retainage payable on amounts you withhold from subcontractors, separate from regular receivables.",
      },
      {
        question: "What is the best accounting method for contractors?",
        answer:
          "It depends on project size, contract length and tax rules. Percentage of completion suits longer jobs, while completed-contract is often used for short ones. Juris CFO sets up the reporting; confirm the final method with your tax advisor.",
      },
      {
        question: "What is a WIP schedule and why does it matter?",
        answer:
          "A work-in-progress schedule lists each open job with contract value, cost to date, percent complete, earned revenue and billings. It reveals overbilling and underbilling, and lenders or bonding companies often ask for it.",
      },
      {
        question: "How does Juris CFO handle subcontractor payments and 1099s?",
        answer:
          "Juris CFO tracks subcontractor bills, payments and W-9s throughout the year, then prepares 1099-NEC information for payees above the IRS reporting threshold. Pricing is a tailored quote after a consultation.",
      },
    ],
  },
  {
    path: "/industries/agencies-consultancies-law-firms",
    title: "Law Firm Accounting Services | Juris CFO",
    metaDescription:
      "Law firm accounting services covering trust account reconciliation, retainers and billable time, plus agency and consultancy books. Talk to Juris CFO today.",
    h1: "Law Firm Accounting Services",
    answer:
      "Law firm accounting services combine standard bookkeeping with careful handling of client funds, retainers and billable time. Juris CFO supports trust account reconciliation and utilization reporting, while the firm remains responsible for its own ethics and compliance obligations.",
    // Body copy lives in components/industries/LawFirmIndustryPage.tsx.
    sections: [],
    faqs: [
      {
        question: "What do law firm accounting services include?",
        answer:
          "Law firm accounting services usually include bookkeeping, bank and credit-card reconciliations, financial statements, receivables and payables reporting, and, when scoped, trust account reconciliation. The exact deliverables are set out in your engagement letter.",
      },
      {
        question: "What is the difference between law firm bookkeeping and accounting?",
        answer:
          "Bookkeeping for law firms records and categorizes transactions and reconciles accounts. Accounting reviews those records, prepares financial statements, and explains what the numbers mean. Most firms need both.",
      },
      {
        question: "What is IOLTA accounting?",
        answer:
          "IOLTA accounting is the recordkeeping for Interest on Lawyers' Trust Accounts: pooled trust accounts for small or short-term client funds, where the interest goes to state legal-aid programs. Requirements vary by state, so check your state bar's rules.",
      },
      {
        question: "Can outsourced law firm accounting include trust-account support?",
        answer:
          "Yes. Law firm trust accounting support is included when it is confirmed in the written engagement scope. We agree the exact tasks, review steps, and the firm's continuing responsibilities before any trust-account work begins.",
      },
      {
        question: "How much does law firm accounting outsourcing cost?",
        answer:
          "Pricing depends on transaction volume, the number of accounts, the condition of existing records, and the services included. See our pricing page or book a consultation for a scoped quote.",
        link: { text: "pricing page", href: "/pricing" },
      },
      {
        question: "Do you also work with agencies and consultancies?",
        answer:
          "Yes. We provide bookkeeping, accounting, and reporting for consulting firms and agencies, including retainer tracking, utilization reporting, and separation of pass-through costs.",
      },
    ],
  },
  {
    path: "/industries/restaurants",
    title: "Restaurant Accounting Services | Juris CFO",
    metaDescription:
      "Restaurant accounting services that reconcile POS sales, track food cost and tips, and show prime cost clearly. Book a consultation with Juris CFO.",
    h1: "Restaurant Accounting Services",
    answer:
      "Restaurant accounting services reconcile daily sales, food cost, labor, tips and delivery-app payouts to the bank so owners see real margins. Juris CFO provides restaurant bookkeeping with POS reconciliation and prime cost reporting.",
    sections: [
      {
        eyebrow: "Daily Sales",
        heading: "How does POS reconciliation for restaurants work?",
        paragraphs: [
          "POS reconciliation for restaurants matches each day's sales, tax, tips and tender types to card settlements, cash deposits and delivery payouts. Restaurant bookkeeping services treat unexplained gaps as a control signal.",
        ],
      },
      {
        eyebrow: "Margins",
        heading: "Food cost and prime cost",
        paragraphs: [
          "Restaurant food cost accounting divides cost of goods sold by food sales. Prime cost adds total labor to cost of goods sold and is usually the largest controllable expense.",
          "A restaurant accountant should report both weekly or monthly, so trends are caught early.",
        ],
        bullets: [
          "Daily sales summaries with tax and tips separated",
          "Inventory counts feeding cost of goods sold",
          "Delivery payouts reconciled by platform",
          "Prime cost reported against sales",
        ],
      },
    ],
    faqs: [
      {
        question: "How to calculate food cost percentage for a restaurant?",
        answer:
          "Divide cost of goods sold by food sales. Cost of goods sold is beginning inventory plus purchases minus ending inventory. For example, 31,000 dollars of cost on 100,000 dollars of food sales is a 31 percent food cost.",
      },
      {
        question: "How to handle tip reporting and payroll in a restaurant?",
        answer:
          "Record card and reported cash tips, pay them through payroll and calculate the payroll taxes that apply, since tips are generally subject to FICA. Tip credit and tip pool rules vary by state, so confirm details with your advisor.",
      },
      {
        question: "How to account for delivery app fees?",
        answer:
          "Record the full order amount as sales and the commissions, marketing fees and adjustments as separate expenses rather than netting them. Then reconcile each payout report to the bank, since payouts arrive later than sales.",
      },
      {
        question: "What is a good prime cost for a restaurant?",
        answer:
          "Prime cost is cost of goods sold plus total labor, shown as a percentage of sales. Many operators aim for roughly 60 to 65 percent, but the right target varies by concept. Your own weekly trend matters most.",
      },
      {
        question: "How is restaurant bookkeeping priced at Juris CFO?",
        answer:
          "Juris CFO gives a tailored quote after a consultation. Cost drivers include number of locations, sales channels, payroll and tip complexity, sales tax filings and how much cleanup the existing books need.",
      },
    ],
  },
  {
    path: "/industries/consulting-services",
    title: "Accounting for Consultants | Juris CFO",
    metaDescription:
      "Accounting for consultants that tracks project profitability, retainers, contractor 1099s and estimated taxes. Book a free consultation with Juris CFO.",
    h1: "Accounting for Consultants",
    answer:
      "Accounting for consultants means tracking revenue and profit by client and engagement, not just in total. Juris CFO covers retainer and milestone billing, unbilled work, contractor payments and cash flow visibility.",
    sections: [
      {
        eyebrow: "Client Profit",
        heading: "What does accounting for consultants involve?",
        paragraphs: [
          "Consulting firm accounting shows revenue and cost by client, so you know which engagements earn their time. Bookkeeping for consultants also keeps business and personal money separate.",
          "Consultant bookkeeping services at Juris CFO run a monthly reconciliation and receivables review.",
        ],
      },
      {
        eyebrow: "Billing",
        heading: "Project billing and contractors",
        paragraphs: [
          "Project billing accounting matches revenue to work performed, with unbilled work and deferred retainers tracked monthly. Independent contractor payments and 1099s are recorded by person throughout the year.",
        ],
        bullets: [
          "Profit by client or engagement",
          "Retainers held as deferred revenue",
          "Contractor W-9s and payments organized",
          "Reimbursable expenses tracked separately",
        ],
      },
    ],
    faqs: [
      {
        question: "How to do bookkeeping as a consultant?",
        answer:
          "Use separate business accounts, record every invoice and payment by client, categorize expenses consistently and reconcile monthly. Track reimbursable expenses separately and review open receivables.",
      },
      {
        question: "How to track project profitability for a consulting firm?",
        answer:
          "Assign each invoice and direct cost, such as subcontractors, software and travel, to a project, then compare revenue with cost and hours spent. The effective hourly rate shows which engagements deserve repeat work.",
      },
      {
        question: "How to account for retainer billing?",
        answer:
          "Record retainers received in advance as deferred revenue, a liability, then recognize revenue as work is performed or the period passes. Treatment depends on your accounting method, so confirm it with your tax preparer.",
      },
      {
        question: "Do consultants need to send 1099s to subcontractors?",
        answer:
          "Generally, you collect a W-9 and file Form 1099-NEC for contractors paid above the IRS reporting threshold, typically due January 31. Confirm specifics and worker classification with your tax advisor.",
      },
      {
        question: "Should consultants pay quarterly estimated taxes?",
        answer:
          "Consultants without enough withholding usually pay estimated taxes quarterly based on expected net income. Current monthly books make estimates more accurate; confirm amounts and deadlines with your tax preparer.",
      },
    ],
  },
];
