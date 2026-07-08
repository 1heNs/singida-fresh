export interface KBEntry {
  id: string;
  keywords: string[];
  question: string;
  answer: string;
  linkHref?: string;
  linkLabel?: string;
}

export function matchKnowledgeBase(input: string, kb: KBEntry[]): KBEntry | null {
  const normalized = input.toLowerCase().trim();
  if (!normalized) return null;

  let best: KBEntry | null = null;
  let bestScore = 0;

  for (const entry of kb) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (normalized.includes(keyword.toLowerCase())) {
        score += keyword.split(" ").length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return bestScore > 0 ? best : null;
}
