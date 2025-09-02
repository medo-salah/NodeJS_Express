const User = require("../models/customerSchema");
var moment = require("moment");
const express = require("express")
const router = express.Router()
const userController = require("../controllers/userController")


// GET Requst
router.get("/user/add.html", userController.user_add_get);

// POST Requst
router.post("/user/add.html", userController.user_post);







module.exports = router;