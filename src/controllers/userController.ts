import type { Request, Response } from "express";
import { prisma } from "../index.js"; // Humne jo index se export kiya tha


export const createUserWithProfile = async (req: Request, res: Response) => {
  try {
    const { name, email, bio } = req.body;
    // Prisma Magic: Aik hi query mein do tables mein data ja raha hai
    const newUser = await prisma.user.create({
      data: {
        name: name,
        email: email,
        profile: {
          create: {
            bio: bio, // Ye data Profile table mein jayega
          },
        },
      },
      include: {
        profile: true, // Taake response mein profile bhi nazar aaye
      },
    });
    console.log('new User with profile generated', newUser)
    res.status(201).json(newUser);
  } catch (error) {
    console.log("error :", error)
    res.status(500).json({ error: "User create nahi ho saka" });
  }
};


export const getUserWithProfile = async (req: Request, res: Response) => {
  try {
    const userwithprofile = await prisma.user.findMany({
      include: {
        profile: true, // Taake response mein profile bhi nazar aaye
      },
    }
    )
    console.log(userwithprofile)
    res.status(200).json(userwithprofile);
  } catch (error) {
    console.log("error :", error)
    res.status(500).json({ error: "Data fetch nahi ho saka" });
  }
}