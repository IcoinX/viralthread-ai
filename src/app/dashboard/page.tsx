"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  LayoutDashboard,
  PenTool,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  Plus,
  Menu,
  X,
  ChevronRight,
  Zap,
  Clock,
  TrendingUp,
  MessageSquare,
  Heart,
  Share2,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThreadGenerator } from "@/components/thread-generator";
import { ThreadList } from "@/components/thread-list";
import { AnalyticsDashboard } from "@/components/analytics-dashboard";
import { TemplateLibrary } from "@/components/template-library";
import { ScheduleCalendar } from "@/components/schedule-calendar";

const sidebarItems = [
  { id: "generate", label: "Generate", icon: Sparkles },
  { id: "threads", label: "My Threads", icon: PenTool },
  { id: "templates", label: "Templates", icon: LayoutDashboard },
  { id: "schedule", label: "Schedule", icon: Calendar },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

// Mock data for stats
const stats = [
  { label: "Threads Created", value: 47, change: "+12%", icon: PenTool },
  { label: "Total Impressions", value: "124.5K", change: "+28%", icon: TrendingUp },
  { label: "Engagement Rate", value: "8.4%", change: "+3.2%", icon: Heart },
  { label: "Scheduled", value: 5, change: "2 today", icon: Clock },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("generate");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "generate":
        return <ThreadGenerator />;
      case "threads":
        return <ThreadList />;
      case "templates":
        return <TemplateLibrary />;
      case "schedule":
        return <ScheduleCalendar />;
      case "analytics":
        return <AnalyticsDashboard />;
      default:
        return <ThreadGenerator />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-viral-violet/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-viral-pink/10 rounded-full blur-[120px]" />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: sidebarOpen || typeof window !== "undefined" && window.innerWidth >= 1024 ? 0 : -280,
        }}
        className={`fixed left-0 top-0 z-50 h-full w-[280px] bg-[#0f0f15] border-r border-white/5 lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/5">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-viral-violet to-viral-pink flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                ViralThread <span className="text-gradient">AI</span>
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id
                    ? "bg-gradient-to-r from-viral-violet/20 to-viral-pink/20 text-white border border-viral-violet/30"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
                {activeTab === item.id && (
                  <ChevronRight className="w-4 h-4 ml-auto" />
                )}
              </button>
            ))}
          </nav>

          {/* Upgrade Card */}
          <div className="p-4">
            <div className="rounded-xl bg-gradient-to-r from-viral-violet/10 to-viral-pink/10 border border-viral-violet/20 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-viral-violet" />
                <span className="text-sm font-medium text-white">Free Plan</span>
              </div>
              <p className="text-xs text-white/60 mb-3">
                1 of 3 threads used this month
              </p>
              <Button
                size="sm"
                className="w-full bg-gradient-to-r from-viral-violet to-viral-pink text-white"
              >
                Upgrade to Pro
              </Button>
            </div>
          </div>

          {/* User Section */}
          <div className="p-4 border-t border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-viral-violet to-viral-pink flex items-center justify-center text-white font-medium">
                JD
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">John Doe</p>
                <p className="text-xs text-white/40 truncate">john@example.com</p>
              </div>
            </div>
            <button className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
              <Settings className="w-4 h-4" />
              Settings
            </button>
            <button className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mt-2">
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="lg:ml-[280px]">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/5 text-white"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                className="border-white/10 text-white hover:bg-white/5"
                onClick={() => setActiveTab("generate")}
              >
                <Plus className="w-4 h-4 mr-2" />
                New Thread
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Stats */}
        {activeTab === "generate" && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 lg:p-8 pb-0">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-4 lg:p-6 rounded-xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className="w-5 h-5 text-viral-violet" />
                  <span className="text-xs text-green-400">{stat.change}</span>
                </div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-white/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Content */}
        <main className="p-4 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}