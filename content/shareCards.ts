// Display copy for small link previews. The article, feed and search titles
// stay independent. The last line carries the same accent as the homepage.
type ShareCard = {
  lines: string[];
  detail: string;
  wideArt?: boolean;
  // Shift the crop towards the right to keep an off-centre detail in frame.
  rightShift?: number;
};

export const shareCards: Partial<Record<string, ShareCard>> = {
  "ai-generated-website-design": {
    lines: ["How to make your", "website look less", "AI-generated"],
    detail: "Follow my homepage redesign with eight prompts you can reuse.",
  },
  "claude-code-token-usage": {
    lines: ["Where did my", "Claude Code", "tokens go?"],
    rightShift: 50,
    detail: "By Monday evening I’d used 53% of my weekly allowance.",
  },
  "checking-the-fact-checker": {
    lines: ["Who checks the", "AI fact-checker?"],
    detail: "I asked AI to check about 2,000 claims. Then I checked its work.",
    wideArt: true,
  },
  "one-founder-ai-team": {
    lines: ["What broke when", "I put 15 AI chats", "on one app?"],
    detail: "How I stopped one chat from pushing another’s unfinished work.",
    wideArt: true,
  },
  "rules-as-regions": {
    lines: ["Why my AI coach", "lost the final say"],
    detail: "I moved workout decisions into a table of rules I could test.",
    wideArt: true,
  },
};
