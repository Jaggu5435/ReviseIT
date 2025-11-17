const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  // Optional: for notes imported from PDFs
  pdfSource: {
    type: String, // URL or path to the PDF file
    required: false,
  },
  // Auto-generated summary points from the content
  summaryPoints: [{
    type: String,
  }],
}, {
  timestamps: true,
});

const Note = mongoose.model('Note', noteSchema);

module.exports = Note;
