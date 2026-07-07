// app/api/parse/route.js
import { PDFParse } from "pdf-parse";

export async function POST(request) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!file) {
    return Response.json({ error: "No file received." }, { status: 400 });
  }

  const fileName = file.name?.toLowerCase() || "";
  const isTxt = file.type === "text/plain" || fileName.endsWith(".txt");
  const isPdf = file.type === "application/pdf" || fileName.endsWith(".pdf");

  if (!isTxt && !isPdf) {
    return Response.json(
      { error: "Only PDF and TXT files are supported." },
      { status: 400 }
    );
  }

  if (isTxt) {
    const text = await file.text();
    return Response.json({ name: file.name, text });
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const parser = new PDFParse({ data: buffer });
  const parsed = await parser.getText();

  if (parsed.pages > 30) {
    return Response.json(
      { error: `PDF has ${parsed.pages} pages. Maximum allowed is 30.` },
      { status: 400 }
    );
  }

  await parser.destroy();

  return Response.json({ name: file.name, text: parsed.text });
}