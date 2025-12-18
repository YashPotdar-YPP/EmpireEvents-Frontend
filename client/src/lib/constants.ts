// Import these at the top of the file
import weddingImg1 from "@assets/stock_images/luxury_wedding_decor_0996a35d.jpg";
import weddingImg2 from "@assets/stock_images/luxury_wedding_decor_4a3dd36b.jpg";
import weddingImg3 from "@assets/stock_images/luxury_wedding_decor_c2908e15.jpg";
import corporateImg1 from "@assets/stock_images/modern_corporate_eve_6f98b47e.jpg";
import corporateImg2 from "@assets/stock_images/modern_corporate_eve_6d22b3cc.jpg";
import corporateImg3 from "@assets/stock_images/modern_corporate_eve_985818fe.jpg";
import birthdayImg1 from "@assets/stock_images/birthday_party_ballo_f32aa3f1.jpg";
import birthdayImg2 from "@assets/stock_images/birthday_party_ballo_828a8c33.jpg";
import birthdayImg3 from "@assets/stock_images/birthday_party_ballo_1bac0a51.jpg";

export const CAROUSEL_IMAGES = [
  {
    id: 1,
    url: weddingImg1,
    title: "Elegant Weddings",
    description: "Creating magical moments for your special day"
  },
  {
    id: 2,
    url: corporateImg1,
    title: "Corporate Excellence",
    description: "Professional setups for impactful events"
  },
  {
    id: 3,
    url: birthdayImg1,
    title: "Joyful Celebrations",
    description: "Bringing your party dreams to life"
  }
];

export const WORK_ITEMS = [
  {
    id: 1,
    title: "Royal Wedding Setup",
    category: "Wedding",
    image: weddingImg2,
    materials: ["Fresh Roses", "Crystal Chandeliers", "Silk Drapes", "Ambient Lighting"],
    description: "A luxurious gold and red themed wedding setup with premium floral arrangements."
  },
  {
    id: 2,
    title: "Tech Summit Stage",
    category: "Corporate",
    image: corporateImg2,
    materials: ["LED Screens", "Stage Trussing", "Spotlights", "Acoustic Panels"],
    description: "Modern stage design for a technology conference with dynamic lighting."
  },
  {
    id: 3,
    title: "First Birthday Gala",
    category: "Birthday",
    image: birthdayImg2,
    materials: ["Pastel Balloons", "Themed Backdrop", "Dessert Table", "Soft Play Area"],
    description: "Elegant pastel-themed decoration for a memorable first birthday."
  },
  {
    id: 4,
    title: "Garden Reception",
    category: "Wedding",
    image: weddingImg3,
    materials: ["Fairy Lights", "Wooden Arches", "Vintage Furniture", "Wildflowers"],
    description: "Intimate outdoor reception with rustic charm and warm lighting."
  },
  {
    id: 5,
    title: "Annual Awards Night",
    category: "Corporate",
    image: corporateImg3,
    materials: ["Gold Accents", "Red Carpet", "Podium", "Projectors"],
    description: "Sophisticated setup for an annual corporate awards ceremony."
  },
  {
    id: 6,
    title: "Milestone Celebration",
    category: "Birthday",
    image: birthdayImg3,
    materials: ["Sequined Walls", "Neon Signs", "Photo Booth", "Dance Floor"],
    description: "High-energy decoration for a 21st birthday celebration."
  }
];
