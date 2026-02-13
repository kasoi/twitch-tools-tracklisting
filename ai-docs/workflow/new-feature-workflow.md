# New Feature Planning Workflow

**Last Updated:** 2026-02-13
**Purpose:** Standardized workflow for planning new features with AI assistance
**Output:** Comprehensive documentation ready for implementation

---

## Overview

This workflow helps you create detailed feature documentation **before writing any code**. The result is a single markdown file (or folder) that provides complete context for future implementation sessions, eliminating the need for long planning conversations.

### When to Use This Workflow

- Planning a new page, module, or major feature
- You have design mockups or wireframes ready
- Feature complexity requires multiple implementation sessions
- Backend API exists or is being developed

### When NOT to Use This

- Quick bug fixes or small changes
- Styling adjustments to existing components
- You need code immediately (use this for complex features only)

---

## Expected Outcomes

After completing this workflow, you'll have:

1. **Complete documentation** in `ai-docs/features/{feature-name}.md`
2. **All display/interaction states** identified (empty, loading, error, success, etc.)
3. **Component/module architecture** with clear responsibilities
4. **API integration plan** with backend feedback (if applicable)
5. **Data models** ready to implement
6. **Implementation phases** ordered by priority with checkboxes
7. **Ready for coding** - future sessions can reference docs and start implementing immediately

---

## Prerequisites Checklist

Before starting the planning session, prepare these materials:

### Required
- [ ] **Feature name** - Clear, descriptive name (e.g., "User Dashboard", "Payment Flow")
- [ ] **Design reference** - Figma link, wireframes, or text description of the UI
- [ ] **Purpose statement** - 2-3 sentences on what this feature does and why

### Highly Recommended
- [ ] **API documentation** - Even if draft/incomplete (path to docs or description)
- [ ] **User stories** - "As a user, I want to..."
- [ ] **Related features** - Similar existing pages/modules to reference for patterns
- [ ] **Tech stack context** - Framework, language, key libraries in use

### Optional but Helpful
- [ ] **Business constraints** - Known limitations or requirements
- [ ] **Technical constraints** - Performance needs, third-party integrations
- [ ] **Priority** - High/Medium/Low for implementation order

---

## The Prompt Template

Copy and paste this template into a new conversation:

```markdown
I want to plan a new feature: [FEATURE_NAME]

**Design:** [Figma link / wireframe path / text description]
**API Docs:** [Path to docs file or "No API yet" or description]
**Purpose:** [2-3 sentence description of what this feature does]

**Related Features:** [Link to similar pages or "None"]
**Priority:** [High/Medium/Low]
**Known Constraints:** [Any technical or business constraints, or "None"]

---

Please create comprehensive planning documentation following the new-feature-workflow:

1. Read ai-docs/workflow/new-feature-workflow.md to understand the process
2. Analyze the design and identify all display states
3. Review API documentation (if provided) and note any concerns
4. Ask clarifying questions if anything is unclear
5. Create documentation in ai-docs/features/{feature-name}.md

**Include in the documentation:**
- Overview & purpose
- Display states (all UI variations)
- Features breakdown with acceptance criteria
- Component/module architecture
- Data models
- Implementation phases (ordered by priority)
- API integration notes and concerns for backend team (if applicable)

**Goal:** Documentation only (no code changes) so I can implement in future sessions.
```

---

## Workflow Steps

### Step 1: User Initiates Planning
- Use the prompt template above
- Fill in all available information
- Be specific with design references (node IDs, screen names)

### Step 2: AI Reads Context
AI will automatically:
- Analyze designs and capture relevant details
- Read API documentation
- Examine related existing features in the codebase
- Review project conventions (CLAUDE.md)

### Step 3: Clarification Round (1-2 exchanges max)
AI may ask:
- Questions about missing display states
- Clarifications on API endpoints
- Priority of specific features
- Technical constraints

### Step 4: Documentation Creation
AI creates `ai-docs/features/{feature-name}.md` (or folder) containing:
- Full feature specifications
- Component/module breakdown
- Implementation roadmap
- API feedback for backend team (if applicable)

### Step 5: Review & Approval
You review the documentation and:
- Confirm accuracy
- Request adjustments if needed
- Share API concerns with backend team
- Approve for future implementation

### Step 6: Ready for Implementation
In future sessions, you can say:
> "Read ai-docs/features/{feature-name}.md and implement Phase 1"

AI will have full context and can start coding immediately.

---

## What Gets Created

### Single Documentation File (or Folder)

**Location:** `ai-docs/features/{feature-name}.md` or `ai-docs/features/{feature-name}/`

**Sections:**
1. **Overview & Purpose** - What, why, design reference link
2. **Display States** - All UI/interaction variations with triggers and transitions
3. **Tasks/Phases** - Ordered implementation steps with checkboxes `- [ ]`
4. **Component/Module Architecture** - Structure with responsibilities
5. **Data Models** - Interfaces, types, schemas for state and API responses
6. **API Integration** - Endpoint mapping, concerns, missing pieces (if applicable)
7. **Acceptance Criteria** - Checklist for completion

