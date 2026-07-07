# ThinkLens AI

ThinkLens AI is an AI-powered document reader that helps users understand documents faster by generating explanations and simplified summaries directly beside selected text.

> 🚧 **Project Status:** Under Development

---

## Features

- Upload text-based PDF (up to 30 pages) and TXT files
- Extract and display document text
- Generate document topics
- Highlight any text in the document
- AI-powered **Explain** feature
- AI-powered **Simplify** feature
- Floating annotations beside selected text
- Clean and responsive user interface

---

## Tech Stack

- Next.js (App Router)
- JavaScript
- React
- Tailwind CSS
- OpenAI API
- pdf-parse

---

## Project Structure

```
thinklens-ai/
│
├── app/
│   ├── api/
│   │   └── parse/
│   ├── layout.js
│   ├── page.js
│   └── globals.css
│
├── components/
│   └── UploadBox.js
│
├── public/
├── .env.local
├── package.json
└── README.md
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/toru837/THINKLENS_AI.git
```

### 2. Move into the project

```bash
cd THINKLENS_AI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create an environment file

Create a file named:

```
.env.local
```

Add your OpenAI API key:

```env
OPENAI_API_KEY=your_openai_api_key
```

### 5. Start the development server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## Current Progress

- ✅ Project setup
- ✅ File upload (PDF & TXT)
- ✅ PDF text extraction
- ✅ Display extracted document
- 🚧 Topic generation
- 🚧 Text selection
- 🚧 OpenAI integration
- 🚧 Annotation UI
- 🚧 UI polish

---

## Future Improvements

- Search inside documents
- Dark mode
- Support for larger PDFs
- Export annotations
- Multi-document workspace

---

## Screenshots

Coming Soon.

---

## Author

**Uttam Rathore**

- GitHub: https://github.com/toru837
- LinkedIn: https://linkedin.com/in/uttam0111

---

## License

This project is developed for learning, research, and portfolio purposes.
