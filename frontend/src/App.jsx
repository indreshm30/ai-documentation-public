import { useState, useCallback } from 'react'
import './App.css'
import DropZone from './components/DropZone'
import ProcessingStatus from './components/ProcessingStatus'
import ResultsDisplay from './components/ResultsDisplay'

function App() {
  const [file, setFile] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleFileDrop = useCallback((selectedFile) => {
    setFile(selectedFile)
    setResult(null)
    setError(null)
  }, [])

  const handleProcess = async () => {
    if (!file) return

    setProcessing(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('http://localhost:8000/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`Processing failed: ${response.statusText}`)
      }

      const data = await response.json()

      if (data.success) {
        setResult(data.data)
      } else {
        setError(data.error || 'Processing failed')
      }
    } catch (err) {
      setError(err.message || 'Failed to process document')
    } finally {
      setProcessing(false)
    }
  }

  const handleReset = () => {
    setFile(null)
    setResult(null)
    setError(null)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">📄</span>
            <h1>Document Intelligence</h1>
          </div>
          <p className="tagline">AI-Powered Document Understanding</p>
        </div>
      </header>

      <main className="main">
        {!result ? (
          <div className="upload-section">
            <DropZone onFileDrop={handleFileDrop} currentFile={file} />

            {file && !processing && (
              <div className="action-buttons">
                <button className="btn btn-primary" onClick={handleProcess}>
                  <span className="btn-icon">🚀</span>
                  Process Document
                </button>
                <button className="btn btn-secondary" onClick={handleReset}>
                  <span className="btn-icon">✕</span>
                  Clear
                </button>
              </div>
            )}

            {processing && <ProcessingStatus />}

            {error && (
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                {error}
              </div>
            )}
          </div>
        ) : (
          <div className="results-section">
            <div className="results-header">
              <h2>Processing Complete</h2>
              <button className="btn btn-secondary" onClick={handleReset}>
                <span className="btn-icon">←</span>
                Process Another
              </button>
            </div>
            <ResultsDisplay result={result} />
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Multi-Modal Document Intelligence System • Powered by AI</p>
      </footer>
    </div>
  )
}

export default App
