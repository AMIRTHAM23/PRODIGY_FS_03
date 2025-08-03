const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product'); // adjust if path differs

dotenv.config();

const products = [
  {
    name: 'Organic Honey',
    price: 250,
    description: 'Pure organic honey from local farms.',
    image: 'honey.jpg',
  },
  {
    name: 'Handmade Soap',
    price: 120,
    description: 'Gentle handmade soap with natural oils.',
    image: 'soaps.jpg',
  },
  {
    name: 'Spices Combo Pack',
    price: 300,
    description: 'Assorted spices combo for your kitchen.',
    image: 'spices.jpg',
  },
  {
    name: 'Fresh Apples',
    price: 150,
    description: 'Farm-fresh red apples delivered to your door.',
    image: 'apples.jpg',
  },
  {
    name: 'Spongy Bread',
    price: 150,
    description: 'Farm-fresh red apples delivered to your door.',
    image: 'bread.jpg',
  },
  {
    name: 'Fresh Cow Milk',
    price: 150,
    description: 'Farm-fresh red apples delivered to your door.',
    image: 'milk.jpg',
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('✅ Products seeded successfully');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedProducts();
