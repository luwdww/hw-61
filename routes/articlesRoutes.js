import express from "express";
import {
  getArticles,
  createArticle,
  getArticleById,
  updateArticle,
  deleteArticle
} from "../controllers/articlesController.js";

import { checkArticlePermissions } from "../middleware/permissions.js";

const router = express.Router();

router.use(checkArticlePermissions);

router.get("/", getArticles);
router.post("/", createArticle);

router.get("/:articleId", getArticleById);
router.put("/:articleId", updateArticle);
router.delete("/:articleId", deleteArticle);

export default router;