import { useState, useEffect } from 'react'
import './ProcessingStatus.css'

function ProcessingStatus() {
    const [currentStep, setCurrentStep] = useState(0)

    const steps = [
        { icon: '📥', label: 'Loading document...' },
        { icon: '🔍', label: 'Analyzing layout...' },
        { icon: '📝', label: 'Extracting text...' },
        { icon: '🧠', label: 'AI reasoning...' },
        { icon: '✅', label: 'Validating results...' },
    ]

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStep((prev) => (prev + 1) % steps.length)
        }, 2000)

        return () => clearInterval(interval)
    }, [steps.length])

    return (
        <div className="processing-status">
            <div className="processing-animation">
                <div className="processing-ring">
                    <div className="ring ring-1"></div>
                    <div className="ring ring-2"></div>
                    <div className="ring ring-3"></div>
                </div>
                <span className="processing-icon">{steps[currentStep].icon}</span>
            </div>

            <div className="processing-text">
                <h3>Processing Document</h3>
                <p>{steps[currentStep].label}</p>
            </div>

            <div className="processing-steps">
                {steps.map((step, index) => (
                    <div
                        key={index}
                        className={`step-dot ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                    />
                ))}
            </div>
        </div>
    )
}

export default ProcessingStatus
