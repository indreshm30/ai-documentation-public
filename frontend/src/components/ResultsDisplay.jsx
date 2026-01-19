import { useState } from 'react'
import './ResultsDisplay.css'

function ResultsDisplay({ result }) {
    const [activeTab, setActiveTab] = useState('text')

    const getConfidenceColor = (level) => {
        const colors = {
            high: 'var(--success)',
            medium: 'var(--warning)',
            low: 'var(--error)',
            very_low: 'var(--error)',
        }
        return colors[level] || 'var(--text-muted)'
    }

    const renderConfidenceScore = (confidence) => {
        if (!confidence) return null

        const percentage = Math.round(confidence.overall * 100)
        const circumference = 2 * Math.PI * 45
        const offset = circumference - (percentage / 100) * circumference

        return (
            <div className="confidence-card">
                <h3>Confidence Score</h3>
                <div className="confidence-circle-container">
                    <svg className="confidence-circle" viewBox="0 0 100 100">
                        <circle
                            className="confidence-bg"
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            strokeWidth="8"
                        />
                        <circle
                            className="confidence-progress"
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            strokeWidth="8"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            style={{ stroke: getConfidenceColor(confidence.level) }}
                        />
                    </svg>
                    <div className="confidence-value">
                        <span className="percentage">{percentage}%</span>
                        <span className="level" style={{ color: getConfidenceColor(confidence.level) }}>
                            {confidence.level?.toUpperCase()}
                        </span>
                    </div>
                </div>

                <div className="confidence-details">
                    <div className="detail-row">
                        <span>OCR</span>
                        <div className="detail-bar">
                            <div
                                className="detail-fill"
                                style={{ width: `${(confidence.ocr_confidence || 0) * 100}%` }}
                            />
                        </div>
                        <span>{Math.round((confidence.ocr_confidence || 0) * 100)}%</span>
                    </div>
                    <div className="detail-row">
                        <span>Validation</span>
                        <div className="detail-bar">
                            <div
                                className="detail-fill"
                                style={{ width: `${(confidence.validation_confidence || 0) * 100}%` }}
                            />
                        </div>
                        <span>{Math.round((confidence.validation_confidence || 0) * 100)}%</span>
                    </div>
                </div>

                {confidence.requires_review && (
                    <div className="review-badge">
                        <span>⚠️</span> Manual Review Recommended
                    </div>
                )}
            </div>
        )
    }

    const renderTextContent = () => (
        <div className="text-content">
            {result.full_text ? (
                <pre>{result.full_text}</pre>
            ) : (
                <p className="no-content">No text extracted</p>
            )}
        </div>
    )

    const renderRegions = () => {
        const regions = result.pages?.[0]?.regions || []

        return (
            <div className="regions-content">
                {regions.length > 0 ? (
                    <div className="regions-grid">
                        {regions.map((region, index) => (
                            <div key={index} className="region-card">
                                <div className="region-header">
                                    <span className="region-type">{region.region_type}</span>
                                    <span className="region-confidence">
                                        {Math.round(region.confidence * 100)}%
                                    </span>
                                </div>
                                <div className="region-bbox">
                                    x: {region.bbox.x}, y: {region.bbox.y} •
                                    {region.bbox.width}×{region.bbox.height}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="no-content">No regions detected</p>
                )}
            </div>
        )
    }

    const renderTables = () => {
        const tables = result.pages?.[0]?.tables || []

        return (
            <div className="tables-content">
                {tables.length > 0 ? (
                    tables.map((table, tableIndex) => (
                        <div key={tableIndex} className="table-container">
                            <h4>Table {tableIndex + 1}</h4>
                            <table>
                                <thead>
                                    <tr>
                                        {table.headers?.map((header, i) => (
                                            <th key={i}>{header}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {table.rows?.slice(1).map((row, rowIndex) => (
                                        <tr key={rowIndex}>
                                            {row.map((cell, cellIndex) => (
                                                <td key={cellIndex}>{cell}</td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ))
                ) : (
                    <p className="no-content">No tables detected</p>
                )}
            </div>
        )
    }

    const renderMetadata = () => (
        <div className="metadata-content">
            <div className="metadata-grid">
                {Object.entries(result.metadata || {}).map(([key, value]) => (
                    <div key={key} className="metadata-item">
                        <span className="metadata-key">{key}</span>
                        <span className="metadata-value">
                            {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                        </span>
                    </div>
                ))}
                <div className="metadata-item">
                    <span className="metadata-key">Processing Time</span>
                    <span className="metadata-value">{result.processing_time_ms}ms</span>
                </div>
                <div className="metadata-item">
                    <span className="metadata-key">Status</span>
                    <span className="metadata-value status-badge">{result.status}</span>
                </div>
            </div>
        </div>
    )

    const tabs = [
        { id: 'text', label: '📝 Text', render: renderTextContent },
        { id: 'regions', label: '📦 Regions', render: renderRegions },
        { id: 'tables', label: '📊 Tables', render: renderTables },
        { id: 'metadata', label: '📋 Metadata', render: renderMetadata },
    ]

    const pageConfidence = result.pages?.[0]?.confidence

    return (
        <div className="results-display">
            <div className="results-grid">
                <div className="results-main">
                    <div className="tabs">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="tab-content">
                        {tabs.find((t) => t.id === activeTab)?.render()}
                    </div>
                </div>

                <div className="results-sidebar">
                    {renderConfidenceScore(pageConfidence)}

                    {result.validation_issues?.length > 0 && (
                        <div className="issues-card">
                            <h3>⚠️ Validation Issues</h3>
                            <ul>
                                {result.validation_issues.map((issue, index) => (
                                    <li key={index}>
                                        <span className="issue-type">{issue.type}</span>
                                        <span className="issue-desc">{issue.description}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ResultsDisplay
