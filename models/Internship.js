const mongoose = require('mongoose');

const InternshipSchema = new mongoose.Schema({
  company: {
    type: String,
    required: [true, 'Please provide a company name'],
    trim: true,
  },
  role: {
    type: String,
    required: [true, 'Please provide a role'],
    trim: true,
  },
  location: {
    type: String,
    required: [true, 'Please provide a location'],
  },
  type: {
    type: String,
    required: [true, 'Please provide an internship type (e.g. Remote, On-site, Hybrid)'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

InternshipSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: function (doc, ret) {
    ret.id = ret._id;
    delete ret._id;
  },
});

module.exports = mongoose.model('Internship', InternshipSchema);
