// This component lets the user select a PDF or TXT file.
// It sends the file to the parse API and returns the extracted text
// back to the parent component.

"use client";

import { useState } from "react";

export default function UploadBox({ onTextExtracted }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [status, setStatus] = useState("");

  function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) return;

    setSelectedFile(file);
    setStatus("");
  }

  async function handleUpload() {
    if (!selectedFile) {
      setStatus("Please select a PDF or TXT file.");
      return;
    }

    setStatus("Processing document...");

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("/api/parse", {
        method: "POST",
        body: formData,
      });

      const text = await response.text();
      let data = {};

      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          data = { error: text };
        }
      }

      if (!response.ok) {
        setStatus(data.error || "Something went wrong.");
        return;
      }

      setStatus("Document parsed successfully.");

      // Send extracted text to the parent component
      onTextExtracted(data.text || "");

    } catch (error) {
      console.error(error);
      setStatus("Failed to process the document.");
    }
  }

  return (
    <div className="w-full max-w-3xl rounded-xl bg-white p-12 text-center shadow-sm">
      <h2 className="text-2xl font-semibold">
        Upload Your Document
      </h2>

      <p className="mt-2 text-gray-600">
        Supported formats: PDF (Max 30 Pages) and TXT
      </p>

      <input
        type="file"
        accept=".pdf,.txt"
        onChange={handleFileChange}
        className="mt-6"
      />

      {selectedFile && (
        <p className="mt-3 text-sm text-gray-700">
          Selected File: <strong>{selectedFile.name}</strong>
        </p>
      )}

      <button
        onClick={handleUpload}
        className="mt-6 rounded-md bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
      >
        Upload
      </button>

      {status && (
        <p className="mt-4 text-sm text-blue-600">
          {status}
        </p>
      )}
    </div>
  );
}