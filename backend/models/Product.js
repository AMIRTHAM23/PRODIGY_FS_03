const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  image: String,
  description: String,
  price: Number,
  reviews: [
    {
      user: String,
      rating: Number,
      comment: String,
    }
  ]
});

module.exports = mongoose.model('Product', productSchema);
