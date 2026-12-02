import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CircleX } from "lucide-react";

export function ResetPasswordInvalid() {
  return (
    <div className="w-full max-w-xl">
      <Alert className={"text-md"}>
        <CircleX className={"size-5 shrink-0 text-destructive!"} />
        <AlertTitle className={"text-destructive"}>
          Invalid or expired link
        </AlertTitle>

        <AlertDescription>
          This password reset link is invalid or has expired. Please request a
          new password reset link.
        </AlertDescription>
      </Alert>
    </div>
  );
}
