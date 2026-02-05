const Item = require("../models/itemmodel");

// CREATE ITEM
const { createItemSchema } = require("../validation/itemvalidation");

const createItem = async (req, res) => {
  try {
    
    const { error } = createItemSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const { title, price } = req.body;

    const item = await Item.create({
      title,
      price,
      createdBy: req.user.userId
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET ALL ITEMS
const getItems = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit= Number(req.query.limit) || 5;
    const skip = (page -1) * limit;
    
    const items = await Item.find()
       .skip(skip)
       .limit(limit)
       .sort({createdAt: -1});

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE ITEM
const getItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) return res.status(404).json({ message: "Item not found" });

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE ITEM
const updateItem = async (req, res) => {
  try {

    const item = await Item.findByIdAndUpdate( req.params.id,req.body,
      { new: true }
    );

    if (!item) return res.status(404).json({ message: "Item not found" });

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE ITEM
const deleteItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id );

    if (!item) return res.status(404).json({ message: "Item not found" });

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGGED IN USER ITEMS
const getMyItems = async (req, res) => {
  try {
    const items = await Item.find({
      createdBy: req.user.userId
    });

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem,
  getMyItems
};
