import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {CircleCheck} from "lucide-react";

interface ResetPasswordSuccessProps {
  message: string;
}

export function ResetPasswordSuccess({ message }: ResetPasswordSuccessProps) {
  return (
    <div className="w-full max-w-xl" role={"status"}>
      <Alert className={"text-md"}>
        <CircleCheck className={"size-5 shrink-0"} />
        <AlertTitle>Password Updated</AlertTitle>

        <AlertDescription>{message}</AlertDescription>
      </Alert>
    </div>
  );
}
