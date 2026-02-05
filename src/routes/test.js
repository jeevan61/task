const express = require('express');
const authmiddleware = require('../middleware/authmiddleware');

const router = express.Router();

router.get('/protected',authmiddleware,(req,res) =>{
    res.send("You have reached the protected route");

})

module.exports = router;