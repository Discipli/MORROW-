# MORROW — Refinement V6

V6 is a focused continuation of V5. No redesign, brand-system replacement, image replacement, or change to the approved mobile card layout was made.

## Decisions and changes

### Concerns page — five-card desktop composition
- On desktop widths (981px and above), the five concern cards now use a balanced 3 + 2 composition: three cards across the first row, then two wider cards centered on the second row.
- This resolves the isolated fifth-card/empty-space feeling without inventing a sixth category or changing the content.
- On tablet widths (721–980px), the existing two-column rhythm remains, with the fifth card centered at a comfortable maximum width.
- On phones (720px and below), the existing one-column order and spacing remain unchanged because the user approved the mobile version.

### Consultation page
- Changed `01 / YOUR FIRST STEP` to `YOUR FIRST STEP`. It was a standalone eyebrow, not the first item in a numbered multi-step process. Removing `01` avoids implying missing steps 02 and 03. No artificial steps were added.

### Logo navigation / page transition
- Corrected transition destination parsing so the local folder name (for example, `MORROW-02-REFINEMENT-V4`) is never displayed as if it were a page name.
- Clicking the wordmark now displays `RETURN HOME`; internal links display the actual destination section/page name.
- The transition animation, timing, wordmark treatment, and visual identity remain otherwise unchanged.

## Preserved from V5
- All approved visual design, imagery, mobile homepage order, responsive navigation, page transitions, typographic system, blue interactive detail panels, and previous refinements.
- No changes to the five concern topics or their destinations.

## QA
- Static HTML link targets and page titles rechecked.
- JavaScript syntax rechecked.
- CSS changes are breakpoint-scoped; phone layout remains unchanged.
- No real-device iOS/Android, Lighthouse, Core Web Vitals, or WCAG conformance claim is made.
