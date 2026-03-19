// ─────────────────────────────────────────────
// AMBASSADOR DIGITAL MARKETER — Content Data
// ─────────────────────────────────────────────

export const PAIN_POINTS = [
  {
    id: "01",
    title: "Invisible Online",
    description:
      "Your competitors show up first on Google. Customers search for restaurants like yours and never find you.",
  },
  {
    id: "02",
    title: "Social Media Silence",
    description:
      "You post every day but see zero reservations or sales. Likes don't pay the bills.",
  },
  {
    id: "03",
    title: "Damaged Reputation",
    description:
      "One unanswered bad review is costing you dozens of potential customers every week.",
  },
  {
    id: "04",
    title: "Ad Budget Wasted",
    description:
      "You've tried Google or Facebook ads and burned money with nothing to show for it.",
  },
  {
    id: "05",
    title: "No Time to Market",
    description:
      "Running a restaurant is a full-time job. You don't have hours to manage marketing on top of it.",
  },
  {
    id: "06",
    title: "Not Enough Reviews",
    description:
      "Your food is great but your review count is low. New customers choose the restaurant with more social proof.",
  },
];

export const SERVICES = [
  {
    id: "local-seo",
    icon: "📍",
    title: "Local SEO",
    shortDesc:
      "Get found by hungry customers searching for restaurants like yours in your area.",
    fullDesc:
      "We optimize your Google Business Profile, build local citations, and create content strategies that push your restaurant to the top of local search results — where your customers are already looking.",
    benefits: [
      "Google Business Profile optimization",
      "Local keyword targeting",
      "Citation building",
      "Map pack ranking",
    ],
  },
  {
    id: "social-media",
    icon: "📲",
    title: "Social Media Management",
    shortDesc:
      "Consistent, on-brand social presence that drives real engagement and foot traffic.",
    fullDesc:
      "We handle your Instagram, Facebook, and TikTok — from content creation to community management. Every post is designed to convert scrollers into diners.",
    benefits: [
      "Content creation & scheduling",
      "Community management",
      "Story & reel production",
      "Monthly performance reports",
    ],
  },
  {
    id: "paid-advertising",
    icon: "🎯",
    title: "Paid Advertising",
    shortDesc:
      "Google and Meta ads that put your restaurant in front of the right people at the right moment.",
    fullDesc:
      "We run and manage targeted ad campaigns on Google and Meta with proven restaurant-specific strategies. Every dollar is tracked and optimized for maximum return.",
    benefits: [
      "Google Ads management",
      "Meta / Facebook Ads",
      "Audience targeting",
      "Full ROI tracking",
    ],
  },
  {
    id: "reputation-management",
    icon: "⭐",
    title: "Reputation Management",
    shortDesc:
      "Monitor, respond to, and grow your restaurant's online reputation across all platforms.",
    fullDesc:
      "We monitor all review platforms, craft professional responses, and implement strategies to turn unhappy customers into loyal advocates — while showcasing your wins.",
    benefits: [
      "Review monitoring (Google, Yelp, TripAdvisor)",
      "Professional response drafting",
      "Reputation recovery",
      "Monthly reputation report",
    ],
  },
  {
    id: "review-generation",
    icon: "💬",
    title: "Review Generation",
    shortDesc:
      "Systematically grow your 5-star reviews without awkward asks or manual follow-ups.",
    fullDesc:
      "We implement automated review generation systems that encourage your happy customers to leave reviews at the perfect moment — dramatically increasing your review count and average rating.",
    benefits: [
      "Automated review requests",
      "SMS & email follow-ups",
      "Review funnel setup",
      "Multi-platform targeting",
    ],
  },
  {
    id: "website-optimization",
    icon: "💻",
    title: "Website Optimization",
    shortDesc:
      "Turn your website into a reservation-generating machine that works while you sleep.",
    fullDesc:
      "We audit and optimize your website for speed, mobile experience, and conversion — so that every visitor has the best chance of becoming a paying customer.",
    benefits: [
      "Speed & performance audit",
      "Mobile optimization",
      "Conversion rate optimization",
      "SEO-friendly structure",
    ],
  },
];

// TODO: Replace with real testimonials once collected
export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Ambassador completely transformed our online presence. We went from being invisible on Google to getting 40+ new customer calls per month. The ROI speaks for itself.",
    name: "Maria Gonzalez",
    title: "Owner",
    restaurant: "La Mesa Restaurant",
    avatar: null, // TODO: replace with real photo path
  },
  {
    id: 2,
    quote:
      "We were skeptical about digital marketing, but the team at Ambassador delivered real, measurable results within 60 days. Our Google reviews went from 18 to over 90.",
    name: "David Chen",
    title: "General Manager",
    restaurant: "Golden Garden Kitchen",
    avatar: null, // TODO: replace with real photo path
  },
  {
    id: 3,
    quote:
      "Best investment we made for the restaurant. Our weekend reservations are fully booked weeks in advance now. Jean and the team are incredibly professional.",
    name: "Sofia Ramirez",
    title: "Co-Owner",
    restaurant: "Sofía's Bistro",
    avatar: null, // TODO: replace with real photo path
  },
];

