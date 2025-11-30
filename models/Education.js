const mongoose = require('mongoose');
const educationSchema = new mongoose.Schema({
  degree: String,
  institution: String,
  year: String,
  userId: mongoose.Schema.Types.ObjectId
});
module.exports = mongoose.model('Education', educationSchema);