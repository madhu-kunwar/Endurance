"use client"

import { motion } from "framer-motion"

export default function SubletTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="text-center py-12"
    >
      <p className="text-gray-600">Sublets section - coming soon</p>
    </motion.div>
  )
}
