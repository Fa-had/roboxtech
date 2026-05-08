"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Product } from "@/types";
import { ProductCard } from "@/components/e-commerce/ProductCard";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useEffect, useState } from "react";

const categories = ["Electronics", "Wearables", "Accessories", "Audio", "All"];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const localData = await import("@/lib/productData.json");
        setProducts(localData.products);
        setFilteredProducts(localData.products);
      } catch (error) {
        const localData = await import("@/lib/productData.json");
        setProducts(localData.products);
        setFilteredProducts(localData.products);
      }
    };
    loadProducts();
  }, []);

  useEffect(() => {
    let result = products;

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    if (searchQuery) {
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-white">
      <Navbar />
      <main className="relative pt-24">
        <div className="fixed inset-0 pointer-events-none z-0">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,240,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16 pt-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded border border-cyan-500/20 bg-cyan-500/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                <span className="text-[10px] font-mono text-cyan-400 tracking-[0.2em]">
                  SYS.PRODUCTS // v2.4
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold font-mono mb-6">
                <span className="text-gray-500">&lt;</span>
                <span className="text-white"> PRODUCTS </span>
                <span className="bg-gradient-to-r from-cyan-400 via-amber-400 to-green-400 bg-clip-text text-transparent">
                  CATALOG
                </span>
                <span className="text-gray-500"> /&gt;</span>
              </h1>
              <p className="text-gray-500 font-mono text-sm max-w-2xl mx-auto leading-relaxed">
                /* Browse our complete catalog of premium tech products, from
                neural processors to holographic display systems. */
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#0d0e12] border border-gray-800/60 rounded-lg p-6 mb-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-mono transition-all duration-300 ${
                      selectedCategory === category
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                        : "bg-transparent text-gray-500 border border-gray-800 hover:border-gray-600 hover:text-gray-300"
                    }`}
                  >
                    {category.toUpperCase()}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 w-5 h-5" />
                <input
                  type="text"
                  placeholder="SEARCH_PRODUCTS..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#0a0b0e] border border-gray-800 rounded-lg font-mono text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/30"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-6"
          >
            <p className="text-gray-500 font-mono text-xs tracking-wider">
              DISPLAYING {filteredProducts.length} OF {products.length} PRODUCTS
            </p>
          </motion.div>

          {filteredProducts.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.05, duration: 0.5 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-20"
            >
              <p className="text-gray-500 font-mono text-lg">
                NO_PRODUCTS_MATCHING_CRITERIA
              </p>
              <Button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4"
              >
                CLEAR_FILTERS
              </Button>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
