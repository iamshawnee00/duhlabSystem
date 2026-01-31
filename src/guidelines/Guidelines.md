1. Core Design Philosophy
Vibe: "The Dark Mode Terminal." High-tech, stealth, precision.

Principle: "Data > Chrome." Remove unnecessary borders and decorations. Let the numbers and charts pop against the dark background.

Interaction: Instant and Rigid. No bouncy animations. Charts snap to data points. Tables sort instantly.

2. Layout & Grid System
The dashboard uses a Fixed Sidebar + Fluid Content layout. This is the standard for high-density SaaS tools.

A. The Global Frame
Sidebar (Left): Fixed width 260px. Background: Darkest Blue (#020617).

Why: Keeps navigation always visible.

Top Bar (Header): Height 64px. Background: Transparent (blends into page) or Glassmorphism.

Contains: Breadcrumbs ("Home > Surveys > Golden Qs") and User Profile.

Main Content (Right): Fluid width. Padding 32px on all sides.

Background: Midnight Matte (#0F172A).

B. The Dashboard Grid
Use a 12-Column Grid for the content area.

Gap: 24px (Gives data room to breathe).

Common Card Spans:

Metric Stat: Span 3 (4 cards per row).

Main Chart: Span 8.

Sidebar List: Span 4.

3. Detailed Component Guidelines
A. Cards (The Containers)
Every distinct piece of data lives in a "Card."

Surface: #1E293B (Slate 800).

Border: 1px solid #334155 (Slate 700). Subtle definition.

Radius: 8px (Tighter than the consumer app's 20px).

Header: Title in Outfit, 16px, White. Optional "Export/Menu" icon on right.

Shadow: None by default. Box-shadow appears only on Hover to suggest interactability.

B. Typography & Data
Headings: Outfit. Use for Page Titles (24px) and Card Titles (16px).

Body: Inter. Optimized for UI. Color: #94A3B8 (Silver).

Numbers: Inter (Enable Tabular Figures).

Rule: Numbers in tables must line up vertically (e.g., the decimal points align).

CSS: font-variant-numeric: tabular-nums;

C. Data Tables (The Workhorse)
Header Row: Uppercase, smaller font (11px), spacing 1px. Color: #64748B.

Rows: Height 48px. Border-bottom: 1px solid #334155.

Hover State: When hovering a row, background changes to rgba(59, 130, 246, 0.1) (Very faint blue).

Status Pills: Use small capsules for status (e.g., "Active", "Completed").

Style: Transparent background with colored text and border.

Avoid: Solid filled buttons in tables (too heavy).

4. Visualization Palette (Charts)
Do not use random colors for charts. Use meaning-based assignment.

Series A (Primary Data): Electric Blue (#3B82F6)

Series B (Comparison): Purple (#8B5CF6)

Series C (Tertiary): Cyan (#06B6D4)

The "Duhlab" Moment: Use Yellow (#FACC15) only for highlights, alerts, or the specific "User Selection."

Example: A bar chart of all archetypes is Blue. The bar representing The Tycoon (if selected) turns Yellow.

5. Navigation & IA (Information Architecture)
Structure the sidebar menu in this exact order:

1. INTELLIGENCE (Analytics)

Overview: High-level metrics (DAU, Total Coins, Survey Completion).

Audience: The 16 Archetypes breakdown (Radar charts, heatmaps).

Behaviors: Cross-reference data (e.g., "Mavericks who love Coffee").

2. OPERATIONS (Management)

Surveys: Create/Edit questions (The CMS).

Responses: Raw data feed.

Rewards: Transaction logs & Coin economy management.

3. SYSTEM

Settings: Team access, API Keys.

Billing: Subscription management.

6. Interaction States (Micro-interactions)
Buttons:

Default: Blue Background.

Hover: Lighten 10%. Lift 2px up.

Active (Click): Darken 10%. Scale down 98%.

Loading States:

Do NOT use a spinning wheel for the whole page.

Use "Skeleton Loaders": Grey pulsing boxes that match the shape of the data cards. This makes the dashboard feel faster.