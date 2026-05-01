const categories = [
  { name: "Birthday", slug: "birthday" },
  { name: "Anniversary", slug: "anniversary" },
  { name: "Festivals", slug: "festivals" }
];

const templates = [
  {
    title: "Birthday Sparkles",
    imageUrl: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=1200",
    category: "birthday",
    subType: "shayari",
    isPremium: false
  },
  {
    title: "Birthday Balloons",
    imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200",
    category: "birthday",
    subType: "joke",
    isPremium: true
  },
  {
    title: "Anniversary Roses",
    imageUrl: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200",
    category: "anniversary",
    subType: "shayari",
    isPremium: false
  },
  {
    title: "Golden Anniversary",
    imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200",
    category: "anniversary",
    subType: "updesh",
    isPremium: true
  },
  {
    title: "Festival Lights",
    imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1200",
    category: "festivals",
    subType: "joke",
    isPremium: false
  },
  {
    title: "Festive Blessings",
    imageUrl: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200",
    category: "festivals",
    subType: "updesh",
    isPremium: true
  }
];

module.exports = { categories, templates };
