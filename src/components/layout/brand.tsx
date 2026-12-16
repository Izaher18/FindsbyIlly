import Link from "next/link";
import { site } from "@/config/site";

export function Brand() {
  return (
    <Link href="/" className="brand">
      {site.name}
      <svg width="21" height="24" aria-hidden="true" viewBox="0 0 21 24" fill="currentColor">
        <path d="M9 1Q10 10 17 11Q10 12 9 21Q8 12 1 11Q8 10 9 1ZM17 0Q17.5 4 21 4.5Q17.5 5 17 9Q16.5 5 13 4.5Q16.5 4 17 0Z" />
      </svg>
    </Link>
  );
}
