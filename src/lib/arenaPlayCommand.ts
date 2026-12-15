export interface ParsedArenaPlayCommand {
  title: string;
  preferredType?: "movie" | "tv";
  season?: number;
  episode?: number;
  rawMatch: string;
}

const TROUBLESHOOT_GUARD_RE =
  /\b(not playing|won'?t play|can'?t play|cannot play|doesn'?t play|does not play|did not play|didn'?t play|unable to play|failed to play|stopped playing|error|broken|blank|freez|frozen|buffer|buffering|fix\b|why\b|how (?:do i|to)|issue|problem|black screen|no sound|not working)\b/i;

const GENERIC_NON_TITLE_RE =
  /^(a |an |the )?(movie|film|show|series|video|something|anything|anything good|one|this|that|it|music|song|songs|track|mp3|tv|channel|live tv)$/i;

function unwrapParensAndQuotes(raw: string): string {
  let s = raw.trim();
  for (let i = 0; i < 4; i++) {
    const prev = s;
    s = s.trim();
    if (
      (s.startsWith("(") && s.endsWith(")")) ||
      (s.startsWith("[") && s.endsWith("]")) ||
      (s.startsWith('"') && s.endsWith('"')) ||
      (s.startsWith("'") && s.endsWith("'")) ||
      (s.startsWith("“") && s.endsWith("”")) ||
      (s.startsWith("‘") && s.endsWith("’")) ||
      (s.startsWith("`") && s.endsWith("`"))
    ) {
      s = s.slice(1, -1).trim();
    }
    if (s === prev) break;
  }
  return s.replace(/^["'“‘`(\[]+|["'”’`)\]]+$/g, "").trim();
}

export function parseArenaPlayCommand(rawInput: string): ParsedArenaPlayCommand | null {
  if (!rawInput || typeof rawInput !== "string") return null;

  const trimmed = rawInput.trim();
  if (!trimmed || trimmed.length > 260) return null;

  if (TROUBLESHOOT_GUARD_RE.test(trimmed)) {
    return null;
  }

  // Strip polite lead-ins so natural requests like "hey arena, can you play (\"Inception\") please" parse cleanly
  let working = trimmed
    .replace(/^(?:hey|hi|hello|yo|ok|okay|please|kindly)\s+/i, "")
    .replace(/^(?:arena(?:\s*ai)?|popcorn(?:\s*ai)?|super\s*ai|master\s*brain)[\s,:\-!]*/i, "")
    .replace(/^(?:can you|could you|would you|will you|please|kindly|just|help me|i want to|i wanna|i'?d like to|let'?s|lets)\s+/i, "")
    .replace(/^(?:please|just)\s+/i, "")
    .trim();

  // Match imperative verb even if followed immediately by quotes or parenthesis: play("film") or play ("film")
  const verbMatch = working.match(
    /^(?:start\s+playing|put\s+on|queue\s+up|turn\s+on|play|watch|stream|launch)(?:(?=\s|["'“‘(\[]|$))/i
  );
  if (!verbMatch) {
    return null;
  }

  let remainder = working.slice(verbMatch[0].length).trim();
  if (!remainder) return null;

  // Strip optional descriptor before quoted/parenthesized title: play the movie ("Inception")
  remainder = remainder
    .replace(/^(?:the\s+)?(?:movie|film|show|series)\s+(?=["'“‘(\[])/i, "")
    .replace(/^(?:for\s+me|me)\s+/i, "")
    .trim();

  // Remove trailing conversational filler outside quotes/parens
  remainder = remainder
    .replace(/(?:\s+(?:for me|right now|please|pls|now|immediately|on screen|on the screen))+[.!?]*$/i, "")
    .replace(/[.!?]+$/, "")
    .trim();

  let preferredType: "movie" | "tv" | undefined;
  let season: number | undefined;
  let episode: number | undefined;

  // Unwrap outer wrappers first so inner season/episode can also be inspected
  let cleanTitle = unwrapParensAndQuotes(remainder);

  // Extract SxxExx or Season X Episode Y
  const seCompact = cleanTitle.match(/\b[s](\d{1,2})\s*[e](\d{1,3})\b/i);
  if (seCompact) {
    season = Number(seCompact[1]);
    episode = Number(seCompact[2]);
    preferredType = "tv";
    cleanTitle = cleanTitle.replace(seCompact[0], " ").trim();
  } else {
    const seLong = cleanTitle.match(
      /\bseason\s+(\d{1,2})(?:\s*(?:,|and)?\s*ep(?:isode)?\s+(\d{1,3}))?\b/i
    );
    if (seLong) {
      season = Number(seLong[1]);
      episode = seLong[2] ? Number(seLong[2]) : 1;
      preferredType = "tv";
      cleanTitle = cleanTitle.replace(seLong[0], " ").trim();
    } else {
      const epOnly = cleanTitle.match(/\bep(?:isode)?\s+(\d{1,3})\b/i);
      if (epOnly) {
        season = 1;
        episode = Number(epOnly[1]);
        preferredType = "tv";
        cleanTitle = cleanTitle.replace(epOnly[0], " ").trim();
      }
    }
  }

  // Re-unwrap in case of `("Breaking Bad") season 2` leaving trailing parens/quotes
  cleanTitle = unwrapParensAndQuotes(
    cleanTitle
      .replace(/(?:\s+(?:series|show|tv show))+$/i, () => {
        preferredType = "tv";
        return "";
      })
      .replace(/\s+/g, " ")
      .trim()
  );

  if (!cleanTitle || cleanTitle.length < 1 || GENERIC_NON_TITLE_RE.test(cleanTitle)) {
    return null;
  }

  return {
    title: cleanTitle,
    preferredType,
    season,
    episode,
    rawMatch: trimmed,
  };
}
