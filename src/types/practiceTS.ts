// TS -> ways of decalring types
// TS mein data ka "structure" batane ke do main tareeqay hain.

// Interface: Ye zyada tar Objects ke liye use hota hai.Iski sabse bari khoobi ye hai ke ye "Open-ended" hota hai(aap baad mein is mein mazeed fields add kar sakte hain).

// Usage: Database models ya API responses ke liye.

// type(Type Alias): Ye har cheez ke liye use ho sakta hai—Primitives(string, number), Unions, ya Tuples.Ye interface se zyada "flexible" hai lekin "re-open" nahi ho sakta.

// Usage: Jab aapko string | number jaisi cheezein chahiye hon.


// Feature        Interface                             Type Alias
// MergingDo      same naam ke interfaces               Same naam par error aata hai
//                merge ho jate hain.

// Objects        Sirf objects aur classes ko           Objects, unions, aur primitives
//                define karta hai.                     sab handle karta hai.


//Performance     Complex projects mein compiler        Bohat complex intersections mein
//                ke liye thora fast hai.               performance thori slow ho sakti
//                                                      hai.

//Syntax          interface User { ... }                type User = { ... }


// 2. Ways to Declare Enums
// Enums(Enumerations) ka matlab hai "Fixed Values" ka set.

// Numeric Enums: Default mein values 0 se shuru hoti hain.

// enum Status { Pending, Active, Blocked } (Pending = 0)

// String Enums: Har name ko ek string value di jati hai(Best for APIs).

// enum Role { Admin = "ADMIN", User = "USER" }

// Const Enums: Ye performance ke liye ache hain kyunke ye compile hone ke baad JS mein extra objects nahi banate.




// 3. Ways to Extend Types (Inheritance)
// Jab aapke paas ek base structure ho aur aap usay expand karna chahein:

// 4. Utility Types (The Power Tools)
// TS ne kuch built-in "functions" diye hain jo purani types se nayi types banate hain. Sir ne 10 types puchi hain:

// Utility Type           Maqsad (What it does)

// Partial                Saari fields ko Optional (?) bana deta hai. (Update API ke liye best).
// Required               Saari optional fields ko Mandatory bana deta hai.
// Readonly               Fields ko lock kar deta hai (Update nahi ho saktin).
// Pick<T, K>	            Sirf kuch Selected fields ko uthata hai.
// Omit<T, K>             Kuch specific fields ko Nikaal deta hai baqi rakhta hai.
// Record<K, T>           key-Value pair ka map banata hai.
// Exclude<T, U>	        Union mein se kisi type ko nikal deta hai.
// Extract<T, U>          Union mein se sirf common type nikalta hai.
// NonNullable            null aur undefined ko remove kar deta hai.
type user = {
  id?: number;
  name: string;
}

type fulluser = NonNullable<user["name"]>;

// ReturnType             Kisi function ke return value ki type nikal leta hai.


// Jo TypeScript humein built-in deta hai (jaise Partial, Readonly, Pick), wo Standard Utility Types hain. Lekin har project ki apni zaroorat hoti hai, isliye hum Custom Utility Types banate hain taake humein baar baar complex types na likhni parrein.

// 1. Generics ka Role (<T>)
// Sochiye T ek "variable" hai jo kisi bhi type ko hold kar sakta hai.Jab aap Nullable < User > likhte hain, to T ki jagah User interface chala jata hai.Ye bilkul waisa hi hai jaise function mein arguments pass karna.

// 2. . Mapped Types (The Magic Loop)
// Custom utilities mein aksar hum ye syntax dekhte hain: [P in keyof T].
// keyof T: Ye T ki saari properties(keys) nikal leta hai.
// in: Ye ek loop ki tarah kaam karta hai jo har property(P) par jaata hai.


// 5. Custom Utility Types(2 Examples)
// Aap apni utility bhi bana sakti hain.

