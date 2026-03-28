// import { Product } from "@prisma/client";

// // 1. Partial: Update API ke liye (Sari fields optional)
// type UpdateProductInput = Partial<Product>;

// // 2. Required: Create karte waqt sab lazmi ho
// type StrictProduct = Required<Product>;

// // 3. Readonly: Jisay koi change na kar sakay
// type LockedProduct = Readonly<Product>;

// // 4. Pick: Sirf Price aur Title chahiye (Listing page ke liye)
// type ProductPreview = Pick<Product, "title" | "price">;

// // 5. Omit: ID nikal do (Naya product create karte waqt ID database deta hai)
// type CreateProductInput = Omit<Product, "id">;

// // 6. Record: Categories ka map banane ke liye
// type CategoryMap = Record<string, number>; // e.g. { "Electronics": 101 }

// // 7. NonNullable: Bio agar null ho sakti ho to usay remove karna
// type EssentialBio = NonNullable<string | null>;

// // 8. ReturnType: Function kya return karega uski type nikalna
// // 9. Exclude: Kisi union mein se specific nikalna
// // 10. Extract: Common type nikalna