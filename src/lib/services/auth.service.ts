import "server-only";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/helpers/prisma";
import { Role } from "@/generated/prisma/client";
import { createSession, destroySession, type SessionPayload } from "@/lib/helpers/session";
import type { LoginInput, RegisterInput } from "@/validators/auth";
import { clearCaptchaCookie, verifyCaptchaCookie } from "../helpers/captcha";

export type AuthResult =
  | { ok: true; session: SessionPayload }
  | { ok: false; error: string; blockedUntil?: Date; captchaRequired?: boolean; };

const BLOCK_DELAYS = [5, 10, 15]; // секунды по количеству неудач

export class AuthService {

  async register(input: RegisterInput): Promise<AuthResult> {
    const existing = await prisma.account.findUnique({
      where: { login: input.login },
    });
    if (existing) {
      return { ok: false, error: "Логин уже занят" };
    }

    const passwordHash = await bcrypt.hash(input.password, 10);

    const result = await prisma.$transaction(async (tx) => {
      const client = await tx.client.create({
        data: {
          lastName: input.lastName,
          firstName: input.firstName,
          middleName: input.middleName,
        },
      });

      const account = await tx.account.create({
        data: {
          login: input.login,
          password: passwordHash,
          role: Role.USER,
          phone: input.phone,
          email: input.email || null,
          clientId: client.id,
        },
      });

      await tx.cart.create({ data: { clientId: client.id } });

      return { account, client };
    });

    const session: SessionPayload = {
      accountId: result.account.id,
      clientId: result.client.id,
      role: result.account.role,
      login: result.account.login,
    };
    await createSession(session);

    return { ok: true, session };
  }

  async login(input: LoginInput): Promise<AuthResult> {
    const attempt = await prisma.loginAttempt.findUnique({
      where: { login: input.login },
    });
    const now = new Date();
  
    if (attempt?.blockedUntil && attempt.blockedUntil > now) {
      return {
        ok: false,
        error: "Слишком много попыток. Попробуйте позже.",
        blockedUntil: attempt.blockedUntil,
        captchaRequired: true,
      };
    }
  
    // Captcha требуется, если уже были неудачи
    if (attempt && attempt.failedCount > 0) {
      const captchaOk = input.captcha
        ? await verifyCaptchaCookie(input.captcha)
        : false;
      if (!captchaOk) {
        return this.registerFailedAttempt(input.login, attempt, "Неверная капча");
      }
    }
  
    const account = await prisma.account.findUnique({
      where: { login: input.login },
      include: { client: true },
    });
    const passwordOk =
      account && (await bcrypt.compare(input.password, account.password));
  
    if (!account || !passwordOk) {
      return this.registerFailedAttempt(
        input.login,
        attempt,
        "Неверный логин или пароль"
      );
    }
  
    await prisma.loginAttempt.upsert({
      where: { login: input.login },
      create: { login: input.login, failedCount: 0, lastAttemptAt: now, blockedUntil: null },
      update: { failedCount: 0, lastAttemptAt: now, blockedUntil: null },
    });
    await clearCaptchaCookie();
  
    const session: SessionPayload = {
      accountId: account.id,
      clientId: account.clientId,
      role: account.role,
      login: account.login,
    };
    await createSession(session);
    return { ok: true, session };
  }
  
  private async registerFailedAttempt(
    login: string,
    attempt: { failedCount: number } | null,
    error: string
  ): Promise<AuthResult> {
    const now = new Date();
    const delayIndex = Math.min(attempt?.failedCount ?? 0, BLOCK_DELAYS.length - 1);
    const delaySec = BLOCK_DELAYS[delayIndex];
    const blockedUntil = new Date(now.getTime() + delaySec * 1000);
    const failedCount = (attempt?.failedCount ?? 0) + 1;
  
    await prisma.loginAttempt.upsert({
      where: { login },
      create: { login, failedCount, lastAttemptAt: now, blockedUntil },
      update: { failedCount, lastAttemptAt: now, blockedUntil },
    });
  
    return { ok: false, error, blockedUntil, captchaRequired: true };
  }

  async logout() {
    await destroySession();
  }
}

export const authService = new AuthService();