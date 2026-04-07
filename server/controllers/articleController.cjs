const Article = require("../models/Article.cjs");

const articleController = {
  getArticles: async (req, res) => {
    try {
      const articles = await Article.findAll();
      res.json({ data: articles, total: articles.length });
    } catch (error) {
      console.error("Get articles error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  getArticle: async (req, res) => {
    try {
      const article = await Article.findById(req.params.id);
      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }
      res.json(article);
    } catch (error) {
      console.error("Get article error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  createArticle: async (req, res) => {
    try {
      const id = await Article.create(req.body);
      const article = await Article.findById(id);
      res.status(201).json({ success: true, article });
    } catch (error) {
      console.error("Create article error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  updateArticle: async (req, res) => {
    try {
      const updated = await Article.update(req.params.id, req.body);
      if (updated === 0) {
        return res.status(404).json({ message: "Article not found" });
      }
      const article = await Article.findById(req.params.id);
      res.json({ success: true, article });
    } catch (error) {
      console.error("Update article error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  deleteArticle: async (req, res) => {
    try {
      const deleted = await Article.delete(req.params.id);
      if (deleted === 0) {
        return res.status(404).json({ message: "Article not found" });
      }
      res.json({ success: true, message: "Article deleted successfully" });
    } catch (error) {
      console.error("Delete article error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
};

module.exports = articleController;
