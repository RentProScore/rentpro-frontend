"use client";

import { ChangeEvent, useMemo, useRef, useState } from "react";
import { uploadFiles } from "@/lib/api";

type UploadStatus = "idle" | "selected" | "uploading" | "success" | "error";

type FileUploadProps = {
  label?: string;
  helpText?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  buttonText?: string;
  onFilesSelected?: (files: File[]) => void;
};

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_TOTAL_SIZE = 20 * 1024 * 1024; // 20MB

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileUpload({
  label = "Upload Files",
  helpText = "Select one or more files to upload.",
  accept,
  multiple = false,
  disabled = false,
  buttonText = "Choose File",
  onFilesSelected,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<UploadStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const totalSize = useMemo(() => {
    return selectedFiles.reduce((sum, file) => sum + file.size, 0);
  }, [selectedFiles]);

  function handleOpenPicker() {
    if (disabled || status === "uploading") return;
    inputRef.current?.click();
  }

  function validateFiles(files: File[]) {
    if (files.length === 0) {
      return "No files selected.";
    }

    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        return `${file.name} exceeds the 5MB file size limit.`;
      }
    }

    const total = files.reduce((sum, f) => sum + f.size, 0);
    if (total > MAX_TOTAL_SIZE) {
      return "Total file size exceeds 20MB limit.";
    }

    if (accept) {
      const allowed = accept.split(",").map((t) => t.trim());
      for (const file of files) {
        const valid = allowed.some((type) =>
          file.name.toLowerCase().endsWith(type.replace(".", ""))
        );
        if (!valid) {
          return `${file.name} is not an allowed file type.`;
        }
      }
    }

    return null;
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);

    if (files.length === 0) {
      setSelectedFiles([]);
      setStatus("idle");
      setErrorMessage("");
      return;
    }

    const validationError = validateFiles(files);

    if (validationError) {
      setSelectedFiles([]);
      setStatus("error");
      setErrorMessage(validationError);
      return;
    }

    try {
      setSelectedFiles(files);
      setStatus("selected");
      setErrorMessage("");
      onFilesSelected?.(files);
    } catch (error) {
      console.error("Failed to process selected files", error);
      setStatus("error");
      setErrorMessage("Unable to process the selected file list.");
    }
  }

  function handleClear() {
    if (status === "uploading") return;

    setSelectedFiles([]);
    setStatus("idle");
    setErrorMessage("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  async function handleUpload() {
    if (selectedFiles.length === 0) {
      setStatus("error");
      setErrorMessage("Please select at least one file before uploading.");
      return;
    }

    try {
      setStatus("uploading");
      setErrorMessage("");

      await uploadFiles(selectedFiles);

      setStatus("success");
    } catch (error) {
      console.error("Upload failed", error);
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Upload failed. Please try again."
      );
    }
  }

  function getStatusText() {
    switch (status) {
      case "idle":
        return "No file selected";
      case "selected":
        return "Ready to upload";
      case "uploading":
        return "Uploading";
      case "success":
        return "Upload successful";
      case "error":
        return "Upload error";
      default:
        return "Unknown";
    }
  }

  function getStatusClasses() {
    switch (status) {
      case "success":
        return "text-green-700";
      case "error":
        return "text-red-600";
      case "uploading":
        return "text-blue-600";
      default:
        return "text-gray-900";
    }
  }

  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{label}</h2>
          <p className="mt-1 text-sm text-gray-600">{helpText}</p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled || status === "uploading"}
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleOpenPicker}
            disabled={disabled || status === "uploading"}
            className="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {buttonText}
          </button>

          <button
            type="button"
            onClick={handleUpload}
            disabled={disabled || selectedFiles.length === 0 || status === "uploading"}
            className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {status === "uploading" ? "Uploading..." : "Start Upload"}
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={disabled || selectedFiles.length === 0 || status === "uploading"}
            className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-400"
          >
            Clear
          </button>
        </div>

        <div className="rounded-md border border-gray-200 bg-gray-50 p-4">
          <p className={`text-sm font-medium ${getStatusClasses()}`}>
            Status: {getStatusText()}
          </p>

          {status === "uploading" && (
            <div className="mt-3 flex items-center gap-3">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />
              <p className="text-sm text-blue-600">
                Upload in progress. Please wait.
              </p>
            </div>
          )}

          {errorMessage && (
            <p className="mt-2 text-sm text-red-600">{errorMessage}</p>
          )}

          {status === "success" && (
            <p className="mt-2 text-sm text-green-700">
              Files uploaded successfully.
            </p>
          )}

          {selectedFiles.length > 0 ? (
            <div className="mt-3 space-y-3">
              <div className="text-sm text-gray-700">
                {selectedFiles.length} file{selectedFiles.length === 1 ? "" : "s"} selected
                {" · "}
                Total size: {formatFileSize(totalSize)}
              </div>

              <ul className="space-y-2">
                {selectedFiles.map((file) => (
                  <li
                    key={`${file.name}-${file.size}-${file.lastModified}`}
                    className="rounded-md border border-gray-200 bg-white px-3 py-2"
                  >
                    <p className="text-sm font-medium text-gray-900">{file.name}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {file.type || "Unknown file type"} · {formatFileSize(file.size)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-2 text-sm text-gray-500">No files selected yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}