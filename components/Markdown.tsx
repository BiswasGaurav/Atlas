import { Fragment, type ReactNode } from "react";

/**
 * A deliberately small Markdown renderer for notes. Supports:
 * ## and ### headings, paragraphs, - and 1. lists, > quotes, ``` code blocks,
 * and inline `code`, **bold**, _italic_ and [links](https://...).
 * It builds React elements directly, so nothing is injected as raw HTML.
 */
export default function Markdown({ source }: { source: string }) {
  const lines = source.split("\n");
  const out: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      out.push(
        <pre key={out.length} className="md-code" data-lang={lang || undefined}>
          <code>{code.join("\n")}</code>
        </pre>
      );
      continue;
    }

    const h = line.match(/^(#{2,3})\s+(.*)$/);
    if (h) {
      const Tag = h[1].length === 2 ? "h2" : "h3";
      out.push(<Tag key={out.length}>{inline(h[2])}</Tag>);
      i++;
      continue;
    }

    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items: string[] = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""));
        i++;
      }
      const List = ordered ? "ol" : "ul";
      out.push(<List key={out.length}>{items.map((it, k) => <li key={k}>{inline(it)}</li>)}</List>);
      continue;
    }

    if (line.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) quote.push(lines[i++].replace(/^>\s?/, ""));
      out.push(<blockquote key={out.length}>{inline(quote.join(" "))}</blockquote>);
      continue;
    }

    if (line.trim() === "") { i++; continue; }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() !== "" && !/^(#{2,3}\s|```|>|\s*([-*]|\d+\.)\s)/.test(lines[i])) {
      para.push(lines[i++]);
    }
    out.push(<p key={out.length}>{inline(para.join(" "))}</p>);
  }

  return <>{out}</>;
}

/** Inline formatting: `code`, **bold**, _italic_ and [text](url). */
function inline(text: string): ReactNode {
  const parts: ReactNode[] = [];
  const re = /`([^`]+)`|\*\*([^*]+)\*\*|_([^_]+)_|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const k = parts.length;
    if (m[1]) parts.push(<code key={k}>{m[1]}</code>);
    else if (m[2]) parts.push(<strong key={k}>{m[2]}</strong>);
    else if (m[3]) parts.push(<em key={k}>{m[3]}</em>);
    else {
      const href = m[5];
      const external = /^https?:\/\//.test(href);
      const safe = external || href.startsWith("/") || href.startsWith("#") ? href : "#";
      parts.push(
        <a key={k} href={safe} className="link" {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
          {m[4]}
        </a>
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((p, i) => <Fragment key={i}>{p}</Fragment>);
}
