"use client"

import type React from "react"

import { useState } from "react"
import { Checkbox } from "@mantine/core"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, FileText, Upload, X } from "lucide-react"

interface SideComponentProps {
  isOpen: boolean
  onClose: () => void
  totalAmount: number
}

export default function SideComponent({ isOpen, onClose, totalAmount }: SideComponentProps) {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [paymentConfirmed, setPaymentConfirmed] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const sampleFiles = [
    { id: 1, name: "Invoice 07-24-1.docx", type: "docx" },
    { id: 2, name: "Claim details.docx", type: "docx" },
    { id: 3, name: "Endurance Numbers.pdf", type: "pdf" },
  ]

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    setUploadedFiles([...uploadedFiles, ...files])
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setUploadedFiles([...uploadedFiles, ...files])
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Side Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-2xl font-bold text-black">Submit for payment</h2>
                <p className="text-sm text-gray-600 mt-1">You need to upload invoice, and confirm payment method</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Invoice Total */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center justify-between bg-gray-50 p-4 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <span className="font-semibold text-black">${totalAmount.toFixed(2)}</span>
                </div>
                <span className="text-gray-600 text-sm">Invoice total</span>
              </motion.div>

              {/* Upload Invoice Section */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <h3 className="font-semibold text-black mb-3">Upload Invoice</h3>
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setIsDragging(true)
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
                    isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <label htmlFor="file-input" className="cursor-pointer">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-black font-medium mb-1">Drag and drop any files related to this claim</p>
                    <p className="text-black font-medium mb-3">or click here to upload</p>
                    <p className="text-xs text-gray-500">Word, PDF, JPEG, PNG (Max 4mb)</p>
                    <input
                      id="file-input"
                      type="file"
                      multiple
                      onChange={handleFileInput}
                      className="hidden"
                      accept=".doc,.docx,.pdf,.jpg,.jpeg,.png"
                    />
                  </label>
                </div>
              </motion.div>

              {/* Select Invoice from Files */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-black">Select Invoice from Files</h3>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors">
                    See All
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {sampleFiles.map((file) => (
                    <motion.button
                      key={file.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedFile(file.name)}
                      className={`p-3 border-2 rounded-lg transition-all ${
                        selectedFile === file.name
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-300 hover:border-gray-400 bg-white"
                      }`}
                    >
                      <FileText className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                      <p className="text-xs font-medium text-black text-center line-clamp-2">{file.name}</p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-black">Payment method</h3>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors">
                    Edit
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
                      <span className="text-xs text-gray-600">🏦</span>
                    </div>
                    <span className="font-medium text-black">Wire Transfer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Ending in 9536</span>
                    <ChevronDown size={18} className="text-gray-400" />
                  </div>
                </div>
              </motion.div>

              {/* Confirmation Checkbox */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-3"
              >
                <Checkbox
                  checked={paymentConfirmed}
                  onChange={(e) => setPaymentConfirmed(e.currentTarget.checked)}
                  classNames={{
                    input: "w-5 h-5 cursor-pointer",
                  }}
                />
                <span className="text-sm text-black font-medium pt-1">All related invoices are provided</span>
              </motion.div>
            </div>

            {/* Footer Buttons */}
            <div className="flex gap-3 p-6 border-t border-gray-200 sticky bottom-0 bg-white">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="flex-1 px-6 py-3 border border-gray-300 text-black font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={!paymentConfirmed || !selectedFile}
                className="flex-1 px-6 py-3 bg-black text-white font-medium rounded-full hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Submit for payment
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
