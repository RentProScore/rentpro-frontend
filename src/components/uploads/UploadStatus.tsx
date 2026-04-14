"use client";

type UploadStatus = "idle" | "selected" | "uploading" | "success" | "error";

type Props = {
  status: UploadStatus;
  errorMessage?: string;
};

export default function UploadStatus({
  status,
  errorMessage,
}: Props) {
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
    </div>
  );
}