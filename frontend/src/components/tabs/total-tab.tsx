"use client"

import { useServices } from "../../context/service-context"
import { motion } from "framer-motion"

export default function TotalsTab() {
  const { services, getTotalCost } = useServices()

  const totalCost = getTotalCost()
  const partsCost = services.reduce((total, service) => {
    const cost = (service.parts || []).reduce((partTotal, part) => partTotal + part.costPer * part.qty + part.taxPer, 0)
    return total + cost
  }, 0)

  const laborCost = services.reduce((total, service) => {
    const cost = (service.labor || []).reduce(
      (laborTotal, labor) => laborTotal + labor.hours * labor.rate + labor.taxPer,
      0,
    )
    return total + cost
  }, 0)

  const servicesCost = services.reduce((total, service) => {
    return total + service.price
  }, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <h2 className="text-2xl font-bold">Totals</h2>

      <div className="grid grid-cols-3 gap-6 max-w-2xl">
        {[
          { label: "Services", value: servicesCost },
          { label: "Parts", value: partsCost },
          { label: "Labor", value: laborCost },
        ].map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 bg-gray-50 rounded-lg border border-gray-200"
          >
            <p className="text-sm text-gray-600 mb-2">{item.label}</p>
            <p className="text-2xl font-bold text-black">${item.value.toFixed(2)}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-8 p-6 bg-black rounded-lg"
      >
        <p className="text-white text-sm mb-2">Grand Total</p>
        <p className="text-4xl font-bold text-white">${totalCost.toFixed(2)}</p>
      </motion.div>
    </motion.div>
  )
}
