import { useEffect, useState } from "react";

export default function TypingText({ words, className = "" }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const isComplete = text === word;
    const isEmpty = text === "";

    let delay = deleting ? 35 : 70;
    if (isComplete && !deleting) delay = 1700;
    if (isEmpty && deleting) delay = 320;

    const timer = setTimeout(() => {
      if (!deleting && isComplete) {
        setDeleting(true);
        return;
      }
      if (deleting && isEmpty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
        return;
      }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <span className={className}>
      {text}
      <span className="ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] bg-primary animate-pulse" />
    </span>
  );
}