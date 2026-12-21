"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  Save,
  ShieldCheck,
  User,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { SITE_CONFIG } from "@/data/site";

interface AdminUser {
  id: string;
  name: string;
  email: string;
}

function getPasswordStrength(pw: string): { label: string; score: number; color: string } {
  if (!pw) return { label: "", score: 0, color: "bg-slate-200" };
  let score = 0;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  if (score <= 1) return { label: "Weak", score: 1, color: "bg-red-500" };
  if (score === 2) return { label: "Fair", score: 2, color: "bg-warm-amber" };
  if (score === 3) return { label: "Good", score: 3, color: "bg-light-primary" };
  return { label: "Strong", score: 4, color: "bg-emerald-500" };
}

export default function AdminProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [savingPw, setSavingPw] = useState(false);
  const [pwMsg, setPwMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/auth/me/", { credentials: "include" })
      .then((r) => r.json() as Promise<{ user?: AdminUser }>)
      .then((data) => {
        if (active && data.user) {
          setName(data.user.name);
          setEmail(data.user.email);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      const res = await fetch("/api/admin/auth/profile/", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
        credentials: "include",
      });
      const data = (await res.json()) as { user?: AdminUser; error?: string };
      if (!res.ok) {
        setProfileMsg({ type: "err", text: data.error || "Could not update account details." });
      } else {
        setProfileMsg({ type: "ok", text: "Account details saved cleanly." });
        router.refresh();
      }
    } catch {
      setProfileMsg({ type: "err", text: "Network error saving profile." });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg(null);

    if (newPassword.length < 10) {
      setPwMsg({ type: "err", text: "New password must be at least 10 characters." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwMsg({ type: "err", text: "New password and confirmation do not match." });
      return;
    }

    setSavingPw(true);
    try {
      const res = await fetch("/api/admin/auth/password/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
        credentials: "include",
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setPwMsg({ type: "err", text: data.error || "Could not update password." });
      } else {
        setPwMsg({
          type: "ok",
          text: "Password rotated cleanly. Other logged-in sessions have been invalidated.",
        });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch {
      setPwMsg({ type: "err", text: "Network error updating password." });
    } finally {
      setSavingPw(false);
    }
  };

  const handleSignOut = async () => {
    await fetch("/api/admin/auth/logout/", { method: "POST", credentials: "include" });
    router.replace("/admin/login");
  };

  const strength = getPasswordStrength(newPassword);

  return (
    <AdminShell
      title="Account & Security"
      subtitle="Manage your administrator profile, email login, and PBKDF2 security password."
      actions={
        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-red-200 bg-red-50/70 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      }
    >
      {loading ? (
        <div className="py-20 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-light-primary dark:text-dark-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Profile Card & Details */}
          <div className="lg:col-span-6 soft-card rounded-2xl p-6 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col gap-5">
            <div className="flex items-center gap-4 pb-5 border-b border-light-outline dark:border-dark-outline">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-light-primary/25 dark:ring-dark-primary/30">
                <Image
                  src={SITE_CONFIG.avatarUrl}
                  alt={name || "Shubhadip Bhowmik"}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent-soft text-light-primary text-[11px] font-semibold dark:bg-dark-surface-elevated dark:text-dark-primary">
                  <ShieldCheck className="w-3 h-3" />
                  Administrator
                </span>
                <h2 className="font-headline text-xl font-semibold mt-1 truncate">
                  {name || "Shubhadip Bhowmik"}
                </h2>
                <p className="text-xs text-light-on-surface-muted truncate">{email}</p>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
              <div>
                <label className="block text-label-sm uppercase text-light-on-surface-muted mb-1.5">
                  Display Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-muted" />
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
                  />
                </div>
              </div>

              <div>
                <label className="block text-label-sm uppercase text-light-on-surface-muted mb-1.5">
                  Login Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-muted" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
                  />
                </div>
              </div>

              {profileMsg && (
                <div
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs border ${
                    profileMsg.type === "ok"
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-900/40 dark:text-emerald-300"
                      : "bg-red-50 border-red-200 text-red-700 dark:bg-red-950/30 dark:border-red-900/40 dark:text-red-300"
                  }`}
                >
                  {profileMsg.type === "ok" && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  <span>{profileMsg.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={savingProfile}
                className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-light-primary text-white text-label-md font-semibold hover:bg-light-primary-hover disabled:opacity-60 dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
              >
                {savingProfile ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>{savingProfile ? "Saving..." : "Save Account Details"}</span>
              </button>
            </form>
          </div>

          {/* Right: Security & Password Update */}
          <div className="lg:col-span-6 soft-card rounded-2xl p-6 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col gap-5">
            <div className="flex items-center gap-3 pb-4 border-b border-light-outline dark:border-dark-outline">
              <div className="w-10 h-10 rounded-xl bg-warm-amber-soft text-warm-amber flex items-center justify-center shrink-0">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-headline text-lg font-semibold">Change Password</h2>
                <p className="text-xs text-light-on-surface-muted">
                  Uses PBKDF2-HMAC-SHA256 hashing and rotates active session tokens.
                </p>
              </div>
            </div>

            <form onSubmit={handleChangePassword} className="flex flex-col gap-4">
              <div>
                <label className="block text-label-sm uppercase text-light-on-surface-muted mb-1.5">
                  Current Password
                </label>
                <div className="relative">
                  <input
                    type={showCurrent ? "text" : "password"}
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrent((v) => !v)}
                    aria-label={showCurrent ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-muted hover:text-light-on-surface cursor-pointer"
                  >
                    {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-label-sm uppercase text-light-on-surface-muted mb-1.5">
                  New Password (min 10 characters)
                </label>
                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    required
                    minLength={10}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((v) => !v)}
                    aria-label={showNew ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-muted hover:text-light-on-surface cursor-pointer"
                  >
                    {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {newPassword && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 grid grid-cols-4 gap-1">
                      {[1, 2, 3, 4].map((step) => (
                        <span
                          key={step}
                          className={`h-1.5 rounded-full transition-colors ${
                            strength.score >= step
                              ? strength.color
                              : "bg-slate-200 dark:bg-dark-outline"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-light-on-surface-muted">
                      {strength.label}
                    </span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-label-sm uppercase text-light-on-surface-muted mb-1.5">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    required
                    minLength={10}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-type new password"
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-muted hover:text-light-on-surface cursor-pointer"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {pwMsg && (
                <div
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs border ${
                    pwMsg.type === "ok"
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-900/40 dark:text-emerald-300"
                      : "bg-red-50 border-red-200 text-red-700 dark:bg-red-950/30 dark:border-red-900/40 dark:text-red-300"
                  }`}
                >
                  {pwMsg.type === "ok" && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  <span>{pwMsg.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={savingPw}
                className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-light-primary text-white text-label-md font-semibold hover:bg-light-primary-hover disabled:opacity-60 dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
              >
                {savingPw ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <KeyRound className="w-4 h-4" />
                )}
                <span>{savingPw ? "Updating Password..." : "Update Password"}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
