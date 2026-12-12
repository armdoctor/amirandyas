"use client";

import { useEffect, useState } from "react";

export function CopyInviteButton({ fullName, hasHousehold }: { fullName: string; hasHousehold: boolean }) {
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "error">("idle");
  const [manualText, setManualText] = useState("");

  useEffect(() => {
    if (status !== "copied") return;
    const timeout = window.setTimeout(() => setStatus("idle"), 3000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copyInvite() {
    const message = [
      `Hi ${fullName}! We'd love for ${hasHousehold ? "you and your household" : "you"} to celebrate our wedding with us.`,
      `Please view your invitation and RSVP here:\n${window.location.origin}/`,
      `Enter this name to open your invitation:\n${fullName}`,
      ...(hasHousehold ? ["You can RSVP for everyone in your household on the invitation."] : []),
      "With love,\nAmir & Yasmin",
    ].join("\n\n");

    setStatus("copying");
    setManualText("");
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setManualText(message);
      setStatus("error");
    }
  }

  return (
    <span className="ml-2 inline-block align-middle" onClick={(event) => event.stopPropagation()}>
      <button
        type="button"
        onClick={copyInvite}
        disabled={status === "copying"}
        aria-label={`Copy invitation for ${fullName}`}
        className="inline-flex min-h-8 items-center gap-1 rounded-md border border-neutral-200 bg-white px-2 py-1 text-xs font-medium text-neutral-600 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 disabled:opacity-50"
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="8" y="8" width="12" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
        {status === "copied" ? "Copied!" : status === "copying" ? "Copying…" : "Copy invite"}
      </button>
      <span role="status" className="sr-only">
        {status === "copied" ? `Invitation for ${fullName} copied.` : ""}
      </span>
      {status === "error" && (
        <span className="mt-2 block w-72 whitespace-normal">
          <span role="alert" className="mb-2 block text-xs text-red-700">
            Couldn't copy automatically. Select and copy the message below.
          </span>
          <textarea
            aria-label={`Invitation message for ${fullName}`}
            readOnly
            value={manualText}
            onFocus={(event) => event.currentTarget.select()}
            rows={8}
            className="w-full rounded-md border border-neutral-300 bg-white p-2 text-sm text-neutral-900"
          />
        </span>
      )}
    </span>
  );
}
