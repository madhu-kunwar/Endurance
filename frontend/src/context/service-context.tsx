"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface Part {
  id: string
  partNumber: string
  partName: string
  qty: number
  wtyMo: number
  wtyMiles: number
  costPer: number
  taxPer: number
}

export interface LaborItem {
  id: string
  description: string
  menu: boolean
  hours: number
  rate: number
  tax: number
  taxPer: number
}

export interface ServiceItem {
  id: string
  title: string
  price: number
  expanded: boolean
  type: "issue" | "service"
  parentId?: string
  description?: string
  tags?: string[]
  parts?: Part[]
  labor?: LaborItem[]
}

export interface CustomerDetails {
  name: string
  status: "Active" | "Inactive"
  avatar?: string
  contract: string
  deductible: number
  totalClaims: number
  term: string
  vehicle: string
  vin: string
}

export interface OtherDetails {
  arrived: string
  commercialUse: string
  physicalDamage: string
  modifications: string
}

interface ServiceContextType {
  services: ServiceItem[]
  updateService: (id: string, updates: Partial<ServiceItem>) => void
  toggleService: (id: string) => void
  addPart: (serviceId: string, part: Part) => void
  removePart: (serviceId: string, partId: string) => void
  addLabor: (serviceId: string, labor: LaborItem) => void
  removeLabor: (serviceId: string, laborId: string) => void
  updateLabor: (serviceId: string, laborId: string, updates: Partial<LaborItem>) => void
  getTotalCost: () => number
  getPartsCost: () => number
  getLaborCost: () => number
  getSubletCost: () => number
  getTaxCost: () => number
  getDeductible: () => number
  customerDetails: CustomerDetails
  otherDetails: OtherDetails
  updateCustomerDetails: (details: Partial<CustomerDetails>) => void
  updateOtherDetails: (details: Partial<OtherDetails>) => void
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined)

export function ServiceProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<ServiceItem[]>([
    {
      id: "1",
      title: "Engine Overheating",
      price: 240,
      expanded: false,
      type: "issue",
      tags: ["Complaint", "Cause", "Correction"],
    },
    {
      id: "2",
      parentId: "1",
      title: "Cooling System Repair",
      price: 1714.5,
      expanded: false,
      type: "service",
      parts: [
        {
          id: "p1",
          partNumber: "12345678AA",
          partName: "Radiator",
          qty: 1,
          wtyMo: 24,
          wtyMiles: 50000,
          costPer: 500,
          taxPer: 75,
        },
        {
          id: "p2",
          partNumber: "87654321BB",
          partName: "Coolant",
          qty: 3,
          wtyMo: 12,
          wtyMiles: 30000,
          costPer: 30,
          taxPer: 4.5,
        },
      ],
      labor: [
        { id: "l1", description: "Senior Engineer's Labor", menu: true, hours: 4, rate: 60, tax: 15, taxPer: 45 },
        { id: "l2", description: "Engineer's Labor", menu: true, hours: 5, rate: 50, tax: 15, taxPer: 30 },
      ],
    },
    {
      id: "3",
      parentId: "1",
      title: "Thermostat Replacement",
      price: 0,
      expanded: false,
      type: "service",
      parts: [],
      labor: [],
    },
    {
      id: "4",
      title: "Brake System Issue",
      price: 240,
      expanded: false,
      type: "issue",
      tags: ["Complaint", "Cause", "Correction"],
      parts: [],
      labor: [],
    },
  ])

  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    name: "Devon Lane",
    status: "Active",
    contract: "EADV25020916",
    deductible: 100,
    totalClaims: 1,
    term: "60 mo. / 100,000 mi.",
    vehicle: "2022 DODGE Ram Pickup",
    vin: "3D7LT5AG1414119811",
  })

  const [otherDetails, setOtherDetails] = useState<OtherDetails>({
    arrived: "Towed",
    commercialUse: "No",
    physicalDamage: "No",
    modifications: "Oversize Wheels",
  })

  const updateService = (id: string, updates: Partial<ServiceItem>) => {
    setServices((prev) => prev.map((service) => (service.id === id ? { ...service, ...updates } : service)))
  }

  const toggleService = (id: string) => {
    setServices((prev) =>
      prev.map((service) => (service.id === id ? { ...service, expanded: !service.expanded } : service)),
    )
  }

  const addPart = (serviceId: string, part: Part) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === serviceId ? { ...service, parts: [...(service.parts || []), part] } : service,
      ),
    )
  }

  const removePart = (serviceId: string, partId: string) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === serviceId
          ? {
              ...service,
              parts: (service.parts || []).filter((p) => p.id !== partId),
            }
          : service,
      ),
    )
  }

  const addLabor = (serviceId: string, labor: LaborItem) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === serviceId ? { ...service, labor: [...(service.labor || []), labor] } : service,
      ),
    )
  }

  const removeLabor = (serviceId: string, laborId: string) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === serviceId
          ? {
              ...service,
              labor: (service.labor || []).filter((l) => l.id !== laborId),
            }
          : service,
      ),
    )
  }

  const updateLabor = (serviceId: string, laborId: string, updates: Partial<LaborItem>) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === serviceId
          ? {
              ...service,
              labor: (service.labor || []).map((l) => (l.id === laborId ? { ...l, ...updates } : l)),
            }
          : service,
      ),
    )
  }

  const getTotalCost = () => {
    return services.reduce((total, service) => {
      let serviceCost = service.price

      if (service.parts) {
        serviceCost += service.parts.reduce((partTotal, part) => partTotal + part.costPer * part.qty + part.taxPer, 0)
      }

      if (service.labor) {
        serviceCost += service.labor.reduce(
          (laborTotal, labor) => laborTotal + labor.hours * labor.rate + labor.taxPer,
          0,
        )
      }

      return total + serviceCost
    }, 0)
  }

  const getPartsCost = () => {
    return services.reduce((total, service) => {
      const cost = (service.parts || []).reduce(
        (partTotal, part) => partTotal + part.costPer * part.qty + part.taxPer,
        0,
      )
      return total + cost
    }, 0)
  }

  const getLaborCost = () => {
    return services.reduce((total, service) => {
      const cost = (service.labor || []).reduce(
        (laborTotal, labor) => laborTotal + labor.hours * labor.rate + labor.taxPer,
        0,
      )
      return total + cost
    }, 0)
  }

  const getSubletCost = () => 440 // Placeholder for sublet cost

  const getTaxCost = () => {
    const subtotal = getPartsCost() + getLaborCost() + getSubletCost()
    return Math.round(subtotal * 0.0707 * 100) / 100 // 7.07% tax rate
  }

  const getDeductible = () => customerDetails.deductible

  const updateCustomerDetails = (details: Partial<CustomerDetails>) => {
    setCustomerDetails((prev) => ({ ...prev, ...details }))
  }

  const updateOtherDetails = (details: Partial<OtherDetails>) => {
    setOtherDetails((prev) => ({ ...prev, ...details }))
  }

  return (
    <ServiceContext.Provider
      value={{
        services,
        updateService,
        toggleService,
        addPart,
        removePart,
        addLabor,
        removeLabor,
        updateLabor,
        getTotalCost,
        getPartsCost,
        getLaborCost,
        getSubletCost,
        getTaxCost,
        getDeductible,
        customerDetails,
        otherDetails,
        updateCustomerDetails,
        updateOtherDetails,
      }}
    >
      {children}
    </ServiceContext.Provider>
  )
}

export function useServices() {
  const context = useContext(ServiceContext)
  if (context === undefined) {
    throw new Error("useServices must be used within ServiceProvider")
  }
  return context
}
