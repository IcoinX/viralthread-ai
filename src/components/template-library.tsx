"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Search,
  Filter,
  Heart,
  Copy,
  Check,
  Plus,
  TrendingUp,
  BookOpen,
  MessageCircle,
  Lightbulb,
  List,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/types";

// Mock templates data
const mockTemplates = [
  {
    id: "1",
    name: "The Contrarian Take",
    description: "Start with an unpopular opinion to spark debate",
    category: "controversy",
    usageCount: 12543,
    isPublic: true,
    structure: {
      hook_template: "[Popular belief] is wrong. Here's why:\n\n[Number] unpopular truths:",
      body_template: "[Number]. [Contrarian point]\n\n[Explanation]",
      cta_template: "What did I miss? Drop your thoughts below.",
    },
    example: "Remote work is overrated. Here's why:\n\n3 unpopular truths about WFH:",
  },
  {
    id: "2",
    name: "Step-by-Step Guide",
    description: "Clear, actionable tutorial format",
    category: "educational",
    usageCount: 9876,
    isPublic: true,
    structure: {
      hook_template: "I spent [time] learning [skill].\n\nHere's how to [result] in [timeframe]:",
      body_template: "Step [Number]: [Action]\n\n[Detailed explanation]",
      cta_template: "Save this for later. Your future self will thank you.",
    },
    example: "I spent 1000 hours learning copywriting...",
  },
  {
    id: "3",
    name: "The Story Arc",
    description: "Personal story with lessons learned",
    category: "storytelling",
    usageCount: 8234,
    isPublic: true,
    structure: {
      hook_template: "[Time] ago, I was [struggle].\n\nToday, I [achievement].\n\nHere's my story:",
      body_template: "[Scene setting - the struggle]\n\n[Turning point]\n\n[The process]",
      cta_template: "What's your story? Share below.",
    },
    example: "2 years ago, I was broke and unemployed...",
  },
  {
    id: "4",
    name: "Resource Thread",
    description: "Curated list of valuable tools",
    category: "resources",
    usageCount: 7654,
    isPublic: true,
    structure: {
      hook_template: "I've spent [$] testing [category].\n\nHere are the [Number] best [tools]:",
      body_template: "[Number]. [Tool Name]\n💰 [Price]\n⭐ [Rating]/10\n[Why it's great]",
      cta_template: "Which one will you try first?",
    },
    example: "I've spent $10K on marketing tools...",
  },
  {
    id: "5",
    name: "Myth Buster",
    description: "Debunk common misconceptions",
    category: "educational",
    usageCount: 6543,
    isPublic: true,
    structure: {
      hook_template: "Stop believing these [Number] lies about [topic]:",
      body_template: "❌ Myth: [Common belief]\n✅ Truth: [Reality with proof]",
      cta_template: "What other myths have you heard?",
    },
    example: "Stop believing these 5 lies about entrepreneurship:",
  },
  {
    id: "6",
    name: "The Prediction",
    description: "Share bold predictions about the future",
    category: "controversy",
    usageCount: 5432,
    isPublic: true,
    structure: {
      hook_template: "[Industry] will look completely different in [timeframe].\n\nHere's what nobody is talking about:",
      body_template: "[Number]. [Prediction]\n\n[Evidence/Reasoning]",
      cta_template: "Agree or disagree? Let's discuss.",
    },
    example: "AI will replace 50% of jobs by 2030...",
  },
];

const categoryIcons: Record<string, React.ElementType> = {
  all: Sparkles,
  controversy: MessageCircle,
  educational: BookOpen,
  storytelling: Users,
  resources: List,
  listicle: List,
  "how-to": Lightbulb,
  personal: Heart,
};

export function TemplateLibrary() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredTemplates = mockTemplates.filter((template) => {
    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory;
    const matchesSearch =
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const copyTemplate = (templateId: string) => {
    setCopiedId(templateId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Template Library</h1>
          <p className="text-white/60">Proven templates to make your threads go viral</p>
        </div>
        <Button className="bg-gradient-to-r from-viral-violet to-viral-pink text-white">
          <Plus className="w-4 h-4 mr-2" />
          Create Template
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-viral-violet/50"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((category) => {
          const Icon = categoryIcons[category] || Sparkles;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl capitalize transition-all ${
                selectedCategory === category
                  ? "bg-viral-violet/20 text-viral-violet border border-viral-violet/30"
                  : "text-white/60 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <Icon className="w-4 h-4" />
              {category}
            </button>
          );
        })}
      </div>

      {/* Templates Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group relative"
          >
            <div
              className={`glass-card rounded-2xl p-6 cursor-pointer transition-all hover:border-viral-violet/30 ${
                selectedTemplate === template.id ? "border-viral-violet" : ""
              }`}
              onClick={() =>
                setSelectedTemplate(selectedTemplate === template.id ? null : template.id)
              }
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-viral-violet/20 to-viral-pink/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-viral-violet" />
                </div>
                <div className="flex items-center gap-2 text-sm text-white/40">
                  <TrendingUp className="w-4 h-4" />
                  {template.usageCount.toLocaleString()}
                </div>
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">{template.name}</h3>
              <p className="text-sm text-white/60 mb-4">{template.description}</p>

              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/60 capitalize">
                  {template.category}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    copyTemplate(template.id);
                  }}
                  className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
                >
                  {copiedId === template.id ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Expanded View */}
              {selectedTemplate === template.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 pt-4 border-t border-white/10 space-y-4"
                >
                  <div>
                    <p className="text-xs text-white/40 mb-2 uppercase tracking-wider">Hook Template</p>
                    <p className="text-sm text-white/80 bg-white/5 p-3 rounded-lg">
                      {template.structure.hook_template}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/40 mb-2 uppercase tracking-wider">Example</p>
                    <p className="text-sm text-white/80 bg-white/5 p-3 rounded-lg">
                      {template.example}
                    </p>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-viral-violet to-viral-pink text-white">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Use Template
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
