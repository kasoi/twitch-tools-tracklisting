# Agent Playbook

**Last Updated:** 2026-02-13
**Purpose:** Master orchestration document for the AI agent pipeline. Defines agents, their roles, handoff contracts, and how they work together. Also serves as a wizard for creating and updating agents.

---

## Pipeline Overview

```
Design Analyzer ──► Architect ──► Developer ──► Reviewer ──► Finalizer
     (optional)                                  │     ▲
                                                 │     │
                                                 └─────┘
                                              (revision loop,
                                               max 3 iterations)

                    Troubleshooter
                    (standalone, invoked on demand when debugging is stuck)
                    Can be triggered by: user, reviewer (step-back verdict)
```

### Execution Modes

| Mode | Description | When to Use |
|------|-------------|-------------|
| **Automatic** | Pipeline runs end-to-end, pausing only at defined checkpoints | Well-scoped features with clear designs and APIs |
| **Semi-automatic** | Pipeline pauses after each agent for user review | Complex features, unclear requirements, first time using the pipeline |
| **Single-agent** | Run one agent in isolation | Bug fixes, doc updates, quick reviews |

### Default Checkpoints (Semi-automatic)

These are moments where the pipeline pauses for user approval:

1. **After Design Analyzer** - "Does this description match your intent?"
2. **After Architect** - "Is this plan acceptable?" (most critical checkpoint)
3. **After Developer** - "Ready for review?" (skip if automatic)
4. **After Reviewer** - "Approve merge or send back to developer?"
5. **After Finalizer** - "Are the docs accurate?"

In automatic mode, only checkpoint 2 (after Architect) is mandatory. Others are skipped unless issues are detected.

---

## Agents Summary

| Agent | Input | Output | Definition |
|-------|-------|--------|------------|
| [Design Analyzer](../agents/design-analyzer.md) | Design URL(s) | `design.md` in feature folder | Describes what it sees in designs |
| [Architect](../agents/architect.md) | Feature request + design.md | Feature folder with `overview.md`, `technical.md`, `acceptance.md` | Plans the implementation |
| [Developer](../agents/developer.md) | Feature folder docs | Working code | Implements the plan |
| [Reviewer](../agents/reviewer.md) | Feature folder + code diff | Approval or revision instructions | Reviews code quality and correctness |
| [Finalizer](../agents/finalizer.md) | Feature folder + final code | Updated feature docs | Documents what shipped |
| [Troubleshooter](../agents/troubleshooter.md) (alias: "police") | Stuck debugging session | Diagnosis + fresh plan | Breaks out of unproductive loops |
| [Maintainer](../agents/maintainer.md) | Periodic trigger or user command | Audit report | Finds stale docs, recommends update/strip/delete |

---

## Handoff Contracts

Each agent produces specific outputs that the next agent consumes. This prevents information loss between steps.

### Design Analyzer → Architect
```
Output: ai-docs/features/{feature-name}/design.md
Contains:
  - Layout description (sections, hierarchy, spacing)
  - Component inventory (buttons, inputs, cards, etc.)
  - Visual states (hover, active, disabled, empty, error)
  - Color values and typography observed
  - Responsive behavior (if multiple breakpoints visible)
  - Interactions and animations described
```

### Architect → Developer
```
Output: ai-docs/features/{feature-name}/
  overview.md      - What and why, scope, user stories
  technical.md     - How: component tree, state, API calls, file paths
  acceptance.md    - Done criteria with checkboxes
  aliases.md       - Component aliases for token-efficient referencing
  design.md        - (passed through from Design Analyzer)

The developer MUST NOT start coding until the feature folder exists
and the user has approved the architect's plan.
```

### Developer → Reviewer
```
Output: Working code committed to feature branch
Handoff message includes:
  - List of files created/modified
  - Summary of implementation decisions
  - Any deviations from the plan (and why)
  - Known limitations or TODOs
```

### Reviewer → Developer (revision loop)
```
Output: Revision instructions
Contains:
  - Specific issues found (with file:line references)
  - Severity: blocker / should-fix / nice-to-have
  - Suggested fixes (not just problems)
  - Reference to which acceptance criteria failed

Max iterations: 3
If still failing after 3 rounds, pause and escalate to user.
```

### Reviewer → Finalizer
```
Output: Approval message
Contains:
  - Confirmation that acceptance criteria are met
  - Review checklist results
  - Any notes for documentation
```

### Reviewer → Troubleshooter (step-back verdict)
```
Trigger: Reviewer issues a "STEP BACK NEEDED" verdict
Output: Request to run troubleshooter
Contains:
  - What pattern the reviewer observed (repeated fixes, growing complexity)
  - Why the current approach is problematic
  - Files involved in the failed attempts
```

### Troubleshooter → Developer
```
Output: ai-docs/troubleshooting/{problem-name}.md
Contains:
  - Root cause analysis with evidence
  - Debugging steps (specific log locations, expected output)
  - New implementation plan from a different angle
  - Verification steps

The developer follows the troubleshooter's plan instead of
continuing with the original approach.
```

### Finalizer → Done
```
Output: Updated feature folder
  overview.md      - Updated with completion status, what shipped
  technical.md     - Updated with actual file paths, actual API calls used
  aliases.md       - Updated with actual component names and paths
  acceptance.md    - Checkboxes marked as done/not-done
```

---

## How to Run the Pipeline

### Full Pipeline (New Feature)

```
Prompt: "Run the agent pipeline for feature: [FEATURE_NAME]"

Optional parameters:
  - Mode: automatic / semi-automatic (default: semi-automatic)
  - Design: [URL with node IDs]
  - API docs: [path or description]
  - Skip design analyzer: yes/no (default: no)
```

### Single Agent

