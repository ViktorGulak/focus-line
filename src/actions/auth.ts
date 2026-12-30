"use server";

import { redirect } from "next/navigation";
import { loginSchema, registerSchema } from "@/validators/auth";
import { authService } from "@/lib/services/auth.service";
import type { ZodError } from "zod";;

function toFieldErrors(err: ZodError): Record<string, string[]> {
    const out: Record<string, string[]> = {};
    for (const issue of err.issues) {
      const key = issue.path.join(".") || "_form";
      (out[key] ??= []).push(issue.message);
    }
    return out;
  }

  export type ActionState =
  | { ok: true }
  | {
      ok: false;
      error?: string;
      fieldErrors?: Record<string, string[]>;
      captchaRequired?: boolean;
      blockedUntil?: string;
    };

    export async function loginAction(
      _prev: ActionState | null,
      formData: FormData
    ): Promise<ActionState> {
      const raw = {
        login: String(formData.get("login") ?? ""),
        password: String(formData.get("password") ?? ""),
        captcha: String(formData.get("captcha") ?? ""),
      };
    
      const parsed = loginSchema.safeParse(raw);
      if (!parsed.success) {
        return { ok: false, fieldErrors: toFieldErrors(parsed.error) };
      }
    
      const res = await authService.login(parsed.data);
      if (!res.ok) {
        return {
          ok: false,
          error: res.error,
          captchaRequired: res.captchaRequired,
          blockedUntil: res.blockedUntil?.toISOString(),
        };
      }
    
      redirect("/");
    }

export async function registerAction(
  _prev: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const raw = {
    lastName: String(formData.get("lastName") ?? ""),
    firstName: String(formData.get("firstName") ?? ""),
    middleName: String(formData.get("middleName") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    email: String(formData.get("email") ?? ""),
    login: String(formData.get("login") ?? ""),
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
  };

  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, fieldErrors: toFieldErrors(parsed.error) };
  }

  const res = await authService.register(parsed.data);
  if (!res.ok) {
    return { ok: false, error: res.error };
  }

  redirect("/");
}

export async function logoutAction() {
  await authService.logout();
  redirect("/");
}