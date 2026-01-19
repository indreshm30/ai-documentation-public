import { useCallback, useState } from 'react'
import './DropZone.css'

function DropZone({ onFileDrop, currentFile }) {
    const [isDragging, setIsDragging] = useState(false)

    const handleDragOver = useCallback((e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(true)
    }, [])

    const handleDragLeave = useCallback((e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)
    }, [])

    const handleDrop = useCallback((e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)

        const files = e.dataTransfer.files
        if (files.length > 0) {
            onFileDrop(files[0])
        }
    }, [onFileDrop])

    const handleFileSelect = useCallback((e) => {
        const files = e.target.files
        if (files.length > 0) {
            onFileDrop(files[0])
        }
    }, [onFileDrop])

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B'
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    }

    const getFileIcon = (filename) => {
        const ext = filename.split('.').pop().toLowerCase()
        const icons = {
            pdf: '📕',
            jpg: '🖼️',
            jpeg: '🖼️',
            png: '🖼️',
            tiff: '🖼️',
            tif: '🖼️',
        }
        return icons[ext] || '📄'
    }

    return (
        <div
            className={`dropzone ${isDragging ? 'dragging' : ''} ${currentFile ? 'has-file' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            {currentFile ? (
                <div className="file-preview">
                    <span className="file-icon">{getFileIcon(currentFile.name)}</span>
                    <div className="file-info">
                        <span className="file-name">{currentFile.name}</span>
                        <span className="file-size">{formatFileSize(currentFile.size)}</span>
                    </div>
                    <div className="file-badge">Ready to process</div>
                </div>
            ) : (
                <div className="dropzone-content">
                    <div className="dropzone-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                    </div>
                    <p className="dropzone-text">
                        <span className="highlight">Drag & drop</span> your document here
                    </p>
                    <p className="dropzone-subtext">or</p>
                    <label className="browse-btn">
                        Browse Files
                        <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,.tiff,.tif"
                            onChange={handleFileSelect}
                            hidden
                        />
                    </label>
                    <p className="supported-formats">
                        Supports: PDF, JPG, PNG, TIFF
                    </p>
                </div>
            )}
        </div>
    )
}

export default DropZone
