"""
Configuration Settings (DEMO/EDUCATIONAL VERSION)

Shows structure only - no real secrets or paths.
"""

from functools import lru_cache
from pathlib import Path
from typing import Optional
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Demo settings - all values are placeholders."""
    
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )
    
    # Demo API key (not real)
    gemini_api_key: str = Field(
        default="DEMO_KEY_NOT_FUNCTIONAL",
        description="Would contain real API key in production",
    )
    
    # Optional paths (not validated in demo)
    tesseract_path: Optional[str] = None
    poppler_path: Optional[str] = None
    ocr_language: str = "eng"
    
    # Processing settings
    max_image_size: int = 4096
    confidence_threshold: float = 0.7
    batch_size: int = 10
    
    # API settings
    api_host: str = "0.0.0.0"
    api_port: int = 8000
    debug_mode: bool = True
    
    # Output
    output_dir: Path = Path("./output")
    
    def get_tesseract_cmd(self) -> Optional[str]:
        return None  # Demo - not functional
    
    def get_poppler_path(self) -> Optional[str]:
        return None  # Demo - not functional


@lru_cache()
def get_settings() -> Settings:
    return Settings()
