"use client"

import { motion } from "framer-motion"
import { useState } from "react"

interface TotalRow {
  label: string
  value: string
  isBold?: boolean
  isNegative?: boolean
}


export default function Totals() {
  const [totals] = useState<TotalRow[]>([
    { label: "Parts total", value: "$2,465.00" },
    { label: "Labor total", value: "$1,275.00" },
    { label: "Sublet total", value: "$440.00" },
    { label: "Subtotal", value: "$4,180.00", isBold: true },
    { label: "Taxes", value: "$296.25" },
    { label: "Deductible for customer", value: "– $100.00", isNegative: true },
    { label: "Total", value: "$4,376.25", isBold: true },
  ])

  

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <motion.div className="max-w-6xl mx-auto" variants={containerVariants} initial="hidden" animate="visible">
        {/* Totals Section */}
        <motion.div variants={itemVariants} className="mb-12">
          <h1 className="text-3xl font-bold mb-8 text-foreground">Totals</h1>

          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="grid grid-cols-2 gap-0 border-b border-gray-200">
              <div className="p-6 border-r border-gray-200 font-medium text-gray-600 text-sm">TOTAL</div>
              <div className="p-6 font-medium text-gray-600 text-sm text-right">REQUESTED</div>
            </div>

            <div className="divide-y divide-gray-200">
              {totals.map((row, idx) => (
                <motion.div key={idx} variants={itemVariants} className="grid grid-cols-2 gap-0">
                  <div className={`p-6 text-foreground ${row.isBold ? "font-bold text-base" : "font-medium"}`}>
                    {row.label}
                  </div>
                  <div
                    className={`p-6 text-right ${
                      row.isBold
                        ? "font-bold text-base"
                        : row.isNegative
                          ? "text-red-600 font-medium"
                          : "text-gray-700 font-medium"
                    }`}
                  >
                    {row.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* (Other Details and Customer moved to OtherDetails page) */}
      </motion.div>
    </div>
  )
}
