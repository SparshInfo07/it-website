"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

const CHAT_SRC = "https://chat.myntics.com/api/v1/embed/wk_f4ef1c5d6c5539c5d7f20c82c8e92acf.js";

const noopSubscribe = () => () => {};
const getHostname = () => window.location.hostname;
const getServerHostname = () => "";

/**
 * Myntics chat widget — loaded on every page except the design page
 * (design.sparshit.com, or /design when running locally).
 */
export default function ChatWidget() {
  const pathname = usePathname();
  // Empty on the server, so nothing renders until the browser knows the host.
  const hostname = useSyncExternalStore(noopSubscribe, getHostname, getServerHostname);

  if (!hostname) return null;
  if (hostname.startsWith("design.")) return null;
  if (pathname === "/design" || pathname.startsWith("/design/")) return null;

  return <Script id="myntics-chat" src={CHAT_SRC} strategy="afterInteractive" />;
}
