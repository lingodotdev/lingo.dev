import { afterEach, describe, expect, it, vi } from "vitest";
import { announceReplacement } from "./replacement-notice";

function runAnnouncement(githubActions: string) {
  vi.stubEnv("GITHUB_ACTIONS", githubActions);
  const stdoutWrite = vi
    .spyOn(process.stdout, "write")
    .mockImplementation(() => true);
  const log = vi.spyOn(console, "log").mockImplementation(() => {});
  const info = vi.spyOn(console, "info").mockImplementation(() => {});
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

  announceReplacement();

  return {
    stdoutCalls:
      stdoutWrite.mock.calls.length +
      log.mock.calls.length +
      info.mock.calls.length,
    stderrCalls: warn.mock.calls.length,
    annotations: warn.mock.calls
      .flat()
      .map(String)
      .filter((line) => line.startsWith("::warning::")),
  };
}

describe("announceReplacement", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("keeps stdout clean and adds one single-line annotation under GitHub Actions", () => {
    const { stdoutCalls, annotations } = runAnnouncement("true");

    expect(stdoutCalls).toBe(0);
    expect(annotations).toHaveLength(1);
    expect(annotations[0]).not.toContain("\n");
  });

  it("writes only to stderr and adds no annotation outside GitHub Actions", () => {
    const { stdoutCalls, stderrCalls, annotations } = runAnnouncement("");

    expect(stdoutCalls).toBe(0);
    expect(stderrCalls).toBeGreaterThan(0);
    expect(annotations).toHaveLength(0);
  });
});
