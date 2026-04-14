"use client";

type FilePreviewProps = {
  file: File;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FilePreview({ file }: FilePreviewProps) {
  const isImage = file.type.startsWith("image/");

  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3">
        <div>
          <p className="text-sm font-medium text-gray-900">{file.name}</p>
          <p className="text-xs text-gray-500">
            {file.type || "Unknown type"} · {formatFileSize(file.size)}
          </p>
        </div>

        {isImage ? (
          <div className="overflow-hidden rounded-md border">
            <img
              src={URL.createObjectURL(file)}
              alt={file.name}
              className="max-h-64 w-full object-contain"
            />
          </div>
        ) : (
          <div className="rounded-md border bg-gray-50 p-3 text-sm text-gray-600">
            Preview not available for this file type.
          </div>
        )}
      </div>
    </div>
  );
}