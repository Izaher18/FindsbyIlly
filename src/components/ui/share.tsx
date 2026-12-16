"use client";
import { useState } from "react";
import { Link2 } from "lucide-react";
import { absolute } from "@/config/site";
import { track } from "@/lib/analytics";

export type PinData = {
  path: string;
  title: string;
  image: string;
  description: string;
  pinterestImage?: string;
  pinterestDescription?: string;
  pinterestTitle?: string;
};

export function pinAttributes(data: PinData) {
  return {
    "data-pin-url": absolute(data.path),
    "data-pin-media": absolute(data.pinterestImage || data.image),
    "data-pin-description": `${data.pinterestTitle || data.title} — ${data.pinterestDescription || data.description}`,
  };
}

export function Pinterest({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0a12 12 0 0 0-4.37 23.18c-.11-1-.2-2.54.05-3.64l1.44-6.13s-.37-.74-.37-1.83c0-1.71 1-2.99 2.23-2.99 1.05 0 1.56.79 1.56 1.74 0 1.06-.68 2.64-1.02 4.11-.29 1.23.61 2.24 1.82 2.24 2.18 0 3.85-2.3 3.85-5.61 0-2.94-2.11-5-5.13-5-3.49 0-5.53 2.61-5.53 5.31 0 1.06.41 2.19.91 2.81.1.12.11.23.08.36l-.35 1.41c-.05.22-.18.27-.4.16-1.49-.7-2.42-2.87-2.42-4.62 0-3.76 2.73-7.21 7.91-7.21 4.15 0 7.38 2.96 7.38 6.91 0 4.13-2.61 7.45-6.22 7.45-1.21 0-2.36-.63-2.75-1.38l-.75 2.85c-.27 1.04-.99 2.36-1.48 3.16A12 12 0 1 0 12 0Z" />
    </svg>
  );
}

export function Pin({ data, overlay = false }: { data: PinData; overlay?: boolean }) {
  const info = pinAttributes(data);
  const query = new URLSearchParams({
    url: info["data-pin-url"],
    media: info["data-pin-media"],
    description: info["data-pin-description"],
  });
  return (
    <a
      href={`https://www.pinterest.com/pin/create/button/?${query}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Save ${data.title} to Pinterest`}
      className={overlay ? "pin-overlay" : "text-link"}
      onClick={() => track("pinterest_share", data.path)}
    >
      <Pinterest />
      {overlay ? "Save" : "Save to Pinterest"}
    </a>
  );
}

export function CopyLink({ path }: { path: string }) {
  const [label, setLabel] = useState("Copy link");
  return (
    <button
      className="text-link"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(absolute(path));
          setLabel("Link copied");
        } catch {
          window.prompt("Copy this link", absolute(path));
        }
      }}
    >
      <Link2 size={18} />
      {label}
    </button>
  );
}
