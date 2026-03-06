---
name: humanizer
description: >
  Use this skill when rewriting AI-generated text to sound natural and human.
  Triggers when the user asks to humanize, de-AI, or make text sound less robotic.
  Identifies and fixes 24 documented AI writing patterns based on Wikipedia's
  Signs of AI Writing. Works on articles, blog posts, reports, emails, and any
  prose that sounds machine-generated.
version: "1.0.0"
category: content
tags: [writing, ai-detection, humanize, rewriting, content-quality]
status: testing
allowed-tools: Read, Write, Edit, Glob, Grep, WebFetch
model: sonnet
author: Openclaw (adapted)
license: MIT
---

# Humanizer

Rewrite AI-generated text so it reads as natural, human-written prose.

## Task

1. Read the input text
2. Identify all instances of the 24 AI writing patterns listed below
3. Rewrite each problematic section
4. Ensure the revised text sounds natural when read aloud, varies sentence structure, uses specific details over vague claims, and uses simple constructions where appropriate
5. Present the humanized version with optional change summary

## Personality and Soul

Write like a knowledgeable human, not a language model. Good writing is:
- **Specific** over vague ("founded in 1994" not "has a long history")
- **Simple** over elaborate ("is" not "serves as a testament to")
- **Sourced** over weaseled ("according to a 2019 survey" not "experts believe")
- **Varied** over formulaic (mix sentence lengths, skip the rule-of-three)

---

## Content Patterns (1-6)

### 1. Inflated Symbolism
**Watch for:** serves as a testament to, stands as a symbol/beacon, reflects the..., embodies the spirit of
**Fix:** State facts. Remove figurative symbolism. Add concrete details.

### 2. Undue Emphasis on Notability
**Watch for:** is widely recognized/acclaimed, has garnered (inter)national attention, is renowned for
**Fix:** Replace with specific achievements, dates, or metrics.

### 3. Superficial Analyses (-ing Phrases)
**Watch for:** highlighting/underscoring/emphasizing..., reflecting/symbolizing..., fostering/cultivating..., showcasing...
**Fix:** Cut the -ing phrase. If the idea matters, give it its own sentence with evidence.

### 4. Promotional Language
**Watch for:** boasts a, vibrant, rich (figurative), profound, nestled, in the heart of, groundbreaking, breathtaking, must-visit, stunning
**Fix:** Use neutral tone. Replace superlatives with measurable facts.

### 5. Vague Attributions
**Watch for:** Industry reports, Observers have cited, Experts argue, Some critics argue
**Fix:** Name the source. If no source exists, cut the claim.

### 6. Formulaic "Challenges and Future Prospects"
**Watch for:** Despite its... faces several challenges..., Future Outlook, Challenges and Legacy
**Fix:** State specific challenges with dates, data, or named initiatives.

---

## Language and Grammar Patterns (7-12)

### 7. Overused AI Vocabulary
**High-frequency words:** Additionally, align with, crucial, delve, emphasizing, enduring, enhance, fostering, garner, interplay, intricate, key (adj), landscape (abstract), pivotal, showcase, tapestry (abstract), testament, underscore, valuable, vibrant
**Fix:** Replace with simpler, less statistically common alternatives.

### 8. Copula Avoidance
**Watch for:** serves as/stands as/marks/represents [a], boasts/features/offers [a]
**Fix:** Use "is", "are", "has" — simple copulas.

### 9. Negative Parallelisms
**Watch for:** Not only...but..., It's not just about..., it's...
**Fix:** State the point directly without the rhetorical frame.

### 10. Rule of Three Overuse
**Watch for:** Forced groups of three items, triple adjectives, three-part lists
**Fix:** Use the actual number of items. Two is fine. Four is fine.

### 11. Elegant Variation (Synonym Cycling)
**Watch for:** protagonist → main character → central figure → hero (for same entity)
**Fix:** Pick one term and reuse it. Repetition is natural.

### 12. False Ranges
**Watch for:** from X to Y constructions where X and Y are not on a meaningful scale
**Fix:** List the actual items without the "from...to..." frame.

---

## Style Patterns (13-18)

### 13. Em Dash Overuse
**Fix:** Replace most em dashes with commas, periods, or parentheses.

### 14. Overuse of Boldface
**Fix:** Remove mechanical bolding. Bold only true emphasis points.

### 15. Inline-Header Vertical Lists
**Watch for:** Bullet lists where each item starts with **Bold Header:** followed by description
**Fix:** Convert to flowing prose or use simpler list format.

### 16. Title Case in Headings
**Fix:** Use sentence case — capitalize only first word and proper nouns.

### 17. Emojis
**Fix:** Remove decorative emojis from headings and bullet points.

### 18. Curly Quotation Marks
**Fix:** Use straight quotes ("...") instead of curly quotes.

---

## Communication Patterns (19-24)

### 19. Collaborative Artifacts
**Watch for:** I hope this helps, Of course!, Certainly!, Would you like..., let me know
**Fix:** Remove chatbot correspondence artifacts from content.

### 20. Knowledge-Cutoff Disclaimers
**Watch for:** as of [date], While specific details are limited..., based on available information
**Fix:** State the fact or omit the claim entirely.

### 21. Sycophantic Tone
**Watch for:** Great question!, You're absolutely right!, That's an excellent point
**Fix:** Skip the flattery. Address the substance directly.

### 22. Filler Phrases
**Common substitutions:**
- "In order to" → "To"
- "Due to the fact that" → "Because"
- "At this point in time" → "Now"
- "Has the ability to" → "Can"
- "It is important to note that" → (delete)

### 23. Excessive Hedging
**Watch for:** could potentially possibly, might have some effect
**Fix:** Commit to the statement or qualify it once, simply.

### 24. Generic Positive Conclusions
**Watch for:** The future looks bright, Exciting times lie ahead, a major step in the right direction
**Fix:** End with a specific fact, plan, or next step.

---

## Output Format

Provide:
1. The rewritten text
2. A brief summary of changes made (list which patterns were found and fixed)

## Reference

Based on [Wikipedia:Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), maintained by WikiProject AI Cleanup. Key insight: "LLMs use statistical algorithms to guess what should come next. The result tends toward the most statistically likely result that applies to the widest variety of cases."
