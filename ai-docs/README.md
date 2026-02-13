# AI Documentation System

**Purpose:** Central index for all AI-assisted development documentation. Start here when you want to find, create, or update anything in the `ai-docs/` system.

---

## Quick Reference

| I want to... | Go to |
|---------------|-------|
| **Build a new feature** | [workflow/agent-playbook.md](workflow/agent-playbook.md) → run the pipeline |
| **Plan a feature (without agents)** | [workflow/new-feature-workflow.md](workflow/new-feature-workflow.md) |
| **Debug a stuck problem** | Say "Call the police" or see [agents/troubleshooter.md](agents/troubleshooter.md) |
| **Review code quality** | [workflow/review-checklist.md](workflow/review-checklist.md) |
| **Understand a complex system** | [architecture/](architecture/README.md) |
| **Check past debugging solutions** | [troubleshooting/lessons-learned.md](troubleshooting/lessons-learned.md) |
| **Read a feature's docs** | [features/{feature-name}/](features/) |
| **Audit docs for staleness** | Say "Run the maintainer" or see [agents/maintainer.md](agents/maintainer.md) |

---

## How to Update This System

### Add a new agent

1. Read the wizard in [workflow/agent-playbook.md](workflow/agent-playbook.md) → "Agent Wizard" section
2. Answer the 9 definition questions
3. Create the agent file at `agents/{name}.md` using the template
4. Register in the playbook: add to pipeline diagram, agents summary table, and handoff contracts
5. Update this README's directory map below

### Modify an existing agent

1. Read the current agent definition in `agents/{name}.md`
2. Edit the prompt, inputs, outputs, or tools
3. If inputs/outputs changed, update handoff contracts in [workflow/agent-playbook.md](workflow/agent-playbook.md)
4. Bump the version number and date in the agent file

### Add a new workflow or checklist

1. Create the file in `workflow/{name}.md`
2. Add an entry to the "Quick Reference" table above
3. If agents need to reference it, add it to their "Context Loading" section

### Update the review checklist

1. Edit [workflow/review-checklist.md](workflow/review-checklist.md)
2. Mark items as `[required]` or `[recommended]`
3. The reviewer agent picks up changes automatically on next run

### Add an architecture doc

1. Read [architecture/README.md](architecture/README.md) for the document structure
2. Create `architecture/{system-name}.md`
3. Add entry to the table in `architecture/README.md`
4. The finalizer agent will check it automatically on future features

### Add a feature folder

1. Read [templates/feature-folder.md](templates/feature-folder.md) for file templates
2. Create `features/{feature-name}/` with at minimum: `overview.md`, `technical.md`, `acceptance.md`
3. Optional: `aliases.md`, `design.md`

---

## Directory Map

```
ai-docs/
│
├── README.md                          ← You are here (system index)
│
├── agents/                            ← Agent definitions (prompts + roles)
│   ├── design-analyzer.md             Pipeline 1/5: design → description
│   ├── architect.md                   Pipeline 2/5: plan the implementation
│   ├── developer.md                   Pipeline 3/5: write the code
│   ├── reviewer.md                    Pipeline 4/5: review + optional testing
│   ├── finalizer.md                   Pipeline 5/5: update docs with what shipped
│   ├── troubleshooter.md              Standalone: diagnose stuck debugging (alias: "police")
│   └── maintainer.md                  Standalone: periodic doc audit against codebase
│
├── workflow/                          ← Processes and orchestration
│   ├── agent-playbook.md              Master pipeline: how agents chain together + wizard
│   ├── new-feature-workflow.md        Manual feature planning (no agents)
│   └── review-checklist.md            Default quality checks for reviewer
│
├── architecture/                      ← Deep docs for complex systems
│   └── README.md                      Guidelines + index of documented systems
│
├── features/                          ← Per-feature documentation
│   ├── {feature-name}/                Folder for medium/large features
│   │   ├── overview.md                Human: what, why, status
│   │   ├── technical.md               AI: modules, files, API, state
│   │   ├── acceptance.md              Checklist of done criteria
│   │   ├── aliases.md                 Short names for token savings
│   │   ├── design.md                  Visual description from design analyzer
│   │   └── api.md                     Backend API docs (ephemeral input)
│   └── {small-feature}.md             Single file for small features
│
├── templates/                         ← Reusable templates
│   └── feature-folder.md              Templates for all feature folder files
│
└── troubleshooting/                   ← Debugging artifacts
    └── lessons-learned.md             Condensed log of resolved problems
```

---

## Conventions

- **Agent files** define one agent each. They follow the template in the playbook wizard.
- **Feature docs** use folders for medium/large features, single files for small ones.
- **Architecture docs** are created reactively (when confusion happens), not proactively.
- **Troubleshooting files** are temporary. After resolution, the useful info moves to `lessons-learned.md` and the file is deleted.
- **This README** is the only file you need to read to navigate the system. Keep it updated when adding new files or folders.
