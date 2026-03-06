# Humanizer Skill

> Rewrites AI-generated text to sound natural and human.

## Overview

Identifies and fixes 24 documented AI writing patterns, transforming machine-sounding prose into natural human writing. Based on Wikipedia's Signs of AI Writing, maintained by WikiProject AI Cleanup.

## Source

Extracted from: `Example_library/Skills/Openclaw/humanizer-1.0.0/SKILL.md` (438 lines)  
Adapted to: Faundry SKILL_SPEC v2.0  
Changes: Condensed 24 patterns from full before/after examples to compact reference format. Original examples preserved in source.

## Quick Start

Give the skill any text that sounds AI-generated:

```
Humanize this article: [paste text]
```

The skill identifies which of the 24 patterns are present and rewrites accordingly.

## Pattern Categories

| Category | Patterns | Examples |
|----------|----------|---------|
| Content (1-6) | Inflated symbolism, promotional language, vague attributions | "serves as a testament" → state facts |
| Language (7-12) | AI vocabulary, synonym cycling, forced triples | "Additionally" → simpler alternatives |
| Style (13-18) | Em dash overuse, bold abuse, emoji decoration | Remove mechanical formatting |
| Communication (19-24) | Filler phrases, hedging, sycophantic tone | "Great question!" → (delete) |

## Key Principles

- **Specific** over vague — use dates, metrics, names
- **Simple** over elaborate — "is" not "serves as"
- **Sourced** over weaseled — name the expert or cut the claim
- **Varied** over formulaic — mix sentence lengths naturally

## Use Cases

- Blog posts and articles needing human touch
- Reports that read too "corporate AI"
- Email drafts that sound robotic
- Wikipedia content cleanup
- Marketing copy de-AIification

## Constraints

- Does not add information — only rewrites existing content
- Preserves factual accuracy — never invents sources
- Works on English prose (other languages not tested)
