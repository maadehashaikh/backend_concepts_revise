// 1. Ways to declare Enums (Sir ka task)
export enum UserRole {
  ADMIN = "ADMIN", // called as string enum
  USER = "USER",
  GUEST = "GUEST"
}

type testUserRole = "ADMIN" | "USER" | "GUEST"; // called as union type

// 2. Ways of declaring types (Interface for Objects)
export interface UserInterface {
  id: number;
  name: string;
  email: string;
  role: UserRole; // Enum use ho raha hai yahan

}
ty

// 3. Ways of declaring types (Type Alias for Unions/Specifics)
export type UserID = number | string; // Flexible type

// Isay hum "Union Type" kehte hain. Aapka logic bilkul perfect hai:

// UserID variable mein ab aap 123 (number) bhi rakh sakti hain aur "abc-789" (string) bhi.

// Yeh tab kaam aata hai jab aapka database Autoincrement ID (number) use kar raha ho, lekin kabhi aapko Frontend se UUID (string) mil jaye.