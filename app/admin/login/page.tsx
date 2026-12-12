"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  LockPasswordIcon,
  Mail01Icon,
} from "@hugeicons/core-free-icons";
import { auth } from "../../lib/firebase";
import { useAuth } from "../../components/AuthProvider";

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/admin/leads");
    }
  }, [loading, user, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setSubmitting(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace("/admin/leads");
    } catch (err: unknown) {
      console.error("Admin login error:", err);
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: unknown }).code ?? "")
          : "";

      if (code === "auth/api-key-not-valid.-please-pass-a-valid-api-key." || code === "auth/invalid-api-key") {
        setError(
          "Firebase is not configured on this deployment. Add NEXT_PUBLIC_FIREBASE_* environment variables in Vercel and redeploy."
        );
      } else if (code === "auth/operation-not-allowed") {
        setError(
          "Email/Password sign-in is disabled in Firebase Console. Enable it under Authentication → Sign-in method."
        );
      } else if (code === "auth/unauthorized-domain") {
        setError(
          "This domain is not authorized in Firebase. Add it under Authentication → Settings → Authorized domains."
        );
      } else if (
        code === "auth/invalid-credential" ||
        code === "auth/wrong-password" ||
        code === "auth/user-not-found"
      ) {
        setError(
          "Invalid email or password. Make sure this user exists under Firebase Authentication → Users."
        );
      } else if (code === "auth/too-many-requests") {
        setError(
          "Too many failed attempts. Wait a minute or reset the password in Firebase Console."
        );
      } else {
        setError(
          code
            ? `Sign-in failed (${code}). Check browser console for details.`
            : "Sign-in failed. Please verify your Firebase configuration and credentials."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F9F8F6] px-4 py-8 text-slate-950 sm:px-6">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between">
        <Link href="/" className="inline-flex items-center">
          <Image
            src="/DNC%20logo.svg"
            alt="DesignnCode"
            width={160}
            height={48}
            unoptimized
            className="h-8 w-auto brightness-0"
          />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-slate-500 uppercase transition hover:text-[#DC4A20]"
        >
          <HugeiconsIcon icon={ArrowLeft02Icon} size={14} strokeWidth={2} />
          <span>Back to website</span>
        </Link>
      </div>

      <div className="mx-auto my-10 w-full max-w-[440px]">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.10)]">
          {/* Top Obsidian Studio Banner */}
          <div className="border-b border-slate-200 bg-[#141619] px-7 py-6 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-md bg-[#DC4A20]/20 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#FF8C6B] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC4A20]" />
                DesignnCode Admin
              </span>
              <span className="font-caveat text-lg text-white/70">
                studio access
              </span>
            </div>
            <h1 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white uppercase">
              Sign in to Dashboard
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-white/65">
              Manage leads, publish journal articles, and update portfolio work.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4 p-7">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-slate-600 uppercase"
              >
                Admin Email
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
                  <HugeiconsIcon icon={Mail01Icon} size={16} strokeWidth={1.9} />
                </span>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="studio@designncode.com"
                  className="w-full rounded-lg border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-slate-600 uppercase"
              >
                Password
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
                  <HugeiconsIcon
                    icon={LockPasswordIcon}
                    size={16}
                    strokeWidth={1.9}
                  />
                </span>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-lg border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DC4A20] px-5 py-3 text-xs font-semibold tracking-[0.08em] text-white uppercase transition hover:bg-[#C63F18] disabled:opacity-60"
            >
              <span>{submitting ? "Signing in..." : "Enter Studio Admin"}</span>
              <HugeiconsIcon icon={ArrowRight02Icon} size={15} strokeWidth={2} />
            </button>
          </form>
        </div>
      </div>

      <p className="text-center text-[11px] font-medium tracking-[0.06em] text-slate-400 uppercase">
        DesignnCode Studio · Protected Workspace
      </p>
    </div>
  );
}
