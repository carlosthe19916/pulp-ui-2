/** Shell-like words: spaces separate, quotes group anywhere in a word (`--name="a b"`). */
export const tokenize = (line: string): string[] =>
  [...line.matchAll(/(?:[^\s"']+|"[^"]*(?:"|$)|'[^']*(?:'|$))+/g)].map(
    // An unclosed quote is the word still being typed.
    ([word]) => word.replace(/"([^"]*)"?|'([^']*)'?/g, "$1$2"),
  );

export interface IParsedArgs {
  words: string[];
  flags: Record<string, string>;
  help: boolean;
}

/** Positional words, `--flag value` / `--flag=value` options, and `--help`. */
export const parseArgs = (tokens: string[]): IParsedArgs => {
  const words: string[] = [];
  const flags: Record<string, string> = {};
  let help = false;
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index] as string;
    if (token === "--help" || token === "-h") {
      help = true;
    } else if (token.startsWith("--")) {
      const [name, inline] = token.slice(2).split(/=(.*)/s, 2) as [
        string,
        string?,
      ];
      if (inline !== undefined) {
        flags[name] = inline;
      } else if (tokens[index + 1]?.startsWith("--")) {
        // A flag right after: this one has no value.
        flags[name] = "";
      } else {
        flags[name] = tokens[index + 1] ?? "";
        index += 1;
      }
    } else {
      words.push(token);
    }
  }
  return { words, flags, help };
};
