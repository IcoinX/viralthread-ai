"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, BarChart3, Clock, PenTool, Share2, ChevronRight, Star, Twitter } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Pricing } from "@/components/pricing";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description:
      "Our advanced AI analyzes viral patterns to create hooks that grab attention and content that keeps readers engaged.",
  },
  {
    icon: Zap,
    title: "Multiple Platforms",
    description:
      "Generate threads optimized for Twitter/X and Moltbook. Each platform has its own best practices built in.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "Track impressions, engagement rates, follower growth, and more. Understand what works and double down.",
  },
  {
    icon: Clock,
    title: "Smart Scheduling",
    description:
      "Schedule your threads for optimal posting times. Never miss the perfect moment to go viral.",
  },
  {
    icon: PenTool,
    title: "Proven Templates",
    description:
      "Access our library of viral templates: Contrarian takes, step-by-step guides, story arcs, and more.",
  },
  {
    icon: Share2,
    title: "One-Click Publishing",
    description:
      "Publish directly to Twitter/X and Moltbook with a single click. No copy-pasting required.",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    handle: "@sarahbuilds",
    avatar: "SC",
    content:
      "ViralThread AI 10x'd my Twitter growth. Went from 500 to 50K followers in 3 months using the contrarian templates.",
    followers: "50K+",
  },
  {
    name: "Marcus Johnson",
    handle: "@marcusmakes",
    avatar: "MJ",
    content:
      "The scheduling feature alone is worth the price. I batch-create content on Sundays and let it run all week.",
    followers: "125K+",
  },
  {
    name: "Emma Williams",
    handle: "@emmawrites",
    avatar: "EW",
    content:
      "Finally, an AI tool that understands storytelling. My threads get 10x more engagement now.",
    followers: "89K+",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-viral-violet/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-viral-pink/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-viral-purple/10 rounded-full blur-[150px]" />
        <div className="absolute inset-0 noise-bg" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-viral-violet to-viral-pink flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                ViralThread <span className="text-gradient">AI</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm text-white/60 hover:text-white transition-colors">
                Features
              </Link>
              <Link href="#pricing" className="text-sm text-white/60 hover:text-white transition-colors">
                Pricing
              </Link>
              <Link href="#testimonials" className="text-sm text-white/60 hover:text-white transition-colors">
                Testimonials
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/5">
                  Sign In
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button className="bg-gradient-to-r from-viral-violet to-viral-pink text-white hover:opacity-90">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
              <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-white/80">Now with Moltbook support</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Create Threads That{" "}
            <span className="text-gradient-animated">Go Viral</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-white/60 max-w-2xl mx-auto mb-10"
          >
            AI-powered thread generator for Twitter/X and Moltbook. Write hooks that grab attention,
            content that engages, and CTAs that convert. Your audience is waiting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link href="/dashboard">
              <Button
                size="lg"
                className="bg-gradient-to-r from-viral-violet to-viral-pink text-white hover:opacity-90 px-8 h-14 text-lg group"
              >
                Start Creating Free
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white hover:bg-white/5 px-8 h-14 text-lg"
            >
              Watch Demo
            </Button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center justify-center gap-8 text-white/40"
          >
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="text-sm">4.9/5 rating</span>
            </div>
            <div className="w-px h-4 bg-white/20" />
            <span className="text-sm">10,000+ creators</span>
            <div className="w-px h-4 bg-white/20" />
            <span className="text-sm">1M+ threads generated</span>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Everything You Need to{" "}
              <span className="text-gradient">Go Viral</span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              From AI-powered generation to analytics and scheduling, we've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-viral-violet/20 to-viral-pink/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-8 rounded-2xl glass-card hover-lift h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-viral-violet/20 to-viral-pink/20 flex items-center justify-center mb-6">
                    <feature.icon className="w-6 h-6 text-viral-purple" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-white/60 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="relative z-10 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden glass border border-white/10">
            <div className="absolute inset-0 bg-gradient-to-br from-viral-violet/10 via-transparent to-viral-pink/10" />
            <div className="relative grid lg:grid-cols-2 gap-12 p-8 lg:p-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  See It In <span className="text-gradient">Action</span>
                </h2>
                <p className="text-lg text-white/60 mb-8">
                  Watch how ViralThread AI transforms a simple topic into an engaging, viral-worthy thread
                  in seconds. Our AI understands what makes content shareable.
                </p>
                <ul className="space-y-4">
                  {[
                    "Enter your topic or idea",
                    "Choose your tone and platform",
                    "Get multiple hook variations",
                    "Generate your complete thread",
                    "Schedule or publish instantly",
                  ].map((step, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/80">
                      <div className="w-6 h-6 rounded-full bg-viral-violet/20 flex items-center justify-center text-sm text-viral-violet font-medium">
                        {i + 1}
                      </div>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-viral-violet/30 to-viral-pink/30 rounded-2xl blur-2xl" />
                <div className="relative rounded-2xl bg-[#0f0f15] border border-white/10 p-6 space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="space-y-3">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <p className="text-white/40 text-sm mb-1">Topic</p>
                      <p className="text-white">How to build a personal brand on Twitter</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <p className="text-white/40 text-sm mb-1">Generated Hook</p>
                      <p className="text-white">
                        "I went from 0 to 100K followers in 6 months. No ads. No viral luck. Just a system. Here's the exact framework:"
                      </p>
                      <div className="flex gap-2 mt-3">
                        <span className="px-2 py-1 rounded bg-viral-violet/20 text-viral-violet text-xs">
                          High engagement predicted
                        </span>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-gradient-to-r from-viral-violet/10 to-viral-pink/10 border border-viral-violet/30">
                      <p className="text-white/40 text-sm mb-1">Thread Preview (5 tweets)</p>
                      <div className="space-y-2 mt-2">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="h-2 bg-white/10 rounded w-full" />
                        ))}
                        <div className="h-2 bg-white/10 rounded w-3/4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative z-10 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Loved by <span className="text-gradient">Creators</span>
            </h2>
            <p className="text-lg text-white/60">
              Join thousands of content creators growing their audience with ViralThread AI.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-viral-violet to-viral-pink flex items-center justify-center text-white font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="text-white font-medium">{testimonial.name}</p>
                    <p className="text-white/40 text-sm">{testimonial.handle}</p>
                  </div>
                </div>
                <p className="text-white/80 leading-relaxed mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-2">
                  <Twitter className="w-4 h-4 text-viral-violet" />
                  <span className="text-sm text-white/60">{testimonial.followers} followers</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Simple, <span className="text-gradient">Transparent</span> Pricing
            </h2>
            <p className="text-lg text-white/60">
              Start free, upgrade when you're ready. No hidden fees.
            </p>
          </div>
          <Pricing />
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-viral-violet via-viral-purple to-viral-pink" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
            <div className="relative px-8 py-20 text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Ready to Go Viral?
              </h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
                Join 10,000+ creators using ViralThread AI to grow their audience.
                Start free today.
              </p>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-white text-viral-violet hover:bg-white/90 px-10 h-14 text-lg font-semibold"
                >
                  Get Started Free
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-viral-violet to-viral-pink flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">
                  ViralThread <span className="text-gradient">AI</span>
                </span>
              </Link>
              <p className="text-white/40 text-sm">
                AI-powered thread generator for Twitter/X and Moltbook. Create content that converts.
              </p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-white/40">
                <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Templates</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-white/40">
                <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-white/40">
                <li><Link href="#" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-center text-sm text-white/40">
            © 2024 ViralThread AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}