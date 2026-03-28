export interface BaseProfile {
  id: number;
  bio: string;
}

// Way 1: Interface Extension (Using 'extends')
export interface FullProfile extends BaseProfile {
  userId: number;
  avatarUrl?: string | number; // ? matlab optional, shayad har kisi ki picture na ho
}

// Aapne sahi kaha, extends keyword sirf Interfaces ke liye bana hai. Jab hum likhte hain interface FullProfile extends BaseProfile, to TypeScript "BaseProfile" ki saari properties (id, bio) ko utha kar "FullProfile" mein copy kar deta hai aur nayi properties (userId, avatarUrl) add kar deta hai.

// Way 2: Type Intersection (Using '&')
export type ProfileWithUser = BaseProfile & {
  user: {
    name: string;
    email: string;
  };
};

// Jab aap Profile fetch karein aur sath "User" ka data bhi 'include' karein