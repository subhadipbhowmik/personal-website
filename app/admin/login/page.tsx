"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock, Mail } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/auth/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-secondary text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface">
      <div className="max-w-[1280px] w-full mx-auto px-5 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-light-outline bg-light-surface text-label-md hover:border-light-primary transition-colors dark:border-dark-outline dark:bg-dark-surface-secondary"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>
        <ThemeToggle />
      </div>

      <div className="flex-1 flex items-center justify-center px-4 pb-16">
        <div className="w-full max-w-md soft-card rounded-2xl p-8 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline">
          <div className="flex flex-col gap-2 mb-6">
            <span className="inline-flex self-start items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent-soft text-light-primary text-label-sm uppercase dark:bg-dark-surface-elevated dark:text-dark-primary">
              Admin Studio
            </span>
            <h1 className="font-headline text-2xl font-semibold">
              Sign in to manage content
            </h1>
            <p className="text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Manage blogs with TipTap, R2 media files, and portfolio contact inquiries.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-muted dark:text-dark-on-surface-muted" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="shubhadipbhowmikdev@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-md focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface dark:focus:border-dark-primary"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-muted dark:text-dark-on-surface-muted" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-md focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface dark:focus:border-dark-primary"
                />
              </div>
            </div>

            {error && (
              <div className="px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-body-sm text-red-700 dark:bg-red-950/30 dark:border-red-900/40 dark:text-red-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3 rounded-xl bg-light-primary text-white font-label text-label-md font-semibold hover:bg-light-primary-hover transition-colors disabled:opacity-60 dark:bg-dark-primary dark:text-dark-on-primary dark:hover:bg-dark-primary-hover cursor-pointer"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
