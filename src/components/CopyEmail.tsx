"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/content";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className="group flex items-center gap-3 py-2 text-lg font-semibold">
      <span className="draw pb-0.5">{site.email}</span>
      {copied ? <Check size={20} className="text-signal" /> : <Copy size={20} className="text-muted group-hover:text-signal" />}
      <span aria-live="polite" className={copied ? "text-signal" : "sr-only"}>
        {copied ? "Copied" : "Copy email address"}
      </span>
    </button>
  );
}
