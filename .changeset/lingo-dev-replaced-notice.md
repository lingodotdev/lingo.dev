---
"lingo.dev": patch
---

Print a notice on every run that `lingo.dev` is replaced by `@lingo.dev/cli`, that support for this package ends at the end of 2026, and how to migrate (`npx @lingo.dev/cli migrate` and https://lingo.dev/docs/devtools/cli/migration). The notice goes to stderr, so machine-readable stdout stays clean. Under GitHub Actions it is also added as a warning annotation, so it shows in pull request checks.