//   Example 1: Nullable<T>(Har field ko null allow karwana)
type Nullable<T> = { [P in keyof T]: T[P] | null };

// Example 2: Stringify<T>(Har field ki type string kar dena)
type Stringify<T> = { [P in keyof T]: string };

type userNew1 = {
  id: number;
  name: string;
}
type checkNullableUser = Nullable<userNew1>;
type checkStringUser = Stringify<userNew1>;

// id and namestring 

// 6. Generic Types (The "Template" Logic)
// Generics ka matlab hai "Aisi Type jo kisi bhi data type ke saath fit ho jaye."

// Kyun use karte hain ? Code ko Reusable banane ke liye.

//   Example: Agar aap ek function banati hain jo array ka pehla element return kare, to wo string array bhi ho sakti hai aur number bhi.

//     TypeScript
function getFirst<T>(arr: T[]): T | undefined { return arr[0]; }
// Yahan < T > ek variable hai jo tab decide hoga jab aap function call karengi.

const arr = ["num", 89, undefined, null];
const firstElement = getFirst(arr); // TypeScript samajh gaya ke T string | number | undefined | null hai
const secondElement = getFirst([1, 2, 3]); // T ab number hai

type genericType <T>= {
  id: number;
  name: string;   
  userRole: T;

}

type adminuser = genericType<{"role":"ADMIN"}>; 


// why to use enum in prisma schema ?
// `enum` (Enumeration) Prisma schema mein aik bohot useful tool hai jo aapke data ko **restrict** aur **validate** karne ke liye use hota hai. Iska basic maqsad ye hai ke aap kisi field ke liye "allowed values" ki aik list fix kar dete hain.

// Yahan iske main fayde aur kaam diye gaye hain:

// ### 1. Data Integrity (Ghalti ki gunjayish khatam)
// Jab aap database mein koi aisi field rakhte hain jis ki values fix hon (jaise `UserRole` ya `OrderStatus`), to `enum` ye ensure karta hai ke database mein sirf wahi specific values save hon.
// * **Example:** Agar aapne roles mein `ADMIN` aur `USER` rakha hai, to koi galti se `admin` (lowercase) ya `SUPERADMIN` save nahi kar sakega.

// ### 2. Type Safety (TypeScript Integration)
// Kyunke aap Prisma use kar rahe hain, `enum` ka sab se bara faida TypeScript mein milta hai.
// * Prisma automatically aapke enums ke liye TypeScript types generate kar deta hai.
// * Jab aap code likhte hain, to aapka IDE (VS Code) aapko **autocompletion** deta hai. Aapko manually string type karne ki zaroorat nahi parti, jis se typos (spellings ki ghaltiyan) nahi hoteen.

// ### 3. Schema Clarity
// Schema file dekhne se hi pata chal jata hai ke kisi field ki possible values kya ho sakti hain. Ye documentation ka kaam bhi karta hai.

// ---

// ### Prisma Schema Mein Iska Istemal:

// Aap is tarah `enum` define karte hain:

// ```prisma
// enum Role {
//   USER
//   ADMIN
//   EDITOR
// }

// model User {
//   id    Int    @id @default(autoincrement())
//   email String @unique
//   role  Role   @default(USER) // Default value bhi set kar sakte hain
// }
// ```

// ### Kab Use Karna Chahiye?
// * **User Roles:** `ADMIN`, `USER`, `GUEST`.
// * **Status:** `PENDING`, `ACTIVE`, `COMPLETED`, `CANCELLED`.
// * **Gender:** `MALE`, `FEMALE`, `OTHER`.
// * **Subscription Plans:** `FREE`, `PRO`, `PREMIUM`.

// **Simple alfaz mein:** Agar aapko pata hai ke kisi column mein sirf 3-4 specific options hi ayenge, to wahan `String` use karne ke bajaye `enum` use karna behtar practice hai.

// Kya aap apne current project mein kisi specific feature (jaise order status ya category) ke liye `enum` implement karne ka soch rahe hain? 