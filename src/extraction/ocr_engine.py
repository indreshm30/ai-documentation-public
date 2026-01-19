"""
OCR Engine Module (DEMO/EDUCATIONAL VERSION)

This is a STUBBED version - no actual OCR processing.
"""

from dataclasses import dataclass, field
from typing import Optional
import logging

logger = logging.getLogger(__name__)


@dataclass
class OCRWord:
    """Single word from OCR."""
    text: str = "DEMO"
    x: int = 0
    y: int = 0
    width: int = 50
    height: int = 20
    confidence: float = 0.9


@dataclass
class OCRResult:
    """OCR extraction result (DEMO)."""
    text: str = "DEMO: OCR is stubbed in this educational version."
    words: list[OCRWord] = field(default_factory=list)
    blocks: list = field(default_factory=list)
    
    @property
    def average_confidence(self) -> float:
        return 0.85  # Demo value


class OCREngine:
    """
    DEMO/EDUCATIONAL VERSION
    
    Real implementation would integrate Tesseract or cloud OCR.
    This version returns placeholder data.
    """
    
    def __init__(self, **kwargs):
        logger.info("DEMO: OCR Engine initialized (stubbed - no actual OCR)")
    
    def extract(self, image) -> OCRResult:
        """Return demo OCR result."""
        logger.info("DEMO: Returning mock OCR result")
        return OCRResult(
            text="[DEMO] This is placeholder text.\n\nReal OCR would extract actual content.",
            words=[OCRWord(text="DEMO"), OCRWord(text="MODE")],
        )
