const express = require("express");
const router = express.Router();

const { registerUser,loginUser }  = require("../controllertech/userControllertech");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

module.exports = router;