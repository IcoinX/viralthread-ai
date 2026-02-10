"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  PenTool,
  Calendar,
  BarChart3,
  MoreHorizontal,
  Edit3,
  Trash2,
  Share2,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock threads data
const mockThreads = [
  {
    id: "1",
    topic: "How to build a personal brand on Twitter",
    platform: "twitter",
    status: "published",
    tweetCount: 7,
    scheduledFor: null,
    publishedAt: "2024-02-08T10:00:00Z",
    analytics: {
      impressions: 45200,
      likes: 1234,
      replies: 89,
      reposts: 456,
    },
  },
  {
    id: "2",
    topic: "10 Lessons from building a $1M business",
    platform: "both",
    status: "scheduled",
    tweetCount: 10,
    scheduledFor: "2024-02-12T14:00:00Z",
    publishedAt: null,
    analytics: null,
  },
  {
    id: "3",
    topic: "Why most startups fail (and how to avoid it)",
    platform: "twitter",
    status: "draft",
    tweetCount: 5,
    scheduledFor: null,
    publishedAt: null,
    analytics: null,
  },
  {
    id: "4",
    topic: "The ultimate guide to productivity",
    platform: "moltbook",
    status: "published",
    tweetCount: 15,
    scheduledFor: null,
    publishedAt: "2024-02-05T09:00:00Z",
    analytics: {
      impressions: 89300,
      likes: 2341,
      replies: 156,
      reposts: 892,
    },
  },
];

const statusIcons = {
  draft: Clock,
  scheduled: Calendar,
  published: CheckCircle2,
  failed: AlertCircle,
};

const statusColors = {
  draft: "text-yellow-400",
  scheduled: "text-blue-400",
  published: "text-green-400",
  failed: "text-red-400",
};

export function ThreadList() {
  const [filter, setFilter] = useState<"all" | "draft" | "scheduled" | "published">("all");
  const [expandedThread, setExpandedThread] = useState<string | null>(null);

  const filteredThreads = mockThreads.filter(
    (thread) => filter === "all" || thread.status === filter
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Threads</h1>
          <p className="text-white/60">Manage and track all your threads</p>
        </div>
        <Button className="bg-gradient-to-r from-viral-violet to-viral-pink text-white">
          <PenTool className="w-4 h-4 mr-2" />
          New Thread
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {["all", "draft", "scheduled", "published"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as typeof filter)}
            className={`px-4 py-2 rounded-xl capitalize transition-all ${
              filter === f
                ? "bg-viral-violet/20 text-viral-violet border border-viral-violet/30"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Threads List */}
      <div className="space-y-4">
        {filteredThreads.map((thread, index) => {
          const StatusIcon = statusIcons[thread.status as keyof typeof statusIcons];
          const isExpanded = expandedThread === thread.id;

          return (
            <motion.div
              key={thread.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <div
                className="p-6 cursor-pointer"
                onClick={() => setExpandedThread(isExpanded ? null : thread.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        thread.platform === "twitter"
                          ? "bg-sky-500/20"
                          : thread.platform === "moltbook"
                          ? "bg-viral-violet/20"
                          : "bg-gradient-to-br from-sky-500/20 to-viral-violet/20"
                      }`}
                    >
                      {thread.platform === "twitter" && (
                        <svg className="w-5 h-5 text-sky-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      )}
                      {thread.platform === "moltbook" && (
                        <span className="text-viral-violet font-bold text-sm">M</span>
                      )}
                      {thread.platform === "both" && (
                        <span className="text-white font-bold text-xs">X+M</span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-white font-medium mb-1">{thread.topic}</h3>
                      <div className="flex items-center gap-4 text-sm text-white/40">
                        <span>{thread.tweetCount} tweets</span>
                        <span className="flex items-center gap-1">
                          <StatusIcon className={`w-4 h-4 ${statusColors[thread.status as keyof typeof statusColors]}`} />
                          <span className="capitalize">{thread.status}</span>
                        </span>
                        {thread.scheduledFor && (
                          <span>
                            {new Date(thread.scheduledFor).toLocaleDateString()} at{" "}
                            {new Date(thread.scheduledFor).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Analytics Preview */}
                  {thread.analytics && (
                    <div className="hidden md:flex items-center gap-4 text-sm">
                      <div className="text-right">
                        <p className="text-white font-medium">
                          {thread.analytics.impressions >= 1000
                            ? `${(thread.analytics.impressions / 1000).toFixed(1)}K`
                            : thread.analytics.impressions}
                        </p>
                        <p className="text-white/40">impressions</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-medium">{thread.analytics.likes}</p>
                        <p className="text-white/40">likes</p>
                      </div>
                      <BarChart3 className="w-5 h-5 text-viral-violet" />
                    </div>
                  )}
                </div>
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-white/5 px-6 pb-6"
                >
                  {thread.analytics && (
                    <div className="grid grid-cols-4 gap-4 py-4 mb-4 border-b border-white/5">
                      <div>
                        <p className="text-2xl font-bold text-white">{thread.analytics.impressions.toLocaleString()}</p>
                        <p className="text-sm text-white/40">Impressions</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-white">{thread.analytics.likes.toLocaleString()}</p>
                        <p className="text-sm text-white/40">Likes</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-white">{thread.analytics.replies}</p>
                        <p className="text-sm text-white/40">Replies</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-white">{thread.analytics.reposts}</p>
                        <p className="text-sm text-white/40">Reposts</p>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="border-white/10 text-white hover:bg-white/5">
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="border-white/10 text-white hover:bg-white/5">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-red-500/30 text-red-400 hover:bg-red-500/10 ml-auto"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
