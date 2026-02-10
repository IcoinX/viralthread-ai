import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// Initialize Grok client (using xAI's API)
const grok = new OpenAI({
  apiKey: process.env.XAI_API_KEY || "",
  baseURL: "https://api.x.ai/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { topic, tone, threadCount, platform } = await req.json();

    if (!topic) {
      return NextResponse.json(
        { success: false, error: "Topic is required" },
        { status: 400 }
      );
    }

    // Build the prompt for hook generation
    const hookPrompt = `Generate 3 viral hook options for a Twitter/X thread about: "${topic}"

Tone: ${tone}
Target platform: ${platform}

Requirements for each hook:
1. Must be under 280 characters
2. Use proven viral patterns (curiosity gap, contrarian take, specific numbers, personal story)
3. Make readers want to click "Show more"
4. Each hook should be different (one controversial, one educational, one story-based)

Return ONLY the 3 hooks, one per line, no numbering, no extra text.`;

    // Generate hooks
    const hookCompletion = await grok.chat.completions.create({
      model: "grok-beta", // Cost-optimized model
      messages: [
        {
          role: "system",
          content:
            "You are an expert social media copywriter who specializes in writing viral Twitter/X hooks. You understand psychology, attention-grabbing techniques, and what makes content shareable.",
        },
        { role: "user", content: hookPrompt },
      ],
      temperature: 0.8,
      max_tokens: 400,
    });

    const hooks = hookCompletion.choices[0]?.message?.content
      ?.split("\n")
      .filter((h) => h.trim().length > 0)
      .slice(0, 3) || [
      "I learned something incredible today...",
      "Stop doing this if you want to grow...",
      "Here's what nobody tells you about...",
    ];\n
    // Build the prompt for thread body generation
    const threadPrompt = `Write a ${threadCount}-tweet thread about: "${topic}"

Selected hook: "${hooks[0]}"
Tone: ${tone}
Platform: ${platform}

Requirements:
1. Hook tweet (first tweet) must be the provided hook
2. Each tweet should be under 280 characters
3. Create a narrative arc: Hook → Value → Value → Value → CTA
4. Use line breaks for readability
5. Include specific examples and actionable advice
6. End with a call-to-action that encourages engagement
7. Use appropriate emojis sparingly (max 1-2 per tweet)
8. Maintain the selected tone throughout

For ${platform === "moltbook" ? "Moltbook" : "Twitter/X"} optimization:
${platform === "moltbook" ? "- More detailed, educational content\n- Professional formatting\n- Hashtags at the end" : "- Punchy, scannable content\n- Strong opinions\n- Thread emoji (🧵) in first tweet"}

Return each tweet on a new line, separated by "---". Do not include tweet numbers.`;

    // Generate thread body
    const threadCompletion = await grok.chat.completions.create({
      model: "grok-beta", // Cost-optimized model
      messages: [
        {
          role: "system",
          content:
            "You are an expert thread writer who has written viral content for top creators. You understand narrative structure, value delivery, and engagement psychology.",
        },
        { role: "user", content: threadPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const threadContent = threadCompletion.choices[0]?.message?.content || "";

    // Parse the thread into individual tweets
    const tweets = threadContent
      .split(/---|\n\n/)
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .slice(0, threadCount);

    // Ensure we have the right number of tweets
    while (tweets.length < threadCount) {
      tweets.push("Continued discussion on this topic...");
    }

    return NextResponse.json({
      success: true,
      hooks,
      thread: tweets,
    });
  } catch (error) {
    console.error("Thread generation error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate thread",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
