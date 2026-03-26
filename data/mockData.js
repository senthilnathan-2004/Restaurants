// Restaurant Information
export const restaurantInfo = {
  name: 'MISTA Deli',
  tagline: 'Premium Dining Experience',
  description: 'Award-winning restaurant with exceptional cuisine and outstanding service. Experience culinary excellence at its finest.',
  rating: 4.8,
  reviews: 20,
  address: '144/7, Rajiv Gandhi Salai, OMR, Kottivakkam, Chennai, Tamil Nadu 603103',
  phone: '+91 95970 86814',
  email: 'reservations@mistadeli.com',
  hours: {
    monday: 'Closed',
    tuesday: '12:00 PM - 11:00 PM',
    wednesday: '12:00 PM - 11:00 PM',
    thursday: '12:00 PM - 11:00 PM',
    friday: '12:00 PM - 12:00 AM',
    saturday: '12:00 PM - 12:00 AM',
    sunday: '12:00 PM - 10:00 PM'
  },
  website: 'www.mistadeli.com'
};

// Menu Items
export const menuItems = {
  appetizers: [
    {
      id: 1,
      name: 'Pan-Seared Scallops',
      description: 'Fresh scallops with garlic butter and fresh herbs',
      price: '₹450',
      rating: 4.9
    },
    {
      id: 2,
      name: 'Crispy Calamari',
      description: 'Golden fried squid with lemon aioli and greens',
      price: '₹380',
      rating: 4.7
    },
    {
      id: 3,
      name: 'Bruschetta Trio',
      description: 'Toasted bread with tomato, olive, and basil combinations',
      price: '₹320',
      rating: 4.6
    },
    {
      id: 4,
      name: 'Shrimp Tempura',
      description: 'Delicate fried shrimp with spicy mayo and wasabi',
      price: '₹420',
      rating: 4.8
    }
  ],
  mainCourses: [
    {
      id: 5,
      name: 'Filet Mignon',
      description: 'Prime cut steak with truffle mashed potatoes and seasonal vegetables',
      price: '₹1200',
      rating: 4.9
    },
    {
      id: 6,
      name: 'Pan-Seared Salmon',
      description: 'Norwegian salmon with dill sauce and roasted asparagus',
      price: '₹820',
      rating: 4.8
    },
    {
      id: 7,
      name: 'Duck Confit',
      description: 'Tender duck leg with cherry reduction and wild rice',
      price: '₹950',
      rating: 4.7
    },
    {
      id: 8,
      name: 'Lobster Thermidor',
      description: 'Succulent lobster with creamy sauce and aromatic herbs',
      price: '₹1400',
      rating: 5.0
    },
    {
      id: 9,
      name: 'Pasta Carbonara',
      description: 'Traditional Italian pasta with guanciale and pecorino cheese',
      price: '₹580',
      rating: 4.6
    }
  ],
  desserts: [
    {
      id: 10,
      name: 'Chocolate Soufflé',
      description: 'Light chocolate soufflé with vanilla ice cream',
      price: '₹320',
      rating: 4.9
    },
    {
      id: 11,
      name: 'Crème Brûlée',
      description: 'Silky vanilla custard with caramelized sugar crust',
      price: '₹280',
      rating: 4.8
    },
    {
      id: 12,
      name: 'Tiramisu',
      description: 'Classic Italian dessert with mascarpone and espresso',
      price: '₹260',
      rating: 4.7
    }
  ]
};

// Customer Reviews
export const reviews = [
  {
    id: 1,
    author: 'Bahar Barbhuiya',
    rating: 5,
    date: '5 months ago',
    text: 'Food are really tasty.. Everyone can taste it.. Ismail Mallik is also served well.. Service was exceptional.',
    verified: true
  },
  {
    id: 2,
    author: 'Alpna Sharma',
    rating: 5,
    date: '6 months ago',
    text: 'An unforgettable experience from start to finish! The food was absolutely delicious. Service was fantastic all staff was polite & welcoming. Special mention of Mr. Atanu for the hospitality. Will definitely be returning.',
    verified: true
  },
  {
    id: 3,
    author: 'Sunandha V',
    rating: 4,
    date: '5 months ago',
    text: 'We had chosen the buffet for our dinner. The buffet was a decent spread. The food is delicious. Environment and services was very awesome.',
    verified: true
  },
  {
    id: 4,
    author: 'Rajesh Kumar',
    rating: 5,
    date: '2 months ago',
    text: 'Outstanding food quality and presentation. The ambiance is perfect for celebrations. Highly recommended!',
    verified: true
  },
  {
    id: 5,
    author: 'Priya Sharma',
    rating: 5,
    date: '3 weeks ago',
    text: 'Best fine dining experience in the city. The chef knows exactly what he is doing. Staff is attentive and professional.',
    verified: true
  }
];

// About Section Content
export const aboutContent = [
  {
    id: 1,
    title: 'Premium Quality',
    description: 'Sourcing the finest ingredients from around the world',
    icon: '⭐'
  },
  {
    id: 2,
    title: 'Expert Chefs',
    description: 'Award-winning culinary masters with decades of experience',
    icon: '👨‍🍳'
  },
  {
    id: 3,
    title: 'Elegant Ambiance',
    description: 'Sophisticated dining environment perfect for special occasions',
    icon: '✨'
  },
  {
    id: 4,
    title: 'Exceptional Service',
    description: 'Dedicated staff ensuring a memorable dining experience',
    icon: '🎯'
  }
];
