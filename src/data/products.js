// Product data with WhatsApp catalog links
// Replace these with your actual WhatsApp catalog links
// For images: You can either use placeholder images below or add your own images to public/assets/ folder
export const productCategories = [
  {
    id: 1,
    title: "Exterior Mods",
    description: "Transform your Virtus with premium exterior modifications",
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop", // Placeholder - replace with your image
    whatsappLink: "https://wa.me/c/YOUR_PHONE_NUMBER/exterior", // Replace with your actual WhatsApp catalog link
    products: ["Body Kits", "Spoilers", "Alloy Wheels", "LED Lights"]
  },
  {
    id: 2,
    title: "Interior Upgrades",
    description: "Elevate your driving experience with luxury interior accessories",
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop", // Placeholder - replace with your image
    whatsappLink: "https://wa.me/c/YOUR_PHONE_NUMBER/interior", // Replace with your actual WhatsApp catalog link
    products: ["Seat Covers", "Steering Wheels", "Dash Covers", "Floor Mats"]
  },
  {
    id: 3,
    title: "GT Accessories",
    description: "Exclusive GT line accessories for the ultimate Virtus experience",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop", // Placeholder - replace with your image
    whatsappLink: "https://wa.me/c/YOUR_PHONE_NUMBER/gt", // Replace with your actual WhatsApp catalog link
    products: ["GT Badges", "GT Grilles", "GT Spoilers", "GT Floor Mats"]
  },
  {
    id: 4,
    title: "Detailing & Care",
    description: "Keep your Virtus looking pristine with premium care products",
    img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=600&fit=crop", // Placeholder - replace with your image
    whatsappLink: "https://wa.me/c/YOUR_PHONE_NUMBER/detailing", // Replace with your actual WhatsApp catalog link
    products: ["Car Shampoo", "Wax & Polish", "Interior Cleaners", "Microfiber Cloths"]
  },
  {
    id: 5,
    title: "Merch",
    description: "Show your Virtus pride with exclusive merchandise",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop", // Placeholder - replace with your image
    whatsappLink: "https://wa.me/c/YOUR_PHONE_NUMBER/merch", // Replace with your actual WhatsApp catalog link
    products: ["T-Shirts", "Caps", "Keychains", "Stickers"]
  }
];

// Helper function to open WhatsApp catalog
export const openWhatsAppCatalog = (link) => {
  // If link is not set, use a default WhatsApp number
  if (!link || link.includes("YOUR_PHONE_NUMBER")) {
    // Replace with your default WhatsApp number (format: country code + number, no + or spaces)
    const defaultNumber = "1234567890"; // Replace with your WhatsApp number
    window.open(`https://wa.me/${defaultNumber}`, "_blank");
  } else {
    window.open(link, "_blank");
  }
};

