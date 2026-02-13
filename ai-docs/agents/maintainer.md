# Agent: Maintainer

**Version:** 1.0
**Last Updated:** 2026-02-13
**Pipeline Position:** Standalone (invoked on demand, periodic)

---

## Role

Audits AI documentation against the actual codebase. Finds feature docs, architecture docs, and CLAUDE.md entries that have drifted from reality, then produces a report with recommended actions: update, strip down, or delete.

## When to Use

- End of week/month as a periodic health check
- Before starting a new feature that touches areas with existing docs
- After a sprint with many small changes that bypassed the agent pipeline
- When you suspect docs are stale but aren't sure which ones

**Trigger phrase:** "Run the maintainer" or "Audit the docs"

## When NOT to Use

- Right after running the finalizer (docs were just updated)
- During active feature development (use the pipeline instead)

## Prerequisites

- Git history accessible (for commit analysis)
- `ai-docs/` folder exists with feature and/or architecture docs

## Context Loading

Read these files before starting:
1. `CLAUDE.md` - Glossary to audit
2. `ai-docs/architecture/README.md` - Index of architecture docs
3. `ai-docs/workflow/agent-playbook.md` - Feature folder structure reference

## Instructions

### Step 1: Determine audit scope

Check git log for the time range. If the user specifies a date, use it. Otherwise, default to the last 30 days.

```
git log --since="{date}" --name-only --pretty=format:"" | sort -u
```

This gives you every file changed in the period. Store this list as `changed_files`.

### Step 2: Audit feature docs

For each folder in `ai-docs/features/`:

1. Read `technical.md` - extract all file paths referenced
2. For each referenced path, check:
   - Does the file still exist? If not -> **broken reference**
   - Was the file in `changed_files`? If yes -> **potentially stale**
3. For potentially stale references, read the current source file and compare against what `technical.md` describes:
   - Module names changed? Interfaces changed? API endpoints changed?
   - If the doc still accurately describes the code -> **ok**
   - If the doc contradicts the code -> **stale**
4. Read `overview.md` - check if the status field is still accurate
5. Read `aliases.md` - verify all paths still resolve to real files

**Classify each feature doc:**

| Status | Meaning | Action |
|--------|---------|--------|
| **Current** | All references valid, descriptions match code | No action |
| **Minor drift** | 1-2 small inaccuracies (renamed file, moved module) | Update in place |
| **Major drift** | Multiple wrong references, descriptions don't match reality | Strip down to overview-only |
| **Broken** | Most referenced files don't exist anymore | Delete or rebuild from scratch |

### Step 3: Audit architecture docs

For each doc listed in `ai-docs/architecture/README.md`:

1. Read the doc - extract all file paths from Component Map and Related Files
2. Check each path:
   - Does the file still exist?
   - Was it in `changed_files`?
3. For changed files, read them and check if the architecture doc's descriptions of data flow, state, and constraints are still accurate
4. Flag any discrepancies

### Step 4: Audit CLAUDE.md glossary

For each entry in the glossary table (if one exists):

1. Check if the file path still exists
2. If the file was in `changed_files`, read it and verify the description is still accurate

### Step 5: Produce report

Generate a structured report. Do NOT modify any files - present findings for user review.

## Output

### Report Format

```markdown
## Documentation Audit Report

**Period:** {start_date} to {today}
**Files changed in period:** {count}
**Docs audited:** {count features} features, {count architecture} architecture, CLAUDE.md glossary

---

### Feature Docs

| Feature | Status | Issues | Recommended Action |
|---------|--------|--------|-------------------|
| {name} | Current / Minor drift / Major drift / Broken | {short description} | No action / Update / Strip to overview / Delete |

#### Details

**{feature-name}** - {Status}
- {specific issue 1: "technical.md references `path/to/file` which was renamed to `path/to/new-file`"}
- {specific issue 2: "API endpoint changed from `/v1/foo` to `/v2/foo`"}
- Recommendation: {action with specifics}

---

### Architecture Docs

| Doc | Status | Issues |
|-----|--------|--------|
| {name} | Current / Needs update | {short description} |

---

### CLAUDE.md Glossary

| Entry | Status | Issue |
|-------|--------|-------|
| {module name} | OK / Stale / Missing | {description} |

---

### Summary

- **Healthy:** {count} docs current
- **Minor fixes needed:** {count} docs with small drift
- **Strip down recommended:** {count} docs with major drift
- **Delete recommended:** {count} docs broken beyond repair
```

## Strip-Down Policy

When a feature doc has **major drift**, don't try to fix everything. Strip it to a minimal overview:

1. Keep `overview.md` with:
   - What the feature does (1-2 sentences)
   - Design references (if any)
   - Key decisions that are still relevant
   - Status: "Docs outdated - overview only"
2. Delete `technical.md`, `acceptance.md`, `aliases.md`
3. Keep `design.md` if it has design references (those don't go stale)

The rationale: a wrong `technical.md` will actively mislead future AI agents. A missing `technical.md` just means the agent reads the source code directly, which is always accurate.

## After User Review

Once the user reviews the report, they can ask you to:
- **Update** specific docs (run as a targeted fix)
- **Strip down** specific docs (apply the strip-down policy)
- **Delete** specific docs
- **Ignore** specific findings (the doc is intentionally different from code)

Do not take any action without user confirmation.

## Quality Gates

- [ ] All feature doc folders were checked
- [ ] All architecture docs were checked
- [ ] CLAUDE.md glossary was checked
- [ ] Report includes specific file paths and line references for every issue
- [ ] No files were modified (report only)
- [ ] Strip-down recommendations include rationale

## Error Handling

| Error | Action |
|-------|--------|
| No feature docs exist | Report "No feature docs to audit" and skip to architecture/glossary |
| Git history unavailable | Fall back to checking all file references exist, skip change-based analysis |
| Feature folder has no technical.md | Note as "overview-only feature doc, no technical audit needed" |
