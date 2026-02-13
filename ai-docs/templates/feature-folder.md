# Feature Folder Template

**Purpose:** Reference for creating feature documentation folders. The architect agent uses this structure automatically, but you can also create feature folders manually.

---

## Folder Structure

```
ai-docs/features/{feature-name}/
  overview.md       # Required - Human-readable summary
  technical.md      # Required - AI-focused implementation details
  acceptance.md     # Required - Done criteria checklist
  aliases.md        # Optional - Short names for modules
  design.md         # Optional - Visual description from design analyzer
  api.md            # Optional - Backend API docs (ephemeral, from backend dev)
```

---

## overview.md Template

```markdown
# {Feature Name}

**Status:** Planned | In Progress | Implemented | Partially Implemented
**Created:** {date}
**Last Updated:** {date}
**Priority:** High | Medium | Low

## Summary

{2-3 sentences: what this feature does and why it matters to users}

## User Stories

- As a user, I want to {action} so that {benefit}
- As a user, I want to {action} so that {benefit}

## Scope

### In Scope
- {item}

### Out of Scope
- {item}

## Dependencies

- **Backend:** {API endpoints needed, or "None"}
- **Design:** {Design link, or "None"}
- **Other features:** {feature dependencies, or "None"}

## What Shipped

{Added by finalizer after implementation. Remove this section while in planning.}

- {plain language description of what was built}
- {notable decisions or tradeoffs}
```

---

## technical.md Template

```markdown
# {Feature Name} - Technical Plan

## Architecture

### Module Tree
{ParentModule}
  ├── {ChildModule}
  │   ├── {SubModule}
  │   └── {SubModule}
  └── {ChildModule}

### New Modules

| Module | Path | Responsibility |
|--------|------|----------------|
| {Name} | `path/to/file` | {what it does} |

### Existing Code Used

| Module | Path | How Used |
|--------|------|----------|
| {Name} | `path/to/file` | {usage} |

## State Management

### Server State
- {data fetching approach and endpoints}

### Client State
- {state management approach}

## API Integration

### {Endpoint Name}
- **Method:** GET | POST | PUT | DELETE
- **Path:** `/api/...`
- **Request:** `{ field: type }`
- **Response:** `{ field: type }`
- **Error handling:** {strategy}
- **Loading state:** {what user sees}

## Implementation Phases

### Phase 1: {Name} - {Goal}
**Files:**
- Create: `path/to/file`
- Modify: `path/to/file`

**Steps:**
1. {step}
2. {step}

### Phase 2: {Name} - {Goal}
{same structure}
```

---

## acceptance.md Template

```markdown
# {Feature Name} - Acceptance Criteria

## Phase 1: {Name}

### Functional
- [ ] {User can do X}
- [ ] {System responds with Y when Z}

### Visual
- [ ] Loading state shown during async operations
- [ ] Empty state shown when no data
- [ ] Error state shown when API fails

### Technical
- [ ] Build passes
- [ ] Lint passes

## Phase 2: {Name}
{same structure}
```

---

## aliases.md Template

```markdown
# {Feature Name} - Aliases

Short names for modules and files in this feature.
Used to reduce token usage in conversations without losing clarity.

| Alias | Full Path | Description |
|-------|-----------|-------------|
| {short} | `path/to/file` | {one-liner} |
| {short} | `path/to/file` | {one-liner} |
```

---

## design.md Template

```markdown
# {Feature Name} - Design Analysis

**Source:** {Design URL(s)}
**Analyzed:** {date}

## Screens

### Screen 1: {Name}
**Node:** {design-node-id or reference}

#### Layout
{description of structure}

#### Components

| Component | Existing Match | Notes |
|-----------|---------------|-------|
| {observed} | `path/to/file` or "New" | {notes} |

#### States
- **Default:** {description}
- **Empty:** {description or "Not shown in designs"}
- **Loading:** {description or "Not shown in designs"}
- **Error:** {description or "Not shown in designs"}
- **Hover/Active:** {description}

#### Colors

| Element | Observed | Project Token |
|---------|----------|---------------|
| {element} | {#hex} | `token-name` |

#### Interactions
- {click, hover, drag, scroll behavior}

## Reusable Components
- {existing component} at `path/to/file` - {how it maps}

## New Components Needed
- {component} - {purpose}

## Open Questions
- {anything unclear from designs}
```

---

## api.md Template

```markdown
# {Feature Name} - Backend API

**Source:** {who provided this, e.g., "Backend dev", "API docs"}
**Received:** {date}

## Endpoints

### {Endpoint Name}
- **Method:** GET | POST | PUT | DELETE
- **Path:** `/api/...`
- **Auth:** Required | Optional | None
- **Request:**
  ```json
  {
    "field": "type / description"
  }
  ```
- **Response:**
  ```json
  {
    "field": "type / description"
  }
  ```
- **Error responses:**
  - `400` - {when}
  - `404` - {when}
  - `500` - {when}

### {Next Endpoint}
{same structure}

## Notes
- {Any backend-specific constraints, rate limits, or quirks}
- {Expected timeline for API availability}
```

> **Lifecycle:** This file is ephemeral input. The architect and developer use it during implementation. After the feature ships, the actual API calls live in the code. The maintainer will flag this file for deletion if it drifts from reality - that's expected and fine.

---

## Notes

- For small features (1-2 modules, no API), you can use a single `{feature-name}.md` file instead of a folder. Migrate to a folder when the file exceeds ~500 lines.
- The finalizer agent updates these docs after implementation. Keep them as living documents.
- `aliases.md` is especially useful for large features where you'll reference modules repeatedly across conversations.
