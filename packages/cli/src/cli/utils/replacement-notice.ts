const replacementNotice = [
  "lingo.dev is replaced by @lingo.dev/cli. On 29 January 2027 it stops translating with Lingo.dev, and the lingo.dev GitHub Action then passes without translating anything.",
  "Before that, translation with Lingo.dev pauses for 1 hour on 20 January and for 4 hours on 22 January, from 11:00 UTC.",
  "Convert your i18n.json with npx @lingo.dev/cli migrate, then follow the migration guide:",
  "https://lingo.dev/docs/devtools/cli/migration",
];

export function renderReplacementNotice() {
  console.warn("\x1b[33m%s\x1b[0m", `\n⚠️  ${replacementNotice.join("\n")}\n`);
}

export function announceReplacement() {
  renderReplacementNotice();

  if (process.env.GITHUB_ACTIONS === "true") {
    console.warn(`::warning::${replacementNotice.join(" ")}`);
  }
}
