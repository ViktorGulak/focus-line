import "server-only";
import { prisma } from "@/lib/helpers/prisma";

export class CartService {

  async getCart(clientId: number) {
    let cart = await prisma.cart.findUnique({
        where: { clientId },
        include: {
          items: {
            include: { product: { include: { brand: true } } },
            orderBy: { id: "asc" },
          },
        },
      });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { clientId },
        include: {
          items: {
            include: { product: { include: { brand: true } } },
            orderBy: { id: "asc" },
          },
        },
      });
    }

    return {
        ...cart,
        items: cart.items.map((item) => ({
          ...item,
          product: {
            ...item.product,
            price: Number(item.product.price), // ← Decimal → number
          },
        })),
      };
    }

  async addItem(clientId: number, productId: number, quantity = 1) {
    const cart = await this.getCart(clientId);

    const existing = await prisma.cartItem.findUnique({
      where: { cartId_productId: { cartId: cart.id, productId } },
    });

    if (existing) {
      return prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity },
      });
    }

    return prisma.cartItem.create({
      data: { cartId: cart.id, productId, quantity },
    });
  }

  async updateQuantity(clientId: number, cartItemId: number, quantity: number) {
    const item = await prisma.cartItem.findFirst({
      where: { id: cartItemId, cart: { clientId } },
    });
    if (!item) return null;

    if (quantity <= 0) {
      return prisma.cartItem.delete({ where: { id: cartItemId } });
    }

    return prisma.cartItem.update({
      where: { id: cartItemId },
      data: { quantity },
    });
  }

  async removeItem(clientId: number, cartItemId: number) {
    const item = await prisma.cartItem.findFirst({
      where: { id: cartItemId, cart: { clientId } },
    });
    if (!item) return null;
    return prisma.cartItem.delete({ where: { id: cartItemId } });
  }
}

export const cartService = new CartService();