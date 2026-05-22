const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// GET ALL BOOKS
router.get("/items", async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
});

// GET SINGLE BOOK BY ID
router.get("/items/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found"});
        }
        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
});

// GET SINGLE BOOK BY ID
router.get("/items/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found"});
        }
        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
});

// CREATE NEW BOOK
router.post("/items", async (req, res) => {
    try {
        const newBook = new Book({
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            category: req.body.category
        });
        const savedBook = await newBook.save();
        res.status(201).json(savedBook);
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
});

// UPDATE BOOK
router.put("/items/:id", async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                author: req.body.author,
                price: req.body.price,
                category: req.body.category
            },
            { new: true }
        );
        if (!updatedBook) {
            return res.status(404).json({message: "Book not found"});
        }
        res.status(200).json(updatedBook);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

// DELETE BOOK
router.delete("/items/:id", async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (!deletedBook) {
            return res.status(404).json({ message: "Book not found"});
        }
        res.status(200).json({ message: "Book deleted successfully"});
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
});

module.exports = router;