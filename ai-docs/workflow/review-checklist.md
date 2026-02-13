# Review Checklist

**Last Updated:** 2026-02-13
**Used by:** Reviewer agent
**Purpose:** Default quality checks applied to every feature. Update this list as project conventions evolve.

---

## How to Use

The reviewer agent runs through this checklist for every review. Items marked `[required]` block approval. Items marked `[recommended]` are flagged but don't block.

Some checks may not apply to every feature (e.g., API checks for a purely visual component). The reviewer should note "N/A" for inapplicable items rather than skipping them silently.

**Note:** This is a generic starting checklist. Add project-specific items as your conventions are established (see "Updating This Checklist" at the bottom).

---

## Code Quality

- [ ] `[required]` **Build passes** - Project compiles/builds without errors
- [ ] `[required]` **Linter passes** - No linting errors
- [ ] `[required]` **No XSS vectors** - User/API content is properly sanitized before rendering
- [ ] `[required]` **No secrets in code** - API keys, tokens, and credentials use env vars, never hardcoded
- [ ] `[required]` **No sensitive data in URL params** - Tokens and secrets passed via headers or body, not query strings
- [ ] `[recommended]` **Consistent patterns** - Follows existing codebase patterns and conventions
- [ ] `[recommended]` **No dead code** - Removed unused imports, variables, and functions
- [ ] `[recommended]` **Reasonable file size** - Files/components kept manageable; split if too large

## Visual & UX

- [ ] `[recommended]` **Loading states** - User sees feedback during async operations
- [ ] `[recommended]` **Empty states** - Handled gracefully when data is missing or list is empty
- [ ] `[recommended]` **Error states** - User sees a meaningful message when something fails
- [ ] `[recommended]` **Responsive behavior** - UI doesn't break at common viewport sizes (if applicable)

## API Integration

- [ ] `[required]` **Error handling** - API failures don't crash the UI
- [ ] `[required]` **Loading indicators** - User sees feedback while waiting for API responses
- [ ] `[recommended]` **Optimistic updates** - Where appropriate, UI updates before API confirms

## Testing

- [ ] `[recommended]` **Key paths tested** - Critical user flows have test coverage
- [ ] `[recommended]` **Edge cases considered** - Null, empty, overflow, and boundary conditions handled

## Accessibility

- [ ] `[recommended]` **Keyboard navigation** - Interactive elements are reachable via keyboard
- [ ] `[recommended]` **Semantic HTML** - Uses appropriate elements (button, a, nav, etc.)
- [ ] `[recommended]` **Alt text** - Images and icons have appropriate labels

## Architecture

- [ ] `[recommended]` **Correct layer/scope** - Code lives in the right place per project conventions
- [ ] `[recommended]` **No over-engineering** - Solution matches the complexity of the problem
- [ ] `[recommended]` **Reuses existing code** - Uses shared components/utilities where applicable

---

## Updating This Checklist

Add new items when:
- A bug slips through that a checklist item would have caught
- A new project convention is established
- An existing item is consistently N/A (consider removing or making it conditional)

### Project-Specific Items

Add items here as your project conventions are defined. Examples:

```markdown
## Theming
- [ ] `[required]` **Theme support** - Uses theme variables, not hardcoded colors
- [ ] `[required]` **Both themes verified** - Checked in light and dark mode

## Analytics
- [ ] `[required]` **Key actions tracked** - User-initiated actions have analytics events
- [ ] `[recommended]` **Event naming convention** - Follows project's event naming pattern

## State Management
- [ ] `[recommended]` **Correct state layer** - Server state vs client state vs local state used appropriately
```

Format: `- [ ] \`[required|recommended]\` **Short title** - Description`
