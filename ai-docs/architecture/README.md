# Architecture Documentation

**Purpose:** Deep documentation for complex, non-intuitive systems in the codebase. Each file documents one "system" - a group of components that work together in ways that aren't obvious from reading the source code alone.

---

## When to Create a Doc

Create an architecture doc when:
- A system has been debugged 2+ times because someone didn't understand how it works
- The "why" behind a design decision isn't obvious from the code
- Multiple components interact in a specific order or protocol
- There are constraints that aren't enforced by the type system (e.g., "this must run before that")

Do NOT create docs for:
- Standard CRUD components (the code is self-documenting)
- Simple pages with obvious data flow
- Things already covered in CLAUDE.md

## Document Structure

Every architecture doc follows this format:

```markdown
# {System Name}

## For Humans
{2-3 paragraphs: what this system does, why it exists, key things to know
before touching it. Written for a developer who's never seen this code.}

### Key Decisions
- {Decision}: {Why} (not "what" - the code shows "what")

### Gotchas
- {Non-obvious thing that will bite you}

## For AI

### Component Map
| Component | Path | Role |
|-----------|------|------|
| {name} | `path/to/file` | {one-liner} |

### Data Flow
{Step-by-step: what triggers what, in what order}

1. {trigger} → `{component}` calls `{function}`
2. {result} → `{component}` receives via {mechanism}
3. ...

### State & Lifecycle
- {Where state lives}
- {When things initialize}
- {When things clean up}

### API Contracts
{Internal contracts between components - what each expects from others}

### Constraints
- {Thing that must be true for this system to work}
- {Order dependency}
- {Runtime requirement}

### Related Files
- `path/to/file` - {role}
- `path/to/file` - {role}
```

## Current Docs

| System | Doc | Last Updated | Reason |
|--------|-----|--------------|--------|
| *(none yet)* | | | |

## Maintenance

- The finalizer agent checks if a feature touches a documented system and flags if the architecture doc needs updating
- Architecture docs are updated **when something changes**, not on a schedule
- If a doc is consistently wrong or ignored, delete it - stale docs are worse than no docs
