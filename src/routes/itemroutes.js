const express = require("express");
const {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem,
  getMyItems
} = require("../controller/itemcontroller");


const router = express.Router();
const logger = require("../middleware/authmiddleware");

router.use(logger);


router.post("/", createItem);
router.get("/", getItems);
router.get("/my",getMyItems);
router.get("/:id", getItem);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);


module.exports = router;
