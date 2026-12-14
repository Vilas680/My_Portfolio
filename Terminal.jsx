import { useEffect, useState } from "react";

const LINES = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "vilas_bamanavat — cybersecurity enthusiast" },
  { kind: "cmd", text: "nmap -sV -T4 --script vuln 10.10.14.7" },
  { kind: "out", text: "[+] 443/tcp open  https  TLS 1.3" },
  { kind: "warn", text: "[!] session cookie missing HttpOnly flag" },
  { kind: "ok", text: "[ok] finding reported responsibly — CERT-In" },
];

const STYLES = {
  cmd: "text-foreground",
  out: "text-muted-foreground",
  warn: "text-amber-300",
  ok: "text-primary",
};

export default function Terminal() {
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (line >= LINES.length) return;
    const current = LINES[line];
    if (chars < current.text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 24);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLine((l) => l + 1);
      setChars(0);
    }, 560);
    return () => clearTimeout(t);
  }, [line, chars]);

  const finished = line >= LINES.length;

  return (
    <div className="glass-card overflow-hidden font-mono text-[11px] leading-relaxed sm:text-xs">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          vilas@secops — zsh
        </span>
      </div>
      <div className="min-h-[168px] space-y-1.5 px-4 py-4">
        {LINES.slice(0, line).map((l) => (
          <div key={l.text} className={STYLES[l.kind]}>
            {l.kind === "cmd" ? <span className="text-primary">$ </span> : null}
            {l.text}
          </div>
        ))}
        {!finished && (
          <div className={STYLES[LINES[line].kind]}>
            {LINES[line].kind === "cmd" ? <span className="text-primary">$ </span> : null}
            {LINES[line].text.slice(0, chars)}
            <span className="ml-0.5 inline-block h-3 w-[7px] translate-y-[1px] bg-primary/80" />
          </div>
        )}
        {finished && (
          <div className="text-foreground">
            <span className="text-primary">$ </span>
            <span className="ml-0.5 inline-block h-3 w-[7px] translate-y-[1px] bg-primary animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
}