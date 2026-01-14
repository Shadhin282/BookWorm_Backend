import Book from "../models/Book.js";
import Review from "../models/Review.js";
import ShelfItem from "../models/ShelfItem.js";
// import Genre from "../models/Genre.js";

export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("genre");
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate("genre");
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    const newBook = await book.save();
    res.status(201).json(newBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    Object.assign(book, req.body);
    const updatedBook = await book.save();
    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    await book.deleteOne();
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ---------------- Shelf ----------------

export const addToShelf = async (req, res) => {
  try {
    const { bookId, shelf } = req.body;
    const userId = req.user.id;

    let item = await ShelfItem.findOne({
      user: userId,
      book: bookId,
    });

    if (item) {
      item.shelf = shelf;
      await item.save();
    } else {
      item = new ShelfItem({
        user: userId,
        book: bookId,
        shelf,
      });
      await item.save();
    }

    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getShelfItems = async (req, res) => {
  try {
    const userId = req.user.id;
    const items = await ShelfItem.find({ user: userId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ---------------- Review ----------------

export const addReview = async (req, res) => {
  try {
    const { bookId, rating, comment } = req.body;
    const userId = req.user.id;

    const review = new Review({
      user: userId,
      book: bookId,
      rating,
      comment,
      status: "pending", // default
    });

    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// const Book = require('../models/Book');
// const Review = require('../models/Review');
// const ShelfItem = require('../models/ShelfItem');
// // const Genre = require('../models/Genre');

// exports.getAllBooks = async (req, res) => {
//     try {
//         const books = await Book.find().populate('genre');
//         res.json(books);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// exports.getBookById = async (req, res) => {
//     try {
//         const book = await Book.findById(req.params.id).populate('genre');
//         if (!book) return res.status(404).json({ message: 'Book not found' });
//         res.json(book);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // ... Add create/update/delete if needed for Admin.
// // For now, focus on User read operations + Shelf/Review actions.

// exports.addToShelf = async (req, res) => {
//     try {
//         const { bookId, shelf } = req.body; // userId from auth middleware
//         const userId = req.user.id;

//         let item = await ShelfItem.findOne({ user: userId, book: bookId });
//         if (item) {
//             item.shelf = shelf;
//             await item.save();
//         } else {
//             item = new ShelfItem({
//                 user: userId,
//                 book: bookId,
//                 shelf
//             });
//             await item.save();
//         }
//         res.json(item);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// exports.getShelfItems = async (req, res) => {
//     try {
//         const userId = req.user.id;
//         const items = await ShelfItem.find({ user: userId });
//         res.json(items);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// exports.addReview = async (req, res) => {
//     try {
//         const { bookId, rating, comment } = req.body;
//         const userId = req.user.id;

//         const review = new Review({
//             user: userId,
//             book: bookId,
//             rating,
//             comment,
//             status: 'pending' // Default
//         });
//         await review.save();
//         res.status(201).json(review);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// }
