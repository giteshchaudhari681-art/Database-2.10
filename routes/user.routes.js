const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: Success
 *       500:
 *         description: Server Error
 */
router.get("/", userController.getUsers);

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create new user
 *     requestBody:
 *       required: true
 *     responses:
 *       201:
 *         description: User created
 *       400:
 *         description: Validation Error
 */
router.post("/", userController.createUser);

router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

module.exports = router;
