"use client";
import Image from "next/image";
import Link from "next/link";
import { Pin, pinAttributes, type PinData } from "./share";

export function Photo({
  data,
  alt,
  sizes,
  linked = true,
  priority = false,
  className = "",
}: {
  data: PinData;
  alt?: string;
  sizes: string;
  linked?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const picture = (
    <Image
      src={data.image}
      alt={alt || data.title}
      fill
      sizes={sizes}
      preload={priority}
      quality={85}
      {...pinAttributes(data)}
    />
  );
  return (
    <div className={`photo ${className}`}>
      {linked ? (
        <Link href={data.path} aria-label={data.title} className="absolute inset-0">
          {picture}
        </Link>
      ) : (
        picture
      )}
      <Pin data={data} overlay />
    </div>
  );
}
