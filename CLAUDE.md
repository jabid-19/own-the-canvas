## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /engineering:debug
- QA/testing site behavior → invoke /run and check the behavior in a real browser
- Code review/diff check → invoke /review
- Visual polish → invoke /design:design-critique
- Ship/deploy/PR → invoke /gstack-ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec

## Before every commit

Run `yarn build && yarn build:lib` on the final state of the changes. `.githooks/pre-commit` enforces this (enable once per clone: `git config core.hooksPath .githooks`); never bypass it with `--no-verify`. Both must exit 0. If either fails, do not commit: fix it first, or report the failure. If the build regenerates tracked files, include them in the commit.
