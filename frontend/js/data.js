// Sample data. Member 3 will replace this with data from MongoDB.

const dishes = [
  {
    slug: "fuchka",
    name: "Fuchka",
    category: "Snack",
    image: "assets/images/fuchka.jpg",
    description: "Crispy shells filled with spiced chickpeas, potatoes and tangy tamarind water.",
    about: "The classic Dhaka snack balances crunch, heat and tang in one bite. Ask for a freshly assembled plate and check that the tamarind water and fillings are kept covered.",
    ingredients: "Crispy shells, chickpeas, potato, tamarind water",
    taste: "Tangy, spicy, crunchy",
    hygieneCheck: "Covered tamarind water and fillings"
  },
  {
    slug: "jhalmuri",
    name: "Jhalmuri",
    category: "Snack",
    image: "assets/images/jhalmuri.jpg",
    description: "Puffed rice tossed with mustard oil, green chilies, onions and fresh herbs.",
    about: "Light, sharp and mixed in front of you in seconds. Ask the vendor to toss it fresh, and check that the chopped vegetables are covered and served with a clean spoon.",
    ingredients: "Puffed rice, mustard oil, green chili, onion",
    taste: "Sharp, spicy, light",
    hygieneCheck: "Freshly cut vegetables and a clean spoon"
  },
  {
    slug: "beef-tehari",
    name: "Beef Tehari",
    category: "Rice dish",
    image: "assets/images/beef-tehari.jpg",
    description: "Fragrant spiced rice and tender beef, a beloved Old Dhaka comfort food.",
    about: "Small pieces of beef are cooked with aromatic rice, mustard oil and green chilies. Choose a stall where the pot stays covered and the rice is served steaming hot.",
    ingredients: "Aromatic rice, beef, mustard oil, green chili",
    taste: "Savory, fragrant, filling",
    hygieneCheck: "Served steaming hot from a covered pot"
  }
];

const areas = [
  {
    slug: "old-dhaka",
    name: "Old Dhaka",
    location: "Dhaka, Bangladesh",
    image: "assets/images/old-dhaka.jpg",
    description: "Follow the narrow lanes of the historic city to find fragrant rice, time-tested recipes and busy evening food stalls.",
    planYourVisit: "Start around Chawkbazar and explore the surrounding lanes on foot. Evenings are liveliest; go earlier if you prefer fewer crowds.",
    popularDishes: ["Beef Tehari", "Fuchka"],
    foodSpots: [
      { name: "Chawkbazar", description: "A historic market area with snack stalls packed into narrow lanes." },
      { name: "Nazira Bazar", description: "Known for rice dishes and kebabs, and busy until late at night." }
    ]
  },
  {
    slug: "dhanmondi-lake",
    name: "Dhanmondi Lake",
    location: "Dhanmondi, Dhaka",
    image: "assets/images/dhanmondi-lake.jpg",
    description: "Pair a stroll by the water with freshly mixed jhalmuri and crisp, tangy fuchka.",
    planYourVisit: "Walk the lakeside path in the late afternoon and stay for sunset. Weekends are busier; weekday afternoons are calmer.",
    popularDishes: ["Fuchka", "Jhalmuri"],
    foodSpots: [
      { name: "Rabindra Sarobar", description: "An open-air gathering place by the lake with snack stalls close by." },
      { name: "Lakeside walkway", description: "Look for jhalmuri sellers who mix each serving to order." }
    ]
  }
];

const vendors = [
  {
    slug: "nazirs-fuchka-cart",
    name: "Nazir’s Fuchka Cart",
    location: "Dhanmondi, Dhaka",
    area: "Dhanmondi Lake",
    specialty: "Fuchka",
    description: "A busy roadside cart where each plate of fuchka is filled in front of you.",
    checklist: [true, true, true, true],
    hygiene: "Good",
    image: "assets/images/vendor-nazir-fuchka.jpg"
  },
  {
    slug: "lakeview-muri-corner",
    name: "Lakeview Muri Corner",
    location: "Dhanmondi Lake, Dhaka",
    area: "Dhanmondi Lake",
    specialty: "Jhalmuri",
    description: "A lakeside stall that mixes jhalmuri fresh for evening walkers.",
    checklist: [true, false, false, true],
    hygiene: "Fair",
    image: "assets/images/vendor-lakeview-muri.jpg"
  },
  {
    slug: "old-town-tehari-house",
    name: "Old Town Tehari House",
    location: "Old Dhaka",
    area: "Old Dhaka",
    specialty: "Beef Tehari",
    description: "A small Old Dhaka shop serving spiced beef tehari through the evening.",
    checklist: [false, false, false, true],
    hygiene: "Poor",
    image: "assets/images/vendor-old-town-tehari.jpg"
  }
];

// Sample reviews. Status can be Approved, Pending or Rejected.
const sampleReviews = [
  {
    vendorSlug: "nazirs-fuchka-cart",
    email: "nadia@example.com",
    name: "Nadia R.",
    rating: 5,
    comment: "The fuchka was assembled fresh, and the tamarind water was kept covered.",
    date: "2026-12-18",
    status: "Approved"
  },
  {
    vendorSlug: "lakeview-muri-corner",
    email: "user@example.com",
    name: "Test User",
    rating: 4,
    comment: "Tasty jhalmuri, mixed to order. The chopped onions could be covered.",
    date: "2026-12-16",
    status: "Approved"
  },
  {
    vendorSlug: "old-town-tehari-house",
    email: "user@example.com",
    name: "Test User",
    rating: 2,
    comment: "Good flavor, but the serving counter was not clean.",
    date: "2026-12-20",
    status: "Pending"
  },
  {
    vendorSlug: "nazirs-fuchka-cart",
    email: "user@example.com",
    name: "Test User",
    rating: 1,
    comment: "Call this number for cheap catering offers.",
    date: "2026-12-12",
    status: "Rejected"
  }
];

// Test accounts
const testUsers = [
  { name: "Test User", email: "user@example.com", password: "user1234", role: "user" },
  { name: "Test Admin", email: "admin@example.com", password: "admin1234", role: "admin" }
];
