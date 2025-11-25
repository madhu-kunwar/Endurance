"use client"

import type { Part } from "../context/service-context"
import { motion } from "framer-motion"

interface PartsTableProps {
  parts: Part[]
}

export default function PartsTable({ parts }: PartsTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="overflow-x-auto"
    >
      <table className="w-full text-sm table-fixed">
        <colgroup>
          <col style={{ width: '15%' }} />
          <col style={{ width: '30%' }} />
          <col style={{ width: '7%' }} />
          <col style={{ width: '8%' }} />
          <col style={{ width: '8%' }} />
          <col style={{ width: '16%' }} />
          <col style={{ width: '16%' }} />
        </colgroup>
        <thead>
          <tr className="border-b border-gray-300">
            <th className="text-center py-2 px-3 font-semibold text-gray-700">PART NUMBER</th>
            <th className="text-center py-2 px-3 font-semibold text-gray-700">PART NAME</th>
            <th className="text-center py-2 px-3 font-semibold text-gray-700">QTY</th>
            <th className="text-center py-2 px-3 font-semibold text-gray-700">WTY MO.</th>
            <th className="text-center py-2 px-3 font-semibold text-gray-700">WTY MILES</th>
            <th className="text-center py-2 px-3 font-semibold text-gray-700">COST PER</th>
            <th className="text-center py-2 px-3 font-semibold text-gray-700">TAX PER</th>
          </tr>
        </thead>
        <tbody>
          {parts.map((part, index) => (
            <motion.tr
              key={part.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="border-b border-gray-100 hover:bg-gray-100 transition-colors"
            >
              <td className="py-3 px-3 text-gray-900 truncate text-center">{part.partNumber}</td>
              <td className="py-3 px-3 text-gray-900 truncate text-center">{part.partName}</td>
              <td className="py-3 px-3 text-gray-900 text-center">{part.qty}</td>
              <td className="py-3 px-3 text-gray-900 text-center">{part.wtyMo}</td>
              <td className="py-3 px-3 text-gray-900 text-center">{part.wtyMiles}</td>
              <td className="py-3 px-3 text-gray-900 text-center">${part.costPer.toFixed(2)}</td>
              <td className="py-3 px-3 text-gray-900 text-center">${part.taxPer.toFixed(2)}</td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  )
}
