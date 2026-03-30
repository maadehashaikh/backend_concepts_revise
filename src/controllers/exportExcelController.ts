import type { Request, Response } from "express";
import { prisma } from "../index.js";
import ExcelJS from "exceljs";
import nodemailer from "nodemailer";

const exportExcel = async (req: Request, res: Response) => {
  let productsWithCategories: any[] = [];

  // --- STEP 1: DATABASE FETCHING ---
  try {
    console.log("--- Step 1: Fetching data from Database ---");
    productsWithCategories = await prisma.product.findMany({
      include: {
        categories: {
          include: {
            category: {
              select: { name: true }
            }
          }
        }
      }
    });

    if (!productsWithCategories || productsWithCategories.length === 0) {
      console.warn("⚠️ No products found in database.");
      return res.status(404).json({ message: "No data to export" });
    }

    console.log(`✅ Data fetched successfully! Total records: ${productsWithCategories.length}`);
    // res.json yahan nahi karna, warna niche wala code nahi chalay ga
  } catch (error) {
    console.error("❌ ERROR during Database Fetching:", error);
    return res.status(500).json({ error: "Data fetch failed from DB" });
  }

  // --- STEP 2: EXCEL GENERATION ---
  try {
    console.log("--- Step 2: Generating Excel Sheet ---");
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Products with Categories");

    worksheet.columns = [
      { header: "Product ID", key: "id", width: 10 },
      { header: "Product Title", key: "title", width: 25 },
      { header: "Price", key: "price", width: 15 },
      { header: "Categories", key: "categoryNames", width: 30 },
    ];

    productsWithCategories.forEach(p => {
      const categoryNames = p.categories.map((c: any) => c.category.name).join(", ");
      worksheet.addRow({
        id: p.id,
        title: p.title,
        price: p.price,
        categoryNames: categoryNames
      });
    });

    worksheet.getRow(1).font = { bold: true };
    const buffer = await workbook.xlsx.writeBuffer();

    console.log("✅ Excel Sheet generated in buffer!");

    // --- STEP 3: EMAIL SENDING ---
    console.log("--- Step 3: Sending Email ---");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "maadeham@gmail.com",
        // ⚠️ YAAD RAKHEIN: Yahan normal password nahi, "App Password" aayega
        pass: "rhnr cive xhkr nbrr",
      },
    });

    const mailOptions = {
      from: "Practicing Backend Project <maadeham@gmail.com>",
      to: "maadeham@gmail.com",
      subject: "Practice export excel file",
      text: "Please find the attached Excel file for the products report.",
      attachments: [
        {
          filename: "Practice_project.xlsx",
          content: Buffer.from(buffer),
          contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      ],
    };

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully to: arslananjum15@gmail.com");

    // FINAL RESPONSE
    return res.status(200).json({
      success: true,
      message: "Data fetched, Excel created, and Email sent!",
    });

  } catch (error) {
    console.error("ERROR during Excel/Email phase:", error);
    // Agar header send nahi hua tabhi response bhejo
    if (!res.headersSent) {
      return res.status(500).json({ error: "Excel or Email process failed" });
    }
  }
};

export { exportExcel };