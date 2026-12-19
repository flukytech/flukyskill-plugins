---
name: ready-check
description: Checks whether code changes are safe to commit, push or share. Use when the user asks if their work is ready to commit, push, share or upload.
allowed-tools: Read Grep Glob
---

Before this project is shared, go through every item in ${CLAUDE_SKILL_DIR}/checklist.md.

Use only the Read, Grep and Glob tools.

Reply with one line per item: a tick for a pass, or a cross with the file and line number of the problem.

End with one sentence: ready, or not ready yet.

Don't change any file.
