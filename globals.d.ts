interface LFAnswer { name: string; tier: number; ref: string; spellings: string[] }
/** kind: who, where, thing, book or phrase, comma separated. themes: comma separated keys. */
interface LFQuestion { id: string; kind: string; themes: string; prompt: string; hint?: string; answers: LFAnswer[] }
interface LFResult { name: string; ref: string; tier: number; people: number }
interface LFTerm { name: string; kinds: Set<string>; words: { text: string; sound: string; name: boolean }[]; times: number }
type LFVerdict =
  | { verdict: "yes" | "maybe"; answer: LFAnswer }
  | { verdict: "known"; name: string }
  | { verdict: "no"; close: string[] };
declare var LF_QUESTIONS: { id: string; kind: string; themes: string; prompt: string; hint?: string; answers: string }[];
declare var LF: any;
interface LFTheme { key: string; name: string; verse: string; bridge: string; ask: string }
declare var LF_THEMES: LFTheme[];
declare var LF_NOT_SUGGESTED: string[];
declare var LF_GATHER: any;
declare var LF_OTHER_NAMES: string;
declare var LF_ORDER: string;
