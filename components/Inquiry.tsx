"use client";
import Script from "next/script";
import { useRef, useState, useEffect, type ReactNode } from "react";
type Widget = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
  reset: (id: string) => void;
};
const widget = () => (window as Window & { turnstile?: Widget }).turnstile;
const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
export default function Inquiry({
  kind,
  children,
}: {
  kind: string;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null),
    id = useRef(""),
    token = useRef(""),
    busy = useRef(false);
  const [ready, setReady] = useState(false),
    [active, setActive] = useState(false),
    [pending, setPending] = useState(false),
    [status, setStatus] = useState("");
  const unavailable =
    "Form unavailable. Please email " +
    (kind === "support" ? "support" : "info") +
    "@cyntax.org.";
  useEffect(() => {
    const api = widget();
    if (!active || !ready || !key || !api || !box.current) return;
    const retry = () => {
      token.current = "";
      setStatus("Please complete the security check again.");
    };
    id.current = api.render(box.current, {
      sitekey: key,
      action: kind,
      size: "flexible",
      callback: (v: string) => {
        token.current = v;
        setStatus("");
      },
      "expired-callback": retry,
      "error-callback": retry,
    });
    return () => {
      api.remove(id.current);
      token.current = "";
    };
  }, [active, ready, kind]);
  return (
    <form
      method="post"
      onFocus={() => setActive(true)}
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy.current) return;
        setActive(true);
        if (!key) return setStatus(unavailable);
        if (!token.current)
          return setStatus(
            "Complete the security check below, then submit again.",
          );
        const form = e.currentTarget;
        const body = JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          kind,
          token: token.current,
        });
        busy.current = true;
        setPending(true);
        setStatus("Sending…");
        try {
          const response = await fetch("/api/submissions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body,
          });
          if (!response.ok || !(await response.json()).ok) throw Error();
          form.reset();
          setStatus("Thank you. Your request was sent to Cyntax.");
        } catch {
          setStatus("Delivery could not be confirmed. " + unavailable);
        } finally {
          busy.current = false;
          setPending(false);
          token.current = "";
          widget()?.reset(id.current);
        }
      }}
    >
      <fieldset disabled={pending} className="min-w-0 disabled:opacity-60">
        {children}
      </fieldset>
      {active && key && (
        <Script
          id="cyntax-check"
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          onReady={() => setReady(true)}
          onError={() => setStatus(unavailable)}
        />
      )}
      <div ref={box} className="mt-3 overflow-x-auto" />
      <p role="status" className="mt-2 text-sm text-black dark:text-white">
        {status}
      </p>
    </form>
  );
}
