const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  technologies: {
    type: [String],
    default: [],
  },
  githubLink: {
    type: String,
    match: [
      /https?:\/\/(www\.)?github\.com\/.+/,
      'Please use a valid github URL',
    ],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

ProjectSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: function (doc, ret) {
    ret.id = ret._id;
    delete ret._id;
  },
});

module.exports = mongoose.model('Project', ProjectSchema);
