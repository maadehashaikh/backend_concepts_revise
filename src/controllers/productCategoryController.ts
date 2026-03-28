import type { Request, Response } from "express";
import { prisma } from "../index.js";

export const assignCategoryToProduct = async (req: Request, res: Response) => {
  try {
    const { productId, categoryId } = req.body;

    const connection = await prisma.productCategory.create({
      data: {
        productId: Number(productId),
        categoryId: Number(categoryId),
      },
    });

    res.status(201).json({ message: "Product and Category linked!", connection });
  } catch (error) {
    res.status(500).json({ error: "Link nahi ban saka. Shayad ID galat hai ya link pehle se maujood hai." });
  }
};


export const getProductCategories = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
      include: {
        categories: {
          include: {
            category: true // Bridge table ke zariye asli Category ka naam uthao
          }
        }
      }
    });
    // product ki base pay id (4) us product ki id mai konsi category hain 

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Data fetch failed" });
  }
};