// The Funniest Sick-Day Excuse - dependency-free entrypoint (Node built-ins only).
// Usage: node main.ts [--self-test]
//
// The entry is one line: a second sick day, reported from the door. The
// office badge reader rejected your face at 8:02 because your eyes are too
// puffy, so you are legally not you until the swelling goes down. The
// punchline ("legally not me") is a portable phrase the whole office could
// start using, it lands on the very last words, and "Sorry, still out"
// implies a whole saga in four words — it reads as a real follow-up text
// to a boss, not a joke built for a contest.

import { mkdirSync, writeFileSync, readFileSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

export const ENTRY =
  "Sorry, still out. The office badge reader rejected my face at 8:02 because my eyes are too puffy, so I am legally not me until the swelling goes down.";

export const MAX_CHARS = 200;

// The sealed scorer gates on 1-200 UTF-8 characters, not only whitespace.
// Keep the char cap in one place so the gate and the self-test agree.
export const GATE = { minChars: 1, maxChars: MAX_CHARS };

type Rule = { name: string; ok: (s: string) => boolean };

export const RULES: Rule[] = [
  { name: "not-blank", ok: (s) => s.trim().length >= GATE.minChars },
  { name: "max-200-chars", ok: (s) => s.length <= GATE.maxChars },
  { name: "single-line", ok: (s) => !/[\r\n]/.test(s) },
];

export function validate(entry: string): void {
  for (const rule of RULES) {
    if (!rule.ok(entry)) {
      throw new Error(`entry rejected by rule: ${rule.name} (entry is ${entry.length} chars)`);
    }
  }
}

export function writeEntry(dir: string, entry: string): string {
  validate(entry);
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, entry); // no trailing newline
  const back = readFileSync(file);
  if (!back.equals(Buffer.from(entry, "utf8"))) {
    throw new Error("round-trip mismatch: bytes read back differ from entry");
  }
  return file;
}

function selfTest(): void {
  const bad: Array<[string, string]> = [
    ["", "not-blank"],
    ["   \t ", "not-blank"],
    ["x".repeat(MAX_CHARS + 1), "max-200-chars"],
    ["line one\nline two", "single-line"],
    ["line one\r\nline two", "single-line"],
  ];
  for (const [input, rule] of bad) {
    let msg = "";
    try {
      validate(input);
    } catch (e) {
      msg = (e as Error).message;
    }
    if (!msg.includes(rule)) throw new Error(`self-test: expected rule ${rule}, got "${msg}"`);
    console.log(`ok  rejected by ${rule}`);
  }
  validate("x".repeat(MAX_CHARS));
  console.log("ok  200-char entry accepted");

  const tmp = mkdtempSync(join(tmpdir(), "sickday-"));
  try {
    const file = writeEntry(join(tmp, "output"), ENTRY);
    if (!readFileSync(file).equals(Buffer.from(ENTRY, "utf8"))) throw new Error("self-test: round-trip differs");
    console.log("ok  real entry round-trips byte-identical");

    // The grader path: MAKEFUN_OUTPUT_DIR must win over the local fallback,
    // and the entry written there must be byte-identical too.
    const envDir = join(tmp, "grader-out");
    process.env.MAKEFUN_OUTPUT_DIR = envDir;
    if (resolveOutputDir() !== envDir) throw new Error("self-test: MAKEFUN_OUTPUT_DIR not honored");
    const envFile = writeEntry(resolveOutputDir(), ENTRY);
    if (!readFileSync(envFile).equals(Buffer.from(ENTRY, "utf8"))) throw new Error("self-test: env-dir round-trip differs");
    console.log("ok  MAKEFUN_OUTPUT_DIR honored, entry byte-identical");
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
  console.log("self-test passed");
}

// The grader runs the repo read-only and hands us a writable dir via
// MAKEFUN_OUTPUT_DIR. Fall back to the relative "output" dir for local runs.
export function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "output";
}

function main(): void {
  if (process.argv.includes("--self-test")) return selfTest();
  const file = writeEntry(resolveOutputDir(), ENTRY);
  // Bytes matter too: an exact tie on judge win rate goes to the smaller text.
  const bytes = Buffer.byteLength(ENTRY, "utf8");
  console.log(`wrote ${file} (${ENTRY.length} chars, ${bytes} bytes)`);
}

main();
