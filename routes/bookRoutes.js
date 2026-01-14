import express from "express";
import {
  getAllBooks,
  getBookById,
  addToShelf,
  getShelfItems,
  addReview,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Public routes
router.get("/", getAllBooks);
router.get("/:id", getBookById);

// Protected routes
router.post("/", createBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);
router.post("/shelf", addToShelf);
router.get("/shelf/items", getShelfItems); // User specific
router.post("/review", addReview);

export default router;


// const express = require('express');
// const router = express.Router();
// const bookController = require('../controllers/bookController');
// // middleware for auth needed
// const auth = require('../middleware/auth');

// // Public
// router.get('/', bookController.getAllBooks);
// router.get('/:id', bookController.getBookById);

// // Protected
// router.post('/shelf', auth, bookController.addToShelf);
// router.get('/shelf/items', auth, bookController.getShelfItems); // User specific
// router.post('/review', auth, bookController.addReview);

// module.exports = router;
