const Education = require('../models/Education');

exports.getEducations = async (req, res) => {
  try {
    const educations = await Education.find({ userId: req.user.id });
    res.json(educations);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createEducation = async (req, res) => {
  try {
    const education = new Education({ ...req.body, userId: req.user.id });
    await education.save();
    res.json(education);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateEducation = async (req, res) => {
  try {
    const education = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(education);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteEducation = async (req, res) => {
  try {
    await Education.findByIdAndDelete(req.params.id);
    res.json({ message: 'Education deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};