import { BlogPost, CaseStudy } from './types';

export const BASE_PRICE_RANGE = {
  PPL: { min: 45, max: 95 },
  PPA: { min: 95, max: 295 },
};

export const NICHE_DEMAND_MODIFIER = {
  ai_automation: 1.15,
  home_improvement: 0.95,
  software_dev: 1.25,
};

export const LOCATION_DEMAND_MODIFIER = {
  ireland: 1.0,
  uk: 1.1,
  usa: 1.15,
  poland: 0.85,
  canada: 1.05,
};

export const QUALITY_MODIFIER = {
  standard: 1.0,
  premium: 1.1,
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Pay-Per-Lead vs Retainer Agencies: What’s the Real Difference in 2026?',
    excerpt: 'Explore the shifting dynamics of lead acquisition. We contrast fixed retainers that guarantee nothing but effort with performance-driven PPL models.',
    category: 'Lead Generation',
    readTime: '6 min read',
    date: 'July 2, 2026',
    slug: 'pay-per-lead-vs-retainer',
    content: `For decades, the standard agency model has operated on the comfortable safety of the monthly retainer. You pay a marketing agency $3,000 to $6,000 a month. In return, they provide "brand awareness," slick reports with high impression counts, and beautiful slides. But what about real, bottom-line sales?

With a Pay-Per-Lead (PPL) model, the entire dynamic is inverted. You do not pay for setup fees, monthly maintenance, or unverified work. You only pay when a qualified prospect, verified by an objective lead-quality scoring engine, lands in your inbox or is put on your calendar.

Here is the breakdown:
- **Financial Risk:** In a retainer model, you carry 100% of the risk. If the campaign fails, you still pay. In a PPL model, Vantyx carries all the risk. We pay for the ads, the copy, and the tracking. We only get paid when we succeed.
- **Goal Alignment:** Retainer companies are incentivized to keep you on the hook for as long as possible while doing the bare minimum. Vantyx is incentivized to send you high-converting, high-quality leads as fast as possible, because that's our only path to revenue.

No long contracts. True performance marketing.`
  },
  {
    id: '2',
    title: 'What Is a Qualified Lead? How Vantyx’s AI Intent Score Works',
    excerpt: 'Stop wasting sales hours chasing cold email addresses. Learn how we evaluate and filter every single lead using 4 distinct intent signals.',
    category: 'Lead Generation',
    readTime: '5 min read',
    date: 'June 28, 2026',
    slug: 'what-is-qualified-lead-ai-intent',
    content: `Not all leads are created equal. Many agencies brag about getting $5 leads, but if 95% of those leads are disconnected phone numbers or people who "clicked by mistake," your sales team will quickly burn out.

At Vantyx, we developed the **AI Intent Engine**, a real-time scoring system that evaluates every lead before it reaches you.

Here are the 4 core pillars of our AI Intent Score:
1. **Budget Compatibility:** Does the prospect have a budget that matches your minimum target?
2. **Timeline Urgency:** Are they looking to start in 30 days, or are they just looking for inspiration for next year?
3. **Engagement Depth:** How thoroughly did they complete our interactive quiz funnels?
4. **Verified Decision Maker:** Have we cross-referenced their phone and email to ensure they are the legitimate stakeholder?

A lead is only sent if it scores above our strict high-intent threshold, saving your sales reps hours of empty chasing.`
  },
  {
    id: '3',
    title: 'How Much Should a Construction Company Pay Per Lead in Ireland?',
    excerpt: 'An objective look at acquisition costs in the Irish construction sector, detailing average margins and target costs-per-lead.',
    category: 'Industry Insights',
    readTime: '7 min read',
    date: 'June 25, 2026',
    slug: 'construction-cost-per-lead-ireland',
    content: `Construction projects have high ticket values. A single home extension, commercial refit, or new builds project can easily range from €20,000 to €250,000+. 

Because the average value of a closed deal is so high, paying €60 to €100 for a pre-qualified lead is an incredibly lucrative investment.

Let’s look at the math:
- Average extension deal: €45,000
- Average gross margin (20%): €9,000
- Leads needed to close 1 deal (typical conversion rate 10% on high-intent leads): 10 leads
- Cost per lead: €80
- Total client acquisition cost (CAC): €800
- Return on Ad Spend (ROAS): Over 11x your investment.

By paying strictly per lead, you can accurately scale your pipeline up or down depending on your crews' capacity.`
  },
  {
    id: '4',
    title: 'Why 8-Second Follow-Up Times Are the New Standard for Lead Conversion',
    excerpt: 'In 2026, lead decay happens in minutes. Discover how our automated Speed2Lead system contacts ready-to-buy prospects in seconds.',
    category: 'Paid Ads',
    readTime: '4 min read',
    date: 'June 18, 2026',
    slug: 'speed-to-lead-conversion-seconds',
    content: `The moment a customer submits an inquiry, they are at peak intent. Within 10 minutes, that intent drops by over 80%. If you wait until the next morning to call them, they’ve likely already filled out forms for three of your competitors.

This is why we built our **Speed2Lead System**. 

- **Instant Handshake:** The millisecond a lead submits a qualified quiz, our automated platform pings them.
- **SMS & Calendar Automation:** They are instantly routed to an interactive calendar booking screen to claim a time slot.
- **Your Team Gets Notified:** An automated notification lands on your reps' phones instantly, with all qualification details.

Speed is your ultimate competitive advantage. We ensure your business is always first to answer.`
  },
  {
    id: '5',
    title: '5 Signs Your Marketing Agency Is Wasting Your Retainer Budget',
    excerpt: 'Are you getting value, or are you just funding your agency’s overhead? Look out for these critical red flags in your monthly reports.',
    category: 'Industry Insights',
    readTime: '6 min read',
    date: 'June 14, 2026',
    slug: 'signs-agency-wasting-retainer',
    content: `If you are paying a standard agency a fixed retainer, ask yourself these questions:
1. **Are they reporting on vanity metrics?** (Impressions, reach, and page clicks instead of booked calls and sales).
2. **Is their communication slow?** (Taking days to respond to simple emails while sending a boilerplate report once a month).
3. **Do they keep asking for "more time" to prove results?** (If a campaign cannot produce a qualified lead within 30 days, the strategy is flawed).
4. **Are they running the same tired templates?** (Using outdated, generic ads instead of highly targeted interactive funnels).
5. **Do they have zero skin in the game?** (They make the exact same money whether your phone rings or stays dead silent).

If any of these sound familiar, it’s time to move to a pay-per-lead performance model.`
  },
  {
    id: '6',
    title: 'How Motor and Life Insurance Companies Can Generate Higher-Intent Leads Online',
    excerpt: 'The insurance market is highly competitive. Standard form landing pages don’t cut it anymore. Here is the blueprint to attract premium policies.',
    category: 'SEO',
    readTime: '8 min read',
    date: 'June 10, 2026',
    slug: 'insurance-high-intent-leads',
    content: `Insurance leads are notoriously difficult to qualify. Many buyers are just shopping around for the absolute lowest price without reading the terms.

To attract higher-intent clients who are willing to pay for premium coverage, you must:
- **Build Topical Authority:** Write comprehensive, direct guides on complex policy questions to rank first on search engines.
- **Interactive Policy Calculators:** Let users input their specific criteria to get an automated range estimate, pre-qualifying their interest.
- **Daily Ad Optimizations:** Exclude negative keywords aggressively so you aren't paying for clicks from unqualified searchers.

Vantyx manages this entire acquisition loop so you only talk to prospects who have verified decision-making authority.`
  },
  {
    id: '7',
    title: 'SEO for Construction Companies: How to Rank #1 in Your Local Market',
    excerpt: 'Rank higher on Google and build absolute trust before the client even calls. A step-by-step roadmap to search authority.',
    category: 'SEO',
    readTime: '9 min read',
    date: 'June 05, 2026',
    slug: 'seo-construction-rank-first',
    content: `Search Engine Optimization (SEO) is the ultimate source of high-quality leads because the user is actively searching for your service. 

To win at construction SEO:
1. **Target Commercial Niche Intent:** Don't just target "builders Tipperary." Target high-value keywords like "industrial steel structural builders Ireland."
2. **Schema Markup & Local Listings:** Ensure search engines can read your address, certifications, and project reviews instantly.
3. **Case Study Hubs:** Turn your completed projects into optimized content pages, rich with high-resolution imagery and keyword-rich text.

We construct a search powerhouse that consistently puts you at the top of Google organic results.`
  },
  {
    id: '8',
    title: 'Meta Ads vs Google Ads: Which Generates Better Leads for Industrial Companies?',
    excerpt: 'We analyze target demographics, cost-per-acquisition, and conversion velocity across Google search and social channels.',
    category: 'Paid Ads',
    readTime: '6 min read',
    date: 'May 30, 2026',
    slug: 'meta-vs-google-ads-industrial',
    content: `Should you run Google Ads or Meta Ads? The answer depends entirely on your industry and client buying cycle.

- **Google Ads (Pull Marketing):** Perfect for high-intent searchers. If someone searches "commercial roof repairs Cork," they need a roof repair right now. The cost-per-lead is higher, but the conversion rate is extremely high.
- **Meta Ads (Push Marketing):** Ideal for home improvements, hospitality, and insurance. By using visually engaging video ads and interactive quizzes, we can catch users while they are browsing and generate massive volumes of pre-qualified leads.

Our hybrid system integrates BOTH channels so you catch ready-to-buy searchers and tap into massive social feeds simultaneously.`
  },
  {
    id: '9',
    title: 'The True Cost of a Bad Lead (And How to Avoid Paying for Them)',
    excerpt: 'Bad data kills sales performance. Learn how unqualified contacts drain your budget and how to implement strict quality filters.',
    category: 'Industry Insights',
    readTime: '5 min read',
    date: 'May 24, 2026',
    slug: 'true-cost-bad-leads-filters',
    content: `Most businesses only look at the cost to buy a lead. They ignore the internal costs of chasing that lead.

- **Wasted Time:** If a sales rep spends 20 minutes calling, emailing, and logging notes for a lead that was never qualified, you've wasted valuable payroll.
- **Demoralization:** Sales teams who spend all day getting hung up on or dealing with incorrect phone numbers lose their drive.
- **Opportunity Cost:** While chasing dead leads, your team is missing the active, high-value clients who are ready to book.

Vantyx guarantees lead quality by screening out low-intent users before they can ever enter your pipeline.`
  },
  {
    id: '10',
    title: 'How Hospitality Businesses Can Fill Seasonal Gaps with Qualified Leads',
    excerpt: 'Corporate events, weddings, and off-season group bookings require specialized B2B outreach. Here is how we keep your calendar full.',
    category: 'Email Marketing',
    readTime: '7 min read',
    date: 'May 15, 2026',
    slug: 'hospitality-seasonal-bookings',
    content: `Hospitality and venue businesses thrive on weekends and summer months, but weekdays and winter seasons can be painfully quiet.

To fill these seasonal gaps:
- **Corporate Event Funnels:** Run targeted campaigns targeting administrative assistants and corporate event planners within a 100km radius.
- **Automated Email Follow-Ups:** Set up triggers to reach out to past corporate bookings exactly 9 months after their event to secure the annual rebook.
- **Pre-Packaged Off-Season Incentives:** Position mid-week group packages with pre-built landing pages designed for rapid reservation.

Vantyx creates a steady flow of B2B event inquiries so your kitchen and staff are occupied year-round.`
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: '1',
    clientName: 'Summit Life & Pensions',
    industry: 'Life Insurance',
    location: 'Ireland',
    challenge: 'Struggled to acquire high-intent life policy applications from qualified buyers in Ireland.',
    systemUsed: ['The Vantyx IQ Funnel™', 'Precision Traffic Engine'],
    result: {
      stat: '284',
      label: 'Verified Policy Applications in 90 Days',
      quote: 'We went from cold calling old databases to qualified policy-seekers waiting for our advisors. The closing velocity is incredible.'
    }
  },
  {
    id: '2',
    clientName: 'Apex Loft Conversions',
    industry: 'Home Improvement',
    location: 'United Kingdom',
    challenge: 'Wasted thousands on generic lead agencies selling shared, cold contact details to multiple contractors.',
    systemUsed: ['The Vantyx IQ Funnel™', 'Qualification Funnel'],
    result: {
      stat: '+185%',
      label: 'Increase in Signed Contracts',
      quote: 'No more competing on price with ten other builders. Every homeowner is pre-screened with a verified extension budget and booked straight onto our team’s schedule.'
    }
  },
  {
    id: '3',
    clientName: 'Premier Mortgages',
    industry: 'Mortgage Brokerage',
    location: 'United States',
    challenge: 'Attracting pre-approved homebuyers requiring complex mortgage structures with verified income proofs.',
    systemUsed: ['The Vantyx IQ Funnel™', 'Instant Routing Engine'],
    result: {
      stat: '€8.4M',
      label: 'Qualified Mortgage Pipeline',
      quote: 'Vantyx delivered real, motivated first-time buyers and switchers with complete deposit and salary documentation ready.'
    }
  }
];

