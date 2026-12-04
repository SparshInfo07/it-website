/**
 * Title Case for the design page: "Interfaces people understand at first glance."
 * → "Interfaces People Understand at First Glance."
 * Short joining words stay lowercase (unless first/last); acronyms and mixed-case
 * words (UI/UX, AI, SEO, iOS, SaaS, WhatsApp) are left untouched.
 */
const SMALL = new Set([
  "a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into", "nor",
  "of", "on", "onto", "or", "per", "the", "to", "via", "vs", "with",
]);

const capPart = (part: string) => {
  // Leave anything that already has a capital after its first letter (AI, iOS, SaaS).
  if (/[A-Z]/.test(part.slice(1))) return part;
  const i = part.search(/[a-z]/i);
  if (i === -1) return part;
  return part.slice(0, i) + part.charAt(i).toUpperCase() + part.slice(i + 1);
};

export function titleCase(text: string | undefined): string {
  if (!text) return "";
  const words = text.split(" ");
  const last = words.length - 1;
  return words
    .map((word, idx) => {
      const bare = word.toLowerCase().replace(/[^a-z]/g, "");
      if (idx !== 0 && idx !== last && SMALL.has(bare) && word === word.toLowerCase()) return word;
      // Capitalise each piece of hyphenated / slashed words: e-commerce → E-Commerce.
      return word.split(/([-/])/).map((p) => (p === "-" || p === "/" ? p : capPart(p))).join("");
    })
    .join(" ");
}
