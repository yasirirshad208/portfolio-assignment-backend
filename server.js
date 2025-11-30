const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const educationRoutes = require('./routes/education');
const portfolioRoutes = require('./routes/portfolio');
const contactRoutes = require('./routes/contact');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Hardcode admin user on startup
const User = require('./models/User');
const bcrypt = require('bcryptjs');
User.findOne({ email: 'admin@example.com' }).then(user => {
  if (!user) {
    const hashedPassword = bcrypt.hashSync('admin123', 10);
    new User({ name: 'Admin', email: 'admin@example.com', password: hashedPassword, role: 'admin' }).save();
  }
});

app.use('/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/educations', educationRoutes);
app.use('/api/portfolio', portfolioRoutes);  // Projects
app.use('/api/contacts', contactRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));