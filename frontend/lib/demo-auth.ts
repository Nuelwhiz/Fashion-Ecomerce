import type { DemoUser, UserRole } from "@/data/models";

export const DEMO_ADMIN_CREDENTIALS = {
  email: "admin@emifex.test",
  password: "EmifexDemo123!",
};

export async function hashDemoPassword(password: string) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure browser hashing is unavailable in this environment.");
  }
  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(password),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export async function authenticateDemoUser(
  email: string,
  password: string,
  role: UserRole,
  users: DemoUser[],
) {
  const normalizedEmail = email.trim().toLowerCase();
  if (
    role === "admin" &&
    normalizedEmail === DEMO_ADMIN_CREDENTIALS.email &&
    password === DEMO_ADMIN_CREDENTIALS.password
  ) {
    return "demo-admin";
  }
  const user = users.find(
    (candidate) =>
      candidate.email.toLowerCase() === normalizedEmail &&
      candidate.role === role &&
      !candidate.restricted &&
      candidate.passwordHash,
  );
  if (!user?.passwordHash) return undefined;
  return (await hashDemoPassword(password)) === user.passwordHash
    ? user.id
    : undefined;
}
