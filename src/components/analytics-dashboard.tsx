"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  Heart,
  MessageSquare,
  Share2,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts";

// Mock data
const impressionsData = [
  { date: "Mon", impressions: 12000, likes: 340, replies: 45 },
  { date: "Tue", impressions: 19000, likes: 520, replies: 67 },
  { date: "Wed", impressions: 15000, likes: 410, replies: 52 },
  { date: "Thu", impressions: 28000, likes: 890, replies: 123 },
  { date: "Fri", impressions: 35000, likes: 1200, replies: 189 },
  { date: "Sat", impressions: 22000, likes: 650, replies: 89 },
  { date: "Sun", impressions: 31000, likes: 980, replies: 145 },
];

const platformData = [
  { name: "Twitter/X", impressions: 125000, engagement: 4.2 },
  { name: "Moltbook", impressions: 68000, engagement: 6.8 },
];

const topThreads = [
  { topic: "How to build a personal brand", impressions: 89300, engagement: 8.4 },
  { topic: "10 Lessons from $1M business", impressions: 45200, engagement: 6.2 },
  { topic: "Why most startups fail", impressions: 32100, engagement: 5.8 },
  { topic: "Productivity guide 2024", impressions: 28700, engagement: 4.9 },
];

const stats = [
  {
    label: "Total Impressions",
    value: "193K",
    change: "+28.5%",
    trend: "up",
    icon: Eye,
  },
  {
    label: "Total Engagement",
    value: "12.4K",
    change: "+15.2%",
    trend: "up",
    icon: Heart,
  },
  {
    label: "Profile Visits",
    value: "8.7K",
    change: "+42.1%",
    trend: "up",
    icon: Users,
  },
  {
    label: "New Followers",
    value: "1,234",
    change: "-5.3%",
    trend: "down",
    icon: TrendingUp,
  },
];

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d">("7d");

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
          <p className="text-white/60">Track your thread performance and growth</p>
        </div>
        <div className="flex gap-2">
          {(["7d", "30d", "90d"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-xl text-sm transition-all ${
                timeRange === range
                  ? "bg-viral-violet/20 text-viral-violet border border-viral-violet/30"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {range === "7d" ? "Last 7 days" : range === "30d" ? "Last 30 days" : "Last 90 days"}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-viral-violet/20 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-viral-violet" />
              </div>
              <div
                className={`flex items-center gap-1 text-sm ${
                  stat.trend === "up" ? "text-green-400" : "text-red-400"
                }`}
              >
                {stat.trend === "up" ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
            <p className="text-sm text-white/60">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Impressions Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Impressions Over Time</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={impressionsData}>
                <defs>
                  <linearGradient id="colorImpressions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" />
                <YAxis stroke="rgba(255,255,255,0.3)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f0f15",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#fff" }}
                />
                <Area
                  type="monotone"
                  dataKey="impressions"
                  stroke="#8B5CF6"
                  fillOpacity={1}
                  fill="url(#colorImpressions)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Engagement Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Engagement Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={impressionsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" />
                <YAxis stroke="rgba(255,255,255,0.3)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f0f15",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#fff" }}
                />
                <Bar dataKey="likes" fill="#EC4899" radius={[4, 4, 0, 0]} />
                <Bar dataKey="replies" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 mt-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink-500" />
              <span className="text-sm text-white/60">Likes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-violet-500" />
              <span className="text-sm text-white/60">Replies</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Platform Comparison & Top Threads */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Platform Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Platform Performance</h3>
          <div className="space-y-4">
            {platformData.map((platform) => (
              <div key={platform.name} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                <div>
                  <p className="text-white font-medium">{platform.name}</p>
                  <p className="text-sm text-white/40">
                    {platform.impressions.toLocaleString()} impressions
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-viral-violet font-semibold">{platform.engagement}%</p>
                  <p className="text-sm text-white/40">engagement</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Performing Threads */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Top Performing Threads</h3>
          <div className="space-y-4">
            {topThreads.map((thread, index) => (
              <div key={thread.topic} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-viral-violet/20 text-viral-violet text-sm flex items-center justify-center font-medium">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-white font-medium truncate max-w-[200px]">{thread.topic}</p>
                    <p className="text-sm text-white/40">
                      {thread.impressions.toLocaleString()} impressions
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-viral-violet font-semibold">{thread.engagement}%</p>
                  <p className="text-sm text-white/40">engagement</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
