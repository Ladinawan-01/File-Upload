"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Download, Trash2 } from "lucide-react"

interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  data: string
  uploadedAt: string
}

interface FileListProps {
  refreshTrigger: number
}

export default function FileList({ refreshTrigger }: FileListProps) {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load files from localStorage
    const storedFiles = JSON.parse(localStorage.getItem("uploadedFiles") || "[]")
    setFiles(storedFiles)
    setIsLoading(false)
  }, [refreshTrigger])

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
  }

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const downloadFile = (file: UploadedFile) => {
    const link = document.createElement("a")
    link.href = file.data
    link.download = file.name
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const deleteFile = (id: string) => {
    const updatedFiles = files.filter((file) => file.id !== id)
    setFiles(updatedFiles)
    localStorage.setItem("uploadedFiles", JSON.stringify(updatedFiles))
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <p className="text-slate-600">Loading files...</p>
      </div>
    )
  }

  if (files.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-500">No files uploaded yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {files.map((file) => (
        <div
          key={file.id}
          className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
        >
          <div className="flex-1 min-w-0">
            <p className="font-medium text-slate-900 truncate">{file.name}</p>
            <p className="text-xs text-slate-500">
              {formatFileSize(file.size)} • {formatDate(file.uploadedAt)}
            </p>
          </div>

          <div className="flex gap-2 ml-2 flex-shrink-0">
            <Button
              onClick={() => downloadFile(file)}
              variant="outline"
              size="sm"
              className="text-slate-600 hover:text-blue-600 border-slate-300"
            >
              <Download className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => deleteFile(file.id)}
              variant="outline"
              size="sm"
              className="text-slate-600 hover:text-red-600 border-slate-300"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
