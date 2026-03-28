// Base interface
export interface BaseProduct {
  title: string;
  price: number;
}

// Extending the interface (Sir ka task: ways to extend types)
export interface ExtendedProduct extends BaseProduct {
  description: string;
  quantity: number;
}

// Hamesha yaad rakhein ke Database Model aur Frontend ki Zarurat hamesha ek jaisi nahi hoti.

// Scenario: Farz karein aap aik "Add to Cart" page bana rahi hain. Database se to sirf title aur price aa raha hai, lekin aapko screen par dikhane ke liye aik extra field chahiye quantity (ke user ne kitne items select kiye).

// Yeh quantity database mein save nahi hogi, lekin code mein aapko iski Type chahiye taake TypeScript error na de.

// Isi liye hum Extend karte hain taake hum base database model ko lein aur usmein woh cheezein add karein jo sirf Temporary ya UI ke liye chahiye hain.