```
Prompt: "Run the [AGENT_NAME] agent for feature: [FEATURE_NAME]"

Examples:
  - "Run the architect agent for feature: user-dashboard"
  - "Run the reviewer agent for feature: payment-flow"
  - "Run the finalizer agent for feature: search-page"
```

### Maintainer (Standalone, periodic)

```
Prompt: "Run the maintainer" or "Audit the docs"

Optional parameters:
  - Since: {date} (default: last 30 days)

The maintainer checks all feature docs, architecture docs, and CLAUDE.md
glossary against the current codebase. It produces a report but does NOT
modify any files — you review and decide what to update, strip down, or delete.

Strip-down policy: when a feature doc has major drift, the maintainer
recommends keeping only overview.md (what it does, design refs, key decisions)
and deleting the detailed technical/acceptance/aliases files. A small true
doc beats a large wrong one.
```

### Troubleshooter (Standalone, alias: "police")

```
Prompt: "Run the troubleshooter" or "Call the police" or "This isn't working, step back and analyze"

The troubleshooter reads the conversation history, identifies what's been
tried and why it's failing, then creates a diagnosis at:
  ai-docs/troubleshooting/{problem-name}.md

Can also be triggered automatically when the reviewer issues a
"STEP BACK NEEDED" verdict.
```

### Resume After Pause

```
Prompt: "Continue the pipeline for feature: [FEATURE_NAME] from [AGENT_NAME]"
```

---

## Agent Wizard

Use this section to create new agents or modify existing ones. Answer the questions below, then use the template to generate the agent definition file.

### Creating a New Agent

**Step 1: Define the role**

Answer these questions:

1. **Name:** What is the agent called? (single word, lowercase)
2. **Purpose:** What does this agent do? (1-2 sentences)
3. **Trigger:** What causes this agent to run? (previous agent output, user command, etc.)
4. **Input:** What does this agent need to start? (files, context, parameters)
5. **Output:** What does this agent produce? (files, code changes, messages)
6. **Tools needed:** Which tools does this agent use? (design tools, file read/write, bash, etc.)
7. **Checkpoints:** Should this agent pause for user approval? When?
8. **Failure modes:** What can go wrong? How should the agent handle it?
9. **Position in pipeline:** Where does it fit? (before/after which agent, or standalone)

**Step 2: Define the prompt**

The agent prompt should follow this structure:

```markdown
# Agent: {name}

## Role
{1-2 sentence purpose}

## Context Loading
Before starting, read these files:
- CLAUDE.md (project conventions)
- ai-docs/features/{feature-name}/{relevant files}
- {any other context}

## Instructions
{Step-by-step instructions for what the agent does}

## Output Format
{Exactly what the agent produces and where it goes}

## Quality Gates
{Conditions that must be met before the agent considers itself done}

## Error Handling
{What to do when things go wrong}
```

**Step 3: Create the file**

Save to: `ai-docs/agents/{agent-name}.md`

**Step 4: Register in pipeline**

Add the agent to the pipeline diagram and handoff contracts in this playbook.

### Updating an Existing Agent

1. Read the current agent definition from `ai-docs/agents/{agent-name}.md`
2. Identify what needs to change (prompt, inputs, outputs, tools)
3. Update the agent file
4. If inputs/outputs changed, update handoff contracts in this playbook
5. Test by running the agent on an existing feature

### Agent Definition Template

```markdown
# Agent: {name}

**Version:** 1.0
**Last Updated:** {date}
**Pipeline Position:** {N of M} (or "standalone")

---

## Role

{Purpose in 1-2 sentences}

## When to Use

- {scenario 1}
- {scenario 2}

## When NOT to Use

- {anti-pattern 1}
- {anti-pattern 2}

## Prerequisites

- {what must exist before this agent runs}

## Context Loading

Read these files before starting:
1. `CLAUDE.md` - Project conventions
2. `ai-docs/workflow/agent-playbook.md` - Pipeline context
3. {feature-specific files}

## Instructions

### Step 1: {first step}
{details}

### Step 2: {second step}
{details}

## Output

### Files Created/Modified
- {file path}: {description}

### Handoff Message
{what to communicate to the next agent or user}

## Quality Gates

- [ ] {condition 1}
- [ ] {condition 2}

## Error Handling

| Error | Action |
|-------|--------|
| {error 1} | {action 1} |
| {error 2} | {action 2} |

## Checkpoints

{describe when this agent should pause for user input}
```

---

## Feature Folder Structure

Each feature gets its own folder under `ai-docs/features/`:

```
ai-docs/features/{feature-name}/
  overview.md       # Human summary: what, why, status, what shipped
  technical.md      # AI-focused: components, files, API calls, state
  design.md         # Visual description from design analyzer
  acceptance.md     # Checklist of done criteria
  aliases.md        # Short names for components (token savings)
  api.md            # Backend API docs (ephemeral input from backend dev)
```

### When to Use Folders vs Single Files

| Complexity | Approach | Example |
|------------|----------|---------|
| Small (1-2 modules, no API) | Single `{feature}.md` file | tooltip, badge |
| Medium (3-5 modules, some API) | Folder with overview + technical | user-settings |
| Large (many modules, complex API) | Full folder with all files | payment-flow |

For existing single-file features, you can migrate to folders when the file grows beyond ~500 lines.

---

## Maintenance

### Updating This Playbook

- Add new agents: follow the wizard above, then update the pipeline diagram and summary table
- Change handoff contracts: update both the sending and receiving agent definitions
- Add checkpoints: update the "Default Checkpoints" section

### Review Cadence

Review this playbook when:
- An agent consistently produces poor results (update its prompt)
- A new pattern emerges that agents should follow (add to review checklist)
- The pipeline feels slow (consider merging agents or removing checkpoints)
