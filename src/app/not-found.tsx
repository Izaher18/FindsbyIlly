import Link from "next/link";
import { Intro } from "@/components/editorial";

export default function NotFound() {
  return (
    <div className="wrap pb-20 text-center">
      <Intro
        kicker="404 • Not found"
        title="This page isn’t in the Vault."
        description="The link may have changed, or this find may no longer be listed."
      />
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn primary">
          Back to home
        </Link>
        <Link href="/search" className="btn outline-btn">
          Search the Vault
        </Link>
      </div>
    </div>
  );
}