**Size:** Typically 5-25KB depending on feature complexity

---

## Tips for Success

### Be Specific with Design
```
Good: https://figma.com/design/abc123?node-id=178-17810 (Table View)
      https://figma.com/design/abc123?node-id=178-18256 (Grid View)

Bad: "Check the designs in Figma"
```

### Provide API Docs Even if Incomplete
```
Good: Backend has GET /users endpoint
      (Note: Update and delete endpoints not documented yet)

Bad: "Backend is working on it"
```

### Reference Existing Patterns
```
Good: "Use similar patterns as the existing Users page
       (same data fetching, existing UI components)"

Bad: [No context about existing patterns]
```

### State Your Implementation Priority
```
Good: "Priority: High - need basic list view working by next week.
       Detail view and exports can wait."

Bad: [No priority guidance]
```

---

## Common Pitfalls to Avoid

### 1. Starting to Code Without Planning
**Problem:** Discover missing requirements mid-implementation
**Solution:** Always create docs first for complex features

### 2. Missing Display States
**Problem:** Implement happy path, forget empty/loading/error states
**Solution:** Review designs for all states before starting

### 3. Not Documenting API Concerns
**Problem:** Build UI that doesn't match API reality, requiring rework
**Solution:** Note API gaps in docs, get backend changes first

### 4. Creating Multiple Scattered Docs
**Problem:** Information spread across many files, hard to maintain
**Solution:** One doc per feature (link to API docs, don't duplicate)

### 5. Writing Too Much Detail
**Problem:** Docs become implementation, not requirements
**Solution:** Focus on "what" and "why", not "how" (save that for code)

---

## Example

### What Was Provided
```markdown
Feature: User Dashboard
Design: https://figma.com/design/abc123?node-id=10-200
API Docs: Backend has GET /dashboard/stats endpoint (filtering TBD)
Purpose: Allow users to see an overview of their activity and key metrics
```

### Questions Asked
1. What metrics to show initially?
2. Should filtering be implemented or deferred?
3. What happens when there's no data yet (new user)?

### Documentation Created
- `ai-docs/features/user-dashboard.md` (~5KB)
- 3 display states identified (default, empty, error)
- 4 implementation phases defined with checkboxes
- Component tree ready for coding

### How It's Used
```
Future Session 1: "Read ai-docs/features/user-dashboard.md and implement Phase 1"
  AI reads doc, builds basic layout, no questions needed

Future Session 2: "Continue with Phase 2 and 3"
  AI reads doc, implements data fetching and display

Future Session 3: "Implement Phase 4 - filtering"
  AI reads doc, adds filter components
```

---

## Template Variations

### For Pages Without Backend
```markdown
I want to plan a new feature: [FEATURE_NAME]

**Design:** [Design link]
**Data Source:** Local state / Mock data / Local storage
**Purpose:** [Description]

[Rest of template...]
```

### For Backend-Only Changes (No UI)
```markdown
I want to plan backend integration: [INTEGRATION_NAME]

**Existing UI:** [Page it affects]
**New API:** [API endpoint description]
**Purpose:** [What changes for users]

[Rest of template...]
```

### For Refactoring Existing Features
```markdown
I want to refactor: [EXISTING_FEATURE]

**Current Implementation:** [Path to current code]
**Problems:** [What needs improvement]
**Goals:** [Desired outcome]

[Rest of template...]
```

---

## FAQ

**Q: Should I create docs for every small feature?**
A: No. Use this for complex features requiring multiple sessions. Small changes don't need formal docs.

**Q: What if backend API doesn't exist yet?**
A: Document the API you *need*. Share with backend team. They can implement or suggest alternatives.

**Q: Can I skip the planning and just start coding?**
A: Yes, but you'll likely need more back-and-forth during implementation. Planning saves total time.

**Q: How detailed should acceptance criteria be?**
A: Enough to know when a feature is "done". Example: "User can search by name, sees results in <1s, shows 'No results' if empty"

**Q: What if requirements change mid-implementation?**
A: Update the `.md` file, note the change, continue. Docs stay as single source of truth.

---

## Advanced Tips

### For Large Features
Break into sub-features with a folder:
```
ai-docs/features/{feature-name}/
  overview.md
  technical.md
  acceptance.md
```

Then reference: "Read ai-docs/features/{feature-name}/overview.md and technical.md"

### For API-Heavy Features
Create separate API feedback section in your doc, or a separate file:
```
ai-docs/features/
  feature-name.md            # Main specs
  feature-name-api.md        # Share this with backend team
```

### For Design-Heavy Features
Include design tokens directly in the doc:
```markdown
## Design Tokens

### Colors
| Token | Value | Usage |
|-------|-------|-------|

### Typography
| Style | Font | Size | Weight |
|-------|------|------|--------|
```

---

## Quick Start

**First time using this workflow?**

1. Read this document once (5 minutes)
2. Prepare your design reference and API docs
3. Copy the prompt template
4. Fill in your feature details
5. Start a new conversation with Claude
6. Get comprehensive docs in 10-15 minutes

**Already familiar?**

Just use the prompt template and go!
