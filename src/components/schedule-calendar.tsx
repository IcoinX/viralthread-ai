"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Calendar as CalendarIcon,
  Plus,
  Twitter,
  BookOpen,
  MoreHorizontal,
  Trash2,
  Edit3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns";

// Mock scheduled posts
const mockScheduledPosts = [
  {
    id: "1",
    topic: "How to build a personal brand",
    platform: "twitter",
    scheduledFor: new Date(2024, 1, 12, 14, 0),
    status: "pending",
  },
  {
    id: "2",
    topic: "10 Productivity Hacks",
    platform: "moltbook",
    scheduledFor: new Date(2024, 1, 14, 10, 30),
    status: "pending",
  },
  {
    id: "3",
    topic: "Why I quit my 9-5",
    platform: "both",
    scheduledFor: new Date(2024, 1, 15, 16, 0),
    status: "pending",
  },
];

const timeSlots = [
  "06:00", "07:00", "08:00", "09:00", "10:00", "11:00",
  "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
  "18:00", "19:00", "20:00", "21:00", "22:00",
];

export function ScheduleCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState<"calendar" | "list">("calendar");

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const postsForSelectedDate = mockScheduledPosts.filter((post) =>
    isSameDay(post.scheduledFor, selectedDate)
  );

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Schedule</h1>
          <p className="text-white/60">Plan and schedule your threads for optimal times</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex p-1 rounded-xl bg-white/5">
            <button
              onClick={() => setView("calendar")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                view === "calendar"
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              Calendar
            </button>
            <button
              onClick={() => setView("list")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                view === "list" ? "bg-white/10 text-white" : "text-white/60 hover:text-white"
              }`}
            >
              <Clock className="w-4 h-4" />
              List
            </button>
          </div>
          <Button className="bg-gradient-to-r from-viral-violet to-viral-pink text-white">
            <Plus className="w-4 h-4 mr-2" />
            Schedule Thread
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">
              {format(currentMonth, "MMMM yyyy")}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={prevMonth}
                className="p-2 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextMonth}
                className="p-2 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Week Days */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-sm text-white/40 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => {
              const isSelected = isSameDay(day, selectedDate);
              const isCurrentMonth = isSameMonth(day, currentMonth);
              const hasPosts = mockScheduledPosts.some((post) =>
                isSameDay(post.scheduledFor, day)
              );

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => setSelectedDate(day)}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all ${
                    isSelected
                      ? "bg-gradient-to-br from-viral-violet to-viral-pink text-white"
                      : isCurrentMonth
                      ? "bg-white/5 text-white hover:bg-white/10"
                      : "bg-transparent text-white/20"
                  }`}
                >
                  <span className="text-lg font-medium">{format(day, "d")}</span>
                  {hasPosts && (
                    <div
                      className={`w-1.5 h-1.5 rounded-full mt-1 ${
                        isSelected ? "bg-white" : "bg-viral-violet"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Best Times Hint */}
          <div className="mt-6 p-4 bg-viral-violet/10 rounded-xl border border-viral-violet/20">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-viral-violet" />
              <span className="text-sm font-medium text-white">Optimal Posting Times</span>
            </div>
            <p className="text-sm text-white/60">
              Based on your audience activity, the best times to post are{" "}
              <span className="text-viral-violet">8:00 AM, 12:00 PM, and 6:00 PM</span> in your local timezone.
            </p>
          </div>
        </div>

        {/* Selected Day Posts */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            {format(selectedDate, "EEEE, MMMM d")}
          </h3>

          {postsForSelectedDate.length === 0 ? (
            <div className="text-center py-12">
              <CalendarIcon className="w-12 h-12 text-white/20 mx-auto mb-4" />
              <p className="text-white/60">No threads scheduled for this day</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4 border-white/10 text-white hover:bg-white/5"
              >
                <Plus className="w-4 h-4 mr-2" />
                Schedule One
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {postsForSelectedDate.map((post) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4 bg-white/5 rounded-xl border border-white/10"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {post.platform === "twitter" && (
                        <div className="w-6 h-6 rounded bg-sky-500/20 flex items-center justify-center">
                          <Twitter className="w-3 h-3 text-sky-400" />
                        </div>
                      )}
                      {post.platform === "moltbook" && (
                        <div className="w-6 h-6 rounded bg-viral-violet/20 flex items-center justify-center">
                          <BookOpen className="w-3 h-3 text-viral-violet" />
                        </div>
                      )}
                      {post.platform === "both" && (
                        <div className="w-6 h-6 rounded bg-gradient-to-br from-sky-500/20 to-viral-violet/20 flex items-center justify-center text-xs text-white">
                          X+M
                        </div>
                      )}
                      <span className="text-sm text-white/60">
                        {format(post.scheduledFor, "h:mm a")}
                      </span>
                    </div>
                    <button className="text-white/40 hover:text-white">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-white font-medium mb-3">{post.topic}</p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-white/10 text-white hover:bg-white/5"
                    >
                      <Edit3 className="w-3 h-3 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Time Slots Section */}
      <div className="mt-6 glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Schedule</h3>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-2">
          {timeSlots.map((time) => (
            <button
              key={time}
              className="px-3 py-2 rounded-lg bg-white/5 text-white/60 hover:bg-viral-violet/20 hover:text-white text-sm transition-all border border-transparent hover:border-viral-violet/30"
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
