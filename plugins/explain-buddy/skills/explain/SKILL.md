---
name: explain
description: Explain a project or folder in plain words, file by file
argument-hint: [folder]
disable-model-invocation: true
---

Explain the project in $ARGUMENTS (the current folder if that is empty) to someone who has never coded.

Start with one sentence on what it does. Then, for each file, give its name, its job in one plain sentence, and one everyday analogy. End with how to run it, step by step.

Read the files directly, without running shell commands. End with one small challenge the reader can try in five minutes. Keep it under 150 words and don't change any file.
