import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    coverUrl: {
      type: String,
    },
    totalPages: {
      type: Number,
      default: 0,
    },
    genre: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Genre",
    },
    averageRating: {
      type: Number,
      default: 0,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;



// const mongoose = require('mongoose');

// const bookSchema = new mongoose.Schema({
//     title: {
//         type: String,
//         required: true,
//     },
//     author: {
//         type: String,
//         required: true,
//     },
//     description: {
//         type: String,
//     },
//     coverUrl: {
//         type: String,
//     },
//     totalPages: {
//         type: Number,
//         default: 0,
//     },
//     genre: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'Genre',
//     },
//     averageRating: {
//         type: Number,
//         default: 0,
//     },
//     totalReviews: {
//         type: Number,
//         default: 0,
//     },
// }, { timestamps: true });

// module.exports = mongoose.model('Book', bookSchema);
