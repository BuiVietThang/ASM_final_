import React, { useState, useEffect } from "react";
import {
  MapPin,
  BedDouble,
  Square,
  Bath,
  Heart,
  ShoppingCart,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { motion } from "motion/react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { propertyService } from "../services/api";
import { Property } from "../types";

export default function FeaturedProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    const fetchFeatured = async () => {
      setIsLoading(true);
      try {
        const featuredResponse = await propertyService.getProperties({
          featured: true,
          limit: 12,
        });

        if (featuredResponse.data.length > 0) {
          setProperties(featuredResponse.data);
          return;
        }

        const fallbackResponse = await propertyService.getProperties({
          limit: 12,
        });
        setProperties(fallbackResponse.data);
      } catch (error) {
        console.error("Failed to fetch featured properties", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
              Featured Properties
            </h2>
            <p className="text-slate-500">
              Discover the best projects selected for you
            </p>
          </div>
          <button
            onClick={() =>
              document
                .getElementById("explorer")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-primary font-semibold border-b-2 border-accent pb-1 hover:text-accent transition-colors"
          >
            View all projects
          </button>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Loader2 className="animate-spin text-accent" size={40} />
            <p className="text-slate-500">Loading featured properties...</p>
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[32px] border border-dashed border-slate-200">
            <p className="text-slate-500">
              No properties available yet. Add products in the admin panel to
              show them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((prop, idx) => (
              <motion.div
                key={prop.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm property-card-hover border border-slate-100"
              >
                <div className="relative h-64">
                  <img
                    src={prop.image}
                    alt={prop.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-primary/90 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {prop.tag}
                  </div>
                  <button
                    onClick={() => toggleWishlist(prop)}
                    className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all shadow-lg z-10 ${
                      isInWishlist(prop.id)
                        ? "bg-accent text-primary"
                        : "bg-white/20 text-white hover:bg-white/40"
                    }`}
                  >
                    <Heart
                      size={18}
                      className={isInWishlist(prop.id) ? "fill-primary" : ""}
                    />
                  </button>
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-xl font-bold text-primary shadow-sm">
                    {prop.price}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-1">
                    {prop.title}
                  </h3>
                  <div className="flex items-center gap-1 text-slate-500 text-sm mb-4">
                    <MapPin size={14} className="text-accent" />
                    {prop.location}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-4">
                      {prop.beds > 0 && (
                        <div className="flex items-center gap-1 text-slate-600 text-sm">
                          <BedDouble size={16} className="text-slate-400" />
                          {prop.beds}
                        </div>
                      )}
                      {prop.baths > 0 && (
                        <div className="flex items-center gap-1 text-slate-600 text-sm">
                          <Bath size={16} className="text-slate-400" />
                          {prop.baths}
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-slate-600 text-sm">
                        <Square size={16} className="text-slate-400" />
                        {prop.area}
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        (window as any).openQuoteModal?.(prop.title)
                      }
                      className="bg-accent/10 text-accent hover:bg-accent hover:text-primary px-4 py-2 rounded-xl text-xs font-bold transition-all"
                    >
                      Get Quote
                    </button>
                    <button
                      onClick={() => addToCart(prop as any)}
                      className={`p-2 rounded-xl transition-all ${
                        isInCart(prop.id)
                          ? "bg-emerald-100 text-emerald-600"
                          : "bg-primary text-white hover:bg-primary/90"
                      }`}
                      title={
                        isInCart(prop.id) ? "Added to cart" : "Add to cart"
                      }
                    >
                      <ShoppingCart
                        size={16}
                        className={isInCart(prop.id) ? "fill-emerald-600" : ""}
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
