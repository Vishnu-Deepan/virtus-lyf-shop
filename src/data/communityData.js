// Community data structure
export const ownerOfTheMonth = {
  name: "Rahul Sharma",
  location: "Mumbai",
  carModel: "Virtus GT",
  kmDriven: 25000,
  ridesAttended: 15,
  achievements: ["Longest Journey", "Mod of the Month", "Community Contributor"],
  mods: [
    { name: "Body Kit", brand: "Custom" },
    { name: "Alloy Wheels", brand: "18 inch" },
    { name: "ECU Tune", brand: "Stage 1" }
  ],
  story: "My Virtus journey started 2 years ago, and it's been an incredible ride. From stock to fully customized, this car has become part of my identity.",
  image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
  social: {
    instagram: "@virtus_rahul",
    joinDate: "2023-01-15"
  }
};

export const communityStats = {
  totalMembers: 5000,
  totalRides: 120,
  totalKms: 2500000,
  activeThisMonth: 850,
  topMods: [
    { name: "Body Kits", count: 450 },
    { name: "Alloy Wheels", count: 380 },
    { name: "ECU Tune", brand: 320 },
    { name: "LED Lights", count: 290 }
  ],
  topCities: [
    { city: "Mumbai", members: 850, rides: 25 },
    { city: "Delhi", members: 720, rides: 20 },
    { city: "Bangalore", members: 650, rides: 18 },
    { city: "Pune", members: 480, rides: 15 }
  ]
};

export const upcomingRides = [
  {
    id: 1,
    title: "Mumbai Coastal Drive",
    date: "2025-02-15",
    time: "06:00 AM",
    location: "Mumbai",
    route: "Marine Drive → Alibaug",
    distance: "120 km",
    participants: 45,
    maxParticipants: 50,
    organizer: "Mumbai Chapter",
    description: "Join us for an early morning coastal drive along the beautiful Mumbai coastline.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop"
  },
  {
    id: 2,
    title: "Delhi-NCR Heritage Tour",
    date: "2025-02-22",
    time: "07:00 AM",
    location: "Delhi",
    route: "Delhi → Agra",
    distance: "200 km",
    participants: 38,
    maxParticipants: 60,
    organizer: "Delhi Chapter",
    description: "Explore heritage sites and enjoy the open roads with fellow Virtus enthusiasts.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=400&fit=crop"
  },
  {
    id: 3,
    title: "Bangalore Hills Adventure",
    date: "2025-03-01",
    time: "05:30 AM",
    location: "Bangalore",
    route: "Bangalore → Nandi Hills",
    distance: "80 km",
    participants: 52,
    maxParticipants: 60,
    organizer: "Bangalore Chapter",
    description: "Early morning drive to Nandi Hills with breakfast at the summit.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop"
  }
];

export const pastRides = [
  {
    id: 1,
    title: "Mumbai-Pune Expressway",
    date: "2025-01-20",
    participants: 42,
    distance: "150 km",
    highlights: ["Group photos", "Breakfast stop", "Highway cruise"],
    gallery: Array(6).fill(null).map((_, i) => 
      `https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop&sig=${i}`
    )
  }
];

export const contests = [
  {
    id: 1,
    title: "Mod of the Month",
    category: "Exterior",
    deadline: "2025-02-28",
    prize: "Premium Accessories Package",
    participants: 45,
    description: "Showcase your best exterior modifications and win amazing prizes!",
    status: "active"
  },
  {
    id: 2,
    title: "Best Engine Upgrade",
    category: "Performance",
    deadline: "2025-03-15",
    prize: "ECU Tune Voucher",
    participants: 28,
    description: "Share your performance mods and technical details.",
    status: "active"
  },
  {
    id: 3,
    title: "Longest Journey",
    category: "Adventure",
    deadline: "2025-02-20",
    prize: "Travel Accessories Kit",
    participants: 32,
    description: "Document your longest road trip with your Virtus.",
    status: "active"
  }
];

export const badges = [
  { id: 1, name: "First Ride", icon: "🏁", description: "Attended your first community ride" },
  { id: 2, name: "Mod Master", icon: "🔧", description: "Completed 5+ modifications" },
  { id: 3, name: "Road Warrior", icon: "🛣️", description: "Drove 10,000+ km" },
  { id: 4, name: "Community Star", icon: "⭐", description: "Active contributor for 6 months" },
  { id: 5, name: "Contest Winner", icon: "🏆", description: "Won a community contest" },
  { id: 6, name: "Chapter Leader", icon: "👑", description: "Organized 5+ rides" }
];

