# Document Intelligence System (Educational Demo)

> ⚠️ **This is an educational/demo version** - Core logic is stubbed for learning purposes.

A showcase of multi-modal document processing architecture combining Computer Vision, OCR, and AI reasoning.

## 🎯 Purpose

This repository demonstrates the **architecture and design patterns** for building document intelligence systems. It's intended for:

- 📚 **Learning** - Study the system design and code organization
- 🎨 **UI Reference** - See a modern React frontend implementation
- 🏗️ **Architecture** - Understand modular pipeline design

## ⚠️ Important Notice

**This version is intentionally non-functional:**
- Core processing logic is replaced with demo stubs
- No actual OCR or AI processing occurs
- Returns mock/demo data for educational purposes
- Cannot be used to process real documents

For a production implementation, you would need to:
1. Implement actual OCR integration (Tesseract, Cloud Vision, etc.)
2. Add real AI/LLM processing (Gemini, OpenAI, etc.)
3. Build proper validation and error handling

## 🏛️ Architecture

```
Document → Ingestion → Vision → OCR → Reasoning → Validation → Output
              ↓           ↓       ↓        ↓           ↓
          [STUB]      [STUB]  [STUB]   [STUB]      [STUB]
```

## 📁 Project Structure

```
docint/
├── config/          # Configuration management
├── src/
│   ├── ingestion/   # Document loading (STUBBED)
│   ├── vision/      # Layout detection (STUBBED)
│   ├── extraction/  # OCR (STUBBED)
│   ├── reasoning/   # AI processing (STUBBED)
│   ├── validation/  # Validation (STUBBED)
│   ├── api/         # FastAPI endpoints
│   └── pipeline/    # Orchestration
├── frontend/        # React UI (fully functional)
└── tests/           # Test examples
```

## 🚀 Running the Demo

```bash
# Backend (returns demo data)
pip install -e .
python main.py --server

# Frontend
cd frontend
npm install
npm run dev
```

## 📖 Learning Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Tesseract OCR](https://github.com/tesseract-ocr/tesseract)
- [pdf2image](https://github.com/Belval/pdf2image)
- [React](https://react.dev/)

## 📝 License

MIT License - For educational purposes only.
