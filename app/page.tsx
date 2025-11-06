"use client"

import { useState } from "react"
import FileUploader from "@/components/file-uploader"
import FileList from "@/components/file-list"

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleFileUploaded = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">File Storage</h1>
          <p className="text-slate-600">Upload and manage your files locally</p>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload Section */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Upload File</h2>
              <FileUploader onFileUploaded={handleFileUploaded} />
            </div>
          </div>

          {/* Files List Section */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Saved Files</h2>
              <FileList refreshTrigger={refreshTrigger} />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
