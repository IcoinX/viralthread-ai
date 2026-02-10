export interface User {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  subscription_tier: "free" | "pro" | "agency";
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  threads_used_this_month: number;
  threads_reset_date: string;
  created_at: string;
  updated_at: string;
}

export interface Thread {
  id: string;
  user_id: string;
  topic: string;
  platform: "twitter" | "moltbook" | "both";
  tone: string;
  thread_count: number;
  content: string[];
  hooks: string[];
  status: "draft" | "scheduled" | "published" | "failed";
  scheduled_for: string | null;
  published_at: string | null;
  analytics: ThreadAnalytics | null;
  created_at: string;
  updated_at: string;
}

export interface ThreadAnalytics {
  impressions: number;
  likes: number;
  replies: number;
  reposts: number;
}

export interface Template {
  id: string;
  user_id: string | null;
  name: string;
  description: string;
  category: string;
  structure: {
    hook_template: string;
    body_template: string;
    cta_template: string;
  };
  is_public: boolean;
  usage_count: number;
  created_at: string;
  updated_at: string;
}

export interface ScheduledPost {
  id: string;
  user_id: string;
  thread_id: string;
  platform: "twitter" | "moltbook" | "both";
  scheduled_for: string;
  status: "pending" | "processing" | "completed" | "failed";
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

export interface Analytics {
  id: string;
  user_id: string;
  thread_id: string | null;
  date: string;
  platform: string;
  impressions: number;
  likes: number;
  replies: number;
  reposts: number;
  clicks: number;
  profile_visits: number;
  new_followers: number;
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
  stripe_price_id: string;
  limits: {
    threads_per_month: number;
    accounts: number;
    analytics: boolean;
    white_label: boolean;
    scheduling: boolean;
    templates: boolean;
  };
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    description: "Perfect for getting started",
    features: [
      "3 threads per month",
      "Basic thread generation",
      "5 public templates",
      "Twitter & Moltbook",
      "Community support",
    ],
    stripe_price_id: "",
    limits: {
      threads_per_month: 3,
      accounts: 1,
      analytics: false,
      white_label: false,
      scheduling: false,
      templates: false,
    },
  },
  {
    id: "pro",
    name: "Pro",
    price: 29,
    description: "For serious content creators",
    features: [
      "Unlimited threads",
      "Advanced AI generation",
      "All templates + custom",
      "Analytics dashboard",
      "Schedule threads",
      "Priority support",
    ],
    popular: true,
    stripe_price_id: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID || "",
    limits: {
      threads_per_month: -1,
      accounts: 1,
      analytics: true,
      white_label: false,
      scheduling: true,
      templates: true,
    },
  },
  {
    id: "agency",
    name: "Agency",
    price: 99,
    description: "For teams and agencies",
    features: [
      "Everything in Pro",
      "Up to 10 accounts",
      "White-label options",
      "Team collaboration",
      "API access",
      "Dedicated support",
    ],
    stripe_price_id: process.env.NEXT_PUBLIC_STRIPE_AGENCY_PRICE_ID || "",
    limits: {
      threads_per_month: -1,
      accounts: 10,
      analytics: true,
      white_label: true,
      scheduling: true,
      templates: true,
    },
  },
];

export type Tone = 
  | "professional" 
  | "casual" 
  | "witty" 
  | "educational" 
  | "controversial" 
  | "inspirational" 
  | "storytelling";

export const TONES: { value: Tone; label: string; description: string }[] = [
  { value: "professional", label: "Professional", description: "Polished, business-focused content" },
  { value: "casual", label: "Casual", description: "Relaxed, conversational tone" },
  { value: "witty", label: "Witty", description: "Clever, humorous, entertaining" },
  { value: "educational", label: "Educational", description: "Informative, teaching-focused" },
  { value: "controversial", label: "Controversial", description: "Bold opinions, sparking debate" },
  { value: "inspirational", label: "Inspirational", description: "Motivational, uplifting content" },
  { value: "storytelling", label: "Storytelling", description: "Narrative-driven, personal stories" },
];

export const THREAD_COUNTS = [3, 5, 7, 10, 15, 20];

export const CATEGORIES = [
  "all",
  "controversy",
  "educational",
  "storytelling",
  "resources",
  "listicle",
  "how-to",
  "personal",
];