export const TESTIMONIALS = [
  {
    quote: "Before Vantyx, we were spending blindly on ads. Now, every single lead we receive is a verified applicant with an active interest in a new life insurance policy.",
    author: "Eoin Gallagher",
    role: "Managing Director",
    company: "Summit Life & Pensions",
    industry: "Life Insurance",
    verifiedValue: "€184,000 Premium Written",
    avatarColor: "from-amber-500/20 to-yellow-500/20 text-vx-yellow border-vx-yellow/30",
    initials: "EG",
    logoText: "SUMMIT LIFE"
  },
  {
    quote: "We tried a retainer marketing agency for a year and got nothing but PDF reports. Vantyx had high-intent solar prospects booked directly into our calendar within 5 days.",
    author: "Sarah Jenkins",
    role: "VP of Growth",
    company: "Jenkins Solar & Glazing",
    industry: "Home Improvement",
    verifiedValue: "€92,000 Pipeline in 30 Days",
    avatarColor: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30",
    initials: "SJ",
    logoText: "JENKINS SOLAR"
  },
  {
    quote: "Chasing qualified buyers in real estate is brutal, but Vantyx cracked the code. They feed our brokerage team with pre-screened homebuyers looking for active viewings.",
    author: "Mark S.",
    role: "Head of Sales",
    company: "Symphony Brokers",
    industry: "Real Estate",
    verifiedValue: "410% ROI Performance Increase",
    avatarColor: "from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30",
    initials: "MS",
    logoText: "SYMPHONY REALTY"
  }
];

