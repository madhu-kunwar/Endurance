"use client"

import { type ServiceItem, useServices } from "../context/service-context"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"
import PartsTable from "./parts-table"
import LaborSection from "./labor-section"

interface ServiceCardProps {
  service: ServiceItem
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const { toggleService, services } = useServices()

  const children = services.filter((s) => s.parentId === service.id)

  return (
    <motion.div layout className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      {/* Header */}
      <motion.button
        onClick={() => toggleService(service.id)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-4 flex-1 text-left">
          <motion.div animate={{ rotate: service.expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
            {service.type === "issue" ? (
              <Minus className="w-4 h-4 text-gray-400" />
            ) : (
              <Plus className="w-4 h-4 text-gray-400" />
            )}
          </motion.div>
          <div className="flex-1">
            <h3 className="font-semibold text-black">{service.title}</h3>
            {service.price > 0 && <p className="text-sm text-gray-600">${service.price.toFixed(2)}</p>}
          </div>
        </div>
        {service.tags && service.tags.length > 0 && (
          <div className="text-right">
            <p className="text-gray-600 text-sm">{service.tags.join(", ")}</p>
          </div>
        )}
      </motion.button>

      {/* Expandable Content */}
      <AnimatePresence>
        {service.expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200"
          >
            <div className="px-6 py-4 bg-gray-50 space-y-6">
              {/* Render child services if any */}
              {children && children.length > 0 && (
                <div className="space-y-3 pl-6 border-l border-gray-200">
                  {children.map((child) => (
                    <ServiceCard key={child.id} service={child} />
                  ))}
                </div>
              )}
              {/* Parts Section */}
              {service.parts && service.parts.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">Parts</h4>
                  <PartsTable parts={service.parts} />
                </div>
              )}

              {/* Labor Section */}
              {service.labor && service.labor.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">Labor</h4>
                  <LaborSection serviceId={service.id} laborItems={service.labor} />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
