"use client";

import { useState } from "react";

interface CopyButtonProps {
  tekst: string;
}

export default function CopyButton({ tekst }: CopyButtonProps) {
  const [gekopieerd, setGekopieerd] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(tekst);
      setGekopieerd(true);
      setTimeout(() => setGekopieerd(false), 2000);
    } catch {
      // Fallback: select text in textarea
      const textarea = document.createElement("textarea");
      textarea.value = tekst;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setGekopieerd(true);
      setTimeout(() => setGekopieerd(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="rounded-lg border border-white/30 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
    >
      {gekopieerd ? "Gekopieerd!" : "Kopieer resultaat"}
    </button>
  );
}
