"use client";

import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";
import { authenticateDemoUser, hashDemoPassword } from "@/lib/demo-auth";
import { useEcommerceStore, useDemoHydration } from "@/store/ecommerce-store";
import type { UserRole } from "@/data/models";

type AuthMode = "login" | "register" | "forgot" | "reset";

export default function AuthForm({
  mode,
  role = "customer",
}: {
  mode: AuthMode;
  role?: UserRole;
}) {
  useDemoHydration();
  const users = useEcommerceStore((state) => state.users);
  const hasHydrated = useEcommerceStore((state) => state.hasHydrated);
  const startSession = useEcommerceStore((state) => state.startSession);
  const registerCustomer = useEcommerceStore((state) => state.registerCustomer);
  const resetPassword = useEcommerceStore((state) => state.resetPassword);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!hasHydrated) {
      setError("Restoring saved demo data. Please try again in a moment.");
      return;
    }

    try {
      if (mode === "register") {
        if (password.length < 8) {
          setError("Use a password with at least 8 characters.");
          return;
        }
        if (password !== confirmPassword) {
          setError("The passwords do not match.");
          return;
        }
        const result = registerCustomer(
          { fullName: fullName.trim(), email, phone: phone.trim() },
          await hashDemoPassword(password),
        );
        if (result.error) {
          setError(result.error);
          return;
        }
        setMessage("Your demo account is ready.");
        window.location.assign("/account");
        return;
      }

      if (mode === "login") {
        const userId = await authenticateDemoUser(email, password, role, users);
        if (!userId || !startSession(userId)) {
          const matchingUser = users.find(
            (user) =>
              user.email.toLowerCase() === email.trim().toLowerCase() &&
              user.role === role,
          );
          setError(
            matchingUser?.restricted
              ? "This account has been restricted. Contact the store administrator."
              : "Email or password is incorrect.",
          );
          return;
        }
        window.location.assign(role === "admin" ? "/admin" : "/account");
        return;
      }

      if (mode === "forgot") {
        const exists = users.some(
          (user) => user.email.toLowerCase() === email.trim().toLowerCase(),
        );
        setMessage(
          exists
            ? "For this demo, continue to the reset form to choose a new password."
            : "If this email has a demo account, you can continue to the reset form.",
        );
        return;
      }

      if (password.length < 8) {
        setError("Use a password with at least 8 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setError("The passwords do not match.");
        return;
      }
      const changed = resetPassword(email, await hashDemoPassword(password));
      if (!changed) {
        setError("No customer demo account was found for this email.");
        return;
      }
      setMessage("Password updated for this browser demo. You can now sign in.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The demo action could not be completed.");
    }
  };

  const title =
    mode === "register" ? "Create your account" :
    mode === "forgot" ? "Forgot your password?" :
    mode === "reset" ? "Reset your password" :
    role === "admin" ? "Admin sign in" : "Welcome back";

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-14 sm:px-8">
      <section className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700">EMIFEX / {role === "admin" ? "ADMIN" : "ACCOUNT"}</p>
        <h1 className="mt-3 text-3xl font-medium text-zinc-950">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-zinc-500">
          Demo authentication is browser-local and is not production security.
        </p>
        {role === "admin" && mode === "login" && (
          <div className="mt-4 rounded-md bg-amber-50 p-3 text-xs leading-5 text-amber-950">
            Demo credentials: {`admin@emifex.test / EmifexDemo123!`}
          </div>
        )}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "register" && (
            <>
              <label className="block text-sm font-medium text-zinc-700">
                Full name
                <input required autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-3 outline-none focus:border-amber-700" />
              </label>
              <label className="block text-sm font-medium text-zinc-700">
                Phone number
                <input required type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-3 outline-none focus:border-amber-700" />
              </label>
            </>
          )}
          <label className="block text-sm font-medium text-zinc-700">
            Email address
            <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-3 outline-none focus:border-amber-700" />
          </label>
          {mode !== "forgot" && (
            <label className="block text-sm font-medium text-zinc-700">
              Password
              <span className="mt-2 flex rounded-md border border-zinc-200 focus-within:border-amber-700">
                <input required minLength={mode === "login" ? 1 : 8} autoComplete={mode === "login" ? "current-password" : "new-password"} type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-l-md px-3 py-3 outline-none" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="px-3 text-zinc-500">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>
          )}
          {(mode === "register" || mode === "reset") && (
            <label className="block text-sm font-medium text-zinc-700">
              Confirm password
              <input required minLength={8} autoComplete="new-password" type={showPassword ? "text" : "password"} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-3 outline-none focus:border-amber-700" />
            </label>
          )}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {message && <p role="status" className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
          <button type="submit" disabled={!hasHydrated} className="w-full rounded-md bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-amber-700 disabled:cursor-wait disabled:opacity-60">
            {!hasHydrated ? "Restoring demo data…" : mode === "register" ? "Create account" :
              mode === "forgot" ? "Continue" :
              mode === "reset" ? "Update password" : "Sign in"}
          </button>
        </form>
        {mode === "login" && role === "customer" && (
          <div className="mt-5 flex justify-between text-sm">
            <Link href="/forgot-password" className="text-amber-800 hover:underline">Forgot password?</Link>
            <Link href="/register" className="text-amber-800 hover:underline">Create account</Link>
          </div>
        )}
        {mode === "forgot" && (
          <Link href="/reset-password" className="mt-5 inline-block text-sm text-amber-800 hover:underline">Continue to reset demo password</Link>
        )}
      </section>
    </main>
  );
}
