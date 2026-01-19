"""
Pipeline Orchestrator Module (DEMO/EDUCATIONAL VERSION)

This is a STUBBED version for educational purposes.
Returns mock data instead of actual processing.
"""

from dataclasses import dataclass, field
from pathlib import Path
from typing import Union, Optional, Any
import logging
import time
import random

logger = logging.getLogger(__name__)


@dataclass
class PipelineResult:
    """Complete pipeline processing result."""
    success: bool
    pages: list[dict] = field(default_factory=list)
    full_text: str = ""
    metadata: dict = field(default_factory=dict)
    validation_issues: list[dict] = field(default_factory=list)
    total_time_ms: int = 0


class PipelineOrchestrator:
    """
    DEMO/EDUCATIONAL VERSION
    
    This orchestrator returns mock data for demonstration purposes.
    Real implementation would integrate actual OCR and AI processing.
    """
    
    # Demo text samples
    DEMO_TEXTS = [
        "This is a DEMO response.\n\nThe actual implementation would:\n- Load the document\n- Detect layout regions\n- Extract text via OCR\n- Validate with AI reasoning",
        "DEMO MODE ACTIVE\n\nDocument processing is stubbed.\nSee README for implementation guide.",
        "Educational Demo\n\nThis showcases the system architecture.\nCore logic intentionally omitted for safety.",
    ]
    
    def __init__(self, settings=None, **kwargs):
        """Initialize demo orchestrator."""
        self.settings = settings
        logger.info("DEMO MODE: Pipeline orchestrator initialized (stubbed)")
    
    def process(self, source: Union[str, Path, bytes]) -> dict:
        """
        DEMO: Return mock processing result.
        
        Real implementation would:
        1. Ingest document
        2. Detect layout
        3. Extract text via OCR
        4. Run AI reasoning
        5. Validate results
        """
        start_time = time.time()
        
        # Simulate processing delay
        time.sleep(0.5)
        
        # Generate demo response
        demo_text = random.choice(self.DEMO_TEXTS)
        confidence = round(random.uniform(0.7, 0.95), 2)
        
        result = {
            "success": True,
            "pages": [{
                "page_number": 1,
                "text": demo_text,
                "text_blocks": [],
                "regions": [
                    {
                        "region_id": 1,
                        "region_type": "text",
                        "bbox": {"x": 50, "y": 50, "width": 400, "height": 200},
                        "confidence": confidence,
                    }
                ],
                "tables": [],
                "confidence": {
                    "overall": confidence,
                    "level": "high" if confidence > 0.8 else "medium",
                    "ocr": confidence,
                    "validation": 1.0,
                    "requires_review": False,
                    "flags": ["demo_mode"],
                },
                "validation_issues": [],
            }],
            "full_text": demo_text,
            "metadata": {
                "page_count": 1,
                "source_type": "demo",
                "processing_stages": ["demo_ingestion", "demo_ocr", "demo_validation"],
                "demo_mode": True,
            },
            "validation_issues": [],
            "processing_time_ms": int((time.time() - start_time) * 1000),
        }
        
        logger.info(f"DEMO: Returned mock result in {result['processing_time_ms']}ms")
        return result
