# Product Requirements Document (PRD)
## AI-Powered Newsletter Builder App

---

## 1. Product Overview

**Product Name (working):** AI Newsletter Builder  

**Purpose:**  
Enable users to quickly generate **production-ready newsletter templates** using AI, optimized for **email client compatibility**, **brand consistency**, and **easy customization**.

The app focuses on **template generation**, not campaign management or sending.

---

## 2. Goals & Success Criteria

**Primary Goals**
- Generate clean, responsive newsletter templates
- Output MJML-first (with optional compiled HTML)
- Enforce email-safe best practices (Outlook, Gmail, Apple Mail)
- Allow brand-driven customization without breaking layouts

**Success Metrics**
- Templates render correctly in major email clients
- Minimal manual cleanup required
- Reusable templates across campaigns
- Consistent spacing, typography, and structure

---

## 3. Target Users

- Marketing teams
- Agencies
- Product teams
- Designers without deep email HTML knowledge
- Developers who want reliable MJML output fast

---

## 4. Core Use Cases

1. Generate a newsletter template from a short prompt  
2. Generate templates based on newsletter type  
3. Apply brand styles (colors, fonts, spacing)  
4. Export templates as MJML  
5. Optionally export compiled HTML  
6. Regenerate or iterate sections without rewriting everything  

---

## 5. Supported Newsletter Types

The system must support generating templates for:
- Weekly / Monthly newsletter
- Product update
- Announcement
- Promotional / marketing email
- Content digest
- Event invitation
- Transactional-style informational email

Each type should include:
- Logical section order
- Appropriate CTA placement
- Email-safe layout patterns

---

## 6. Functional Requirements

### 6.1 Template Generation

The app must:
- Generate section-based layouts
- Use email-safe components only
- Avoid unsupported CSS (no flexbox, grid, position fixed, etc.)

**Standard Sections**
- Header (logo + optional navigation)
- Hero section
- Text / content blocks
- Image blocks
- CTA buttons
- Divider sections
- Footer (legal, unsubscribe placeholder)

---

### 6.2 MJML Output Rules (Hard Constraints)

All generated templates must:
- Use MJML syntax
- Use only supported MJML components:
  - mj-section
  - mj-column
  - mj-text
  - mj-image
  - mj-button
  - mj-divider
  - mj-spacer
- Avoid custom CSS unless strictly necessary
- Inline styles only via MJML attributes
- No JavaScript
- No external fonts unless explicitly requested

---

### 6.3 Brand Customization

User inputs:
- Primary color
- Secondary color
- Font family (email-safe default)
- Button style (rounded / square)
- Spacing density (compact / normal / spacious)

The AI must:
- Apply styles consistently
- Never break email compatibility
- Keep defaults safe if brand values are missing

---

## 7. Input Interface (Prompt Contract)

The system should accept structured or natural language input such as:

```text
Newsletter type: Weekly digest
Brand tone: Professional, friendly
Primary color: #0055FF
CTA goal: Read more
Audience: Existing customers
Content length: Medium
```

Or freeform:
> “Create a clean weekly newsletter for a SaaS company announcing new features and blog posts.”

---

## 8. Output Requirements

### 8.1 Primary Output
- Valid MJML template
- Fully structured and commented
- Ready to compile with mjml

### 8.2 Optional Outputs
- Compiled HTML
- Section-only snippets
- Multiple layout variants

---

## 9. Editing & Iteration

The system must support:
- Regenerating a single section (e.g. hero only)
- Adjusting tone without changing structure
- Swapping newsletter type while keeping brand styles

---

## 10. Non-Goals (Explicitly Out of Scope)

- Email sending
- Subscriber management
- Analytics
- A/B testing
- ESP integrations (Mailchimp, HubSpot, etc.)

---

## 11. Quality & Guardrails

The AI must:
- Prefer simplicity over creativity
- Avoid risky layouts
- Avoid unsupported CSS
- Favor proven email patterns
- Comment MJML sections for clarity
- Never output broken or partial MJML

---

## 12. Example Output Expectation

```mjml
<mjml>
  <mj-body>
    <mj-section>
      <mj-column>
        <mj-text font-size="20px" font-weight="bold">
          Weekly Update
        </mj-text>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>
```

---

## 13. Future Enhancements (Not Required Now)

- Saved templates
- Design tokens
- Multi-brand switching
- Localization
- ESP-specific presets

---

## 14. Live Preview Functionality

### 14.1 Purpose

Provide users with an instant visual preview of the generated newsletter to:
- Validate layout, spacing, and hierarchy
- Catch email-client issues early
- Iterate faster without exporting or compiling manually

The preview must reflect real email rendering constraints, not a web-like view.

---

### 14.2 Functional Requirements

The app must include a Live Preview Panel that:
- Updates automatically on generation, regeneration, or style changes
- Renders compiled MJML → HTML output
- Requires no manual refresh

---

### 14.3 Preview Rendering Modes

- Desktop Email View (600px fixed width)
- Mobile Email View (~375px width)
- Optional raw HTML view (read-only)

---

### 14.4 MJML Compilation Rules for Preview

- Compile MJML to HTML internally
- Use inline styles only
- Reflect true MJML output behavior
- No browser-only enhancements

---

### 14.5 Client Simulation Constraints

- No JavaScript execution
- No hover states or animations
- Limited font rendering
- No flexbox or grid behavior

---

### 14.6 Interaction Capabilities

- Toggle desktop / mobile views
- Highlight sections on hover
- Select section to regenerate or edit

Preview is read-only in phase 1.

---

### 14.7 Error Handling & Feedback

- Show clear compilation errors
- Keep last valid preview rendered
- Never show a blank preview without explanation

---

### 14.8 Performance Requirements

- Preview update latency under 500ms
- Debounced updates during rapid changes
- Avoid full recompilation when possible

---

### 14.9 Non-Goals for Live Preview

- Pixel-perfect ESP simulation
- Inbox previews
- Spam or deliverability checks

---

### 14.10 Acceptance Criteria

Live Preview is complete when:
- Templates render correctly
- Desktop and mobile layouts are accurate
- Errors are clearly communicated
- Iteration feels instant and reliable

---
