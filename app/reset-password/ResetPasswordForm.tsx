"use client";

import PageShell from "@/components/legal/page-shell";
import PageHeader from "@/components/legal/page-header";
import { KeyRound, UserRoundKey } from "lucide-react";
import { PasswordFields } from "@/app/reset-password/PasswordFields";

type View = "loading" | "form" | "done" | "invalid";

const MIN_PASSWORD_LENGTH = 8;

export default function ResetPasswordForm() {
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
        <PasswordFields />
      </div>
    </PageShell>
  );
}
