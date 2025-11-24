"use client"

import { useState } from "react"
import { Tabs } from "@mantine/core"
import { motion } from "framer-motion"
import { ServiceProvider } from "../context/service-context"
import ServicesTab from "../components/tabs/service-tab"
import SubletTab from "../components/tabs/sublet-tab"
import TotalsTab from "../components/tabs/total-tab"

export default function Services() {
  const [activeTab, setActiveTab] = useState<string | null>("services")

  return (
    <ServiceProvider>
      <div className="min-h-screen bg-white">
        {/* Header with Submit Button */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-200">
          <Tabs
            value={activeTab}
            onChange={setActiveTab}
            variant="unstyled"
            classNames={{
              tabsList: "flex gap-12 border-b border-gray-200",
              tab: "px-0 py-3 text-gray-600 font-normal border-b-2 border-transparent data-[active=true]:text-black data-[active=true]:border-black transition-colors",
            }}
          >
            <Tabs.List>
              <Tabs.Tab value="actions">Actions</Tabs.Tab>
              <Tabs.Tab value="sublets">Sublets</Tabs.Tab>
              <Tabs.Tab value="services">Services</Tabs.Tab>
              <Tabs.Tab value="totals">Totals</Tabs.Tab>
              <Tabs.Tab value="other">Other</Tabs.Tab>
            </Tabs.List>
          </Tabs>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-black text-white rounded-full font-medium text-sm hover:bg-gray-900 transition-colors"
          >
            Submit for payment
          </motion.button>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          <Tabs value={activeTab} onChange={setActiveTab} variant="unstyled">
            <Tabs.Panel value="services">
              <ServicesTab />
            </Tabs.Panel>
            <Tabs.Panel value="sublets">
              <SubletTab />
            </Tabs.Panel>
            <Tabs.Panel value="totals">
              <TotalsTab />
            </Tabs.Panel>
            <Tabs.Panel value="actions">
              <div className="text-center py-12">
                <p className="text-gray-600">Actions section</p>
              </div>
            </Tabs.Panel>
            <Tabs.Panel value="other">
              <div className="text-center py-12">
                <p className="text-gray-600">Other section</p>
              </div>
            </Tabs.Panel>
          </Tabs>
        </div>
      </div>
    </ServiceProvider>
  )
}
