"use client";

import PageShell from "@/components/legal/page-shell";
import PageHeader from "@/components/legal/page-header";
import { KeyRound } from "lucide-react";
import { PasswordFields } from "@/app/reset-password/PasswordFields";
import { useEffect, useRef, useState, SubmitEvent } from "react";
import { passwordResetSupabase } from "@/lib/supabase/password-reset-client";
import { ResetPasswordInvalid } from "@/app/reset-password/ResetPasswordInvalid";
import { ResetPasswordLoading } from "@/app/reset-password/ResetPasswordLoading";
import { ResetPasswordSuccess } from "@/app/reset-password/ResetPasswordSuccess";

type View = "loading" | "form" | "done" | "invalid";

const MIN_PASSWORD_LENGTH = 8;

export default function ResetPasswordForm({
  initialToken,
}: {
  initialToken: string | null;
}) {
  const [view, setView] = useState<View>(initialToken ? "form" : "invalid");
  const [tokenHash, setTokenHash] = useState<string | null>(initialToken);

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [message, setMessage] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState("");

  const [busy, setBusy] = useState(false);

  const verified = useRef(false);

  useEffect(() => {
    window.history.replaceState({}, "", window.location.pathname);
  }, []);

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy) return;

    setMessage(null);

    if (password.length < MIN_PASSWORD_LENGTH) {
      setMessage(
        `Password must contain at least ${MIN_PASSWORD_LENGTH} characters.`,
      );
      return;
    }

    if (password !== confirm) {
      setMessage("Passwords do not match.");
      return;
    }

    if (!verified.current && !tokenHash) {
      setView("invalid");
      return;
    }

    setBusy(true);

    try {
      // Verify the recovery token only once.
      if (!verified.current) {
        const { data, error } = await passwordResetSupabase.auth.verifyOtp({
          token_hash: tokenHash!,
          type: "recovery",
        });

        if (error) throw error;

        if (!data.session) {
          throw new Error("Unable to establish recovery session.");
        }

        verified.current = true;
        setTokenHash(null);
      }

      // Update password using the recovery session.
      const { error: updateError } =
        await passwordResetSupabase.auth.updateUser({
          password,
        });

      if (updateError) throw updateError;

      // Attempt to revoke other sessions and clear this session.
      const { error: revokeError } = await passwordResetSupabase.auth.signOut({
        scope: "others",
      });

      const { error: localSignOutError } =
        await passwordResetSupabase.auth.signOut({
          scope: "local",
        });

      if (revokeError) {
        setDoneMessage(
          "Your password was updated, but we could not confirm that other devices were signed out.",
        );
      } else if (localSignOutError) {
        setDoneMessage(
          "Your password was updated successfully. Please close this page.",
        );
      } else {
        setDoneMessage(
          "Your password was updated successfully. Other active sessions have been signed out.",
        );
      }

      setView("done");
    } catch (error: unknown) {
      const authError = error instanceof Error ? error : null;

      const errorMessage =
        authError?.message ?? "Something went wrong. Please try again.";

      const errorCode =
        typeof error === "object" && error !== null && "code" in error
          ? String(error.code)
          : "";

      const invalidToken =
        ["otp_expired", "otp_invalid"].includes(errorCode) ||
        /expired|invalid token|invalid otp/i.test(errorMessage);

      if (!verified.current && invalidToken) {
        setView("invalid");
      } else {
        setMessage(errorMessage);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageShell>
      <PageHeader
        icon={KeyRound}
        eyebrow="Account Security"
        chipClassName="bg-indigo-200 text-indigo-950"
        title={
          <>
            Reset Password
            <br />
            <span className="text-primary">secure your account</span>
          </>
        }
        description="Create a new password to regain secure access to your account and keep your finances protected."
      />

      <div className={"px-4"}>

        {view === "loading" && <ResetPasswordLoading/>}
        {view === "invalid" && <ResetPasswordInvalid/>}
        {view === "form" && (
          <PasswordFields
            password={password}
            confirmPassword={confirm}
            busy={busy}
            message={message}
            onPasswordChange={setPassword}
            onConfirmPasswordChange={setConfirm}
            onSubmit={onSubmit}
          />
        )}
        {view === "done" && <ResetPasswordSuccess message={doneMessage}/>}
      </div>
    </PageShell>
  );
}
