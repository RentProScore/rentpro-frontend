"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import FileUpload from "@/components/uploads/FileUpload";
import FilePreview from "@/components/uploads/FilePreview";

export default function UploadTestPage() {
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-3xl font-semibold text-gray-900">
              Upload Test
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Test the reusable file upload component before connecting it to
              backend storage.
            </p>
          </section>

          <FileUpload
            label="Tenant Document Upload"
            helpText="Choose a document to verify the reusable upload UI works correctly."
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            multiple
            buttonText="Select Files"
            onFilesSelected={(files) => {
              setSelectedFiles(files);
              setFileNames(files.map((file) => file.name));
            }}
          />

          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              Selected File Names
            </h2>

            {fileNames.length === 0 ? (
              <p className="mt-2 text-sm text-gray-500">
                No files selected yet.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {fileNames.map((name) => (
                  <li
                    key={name}
                    className="rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              File Preview
            </h2>

            {selectedFiles.length === 0 ? (
              <p className="mt-2 text-sm text-gray-500">
                No preview available yet.
              </p>
            ) : (
              <div className="mt-3 grid grid-cols-1 gap-4">
                {selectedFiles.map((file) => (
                  <FilePreview
                    key={`${file.name}-${file.size}-${file.lastModified}`}
                    file={file}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </ProtectedRoute>
  );
}