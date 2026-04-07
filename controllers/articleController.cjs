const Article = require("./models/Article.cjs");

const getArticles = async (req, res) => {
  try {
    const articles = await Article.getAll();
    res.json(articles);
  } catch (error) {
    console.error("Get articles error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getArticle = async (req, res) => {
  try {
    const { id } = req.params;
    const article = await Article.findById(id);

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json(article);
  } catch (error) {
    console.error("Get article error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const createArticle = async (req, res) => {
  try {
    const articleData = req.body;
    const articleId = await Article.create(articleData);
    res
      .status(201)
      .json({ id: articleId, message: "Article created successfully" });
  } catch (error) {
    console.error("Create article error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateArticle = async (req, res) => {
  try {
    const { id } = req.params;
    const articleData = req.body;
    await Article.update(id, articleData);
    res.json({ message: "Article updated successfully" });
  } catch (error) {
    console.error("Update article error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteArticle = async (req, res) => {
  try {
    const { id } = req.params;
    await Article.delete(id);
    res.json({ message: "Article deleted successfully" });
  } catch (error) {
    console.error("Delete article error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
};
