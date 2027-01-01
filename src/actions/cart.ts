"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/helpers/session";
import { cartService } from "@/lib/services/cart.service";

export async function addToCartAction(formData: FormData) {
  const session = await getSession();
  if (!session) redirect("/login");

  const productId = Number(formData.get("productId"));
  const quantity = Number(formData.get("quantity") ?? 1);
  if (!Number.isFinite(productId)) return { ok: false, error: "Неверный товар" };

  await cartService.addItem(session.clientId, productId, quantity || 1);
  revalidatePath("/cart");
  return { ok: true };
}

export async function updateCartItemAction(formData: FormData) {
  const session = await getSession();
  if (!session) return { ok: false, error: "Требуется авторизация" };

  const cartItemId = Number(formData.get("cartItemId"));
  const quantity = Number(formData.get("quantity"));
  if (!Number.isFinite(cartItemId) || !Number.isFinite(quantity)) {
    return { ok: false, error: "Неверные данные" };
  }

  await cartService.updateQuantity(session.clientId, cartItemId, quantity);
  revalidatePath("/cart");
  return { ok: true };
}

export async function removeCartItemAction(formData: FormData) {
  const session = await getSession();
  if (!session) return { ok: false, error: "Требуется авторизация" };

  const cartItemId = Number(formData.get("cartItemId"));
  if (!Number.isFinite(cartItemId)) return { ok: false, error: "Неверные данные" };

  await cartService.removeItem(session.clientId, cartItemId);
  revalidatePath("/cart");
  return { ok: true };
}