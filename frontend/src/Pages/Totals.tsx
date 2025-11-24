"use client"

import { motion } from "framer-motion"
import { Badge } from "@mantine/core"
import { useState } from "react"

interface TotalRow {
  label: string
  value: string
  isBold?: boolean
  isNegative?: boolean
}

interface OtherDetail {
  label: string
  value: string
}

interface CustomerInfo {
  name: string
  status: string
  avatar: string
  details: Record<string, string>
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

  const [otherDetails] = useState<OtherDetail[]>([
    { label: "ARRIVED", value: "Towed" },
    { label: "COMMERCIAL USE", value: "No" },
    { label: "PHYSICAL DAMAGE", value: "No" },
    { label: "MODIFICATIONS", value: "Oversize Wheels" },
  ])

  const [customer] = useState<CustomerInfo>({
    name: "Devon Lane",
    status: "Active",
    avatar: "/customer-avatar-professional.jpg",
    details: {
      CONTRACT: "EADV25020916",
      DEDUCTIBLE: "$100",
      VEHICLE: "2022 DODGE Ram Pickup",
      "TOTAL CLAIMS": "1",
      TERM: "60 mo. / 100,000 mi.",
      VIN: "3D7LT5AG1414119811",
    },
  })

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

        {/* Other Details Section */}
        <motion.div variants={itemVariants} className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Other Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherDetails.map((detail, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <p className="text-xs font-semibold text-gray-500 tracking-wide mb-2">{detail.label}</p>
                <p className="text-lg font-bold text-foreground">{detail.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Customer Section */}
        <motion.div variants={itemVariants}>
          <h2 className="text-2xl font-bold mb-6 text-foreground">Customer</h2>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Customer Card */}
            <motion.div variants={itemVariants} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex flex-col items-center text-center">
                <motion.img
                  src={customer.avatar}
                  alt={customer.name}
                  className="w-20 h-20 rounded-full mb-4 object-cover"
                  whileHover={{ scale: 1.1 }}
                />
                <h3 className="text-lg font-bold text-foreground mb-2">{customer.name}</h3>
                <Badge color="green" variant="filled">
                  {customer.status}
                </Badge>
              </div>
            </motion.div>

            {/* Details Grid */}
            <motion.div variants={itemVariants} className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(customer.details).map(([key, value], idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-white border border-gray-200 rounded-lg p-6"
                >
                  <p className="text-xs font-semibold text-gray-500 tracking-wide mb-2 uppercase">{key}</p>
                  <p className="text-base font-bold text-foreground break-words">{value}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
