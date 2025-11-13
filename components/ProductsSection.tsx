"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Container from "@/components/Container";
import { siteData } from "@/data/siteData";
import { motoData } from "@/data/motoData";
import { truckData } from "@/data/truckData";
import { industrialData } from "@/data/industrialData";
import { carData } from "@/data/carData";
import { Product } from "@/types/Product";
import { Category } from "@/types/Product";

const productsMap: Record<string, Category> = {
  car: carData,
  truck: truckData,
  moto: motoData,
  industrial: industrialData,
};

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState(siteData.categories[0].id);
  const [openProduct, setOpenProduct] = useState<Product | null>(null);

  const activeProducts = productsMap[activeTab]?.products || [];

  // Слушаем кастомный эвент для смены таба
  useEffect(() => {
    const handler = () => {
      const urlTab = new URL(window.location.href).searchParams.get("tab");
      if (urlTab && productsMap[urlTab]) setActiveTab(urlTab);
    };
    window.addEventListener("products-tab-change", handler);
    return () => window.removeEventListener("products-tab-change", handler);
  }, []);

  // ESC key closes the modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenProduct(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <section id="products" className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Наша продукция
          </h2>
          <div className="w-24 h-0.5 bg-ring mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Масла Lub Plus для любых типов техники и условий эксплуатации.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          {siteData.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-lg font-semibold transition cursor-pointer duration-300 ease-in-out border ${
                activeTab === cat.id
                  ? "bg-primary text-white"
                  : "bg-zinc-800 text-gray-300 hover:bg-ring hover:text-primary-foreground hover:border-primary  hover:shadow-[0_0_20px_rgba(212,175,55,0.25)]"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4 md:px-0">
          {activeProducts.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                delay: i * 0.05,
                duration: 0.3,
                ease: "easeOut",
              }}
              className="overflow-hidden bg-zinc-900/40 rounded-2xl border border-border p-8 hover:border-ring hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] cursor-pointer"
            >
              <div className="relative w-full aspect-4/3 mb-4">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-contain object-center"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-white mb-1 min-h-14">
                  {p.title}
                </h3>
                {p.viscosity && p.specification && (
                  <p className="text-gray-300 text-sm mb-8">
                    {p.viscosity} • {p.specification}
                  </p>
                )}
                <button
                  onClick={() => setOpenProduct(p)}
                  className="
    relative overflow-hidden
    bg-primary
    text-white
    
    rounded-lg px-6 py-3 font-semibold
    transition-all duration-500
    hover:text-ring hover:shadow-[0_0_25px_rgba(212,175,55,0.6)]
    hover:border-ring
    hover:bg-primary/90
    before:absolute before:inset-0
    before:bg-linear-to-t before:from-white/20 before:to-transparent
    before:opacity-0 hover:before:opacity-100
    before:transition-opacity before:duration-500
    cursor-pointer
  "
                >
                  Детали
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {openProduct && (
            <motion.div
              key="modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4"
              onClick={() => setOpenProduct(null)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="bg-zinc-900 rounded-2xl max-w-2xl w-full p-6 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setOpenProduct(null)}
                  className="absolute top-4 right-4 text-white text-xl font-bold hover:text-primary cursor-pointer"
                >
                  ×
                </button>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {openProduct.title}
                </h3>
                <div className="relative w-full aspect-4/3 mb-4">
                  <Image
                    src={openProduct.image}
                    alt={openProduct.title}
                    fill
                    className="object-contain object-center rounded-lg"
                  />
                </div>

                {openProduct.popup && (
                  <>
                    <p className="text-gray-300 mb-4">
                      {openProduct.popup.intro}
                    </p>
                    <ul className="text-gray-300 list-disc pl-5 mb-4">
                      {openProduct.popup.features.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                    <p className="text-gray-400 text-sm">
                      API: {openProduct.popup.specs.api}, JASO:{" "}
                      {openProduct.popup.specs.jaso}, Тип:{" "}
                      {openProduct.popup.specs.type}
                    </p>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
