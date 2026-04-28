"use client";

import { motion } from "framer-motion";

export default function Splash() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-black text-white">

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center"
      >

        <h1 className="text-3xl font-bold">
          Multi-Category Catalog
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-gray-400 mt-2"
        >
          Loading products...
        </motion.p>

      </motion.div>

    </div>
  );
}