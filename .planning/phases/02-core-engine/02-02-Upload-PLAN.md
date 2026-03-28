---
wave: 2
depends_on: ["02-01-Database-PLAN.md"]
files_modified: ["frontend/src/components/UploadDragDrop.tsx", "frontend/src/app/dashboard/page.tsx"]
autonomous: true
requirements_addressed: ["INV-01", "UI-03"]
---

<objective>
Develop the Frontend Drag-and-Drop Invoice Upload Component and integrate it into a new Dashboard layout.
</objective>

<tasks>
<task>
<read_first>Desktop/SME-Invoice-Platform/frontend/src/app/layout.tsx</read_first>
<action>Create frontend/src/components/UploadDragDrop.tsx featuring a glassmorphism area for PDF/Image drops.</action>
<acceptance_criteria>frontend/src/components/UploadDragDrop.tsx exists and contains an input type=file.</acceptance_criteria>
</task>
<task>
<read_first>Desktop/SME-Invoice-Platform/frontend/src/components/UploadDragDrop.tsx</read_first>
<action>Create frontend/src/app/dashboard/page.tsx that imports UploadDragDrop and displays pending invoices.</action>
<acceptance_criteria>frontend/src/app/dashboard/page.tsx exists and renders the UploadDragDrop component.</acceptance_criteria>
</task>
</tasks>
