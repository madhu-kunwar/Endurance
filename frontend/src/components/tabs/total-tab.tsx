"use client"

import { useServices } from "../../context/service-context"
import { motion } from "framer-motion"

import { Badge } from "@mantine/core"

export default function TotalsTab() {
  const {
    getPartsCost,
    getLaborCost,
    getSubletCost,
    getTaxCost,
    getDeductible,
    getTotalCost,
    customerDetails,
    otherDetails,
  } = useServices()

  const partsCost = getPartsCost()
  const laborCost = getLaborCost()
  const subletCost = getSubletCost()
  const taxCost = getTaxCost()
  const deductible = getDeductible()
  const subtotal = partsCost + laborCost + subletCost
  const totalBeforeDeductible = subtotal + taxCost
  const finalTotal = totalBeforeDeductible - deductible

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-12"
    >
      {/* Totals Section */}
      <section>
        <h2 className="text-2xl font-bold mb-8">Totals</h2>

        <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
          <motion.table className="w-full" variants={containerVariants} initial="hidden" animate="visible">
            <tbody>
              <motion.tr variants={itemVariants} className="border-b border-gray-200">
                <td className="py-4">
                  <span className="text-sm font-semibold text-gray-600 uppercase">TOTAL</span>
                  <p className="text-base font-medium text-black mt-2">Parts total</p>
                </td>
                <td className="py-4 text-right">
                  <p className="text-lg font-semibold text-black">${partsCost.toFixed(2)}</p>
                </td>
              </motion.tr>

              <motion.tr variants={itemVariants} className="border-b border-gray-200">
                <td className="py-4">
                  <p className="text-base font-medium text-black">Labor total</p>
                </td>
                <td className="py-4 text-right">
                  <p className="text-lg font-semibold text-black">${laborCost.toFixed(2)}</p>
                </td>
              </motion.tr>

              <motion.tr variants={itemVariants} className="border-b border-gray-200">
                <td className="py-4">
                  <p className="text-base font-medium text-black">Sublet total</p>
                </td>
                <td className="py-4 text-right">
                  <p className="text-lg font-semibold text-black">${subletCost.toFixed(2)}</p>
                </td>
              </motion.tr>

              <motion.tr variants={itemVariants} className="border-b border-gray-200">
                <td className="py-4">
                  <p className="text-base font-semibold text-black">Subtotal</p>
                </td>
                <td className="py-4 text-right">
                  <p className="text-lg font-bold text-black">${subtotal.toFixed(2)}</p>
                </td>
              </motion.tr>

              <motion.tr variants={itemVariants} className="border-b border-gray-200">
                <td className="py-4">
                  <p className="text-base font-medium text-black">Taxes</p>
                </td>
                <td className="py-4 text-right">
                  <p className="text-lg font-semibold text-black">${taxCost.toFixed(2)}</p>
                </td>
              </motion.tr>

              <motion.tr variants={itemVariants} className="border-b border-gray-200">
                <td className="py-4">
                  <p className="text-base font-medium text-black">Deductible for customer</p>
                </td>
                <td className="py-4 text-right">
                  <p className="text-lg font-semibold text-black">- ${deductible.toFixed(2)}</p>
                </td>
              </motion.tr>

              <motion.tr variants={itemVariants}>
                <td className="py-4">
                  <p className="text-lg font-bold text-black">Total</p>
                </td>
                <td className="py-4 text-right">
                  <p className="text-2xl font-bold text-black">${finalTotal.toFixed(2)}</p>
                </td>
              </motion.tr>
            </tbody>
          </motion.table>
        </div>
      </section>

      {/* Other Details Section */}
      <section>
        <h2 className="text-xl font-bold mb-6">Other Details</h2>

        <motion.div initial="hidden" animate="visible" variants={containerVariants} className="grid grid-cols-4 gap-6">
          {[
            { label: "ARRIVED", value: otherDetails.arrived },
            { label: "COMMERCIAL USE", value: otherDetails.commercialUse },
            { label: "PHYSICAL DAMAGE", value: otherDetails.physicalDamage },
            { label: "MODIFICATIONS", value: otherDetails.modifications },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              variants={itemVariants}
              className="p-4 bg-gray-50 rounded-lg border border-gray-200"
            >
              <p className="text-xs font-semibold text-gray-500 uppercase mb-3">{item.label}</p>
              <p className="text-base font-medium text-black">{item.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Customer Section */}
      <section>
        <h2 className="text-xl font-bold mb-6">Customer</h2>

        <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-8">
          {/* Customer Info Cards */}
          <div className="grid grid-cols-4 gap-6">
            {/* Customer Card */}
            <motion.div variants={itemVariants} className="col-span-1 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gray-300 rounded-full mb-4 flex items-center justify-center overflow-hidden">
                  <img
                    src="/customer-avatar.png"
                    alt={customerDetails.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-semibold text-black text-sm">{customerDetails.name}</p>
                <Badge color="teal" variant="light" size="sm" className="mt-2">
                  {customerDetails.status}
                </Badge>
              </div>
            </motion.div>

            {/* Contract Card */}
            <motion.div variants={itemVariants} className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">CONTRACT</p>
              <p className="text-lg font-semibold text-black">{customerDetails.contract}</p>
              <p className="text-xs font-semibold text-gray-500 uppercase mt-6 mb-2">TOTAL CLAIMS</p>
              <p className="text-lg font-semibold text-black">{customerDetails.totalClaims}</p>
            </motion.div>

            {/* Deductible Card */}
            <motion.div variants={itemVariants} className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">DEDUCTIBLE</p>
              <p className="text-lg font-semibold text-black">${customerDetails.deductible}</p>
              <p className="text-xs font-semibold text-gray-500 uppercase mt-6 mb-2">TERM</p>
              <p className="text-sm font-medium text-black">{customerDetails.term}</p>
            </motion.div>

            {/* Vehicle Card */}
            <motion.div variants={itemVariants} className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">VEHICLE</p>
              <p className="text-base font-semibold text-black">{customerDetails.vehicle}</p>
              <p className="text-xs font-semibold text-gray-500 uppercase mt-6 mb-2">VIN</p>
              <p className="text-sm font-mono text-black">{customerDetails.vin}</p>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </motion.div>
  )
}
