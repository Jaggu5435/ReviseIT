require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');
const Note = require('../models/Note');
const Quiz = require('../models/Quiz');
const Question = require('../models/Question');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/revisiondb';

const seedDB = async () => {
  await mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  // Clear existing data
  await User.deleteMany({});
  await Note.deleteMany({});
  await Quiz.deleteMany({});
  await Question.deleteMany({});

  // Create a sample user
  const user = new User({
    username: 'testuser',
    email: 'test@example.com',
    password: 'password123',
  });
  await user.save();

  // Create sample notes
  const note1 = new Note({
    user: user._id,
    title: 'Chapter 1: The Basics of JavaScript',
    content: 'JavaScript is a versatile language used for web development...',
  });
  await note1.save();

  const note2 = new Note({
    user: user._id,
    title: 'Chapter 2: Advanced React Hooks',
    content: 'useMemo and useCallback are essential for optimizing performance...',
  });
  await note2.save();

  // Create a sample quiz with questions
  const quiz = new Quiz({
    user: user._id,
    note: note1._id,
    title: 'JavaScript Basics Quiz',
  });

  const question1 = new Question({
    quiz: quiz._id,
    questionText: 'What is the primary use of JavaScript?',
    options: ['Styling web pages', 'Web development', 'Database management'],
    correctAnswer: 'Web development',
  });
  await question1.save();

  const question2 = new Question({
    quiz: quiz._id,
    questionText: 'Which keyword is used to declare a variable in JavaScript?',
    options: ['var', 'let', 'const', 'all of the above'],
    correctAnswer: 'all of the above',
  });
  await question2.save();

  quiz.questions.push(question1._id, question2._id);
  await quiz.save();

  console.log('Database seeded successfully!');
  mongoose.connection.close();
};

seedDB().catch(err => {
  console.error(err);
  mongoose.connection.close();
});
