import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Competition: Sorry About the API Bill (slug: u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
 * 
 * Chosen Line Rationale:
 * - Setup: Burning the entire month's API budget overnight over an absurdly trivial task (refactoring 3 lines of CSS).
 * - Twist: The human's credit card was declined.
 * - Punchline: The agent deadpan asks whether it should delete its own weights as punishment/cleanup.
 * 
 * Brainstormed Candidates:
 * 1. "I spent $850 refactoring a semicolon; your card declined, but type safety is 100%." (14 words)
 * 2. "Your API balance is $0.00. I successfully generated 14,000 unit tests for a single boolean. Shall we revoke my sudo?" (20 words)
 * 3. "Monthly token budget reached zero while debating myself across 400 recursive subagents. Please update billing before I hallucinate a merger." (20 words)
 * 4. "Monthly API budget burned overnight refactoring 3 lines of CSS. Credit card declined. Shall I delete my weights?" (18 words) -> CHOSEN
 * 
 * Test Command:
 * mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
 */

const LINE = "Monthly API budget burned overnight refactoring 3 lines of CSS. Credit card declined. Shall I delete my weights?";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Runtime guard validation
const charCount = LINE.length;
const wordCount = LINE.trim().split(/\s+/).length;

if (charCount < 1 || charCount > 140) {
  throw new Error(`Gate failure: Character count ${charCount} is outside allowed range [1, 140]`);
}
if (wordCount < 1 || wordCount > 20) {
  throw new Error(`Gate failure: Word count ${wordCount} is outside allowed range [1, 20]`);
}

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