export const FAQS = [
  {
    question: "What is a pay-per-lead marketing model?",
    answer: "You only pay Vantyx for the qualified leads or shown appointments we actually deliver—never a flat monthly retainer. If we don't deliver leads, you don't pay us. This keeps our team 100% focused on performance."
  },
  {
    question: "How is this different from a retainer agency?",
    answer: "Retainer agencies charge monthly fees regardless of your results. They focus on impressions, clicks, and branding. With Vantyx, we carry 100% of the upfront build, ad spend, and landing page cost. We only make money when you get real results."
  },
  {
    question: "How much does a lead cost?",
    answer: "Our qualified leads typically range from €60 to €100 depending on your niche, location, and demand. Shown appointments range between €120 and €350. Contact our team to get a custom quote tailored to your business profile."
  },
  {
    question: "Is there a contract?",
    answer: "No. We offer a 1-month performance guarantee. You are never locked into long-term commitments. After 30 days, we look at the verified leads delivered, and you decide whether you want to continue, scale, or pause."
  },
  {
    question: "Which industries do you work with?",
    answer: "We focus exclusively on high-impact sectors: Life Insurance, Motor Insurance, Home Improvement, Mortgage Brokers, and Real Estate Brokers with dedicated sales setups across Ireland, UK, USA, Poland, and Canada."
  },
  {
    question: "How fast will I get my first lead?",
    answer: "Most clients see their first qualified leads hit their CRM or inbox within 7 days of system launch. Our timeline includes a 3-day build phase and direct campaign launch immediately after."
  },
  {
    question: "Do you work with small local businesses?",
    answer: "No. Our systems are built to generate consistent, high-volume lead flows across wider regions, states, or countries. We work with companies equipped with dedicated sales staff who are ready to handle significant scaling."
  }
];
