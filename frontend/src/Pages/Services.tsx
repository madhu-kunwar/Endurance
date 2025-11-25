"use client"

import { useState } from "react"
import { Tabs } from "@mantine/core"
import { motion } from "framer-motion"
import { ServiceProvider } from "../context/service-context"
import ServicesTab from "../components/tabs/service-tab"
import SubletTab from "../components/tabs/sublet-tab"
import TotalsTab from "../components/tabs/total-tab"
import Totals from "./Totals"

export default function Services() {
  const [activeTab, setActiveTab] = useState<string | null>("services")

  return (
    <ServiceProvider>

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
              <Totals />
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
    </ServiceProvider>
  )
}
