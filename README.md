# cv-builder

This project is part of the react course of The Odin Project curriculum.

Design: https://www.figma.com/design/s7QDmutzbL6doEaHIf5sar/Untitled?node-id=0-1&t=VB5oQcT3s5DBpuZD-1

## Features
- Add & Edit Info 
  - Real-time split-screen preview.
  - LocalStorage. 
- Download (PDF & Word)
  - PDF: Clean, selectable-text PDF generation (via headless browser/HTML-to-PDF, not flattened images).
  - Word (.docx): Programmatic generation using clean XML/styles (e.g., docx library) so formatting holds up in MS Word and Google Docs.
- Templates
  - 3–4 distinct, single-column templates (e.g., Classic/Executive, Modern Minimal, Tech/Clean).
  - Accent color picker (4–5 curated professional colors).
- ATS Compatibility
  - Enforce ATS-safe architecture by default: standard section headings, selectable text, no tables/text boxes for layout, and standard web-safe fonts.
  - A visible "ATS-Friendly" badge explaining why the template passes parsers.
- Docs & Tips
  - Contextual inline tips: Static, high-impact micro-copy inside the editor (e.g., "Start bullets with strong action verbs" + 3 examples per role type).
  - A lightweight, searchable Action Verb & Metric Cheat Sheet drawer.
- Resume Score
  - Rule-based deterministic checklist (0–100 score):
    - Contact info complete (+15)
    - Summary length within 40–70 words (+15)
    - Experience bullets contain numbers/metrics (+25)
    - Action verbs used (+20)
    - Optimal total word count, e.g., 350–700 words (+25)

## UI hierarchy: 
- App
  - Header
    - Logo
    - FileOptions
  - Navigation
    - NavigationHeader 
    - ResumeSectionItem
  - ResumeEditor 
    - ActiveSectionDetails
    - ActiveSectionForm
  - LivePreview 
    - ResumePreview
