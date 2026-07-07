// app/page.js
"use client";

import { useState } from "react";
import FileUpload from "./components/FileUpload";

export default function Home() {
  const [documentText, setDocumentText] = useState("");

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-8">
      <h1 className="text-2xl font-bold">ThinkLens AI</h1>
      <FileUpload onTextExtracted={setDocumentText} />

      {documentText && (
        <div className="w-full max-w-2xl whitespace-pre-wrap border p-4 rounded text-sm">
          {documentText}
        </div>
      )}
    </main>
  );
}