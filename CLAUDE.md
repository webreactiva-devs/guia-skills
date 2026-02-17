# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Repository Is

A collection of **Claude Code skills** — reusable agent capabilities that extend Claude Code with specialized knowledge, workflows, and tool integrations. Each skill is a self-contained module under `skills/`.

## Skill Structure Convention

Every skill follows this layout:

```
skills/<skill-name>/
├── SKILL.md              # Required. Skill definition with YAML frontmatter
├── package.json          # Optional. Metadata, asset/script/reference declarations
├── references/           # Optional. Detailed reference docs the skill can consult
├── assets/               # Optional. Template files, images, or other static resources
└── scripts/              # Optional. Shell/JS helper scripts
```

### SKILL.md Frontmatter

The YAML frontmatter in SKILL.md is what registers the skill with Claude Code:

```yaml
---
name: skill-name           # Kebab-case identifier
description: >             # When to trigger this skill (used for matching)
  Brief description of what the skill does and trigger phrases.
---
```

The body of SKILL.md contains the full prompt/instructions the agent receives when the skill is activated.

## Current Skills

- **html-template-creator** — Creates HTML/CSS/JS templates for static pages and prototypes. Has bundled template assets (basic, portfolio) and a project scaffolding script.
- **readme-generator** — Generates or updates README.md files with consistent structure.
- **karpathy-coding-flow** — Interactive coaching for AI agent-first coding workflows. References detailed patterns in `references/patterns.md`.

## Key Conventions

- Skill names use kebab-case and must match between the directory name, `SKILL.md` frontmatter `name`, and `package.json` `name`.
- The `description` field in frontmatter is critical — it determines when Claude Code activates the skill. Include trigger phrases and use-case scenarios.
- Reference documents (`references/`) contain detailed knowledge the skill's prompt links to with relative paths (e.g., `references/patterns.md`).
- `package.json` uses a `skill` key to declare which files are part of the skill (`entry`, `assets`, `scripts`, `references` as glob arrays).
