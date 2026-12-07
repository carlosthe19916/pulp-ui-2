import { describe, expect, it } from "vitest";

import { parseArgs, tokenize } from "./tokenize";

describe("tokenize", () => {
  it("splits on spaces and keeps quoted words together", () => {
    expect(tokenize(`pulp task list --name "a b" --x 'c d'`)).toEqual([
      "pulp",
      "task",
      "list",
      "--name",
      "a b",
      "--x",
      "c d",
    ]);
  });

  it("strips quotes inside a word and keeps an unclosed one open", () => {
    expect(tokenize(`--name="my repo" --x 'a`)).toEqual([
      "--name=my repo",
      "--x",
      "a",
    ]);
  });
});

describe("parseArgs", () => {
  it("separates words, flags and help", () => {
    expect(
      parseArgs(["rpm", "list", "--name", "x", "--limit=5", "-h"]),
    ).toEqual({
      words: ["rpm", "list"],
      flags: { name: "x", limit: "5" },
      help: true,
    });
  });

  it("doesn't take the next flag as a value", () => {
    expect(parseArgs(["list", "--state", "--limit", "5"])).toEqual({
      words: ["list"],
      flags: { state: "", limit: "5" },
      help: false,
    });
  });
});
