import { Spinner } from "@/components/ui/spinner";

export function ResetPasswordLoading() {
  return (
    <div role="status" aria-live="polite" className={"flex items-center gap-2"}>
      <Spinner className={"text-primary"} />
      <p>Verifying your password reset link</p>
    </div>
  );
}
