"use server";

import { redirect } from "next/navigation";
import { hasDatabase, redis } from "@/lib/stats";
import { hasPassword, isPassword, signIn, signOut } from "@/lib/stats-auth";

const TRIES = 10;
const WINDOW_SECONDS = 15 * 60;

export async function openStats(_: string, form: FormData): Promise<string> {
  if (!hasDatabase || !hasPassword) return "Stats aren’t set up yet.";
  const key = `stats:tries:${Math.floor(Date.now() / 1000 / WINDOW_SECONDS)}`;
  try {
    const [tries] = await redis([["INCR", key], ["EXPIRE", key, WINDOW_SECONDS]]);
    if (Number(tries) > TRIES) return "Too many tries. Wait 15 minutes, then try again.";
  } catch (error) {
    console.error("Could not count the sign-in tries", error);
    return "The database didn’t answer. Try again in a moment.";
  }
  if (!isPassword(String(form.get("password") ?? ""))) return "That password isn’t right.";
  await signIn();
  redirect("/stats");
}

export async function closeStats() {
  await signOut();
  redirect("/stats");
}
