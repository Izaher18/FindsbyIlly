"use client";
import Script from "next/script";
import { useEffect } from "react";
import { track, type ViewEvent } from "@/lib/analytics";
import { site } from "@/config/site";

export function Analytics() {
  const id = site.analytics.googleId;
  if (!/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
      <Script id="google-analytics">{`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${id}', {allow_google_signals:false, allow_ad_personalization_signals:false});
    `}</Script>
    </>
  );
}

export function View({ event, id }: { event: ViewEvent; id: string }) {
  useEffect(() => {
    track(event, id);
  }, [event, id]);
  return null;
}
