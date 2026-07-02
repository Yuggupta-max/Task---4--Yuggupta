const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a skill name'],
    trim: true,
  },
  level: {
    type: Number,
    required: [true, 'Please provide a skill level'],
    min: [0, 'Skill level must be at least 0'],
    max: [100, 'Skill level cannot exceed 100'],
  },
  category: {
    type: String,
    required: [true, 'Please provide a skill category'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

SkillSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: function (doc, ret) {
    ret.id = ret._id;
    delete ret._id;
  },
});

module.exports = mongoose.model('Skill', SkillSchema);
