# Git Handling Policy

Guardrails alone authorize inspection and reporting. Honor instructions already given for the exact action, target and known changes. Resolve only material uncertainty about ownership, base, effects or authority. Respect explicit approval points.

## Authorization

- `git: branch` grants permission to create or use a suitable branch. A direct instruction to create one requires branch creation when safe. Explain any obstacle.
- `git: milestone commits` permits coherent verified commits. `git: branch + milestone commits` permits both actions.
- `git: no branch` forbids creation and switching. `git: no commits` forbids commits. Equivalent natural language has the same effect.

Branch and commit permissions never imply permission to stash, reset, clean, discard changes, amend, squash, rebase, push, delete branches or rewrite history. Require explicit instructions for those actions.

## Before edits

Check repository presence, branch, HEAD or base, modified and untracked paths, staged changes, conflicts and operations in progress. Record relevant state and permissions in the ledger. Skip Git operations outside a repository.

Treat pre-existing edits as user-owned unless established otherwise. Inspect them before touching a shared file, preserve them and clarify ambiguous ownership or merge intent before affecting those edits.

## Branches

Keep a suitable current branch for small changes unless directed otherwise. With permission, branch from the confirmed integration branch or an explicitly requested base. Use an unambiguous name. Reuse an existing branch only when clearly intended.

Do not switch or create branches during a merge, rebase, cherry-pick, bisect or conflict resolution. Resolve detached HEAD, naming conflicts or an ambiguous base first. Carry dirty changes only when authorized for those identified changes and safe without discarding edits.

## Commits

Review status and the staged diff before committing. Stage only coherent, authorized work, isolating goal-owned hunks in shared files. Preserve unrelated staged changes. If edits cannot be separated safely, leave them intact and explain the issue.

Commit verified milestones, never arbitrary intermediate edits. For failed, skipped or incomplete validation, commit only an authorized checkpoint with the gaps and reasons disclosed. Confirm unexpected generated files, lockfiles, migrations, snapshots or broad mechanical changes before including them.

Report the branch, commits and associated checks, remaining edits by owner and any needed follow-up in the [handoff](handoff-template.md).
