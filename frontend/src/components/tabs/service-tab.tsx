"use client"

import { useServices } from "../../context/service-context"
import ServiceCard from "../../components/service-card"
import { motion } from "framer-motion"

export default function ServicesTab() {
  const { services, getTotalCost } = useServices()

  const servicesWithPrice = services.filter((s) => s.type === "issue")
  const totalCost = getTotalCost()

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      {/* Section Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold">
          Services <span className="text-gray-500 font-normal">${totalCost.toFixed(2)}</span>
        </h2>
      </div>

      {/* Service Cards */}
      <div className="space-y-4">
        {servicesWithPrice.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <ServiceCard service={service} />
          </motion.div>
        ))}
      </div>

      {/* Additional Services */}
      <div className="mt-6 space-y-3">
        {services
          .filter((s) => s.type === "service")
          .map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
      </div>
    </motion.div>
  )
}
