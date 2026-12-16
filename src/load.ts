import type { poem } from "./types";

const files = import.meta.glob("./poems/*.txt", {
  query: "?raw",
  import: "default",
  eager: true
}) as Record<string, string>;

function parse(path: string, raw: string): poem {
  const name = path.split("/").pop()?.replace(/\.txt$/, "") || "poem";
  const text = raw.replace(/\r\n/g, "\n");
  const lines = text.split("\n");
  const title = (lines[0] || name).trim() || name;
  let rest = lines.slice(1).join("\n");
  rest = rest.replace(/^\n/, "");
  return { id: name, title, body: rest };
}

export const poems: poem[] = Object.keys(files)
  .sort()
  .map((path) => parse(path, files[path]));
