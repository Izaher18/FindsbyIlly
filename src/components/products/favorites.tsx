"use client";
import { useSyncExternalStore } from "react";
import { Heart } from "lucide-react";
import { track } from "@/lib/analytics";

const key = "find-vault.saved.v1";
let memory: string | undefined;
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(key, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(key, notify);
  };
}
function snapshot() {
  try {
    return memory ?? localStorage.getItem(key) ?? "[]";
  } catch {
    return memory ?? "[]";
  }
}
function decode(value: string): string[] {
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}
export function useSaved() {
  return decode(useSyncExternalStore(subscribe, snapshot, () => "[]"));
}
export function Favorite({ id, name, full = false }: { id: string; name: string; full?: boolean }) {
  const saved = useSaved().includes(id);
  function toggle() {
    const ids = new Set(decode(snapshot()));
    if (ids.has(id)) ids.delete(id);
    else {
      ids.add(id);
      track("product_save", id);
    }
    const next = JSON.stringify([...ids]);
    try {
      localStorage.setItem(key, next);
      memory = undefined;
    } catch {
      memory = next;
    }
    window.dispatchEvent(new Event(key));
  }
  return (
    <button
      aria-pressed={saved}
      aria-label={`${saved ? "Remove from saved" : "Save"}: ${name}`}
      className={full ? "btn outline-btn" : "favorite"}
      onClick={toggle}
    >
      <Heart size={19} fill={saved ? "currentColor" : "none"} />
      {full && (saved ? "Saved" : "Save find")}
    </button>
  );
}
