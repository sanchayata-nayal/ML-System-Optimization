#!/usr/bin/env python3
"""Stable project entry point to the bundled builder."""
import runpy
from pathlib import Path

if __name__=="__main__":
    script = Path(__file__).resolve().parents[1] / ".agents/skills/teach-mlso/scripts/lessons.py"
    runpy.run_path(str(script),run_name="__main__")

