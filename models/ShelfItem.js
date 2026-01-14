import mongoose from "mongoose";

const shelfItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    shelf: {
      type: String,
      enum: ["want-to-read", "currently-reading", "read"],
      required: true,
    },
    progress: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Prevent duplicate user-book entries
shelfItemSchema.index({ user: 1, book: 1 }, { unique: true });

const ShelfItem = mongoose.model("ShelfItem", shelfItemSchema);

export default ShelfItem;


// const mongoose = require('mongoose');

// const shelfItemSchema = new mongoose.Schema({
//     user: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'User',
//         required: true,
//     },
//     book: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'Book',
//         required: true,
//     },
//     shelf: {
//         type: String,
//         enum: ['want-to-read', 'currently-reading', 'read'],
//         required: true,
//     },
//     progress: {
//         type: Number,
//         default: 0,
//     },
// }, { timestamps: true });

// // Compound index to prevent duplicate entries for same user-book
// shelfItemSchema.index({ user: 1, book: 1 }, { unique: true });

// module.exports = mongoose.model('ShelfItem', shelfItemSchema);