// TODO: Replace with real case studies once collected
export const CASE_STUDIES = [
  {
    id: "la-mesa",
    logo: null, // TODO: replace with real logo
    restaurant: "La Mesa Restaurant",
    location: "Local Restaurant Chain",
    challenge:
      "The restaurant had great food but almost no online presence. They were losing customers to competitors who showed up first on Google Maps.",
    solution:
      "We implemented a full Local SEO strategy, optimized their Google Business Profile, and launched a targeted review generation campaign.",
    results: [
      { metric: "+340%", label: "Google Map Views" },
      { metric: "18 → 94", label: "Google Reviews" },
      { metric: "+45%", label: "Monthly Calls" },
    ],
    timeframe: "90 days",
  },
  {
    id: "golden-garden",
    logo: null, // TODO: replace with real logo
    restaurant: "Golden Garden Kitchen",
    location: "Asian Fusion Restaurant",
    challenge:
      "High ad spend with low returns. Their Meta campaigns were poorly targeted and burning budget without driving real foot traffic.",
    solution:
      "We rebuilt their ad strategy from the ground up with restaurant-specific audience targeting and creative that converts.",
    results: [
      { metric: "3.8x", label: "Return on Ad Spend" },
      { metric: "-60%", label: "Cost Per Lead" },
      { metric: "+28%", label: "Weekend Bookings" },
    ],
    timeframe: "60 days",
  },
  {
    id: "sofias-bistro",
    logo: null, // TODO: replace with real logo
    restaurant: "Sofía's Bistro",
    location: "Fine Dining Restaurant",
    challenge:
      "Inconsistent social media presence and a reputation damaged by a few unaddressed negative reviews.",
    solution:
      "Full social media takeover with weekly content, and a systematic reputation recovery and review generation strategy.",
    results: [
      { metric: "4.1 → 4.8", label: "Avg. Star Rating" },
      { metric: "+220%", label: "Social Engagement" },
      { metric: "Fully Booked", label: "Weekend Reservations" },
    ],
    timeframe: "120 days",
  },
];

export const TEAM = [
  {
    id: "jean",
    name: "Jean", // TODO: Add last name
    title: "Founder & CEO",
    bio: "Jean founded Ambassador with one mission: give local restaurants the digital marketing muscle they deserve. With years of experience in performance marketing and restaurant industry strategy, he leads the team with a results-first mindset.",
    photo: null, // TODO: replace with real photo path
  },
  {
    id: "angel",
    name: "Angel Angolin",
    title: "Project Manager",
    bio: "Angel ensures every client campaign runs on time, on strategy, and delivers measurable results. He's the connective tissue between strategy and execution — making sure nothing falls through the cracks.",
    photo: null, // TODO: replace with real photo path
  },
];

export const OTHER_CLIENTS = [
  { icon: "🏪", label: "Retail" },
  { icon: "🏥", label: "Healthcare" },
  { icon: "⚖️", label: "Professional Services" },
  { icon: "🏡", label: "Real Estate" },
  { icon: "💆", label: "Beauty & Wellness" },
];

export const STATS = [
  { value: "150+", label: "Restaurants Served" },
  { value: "3x", label: "Average ROI" },
  { value: "90d", label: "Results Guaranteed" },
  { value: "98%", label: "Client Retention" },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We audit your current online presence and identify where you're losing customers.",
  },
  {
    step: "02",
    title: "Strategy",
    description:
      "We build a custom marketing plan tailored to your restaurant, market, and goals.",
  },
  {
    step: "03",
    title: "Execution",
    description:
      "Our team implements the strategy — no half-measures, no excuses.",
  },
  {
    step: "04",
    title: "Results",
    description:
      "You get monthly reports with clear metrics: traffic, calls, reviews, and revenue impact.",
  },
];

export const VALUES = [
  {
    title: "Results-First",
    description:
      "We measure everything. If it doesn't move the needle, we cut it.",
  },
  {
    title: "Restaurant Experts",
    description:
      "We live and breathe the restaurant industry. We know your customers better than most agencies.",
  },
  {
    title: "No Fluff",
    description:
      "No vanity metrics, no jargon. Just clear strategies and honest reporting.",
  },
  {
    title: "Full Transparency",
    description:
      "You always know where your budget is going and what it's producing.",
  },
];
