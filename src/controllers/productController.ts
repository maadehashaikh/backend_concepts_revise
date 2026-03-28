import type { Request, Response } from "express";
import { prisma } from "../index.js";

// 1. Create Product (1-Many Relationship)
export const createProduct = async (req: Request, res: Response) => {
  try {
    const { title, price, userId } = req.body; // userId batana zaroori hai ke product kis user ka hai
    console.log(userId)
    const product = await prisma.product.create({
      data: {
        title,
        price,
        userId: userId,
      },
    });

    res.status(201).json(product);
  } catch (error) {
    console.log('error in creating product', error)
    res.status(500).json({ error: "Product add nahi ho saka" });
  }
};

// 2. Find Product by ID 
export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // Yeh URL se ID uthayega (e.g., /product/5)

    const product = await prisma.product.findUnique({
      where: { id: Number(id) }, //URL mai id aik string mai ati hai isi liyay Number use kia hai 
      include: {
        user: true, // Yeh 1-Many relationship ka data sath le kar aayega (User details)
      },
    });

    if (!product) {
      return res.status(404).json({ message: "Product nahi mila" });
    }

    res.json(product); // product ki id dyny pay product kay sath user ka bh bta rha haii bcz hmny user ko include mai true kia hai 
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// Get all products
export const getProducts = async (req: Request, res: Response) => {
  try {

    const product = await prisma.product.findMany({
      // where: { id: Number(id) }, //URL mai id aik string mai ati hai isi liyay Number use kia hai 
      include: {
        user: true, // Yeh 1-Many relationship ka data sath le kar aayega (User details)
      },
    });

    if (!product) {
      return res.status(404).json({ message: "Product nahi mila" });
    }

    res.json(product); // product ki id dyny pay product kay sath user ka bh bta rha haii bcz hmny user ko include mai true kia hai 
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// 3. Uisng req.query 
export const getProductsByFilter = async (req: Request, res: Response) => {
  try {
    // URL: /products?userId=1
    const { userId, search } = req.query;
    console.log(userId, search);
    const products = await prisma.product.findMany({
      where: {
        ...(userId ? { userId: Number(userId) } : {}),
        // Agar userId maujood hai: To where object ban jayega { userId: 5 }.
        // Agar userId nahi hai (undefined): To {} (khali object) spread hoga, jis ka matlab hai "no filters".

        ...(search ? {
          title: {
            startsWith: String(search), // 'q' se shuru hone wale
            mode: 'insensitive'         // 'Q' ho ya 'q', dono chalenge
          }
        } : {}),
      },
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Filtering failed" });
  }
};




