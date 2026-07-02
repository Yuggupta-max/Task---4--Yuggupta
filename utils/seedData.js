const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');

// Load env vars
dotenv.config();

// Load models
const User = require('../models/User');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Internship = require('../models/Internship');

// Seed data
const users = [
  { name: 'John Doe', email: 'john@example.com', role: 'admin' },
  { name: 'Jane Smith', email: 'jane@example.com', role: 'user' },
];

const projects = [
  {
    title: 'E-commerce Platform',
    category: 'Web Development',
    description: 'A full-stack e-commerce application using MERN.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    githubLink: 'https://github.com/example/ecommerce',
  },
  {
    title: 'Data Visualizer',
    category: 'Data Science',
    description: 'Dashboard to visualize complex datasets.',
    technologies: ['Python', 'Pandas', 'D3.js'],
  },
];

const skills = [
  { name: 'JavaScript', level: 90, category: 'Frontend' },
  { name: 'Python', level: 85, category: 'Backend' },
  { name: 'React', level: 80, category: 'Frontend' },
  { name: 'MongoDB', level: 75, category: 'Database' },
];

const internships = [
  {
    company: 'Tech Innovations',
    role: 'Frontend Developer Intern',
    location: 'San Francisco, CA',
    type: 'Hybrid',
    description: 'Developed user interfaces using React and Redux.',
  },
  {
    company: 'DataCorp',
    role: 'Data Analyst Intern',
    location: 'Remote',
    type: 'Remote',
    description: 'Analyzed large datasets and created reports.',
  },
];

// Import into DB
const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await User.create(users);
    await Project.create(projects);
    await Skill.create(skills);
    await Internship.create(internships);

    console.log('Data Imported...');
    await mongoose.connection.close();
    process.exit();
  } catch (err) {
    console.error(err);
    await mongoose.connection.close();
    process.exit(1);
  }
};

// Delete data
const deleteData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await User.deleteMany();
    await Project.deleteMany();
    await Skill.deleteMany();
    await Internship.deleteMany();

    console.log('Data Destroyed...');
    await mongoose.connection.close();
    process.exit();
  } catch (err) {
    console.error(err);
    await mongoose.connection.close();
    process.exit(1);
  }
};

if (process.argv[2] === '-i') {
  importData();
} else if (process.argv[2] === '-d') {
  deleteData();
} else {
  console.log('Please provide -i to import or -d to destroy data');
  process.exit();
}
