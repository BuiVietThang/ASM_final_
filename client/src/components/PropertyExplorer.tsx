import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  BedDouble,
  Square,
  Filter,
  Search,
  Heart,
  ShoppingCart,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { propertyService } from "../services/api";
import { Property } from "../types";

type PropertyType = "buy" | "rent" | "invest";

export default function PropertyExplorer() {
  const [activeTab, setActiveTab] = useState<PropertyType>("buy");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All Types");
  const [priceRange, setPriceRange] = useState("All Prices");
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  const types = ["All Types", "Apartment", "Villa", "Land", "Office"];
  const priceRanges = [
    "All Prices",
    "Under 5 billion",
    "5 - 10 billion",
    "10 - 50 billion",
    "Over 50 billion",
    "Under 10 million/month",
    "Over 10 million/month",
  ];

  const fetchProperties = useCallback(async () => {
    setIsLoading(true);
    try {
      const params: any = {
        category: activeTab,
        page,
        limit: 12,
      };

      if (searchQuery) params.search = searchQuery;
      if (selectedType !== "All Types") params.type = selectedType;

      // Handle price range mapping for API if needed
      if (priceRange !== "All Prices") params.priceRange = priceRange;

      const response = await propertyService.getProperties(params);
      setProperties(response.data);
      setTotalPages(response.totalPages || Math.ceil((response.total || 0) / 12));
    } catch (error) {
      console.error("Failed to fetch properties", error);
    } finally {
      setIsLoading(false);
    }
  }, [activeTab, searchQuery, selectedType, priceRange, page]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [activeTab, searchQuery, selectedType, priceRange]);

  // Expose search query setter to window for global access
  useEffect(() => {
    (window as any).setGlobalSearch = (query: string) => {
      setSearchQuery(query);
      document
        .getElementById("explorer")
        ?.scrollIntoView({ behavior: "smooth" });
    };
  }, []);

  return (
    <section id="explorer" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">
            Property Explorer
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Browse our extensive catalog of properties tailored to your specific
            needs.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col gap-6 mb-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex bg-slate-100 p-1.5 rounded-2xl w-full lg:w-auto">
              {(["buy", "rent", "invest"] as PropertyType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setPriceRange("All Prices");
                  }}
                  className={`flex-1 lg:flex-none px-8 py-3 rounded-xl font-bold transition-all capitalize ${
                    activeTab === tab
                      ? "bg-white text-primary shadow-sm"
                      : "text-slate-500 hover:text-primary"
                  }`}
                >
                  {tab === "buy" ? "Buy & Sell" : tab}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-96">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-100">
              <Filter size={18} className="text-accent ml-2" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="bg-transparent w-full outline-none font-bold text-primary text-sm"
              >
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-100">
              <div className="text-accent ml-2 font-bold">$</div>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="bg-transparent w-full outline-none font-bold text-primary text-sm"
              >
                {priceRanges
                  .filter((range) => {
                    if (range === "All Prices") return true;
                    if (activeTab === "rent") return range.includes("month");
                    return !range.includes("month");
                  })
                  .map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <Loader2 className="animate-spin text-accent" size={48} />
            <p className="text-slate-500 font-medium">Loading properties...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <AnimatePresence mode="popLayout">
                {properties.map((prop) => (
                  <motion.div
                    key={prop.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 property-card-hover group"
                  >
                    <div className="relative h-48">
                      <img
                        src={prop.image}
                        alt={prop.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-primary/90 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                        {prop.tag}
                      </div>
                      <button
                        onClick={() => toggleWishlist(prop)}
                        className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all shadow-lg z-10 ${
                          isInWishlist(prop.id)
                            ? "bg-accent text-primary"
                            : "bg-white/20 text-white hover:bg-white/40"
                        }`}
                      >
                        <Heart
                          size={16}
                          className={
                            isInWishlist(prop.id) ? "fill-primary" : ""
                          }
                        />
                      </button>
                      <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg font-bold text-primary text-sm shadow-sm">
                        {prop.price}
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="font-bold text-slate-800 mb-1 line-clamp-1">
                        {prop.title}
                      </h3>
                      <div className="flex items-center gap-1 text-slate-500 text-xs mb-4">
                        <MapPin size={12} className="text-accent" />
                        {prop.location}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <div className="flex items-center gap-3">
                          {prop.beds > 0 && (
                            <div className="flex items-center gap-1 text-slate-600 text-[10px]">
                              <BedDouble size={14} className="text-slate-400" />
                              {prop.beds}
                            </div>
                          )}
                          <div className="flex items-center gap-1 text-slate-600 text-[10px]">
                            <Square size={14} className="text-slate-400" />
                            {prop.area}
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            (window as any).openQuoteModal?.(prop.title)
                          }
                          className="text-accent hover:text-primary text-xs font-bold transition-all"
                        >
                          Get Quote
                        </button>
                        <button
                          onClick={() => addToCart(prop as any)}
                          className={`p-1.5 rounded-lg transition-all ${
                            isInCart(prop.id)
                              ? "bg-emerald-100 text-emerald-600"
                              : "bg-primary text-white hover:bg-primary/90"
                          }`}
                          title={
                            isInCart(prop.id) ? "Added to cart" : "Add to cart"
                          }
                        >
                          <ShoppingCart
                            size={14}
                            className={
                              isInCart(prop.id) ? "fill-emerald-600" : ""
                            }
                          />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {properties.length === 0 && (
              <div className="text-center py-20 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
                <p className="text-slate-400 font-medium">
                  No properties found matching your criteria.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTab("buy");
                  }}
                  className="mt-4 text-accent font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-12">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-primary hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex items-center gap-2">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-10 h-10 rounded-xl font-bold transition-all ${
                        page === i + 1
                          ? "bg-primary text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-primary hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
