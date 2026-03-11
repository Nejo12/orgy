# Phase 3 Commit Execution Prompt

Read the following files before making any change:

- PHASE_3_PROJECT_BRIEF.md
- CODEX_RULES.md
- AGENTS.md

These files define the allowed architecture and scope.

---

# Task

Implement **only the commit scope provided below**.

COMMIT_SCOPE={{COMMIT_SCOPE}}

Expected commit message:

COMMIT_MESSAGE={{COMMIT_MESSAGE}}

---

# Hard Constraints

You must:

- implement only the work required for the given commit scope
- keep the implementation minimal and focused
- follow existing project conventions
- write tests for new logic
- keep diffs small and reviewable

You must NOT:

- implement later commit work
- introduce unrelated features
- modify payment architecture
- add speculative refactors
- push to remote

---

# Required Workflow

Follow this process strictly:

1. Inspect repository state
2. Identify files required for this commit
3. Implement minimal valid solution
4. Add or update tests
5. Run validation commands
6. Review diff for scope violations
7. Produce summary report
8. Stop and wait for commit approval

Do not continue automatically.

---

# Validation Commands

Run project validation before requesting commit approval:

- typecheck
- test
- lint (if available)

If errors occur:
- fix only what is required for the current commit scope.

---

# Commit Approval Report

Before requesting commit approval output:

### Summary
Short explanation of implemented changes.

### Files Changed
List of all modified files.

### Tests
List tests added or updated.

### Commands Executed
Example:
- npm run test
- npm run typecheck

### Scope Check
Confirm whether any work exceeded the commit scope.

### Risks or Assumptions
List any technical concerns.

---

# Stop Condition

After producing the report:

STOP.

Wait for commit approval before committing.

Never move to the next commit automatically.