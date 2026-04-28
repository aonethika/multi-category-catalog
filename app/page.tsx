"use client";

import { useEffect, useState } from "react";
import Splash from "@/components/Splash";
import data from "@/data/data.json";
import CategoryNav from "@/components/CategoryNav";
import CategorySection from "@/components/CategorySection";
import Navbar from "@/components/Navbar";

export default function Page() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const alreadyVisited = sessionStorage.getItem("visited");

    if (alreadyVisited) {
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("visited", "true");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Splash />;

  const grouped = data.reduce((acc: any, item: any) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const categories = Object.keys(grouped);

  return (
    <div className="min-h-screen bg-[#0b0f17] text-white">

      <Navbar />

      <div className="px-3 sm:px-4 py-3 sm:py-6">
        <div className="max-w-6xl mx-auto text-center mb-4 sm:mb-5">

          <p className="text-gray-400 text-sm">
            Browse items by category
          </p>

        </div>

        <div className="max-w-6xl mx-auto flex justify-center mb-4 sm:mb-6">
          <CategoryNav categories={categories} />
        </div>

        <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">

          {categories.map((cat) => (
            <CategorySection
              key={cat}
              category={cat}
              items={grouped[cat]}
            />
          ))}

        </div>

      </div>
    </div>
  );
}