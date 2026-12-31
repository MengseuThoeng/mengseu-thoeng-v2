"use client";

import { useActionState } from "react";
import { openStats } from "./actions";

export function PasswordForm() {
  const [error, action, pending] = useActionState(openStats, "");
  return (
    <form action={action} className="mt-8 max-w-sm">
      <label className="block text-[15px] font-medium">
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          className="mt-1.5 block w-full rounded-xl border border-input bg-background px-4 py-3 text-base font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <button type="submit" disabled={pending} className="mt-5 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-85 disabled:opacity-50">
        Open stats
      </button>
      <p role="alert" className="mt-4 min-h-6">
        {error}
      </p>
    </form>
  );
}
