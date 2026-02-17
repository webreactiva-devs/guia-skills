# Karpathy Coding Flow - Patterns & Anti-Patterns

## Table of Contents

1. [Agent Anti-Patterns](#agent-anti-patterns)
2. [Leverage Patterns](#leverage-patterns)
3. [Workflow Maturity Levels](#workflow-maturity-levels)
4. [Code Review Checklist for Agent Output](#code-review-checklist-for-agent-output)

---

## Agent Anti-Patterns

Common mistakes AI agents make. Coach users to watch for these:

### 1. Silent Assumptions
**What happens:** Agent assumes requirements instead of asking for clarification. Runs ahead with wrong assumptions.
**How to spot:** Output doesn't match intent. Agent "solved" a problem you didn't describe.
**Fix:** Be explicit about constraints upfront. State what you DON'T want. Review early output before letting the agent continue.

### 2. Abstraction Bloat
**What happens:** Agent creates overly abstract, over-engineered code. 1000 lines when 100 would do.
**How to spot:** Unnecessary interfaces, factories, adapters. Config systems for things that never change. Premature generalization.
**Fix:** Ask "couldn't you just do X instead?" Push back on complexity. Request the simplest working solution first.

### 3. Dead Code Accumulation
**What happens:** Agent refactors or replaces code but leaves the old version behind.
**How to spot:** Unused imports, unreferenced functions, commented-out blocks, orphaned files.
**Fix:** After each significant change, ask the agent to clean up unused code. Review diffs carefully.

### 4. Collateral Modifications
**What happens:** Agent changes comments, formatting, or code unrelated to the task at hand.
**How to spot:** Diff shows changes in files or sections you didn't ask about.
**Fix:** Be specific about scope. Review every file in the diff. Push back on unrelated changes.

### 5. Overcomplicated APIs
**What happens:** Agent designs APIs with too many parameters, options, and edge cases.
**How to spot:** Functions with 8+ parameters. Configuration objects with 20 fields. Multiple abstraction layers for simple operations.
**Fix:** Start with the minimum viable API. Add complexity only when needed.

### 6. Sycophantic Agreement
**What happens:** Agent agrees with everything instead of pushing back on bad ideas.
**How to spot:** Agent never says "actually, a better approach would be..." or "that might cause issues because..."
**Fix:** Explicitly ask for trade-offs. Ask "what could go wrong with this approach?" Request alternative approaches.

---

## Leverage Patterns

How to get maximum output from agent coding:

### 1. Declarative over Imperative
**Instead of:** "Write a function that takes X, loops through Y, and returns Z"
**Do this:** "I need to transform X into Z. The output should pass these criteria: [...]"
**Why:** Lets the agent loop, iterate, and self-correct. You define success, agent finds the path.

### 2. Tests First
**Instead of:** "Write this feature" then "now write tests"
**Do this:** "Write the tests first that define the expected behavior, then implement the code to pass them"
**Why:** Tests become the success criteria. Agent can iterate until tests pass. Catches regressions.

### 3. Naive Then Optimize
**Instead of:** "Write an optimized algorithm for X"
**Do this:** "Write the simplest correct implementation first. Then optimize it while proving correctness is preserved."
**Why:** Correctness baseline first. Agent can verify optimized version against naive one.

### 4. Browser/Tool Loop
**Instead of:** Manually checking agent's UI output
**Do this:** Put the agent in a loop with browser MCP or visual tools. Let it see its own output and iterate.
**Why:** Agent self-corrects visual and interactive issues. Reduces review cycles.

### 5. Success Criteria
**Instead of:** "Make the homepage look better"
**Do this:** "The homepage should: load in <2s, score >90 on Lighthouse, display X above the fold, work on mobile"
**Why:** Measurable criteria the agent can loop against. Removes ambiguity.

### 6. Expansion Mindset
**Instead of:** Only using agents for things you'd code manually
**Do this:** Code things you wouldn't have attempted before. Approach unfamiliar codebases. Automate tedious tasks.
**Why:** The real value isn't just speed - it's expanding what's possible for you.

---

## Workflow Maturity Levels

### Level 1: Autocomplete (beginner)
- Using AI for code completion only
- Manual coding with suggestions
- Low trust, high control
- **Next step:** Try giving the agent a small, well-defined task end-to-end

### Level 2: Task Delegation (intermediate)
- Delegating specific functions/components to the agent
- Still writing architecture manually
- Medium trust, reviewing every line
- **Next step:** Try plan mode for larger features. Give success criteria instead of step-by-step instructions.

### Level 3: Agent-First (advanced)
- ~80% agent, ~20% manual edits and touchups
- Programming in English, describing what you want
- Agent sessions on one side, IDE on the other for review
- Using plan mode for complex tasks
- **Next step:** Push declarative patterns. Multiple agent sessions. Expand into unfamiliar territories.

### Level 4: Orchestrator (expert)
- Managing multiple agent sessions simultaneously
- Defining success criteria and letting agents loop
- Tests-first workflow for agent verification
- Strong discrimination (code review) skills compensating for reduced generation (writing) practice
- **Next step:** Keep discrimination skills sharp. Review critically. Push back on bloat.

---

## Code Review Checklist for Agent Output

When reviewing code produced by an AI agent, check for:

- [ ] **Silent assumptions:** Did the agent assume something you didn't specify?
- [ ] **Scope creep:** Did it change files/code outside the requested scope?
- [ ] **Abstraction bloat:** Is the code more complex than necessary?
- [ ] **Dead code:** Are there unused imports, functions, or commented-out blocks?
- [ ] **API complexity:** Are interfaces/APIs overcomplicated?
- [ ] **Missing edge cases:** Did it handle errors and edge cases appropriately?
- [ ] **Removed comments:** Did it delete or modify existing comments unnecessarily?
- [ ] **Hardcoded values:** Did it introduce magic numbers or hardcoded strings?
- [ ] **Test coverage:** If tests were requested, do they actually test meaningful behavior?
- [ ] **Security:** Any introduced vulnerabilities (injection, XSS, exposed secrets)?
