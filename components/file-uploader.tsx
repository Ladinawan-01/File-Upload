"use client"

import type React from "react"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Upload, FileUp } from "lucide-react"

interface FileUploaderProps {
  onFileUploaded: () => void
}

export default function FileUploader({ onFileUploaded }: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleFile = async (file: File) => {
    if (!file) return

    setIsLoading(true)

    try {
      // Convert file to base64
      const reader = new FileReader()
      reader.onload = () => {
        const base64String = reader.result as string

        // Get existing files from localStorage
        const existingFiles = JSON.parse(localStorage.getItem("uploadedFiles") || "[]")

        // Create file object
        const fileData = {
          id: Date.now().toString(),
          name: file.name,
          size: file.size,
          type: file.type,
          data: base64String,
          uploadedAt: new Date().toISOString(),
        }

        // Add to localStorage
        existingFiles.push(fileData)
        localStorage.setItem("uploadedFiles", JSON.stringify(existingFiles))

        setIsLoading(false)
        onFileUploaded()

        // Reset input
        if (inputRef.current) {
          inputRef.current.value = ""
        }
      }
      reader.readAsDataURL(file)
    } catch (error) {
      console.error("Error uploading file:", error)
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFile(file)
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files?.[0]
    if (file) {
      handleFile(file)
    }
  }

  return (
    <div className="space-y-4">
      <input ref={inputRef} type="file" onChange={handleInputChange} className="hidden" disabled={isLoading} />

      {/* Drag and Drop Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-slate-50 hover:border-slate-400"
        }`}
      >
        <FileUp className="w-12 h-12 mx-auto mb-3 text-slate-400" />
        <p className="text-slate-600 font-medium mb-1">Drag and drop your file here</p>
        <p className="text-sm text-slate-500">or click the button below</p>
      </div>

      {/* Upload Button */}
      <Button
        onClick={() => inputRef.current?.click()}
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
      >
        <Upload className="w-4 h-4 mr-2" />
        {isLoading ? "Uploading..." : "Choose File"}
      </Button>

      <p className="text-xs text-slate-500 text-center">Files are stored locally in your browser</p>
    </div>
  )
}
