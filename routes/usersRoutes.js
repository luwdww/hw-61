import express from "express";
import {
  getUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/usersController.js";

import { basicAuth } from "../middleware/auth.js";
import { validateUserInput } from "../middleware/validate.js";

const router = express.Router();

router.use(basicAuth);

router.get("/", getUsers);
router.post("/", validateUserInput, createUser);

router.get("/:userId", getUserById);
router.put("/:userId", validateUserInput, updateUser);
router.delete("/:userId", deleteUser);

export default router;