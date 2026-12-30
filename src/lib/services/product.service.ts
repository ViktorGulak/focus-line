import "server-only";
import { prisma } from "@/lib/helpers/prisma";
import type { Prisma } from "@/generated/prisma/client";

export type ProductFilters = {
  categoryId?: number;
  brandId?: number;
  q?: string;
};

export class ProductService {
  async findProducts(filters: ProductFilters) {
    const where: Prisma.ProductWhereInput = {};

    if (filters.categoryId) where.categoryId = filters.categoryId;
    if (filters.brandId) where.brandId = filters.brandId;

    if (filters.q && filters.q.trim()) {
      const q = filters.q.trim();
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { shortName: { contains: q, mode: "insensitive" } },
      ];
    }

    return prisma.product.findMany({
      where,
      orderBy: { name: "asc" },
      include: { brand: true, category: true },
    });
  }

  async getFilterOptions() {
    const [categories, brands] = await Promise.all([
      prisma.category.findMany({ orderBy: { name: "asc" } }),
      prisma.brand.findMany({ orderBy: { name: "asc" } }),
    ]);
    return { categories, brands };
  }

  async getById(id: number) {
    return prisma.product.findUnique({
      where: { id },
      include: {
        brand: true,
        category: true,
        values: {
          include: {
            characteristic: {
              include: { unit: true },
            },
          },
          orderBy: { characteristic: { name: "asc" } },
        },
      },
    });
  }
}

export const productService = new ProductService();