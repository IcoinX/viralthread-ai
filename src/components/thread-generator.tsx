"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, RefreshCw, Copy, Check, Twitter, BookOpen, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TONES, THREAD_COUNTS, type Tone } from "@/types";

export function ThreadGenerator() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState<Tone>("professional");
  const [threadCount, setThreadCount] = useState(5);
  const [platform, setPlatform] = useState<"twitter" | "moltbook" | "both">("twitter");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedThread, setGeneratedThread] = useState<string[] | null>(null);
  const [hooks, setHooks] = useState<string[]>([]);
  const [selectedHook, setSelectedHook] = useState(0);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!topic) return;
    
    setIsGenerating(true);
    
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          tone,
          threadCount,
          platform,
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setHooks(data.hooks);
        setGeneratedThread(data.thread);
      }
    } catch (error) {
      console.error("Failed to generate thread:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const regenerateThread = () => {
    handleGenerate();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Generate Thread</h1>
        <p className="text-white/60">
          Enter a topic and let AI create a viral thread for you.
        </p>
      </div>

      {/* Input Section */}
      <div className="glass-card rounded-2xl p-6 mb-6">
        {/* Topic Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-white/80 mb-2">
            What's your thread about?
          </label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., How to build a personal brand on Twitter in 2024..."
            className="w-full h-24 bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-viral-violet/50 resize-none"
          />
        </div>

        {/* Platform Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-white/80 mb-2">Platform</label>
          <div className="flex gap-2">
            {[
              { id: "twitter", label: "Twitter/X", icon: Twitter },
              { id: "moltbook", label: "Moltbook", icon: BookOpen },
              { id: "both", label: "Both", icon: Sparkles },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setPlatform(p.id as typeof platform)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                  platform === p.id
                    ? "border-viral-violet bg-viral-violet/20 text-white"
                    : "border-white/10 text-white/60 hover:border-white/20"
                }`}
              >
                <p.icon className="w-4 h-4" />
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tone Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-white/80 mb-2">Tone</label>
          <div className="flex flex-wrap gap-2">
            {TONES.map((t) => (
              <button
                key={t.value}
                onClick={() => setTone(t.value)}
                className={`px-4 py-2 rounded-xl border transition-all ${
                  tone === t.value
                    ? "border-viral-violet bg-viral-violet/20 text-white"
                    : "border-white/10 text-white/60 hover:border-white/20"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Thread Length */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-white/80 mb-2">
            Thread Length: {threadCount} tweets
          </label>
          <div className="flex gap-2">
            {THREAD_COUNTS.map((count) => (
              <button
                key={count}
                onClick={() => setThreadCount(count)}
                className={`w-10 h-10 rounded-xl border transition-all ${
                  threadCount === count
                    ? "border-viral-violet bg-viral-violet/20 text-white"
                    : "border-white/10 text-white/60 hover:border-white/20"
                }`}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          disabled={!topic || isGenerating}
          className="w-full bg-gradient-to-r from-viral-violet to-viral-pink text-white hover:opacity-90 h-12 text-lg"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Generate Thread
            </>
          )}
        </Button>
      </div>

      {/* Results Section */}
      {generatedThread && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Hook Selection */}
          {hooks.length > 0 && (
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Choose Your Hook</h3>
              <div className="space-y-3">
                {hooks.map((hook, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedHook(index)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      selectedHook === index
                        ? "border-viral-violet bg-viral-violet/10"
                        : "border-white/10 hover:border-white/20"
                    }`}
                  >
                    <p className="text-white/80">{hook}</p>
                    {selectedHook === index && (
                      <span className="inline-block mt-2 text-xs text-viral-violet">
                        Selected
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Generated Thread */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Your Thread</h3>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={regenerateThread}
                  className="border-white/10 text-white hover:bg-white/5"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Regenerate
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {generatedThread.map((tweet, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute -left-8 top-4 text-white/20 text-sm font-mono">
                    {index + 1}
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10 group-hover:border-viral-violet/30 transition-colors">
                    <p className="text-white/90 leading-relaxed whitespace-pre-wrap">
                      {index === 0 ? hooks[selectedHook] || tweet : tweet}
                    </p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                      <span className="text-xs text-white/40">
                        {tweet.length} / 280 characters
                      </span>
                      <button
                        onClick={() => copyToClipboard(tweet, index)}
                        className="flex items-center gap-1 text-xs text-white/60 hover:text-viral-violet transition-colors"
                      >
                        {copiedIndex === index ? (
                          <>
                            <Check className="w-3 h-3" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6">
              <Button className="flex-1 bg-gradient-to-r from-viral-violet to-viral-pink text-white">
                Schedule Thread
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-white/10 text-white hover:bg-white/5"
              >
                Save as Draft
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}