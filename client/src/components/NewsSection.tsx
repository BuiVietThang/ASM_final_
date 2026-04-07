import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  ArrowRight,
  User,
  X,
  Clock,
  Share2,
  Bookmark,
  Loader2,
} from "lucide-react";
import { newsService } from "../services/api";
import { Article } from "../types";

export default function NewsSection() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchArticles = async () => {
      setIsLoading(true);
      try {
        const response = await newsService.getArticles();
        setArticles(response.data);
      } catch (error) {
        console.error("Failed to fetch articles", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const displayedArticles = showAll ? articles : articles.slice(0, 6);

  return (
    <section id="news" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2 font-serif">
              Blog & News
            </h2>
            <p className="text-slate-500">
              Stay updated with the latest trends and insights in Vietnam real
              estate
            </p>
          </div>
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-primary font-semibold flex items-center gap-2 hover:text-accent transition-all group"
          >
            {showAll ? "Show less" : "View all articles"}{" "}
            <ArrowRight
              size={18}
              className={`group-hover:translate-x-1 transition-transform ${
                showAll ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Loader2 className="animate-spin text-accent" size={40} />
            <p className="text-slate-500">Loading articles...</p>
          </div>
        ) : displayedArticles.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[32px] border border-dashed border-slate-200">
            <p className="text-slate-500">No blog articles available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedArticles.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group flex flex-col h-full"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-wider">
                    {article.category}
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} className="text-accent" />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={14} className="text-accent" />
                      {article.author}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-accent transition-colors line-clamp-2 leading-tight">
                    {article.title}
                  </h3>

                  <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed flex-1">
                    {article.excerpt}
                  </p>

                  <button
                    onClick={() => setSelectedArticle(article)}
                    className="text-primary font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all mt-auto"
                  >
                    Read more <ArrowRight size={16} className="text-accent" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-all"
              >
                <X size={24} />
              </button>

              <div className="overflow-y-auto">
                <div className="relative h-64 md:h-96">
                  <img
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8 md:p-12">
                    <div className="max-w-3xl">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="bg-accent text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                          {selectedArticle.category}
                        </span>
                        <span className="flex items-center gap-1 text-white/70 text-xs">
                          <Clock size={14} /> {selectedArticle.readTime} read
                        </span>
                      </div>
                      <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight font-serif">
                        {selectedArticle.title}
                      </h2>
                    </div>
                  </div>
                </div>

                <div className="p-8 md:p-12">
                  <div className="flex flex-wrap items-center justify-between gap-6 mb-10 pb-6 border-b border-slate-100">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-primary">
                          <User size={20} />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
                            Author
                          </p>
                          <p className="text-sm font-bold text-primary">
                            {selectedArticle.author}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-primary">
                          <Calendar size={20} />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
                            Published Date
                          </p>
                          <p className="text-sm font-bold text-primary">
                            {selectedArticle.date}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="p-3 bg-slate-50 text-slate-400 hover:text-primary hover:bg-slate-100 rounded-xl transition-all">
                        <Share2 size={20} />
                      </button>
                      <button className="p-3 bg-slate-50 text-slate-400 hover:text-accent hover:bg-slate-100 rounded-xl transition-all">
                        <Bookmark size={20} />
                      </button>
                    </div>
                  </div>

                  <div className="prose prose-slate max-w-none">
                    {selectedArticle.content
                      .split("\n\n")
                      .map((paragraph, i) => (
                        <p
                          key={i}
                          className="text-slate-600 text-lg leading-relaxed mb-6"
                        >
                          {paragraph.trim()}
                        </p>
                      ))}
                  </div>

                  <div className="mt-12 p-8 bg-slate-50 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <h4 className="text-lg font-bold text-primary mb-1">
                        Found this article helpful?
                      </h4>
                      <p className="text-sm text-slate-500">
                        Subscribe to our newsletter to stay updated with the
                        latest insights.
                      </p>
                    </div>
                    <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all">
                      Subscribe Now
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
