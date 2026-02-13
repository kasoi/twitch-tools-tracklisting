# Lessons Learned

**Purpose:** Condensed log of resolved debugging problems. The troubleshooter agent checks this file first before diagnosing - if a symptom matches, it can skip the full analysis and apply the known fix pattern.

**Updated by:** Troubleshooter agent (after each resolved problem)

---

## How to Read This

Each entry is one resolved problem. Scan the **Symptom** column for your current issue. If it matches, the **Fix Pattern** tells you what to do.

## Log

| Date | Symptom | Root Cause | Fix Pattern | Feature |
|------|---------|------------|-------------|---------|
| | | | | |

<!--
Entry template (copy when adding a new row):
| YYYY-MM-DD | Short description of what went wrong | Why it actually happened | What fixed it (reusable pattern) | Feature name or "General" |

Example:
| 2026-01-30 | Component re-renders infinitely after state update | useEffect dependency array included an object reference that changed every render | Memoize the object with useMemo, or move it outside the component | Video Player |
-->
