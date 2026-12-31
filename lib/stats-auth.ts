import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "stats_session";
const DAYS = 30;
const password = process.env.STATS_PASSWORD;

export const hasPassword = Boolean(password);

const sign = (text: string) => createHmac("sha256", password!).update(text).digest();

export function isPassword(input: string) {
  return hasPassword && timingSafeEqual(sign(`password:${input}`), sign(`password:${password}`));
}

/** The cookie is signed with the password, so a new password signs everyone out. */
export async function signIn() {
  const expires = Date.now() + DAYS * 86_400_000;
  (await cookies()).set(COOKIE, `${expires}.${sign(`session:${expires}`).toString("hex")}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: DAYS * 86_400,
  });
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}

export async function isSignedIn() {
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!hasPassword || !signature || !(Number(expires) > Date.now())) return false;
  const given = Buffer.from(signature, "hex");
  const wanted = sign(`session:${expires}`);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}
