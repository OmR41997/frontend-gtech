"use client";

import { useState, type FormEvent } from "react";
import { getApiErrorMessage } from "@/services/api-error";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { authService } from "../../services/auth.service";
import { INPUT_CLASS, LABEL_CLASS } from "../ui/EmptyState";
import { useToast } from "../ui/Toast";

export function ProfileTab() {
  const { user, refreshProfile } = useAdminAuth();
  const toast = useToast();

  const [name, setName] = useState(user?.name ?? user?.party?.displayName ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [imageUrl, setImageUrl] = useState(user?.party?.imageUrl ?? "");
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  async function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavingProfile(true);
    try {
      await authService.updateMe({
        email: email.trim() || undefined,
        name: name.trim() || undefined,
        party: {
          displayName: name.trim() || undefined,
          imageUrl: imageUrl.trim() || undefined,
        },
      });
      await refreshProfile();
      toast.success("Profile updated.");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update profile."));
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleChangePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirmation do not match.");
      return;
    }
    setSavingPassword(true);
    try {
      await authService.changePassword({ currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Password changed successfully.");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to change password."));
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <section className="rounded-xl border border-border bg-white p-6">
        <h3 className="text-base font-bold text-secondary">Account Profile</h3>
        <p className="mt-1 text-xs text-text-muted">
          Update your personal display name, email, and avatar URL.
        </p>

        <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
          <div>
            <label htmlFor="prof-name" className={LABEL_CLASS}>
              Display Name
            </label>
            <input
              id="prof-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-email" className={LABEL_CLASS}>
              Email Address
            </label>
            <input
              id="prof-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-avatar" className={LABEL_CLASS}>
              Avatar URL (optional)
            </label>
            <input
              id="prof-avatar"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/avatar.png"
              className={INPUT_CLASS}
            />
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={savingProfile}
              className="cursor-pointer rounded-md bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-60"
            >
              {savingProfile ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-xl border border-border bg-white p-6">
        <h3 className="text-base font-bold text-secondary">Change Password</h3>
        <p className="mt-1 text-xs text-text-muted">
          Choose a strong password with at least 8 characters.
        </p>

        <form onSubmit={handleChangePassword} className="mt-5 space-y-4">
          <div>
            <label htmlFor="pwd-current" className={LABEL_CLASS}>
              Current Password
            </label>
            <input
              id="pwd-current"
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="pwd-new" className={LABEL_CLASS}>
              New Password
            </label>
            <input
              id="pwd-new"
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="pwd-confirm" className={LABEL_CLASS}>
              Confirm New Password
            </label>
            <input
              id="pwd-confirm"
              type="password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={savingPassword}
              className="cursor-pointer rounded-md bg-secondary px-5 py-2 text-sm font-semibold text-white hover:bg-secondary-deep disabled:opacity-60"
            >
              {savingPassword ? "Updating..." : "Update Password"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
