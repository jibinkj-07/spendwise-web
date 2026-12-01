"use client";

import { SubmitEvent, useState } from "react";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    InputGroup,
    InputGroupAddon, InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import { EyeIcon, EyeOffIcon } from "lucide-react";

interface PasswordFieldsProps {
  password: string;
  confirmPassword: string;
  busy: boolean;
  message: string | null;
  onPasswordChange: (value: string) => void;
  onConfirmPasswordChange: (value: string) => void;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
}

// export function PasswordFields({
//   password,
//   confirmPassword,
//   busy,
//   message,
//   onPasswordChange,
//   onConfirmPasswordChange,
//   onSubmit,
// }: PasswordFieldsProps) {

export function PasswordFields() {
  const [showPassword, setShowPassword] = useState(false);

  return (
      <div className={"max-w-2xl"}>
          <form

              // onSubmit={onSubmit}
              className={"w-full flex flex-col gap-2"}
          >
              <FieldGroup >
                  <Field className="gap-1 ">
                      <FieldLabel htmlFor="password" className={"text-md"}>Password</FieldLabel>
                      <InputGroup>
                          <InputGroupInput
                              id="password"
                              type={showPassword ? "text" : "password"}
                              placeholder={"New Password"}
                              // value={password}
                              // onChange={(e) => onPasswordChange(e.target.value)}
                              autoComplete="new-password"
                              required
                              // disabled={busy}
                              className={"text-md!"}
                          />
                          <InputGroupAddon align="inline-end">
                              <InputGroupButton
                                  variant={"ghost"}
                                  size={"icon-sm"}
                                  onClick={() => setShowPassword((prev) => !prev)}
                              >
                                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}{" "}
                              </InputGroupButton>
                          </InputGroupAddon>
                      </InputGroup>
                  </Field>

                  <Field  className={"gap-1"}>
                      <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
                      <Input
                          id="confirmPassword"
                          type="password"
                          // value={confirmPassword}
                          // onChange={(e) => onConfirmPasswordChange(e.target.value)}
                          autoComplete="new-password"
                          required
                          // disabled={busy}
                          className={"text-md!"}
                      />
                  </Field>
                  <Field orientation="horizontal">
                      <Button type="submit" size={"lg"}>Update Password</Button>
                  </Field>


              </FieldGroup>

              <p className={"text-destructive"} role={"alert"}>error message</p>
          </form>
      </div>

  );
}
