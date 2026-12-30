import { NextResponse } from "next/server";
import { captcha } from "@/lib/services/captcha.service"
import { createCaptchaCookie } from "@/lib/helpers/captcha";

export const runtime = "nodejs";

export async function GET() {
  const code = captcha.randomCode(5)
  await createCaptchaCookie(code);
  const svg = captcha.buildSvg(code);

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "no-store",
    },
  });
}