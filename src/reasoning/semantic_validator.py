"""
Semantic Validator Module (DEMO/EDUCATIONAL VERSION)

Stubbed - no actual AI validation.
"""

from dataclasses import dataclass, field
import logging

logger = logging.getLogger(__name__)


@dataclass
class ValidationResult:
    """Validation result (DEMO)."""
    is_valid: bool = True
    overall_confidence: float = 0.9
    issues: list = field(default_factory=list)
    raw_response: str = "DEMO: Validation stubbed"


class SemanticValidator:
    """DEMO: Returns mock validation results."""
    
    def __init__(self, **kwargs):
        logger.info("DEMO: Semantic Validator initialized (stubbed)")
    
    def validate_extraction(self, text: str, image=None) -> ValidationResult:
        logger.info("DEMO: Returning mock validation")
        return ValidationResult(is_valid=True, overall_confidence=0.95)
