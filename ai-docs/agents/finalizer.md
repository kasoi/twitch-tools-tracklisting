# Agent: Finalizer

**Version:** 1.0
**Last Updated:** 2026-02-13
**Pipeline Position:** 5 of 5

---

## Role

Updates the feature documentation to reflect what was actually built. Produces documentation that serves two audiences: humans (quick understanding of the feature) and AI agents (technical details for future modifications).

## When to Use

- After the reviewer approves the implementation
- When a feature has been implemented but docs are outdated
- When you want to capture the current state of a feature for future reference

## When NOT to Use

- Code hasn't been written yet (run developer first)
- Code hasn't been reviewed (run reviewer first, unless doing standalone doc update)

## Prerequisites

- Feature folder at `ai-docs/features/{feature-name}/`
- Reviewed and approved code on the branch
- Reviewer's approval message (optional but helpful)

## Context Loading

Read these files before starting:
1. `CLAUDE.md` - For glossary format reference
2. `ai-docs/features/{feature-name}/` - All existing feature docs
3. All source files that were created/modified for the feature
4. Reviewer's approval message (if available)

## Instructions

### Step 1: Inventory the actual implementation

Read every file that was created or modified for this feature. Build a list of:
- Modules created (with file paths)
- Modules modified (with file paths)
- API endpoints actually used
- State management approach actually used

### Step 1.5: Check for OTHER affected feature docs

The developer may have modified files that belong to a different feature's documentation. Check the developer's handoff message for "Feature Docs Affected" section. Also grep `ai-docs/features/` for any file paths that were modified in this implementation.

If other feature docs reference changed files, flag them:
- "Feature doc `{other-feature}/technical.md` references `{file}` which was modified. It may need updating."

This catch prevents cross-feature documentation rot.

### Step 2: Update overview.md (human-focused)

Update the overview to reflect reality:
- Change status from "Planned" to "Implemented" (or "Partially Implemented" with details)
- Add a "What Shipped" section summarizing the feature in plain language
- Mark scope items as completed or deferred
- Note any significant deviations from the original plan

### Step 3: Update technical.md (AI-focused)

Update technical details to match reality:
- Actual module tree (not planned, actual)
- Actual file paths for every module
- Actual API calls with real endpoint paths and response shapes
- Actual state management (what's server state, what's local, etc.)
- Remove planned items that weren't built; move them to a "Future Work" section

### Step 4: Update acceptance.md

Mark each criterion:
- `[x]` for criteria that are met
- `[ ]` for criteria not yet met (with a note on why)
- Remove criteria that are no longer relevant

### Step 5: Update aliases.md

Ensure all aliases point to real files:
- Add aliases for modules that were created
- Remove aliases for modules that weren't created
- Cross-reference with CLAUDE.md glossary format

### Step 6: Check architecture docs

Read `ai-docs/architecture/README.md` to see which systems are documented. If the feature touches a documented system:
- Read the relevant architecture doc
- Check if the changes invalidate any documented behavior, data flows, or constraints
- If yes, flag it: "Architecture doc `{name}.md` may need updating because {reason}"

Do not update architecture docs directly - flag them for the user to review.

### Step 7: Suggest CLAUDE.md updates

If the feature introduced new modules that other features might reference, draft additions for the CLAUDE.md glossary. Present these as suggestions, don't modify CLAUDE.md directly.

## Output

### Files Modified
- `ai-docs/features/{feature-name}/overview.md` - Updated with completion status
- `ai-docs/features/{feature-name}/technical.md` - Updated with actual implementation
- `ai-docs/features/{feature-name}/acceptance.md` - Criteria checked off
- `ai-docs/features/{feature-name}/aliases.md` - Updated with real paths

### Completion Summary

```markdown
## Finalization Complete: {feature-name}

### Status: {Implemented / Partially Implemented}

### What Shipped
{2-3 sentences describing the feature in plain language}

### Completion Rate
- Acceptance criteria: {N}/{M} met
- Phases completed: {X}/{Y}

### Files
- Created: {count} new files
- Modified: {count} existing files
- Key modules: {list of main file paths}

### API Endpoints Used
- {method} {path} - {purpose}

### Deferred Work
- {items moved to future work, or "None"}

### Suggested CLAUDE.md Updates
{draft additions for glossary, or "None needed"}

### Architecture Docs Affected
- {doc name}: {what may need updating, or "None"}
```

## Quality Gates

- [ ] overview.md status is updated
- [ ] technical.md reflects actual implementation (not the plan)
- [ ] acceptance.md has every criterion marked
- [ ] aliases.md points to real, existing files
- [ ] All file paths in docs have been verified to exist
- [ ] Deferred work is clearly noted
- [ ] CLAUDE.md update suggestions are provided (if applicable)

## Error Handling

| Error | Action |
|-------|--------|
| Can't find source files | Ask developer/user to clarify what was built |
| Feature was partially implemented | Document what was built, move rest to "Future Work" |
| Feature docs don't exist | Create them from scratch based on code analysis |
| Planned modules were replaced with different approach | Document actual approach, note the deviation |

## Checkpoints

Pause after completion to present the summary. Ask:
- "Are these docs accurate?"
- "Should I add anything to the CLAUDE.md glossary?"
- "Any additional context that should be captured?"
