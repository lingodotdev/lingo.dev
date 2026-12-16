const replacementNotice = [
  "lingo.dev is replaced by @lingo.dev/cli. Support for this package ends on 29 January 2027.",
  "Convert your i18n.json with npx @lingo.dev/cli migrate, then follow the migration guide:",
  "https://lingo.dev/en/docs/cli/migrate-from-v0",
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
