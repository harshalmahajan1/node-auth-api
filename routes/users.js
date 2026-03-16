const express = require('express');
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/register", userController.register);
router.post("/login", userController.login);

router.get("/profile", authMiddleware, (req,res)=>{
    res.json({
        message:"Welcome to profile",
        user:req.user
    });
});

router.get("/admin", authMiddleware, adminMiddleware, (req,res)=>{
    res.json({message:"Welcome Admin"});
});

router.post("/", userController.createUser);
router.get("/", userController.getUsers);

router.get("/:id", userController.getUserById);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

module.exports = router;