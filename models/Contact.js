const mongoose = require('mongoose');
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  userId: mongoose.Schema.Types.ObjectId
});
module.exports = mongoose.model('Contact', contactSchema);