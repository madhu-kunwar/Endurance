"use client"

import { type LaborItem, useServices } from "../context/service-context"
import { motion } from "framer-motion"
import { Checkbox } from "@mantine/core"

interface LaborSectionProps {
  serviceId: string
  laborItems: LaborItem[]
}

export default function LaborSection({ serviceId, laborItems }: LaborSectionProps) {
  const { updateLabor } = useServices()

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="space-y-3">
      {/* Headers */}
      <div className="grid grid-cols-12 gap-4 text-xs font-semibold text-gray-700 mb-2">
        <div className="col-span-1">MENU</div>
        <div className="col-span-4">LABOR DESCRIPTION</div>
        <div className="col-span-2">HOURS</div>
        <div className="col-span-2">RATE</div>
        <div className="col-span-2">TAX (%)</div>
        <div className="col-span-1">TAX PER</div>
      </div>

      {/* Labor Items */}
      {laborItems.map((labor, index) => (
        <motion.div
          key={labor.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
          className="grid grid-cols-12 gap-4 items-center py-2 border-b border-gray-100"
        >
          <div className="col-span-1 flex items-center">
            <Checkbox
              checked={labor.menu}
              onChange={(e) => updateLabor(serviceId, labor.id, { menu: e.currentTarget.checked })}
              size="sm"
            />
          </div>
          <div className="col-span-4">
            <p className="text-gray-900 text-sm">{labor.description}</p>
          </div>
          <div className="col-span-2">
            <p className="text-gray-900 text-sm">{labor.hours}</p>
          </div>
          <div className="col-span-2">
            <p className="text-gray-900 text-sm">${labor.rate.toFixed(2)}</p>
          </div>
          <div className="col-span-2">
            <p className="text-gray-900 text-sm">{labor.tax}%</p>
          </div>
          <div className="col-span-1">
            <p className="text-gray-900 text-sm">${labor.taxPer.toFixed(2)}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
