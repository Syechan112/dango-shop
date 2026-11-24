# SELLER DASHBOARD — DESIGN SYSTEM & UI SPECIFICATION

**Project:** QR-Based Digital Catalog & Ordering System  
**Document:** `DESIGN.md`  
**Version:** 1.0.0  
**Design Reference:** Uploaded Seller Dashboard Reference Image  
**Primary Framework:** React + TypeScript + Tailwind CSS  
**Design Approach:** Mobile-first, responsive, minimalist commerce dashboard.

---

# 1. DESIGN OBJECTIVE

## 1.1 Vision

Create a modern, clean, and professional seller dashboard inspired by the visual language of the provided dashboard reference.

The reference image is used exclusively as visual inspiration for:
- Layout composition.
- Navigation hierarchy.
- Information density.
- Dashboard arrangement.
- Typography.
- Spacing.
- Visual balance.
- Data visualization.
- Table presentation.
- Component positioning.

Do not reproduce the reference image pixel by pixel.

The final interface must be designed specifically for the QR-Based Digital Catalog & Ordering System.

## 1.2 Design Principles

### Minimalist
Avoid unnecessary decoration, excessive borders, heavy shadows, and visual noise.

### Information First
Important operational information must be immediately visible.

### Consistent
All pages must share the same design language, spacing system, typography, and component behavior.

### Functional
Every visual component must have a real purpose and connect to actual application functionality.

### Mobile First
Design for smartphones first, then progressively enhance the experience for tablets and desktops.

### Professional
The interface should feel like a polished commercial SaaS product rather than a generic admin template.

---

# 2. VISUAL DESIGN LANGUAGE

## 2.1 Overall Appearance

Use a light, neutral interface.

Visual characteristics:

- Very light gray application background.
- White primary content surfaces.
- Neutral gray sidebar.
- Dark charcoal typography.
- Subtle separators.
- Compact statistics.
- Minimalist icons.
- Softly rounded corners.
- Carefully balanced whitespace.

Avoid:
- Large gradient backgrounds.
- Strong decorative colors.
- Excessive floating cards.
- Heavy drop shadows.
- Excessive pill-shaped buttons.
- Oversized typography.
- Unnecessary illustrations.
- Random decorative elements.

## 2.2 Color Palette

Use the following design tokens as initial defaults.

| Token | Color | Usage |
|---|---|---|
| Background | `#F3F4F6` | Main application background |
| Surface | `#FFFFFF` | Main content surfaces |
| Sidebar | `#F7F7F8` | Navigation background |
| Primary | `#171717` | Primary buttons and text |
| Secondary | `#737373` | Secondary text |
| Muted | `#A3A3A3` | Supporting information |
| Border | `#E5E5E5` | Dividers and subtle borders |
| Success | `#16A34A` | Paid and completed |
| Warning | `#D97706` | Pending verification |
| Danger | `#DC2626` | Rejected and cancelled |
| Info | `#2563EB` | Informational states |

Rules:
- Use neutral colors for most of the interface.
- Use semantic colors only when communicating meaningful states.
- Do not use green or red as decorative colors.
- Maintain sufficient contrast.

## 2.3 Typography

Recommended font: Inter.

Typography hierarchy:

| Element | Size | Weight |
|---|---:|---|
| Page heading | 22–26px | 600 |
| Section heading | 15–17px | 600 |
| Card value | 24–30px | 600 |
| Body | 13–14px | 400 |
| Secondary text | 12px | 400 |
| Navigation | 13px | 500 |
| Table content | 12–13px | 400 |

Use consistent typography throughout the application.

Avoid unnecessary oversized headings.

## 2.4 Border Radius

Use restrained rounding.

| Component | Radius |
|---|---|
| Main panels | 12–14px |
| Statistics cards | 10–12px |
| Inputs | 8px |
| Buttons | 7–9px |
| Small badges | 5–6px |
| Modals | 12px |

Do not make every component excessively rounded.

## 2.5 Shadows

Use shadows sparingly.

Default:
- No shadow for ordinary content surfaces.
- Very subtle shadow for dropdowns and popovers.
- Moderate shadow for modal overlays.
- Avoid heavy card shadows.

Use borders and spacing to establish hierarchy.

---

# 3. RESPONSIVE APPLICATION LAYOUT

The dashboard must support three primary layouts.

## 3.1 Desktop Layout

Target viewport:
- 1280px.
- 1366px.
- 1440px.
- 1920px.

Structure:

```text
┌──────────────────────────────────────────────────────────────┐
│                        Browser                               │
├────────────────┬─────────────────────────────────────────────┤
│                │ Header                                      │
│                ├─────────────────────────────────────────────┤
│    Sidebar     │                                             │
│                │ Main Content                                │
│    Navigation  │                                             │
│                │                                             │
│                │                                             │
│                │                                             │
│                │                                             │
└────────────────┴─────────────────────────────────────────────┘
```

Specifications:

- Sidebar width: 220–240px.
- Sidebar remains fixed or sticky.
- Main content occupies remaining width.
- Header height: approximately 64px.
- Main content has consistent horizontal padding.
- Content should not stretch excessively on ultra-wide screens.
- Use a reasonable maximum content width when necessary.

## 3.2 Tablet Layout

Target viewport:
- 768px.
- 820px.
- 1024px.

Behavior:

- Sidebar becomes collapsible.
- Navigation may use an icon-only rail when space permits.
- Main content expands.
- Statistics cards use two columns.
- Charts remain readable.
- Tables may become horizontally scrollable or use compact layouts.

## 3.3 Mobile Layout

Target viewport:
- 360px.
- 375px.
- 390px.
- 430px.

Mobile structure:

```text
┌──────────────────────────┐
│ Header                   │
├──────────────────────────┤
│                          │
│ Page Heading             │
│                          │
│ Statistics               │
│                          │
│ Sales Overview           │
│                          │
│ Recent Orders            │
│                          │
│                          │
├──────────────────────────┤
│ Bottom Navigation        │
└──────────────────────────┘
```

Behavior:

- Sidebar is replaced by mobile navigation.
- Header remains compact.
- Main content uses full available width.
- Statistics use two columns where appropriate.
- Charts resize according to viewport.
- Tables transform into mobile-friendly order cards.
- Primary actions remain accessible.
- No horizontal page overflow.
- Forms must be comfortable to use with one hand.

Mobile navigation should use a bottom navigation bar or an accessible navigation drawer, depending on the number of primary destinations.

Do not attempt to squeeze the desktop sidebar into a narrow screen.

---

# 4. DASHBOARD NAVIGATION

The sidebar must be organized according to actual seller operations.

## 4.1 Navigation Structure

```text
STORE

Main Menu
  Overview
  Orders
  Products
  Categories

Business
  Customers
  Reports

Configuration
  Store Settings
  Payment Settings

Account
  Profile
  Logout
```

Navigation descriptions:

| Menu | Destination | Purpose |
|---|---|---|
| Overview | `/seller/dashboard` | Operational overview |
| Orders | `/seller/orders` | Order management |
| Products | `/seller/products` | Product catalog management |
| Categories | `/seller/categories` | Product categorization |
| Customers | `/seller/customers` | Customer records |
| Reports | `/seller/reports` | Sales analytics |
| Store Settings | `/seller/settings/store` | Store configuration |
| Payment Settings | `/seller/settings/payment` | QRIS configuration |
| Profile | `/seller/profile` | Seller account |

Rules:

- Use Lucide icons.
- Active navigation uses a subtle gray background.
- Icons should have consistent dimensions.
- Labels must be readable.
- Group navigation by operational purpose.
- Show order notification counts when relevant.
- Do not display irrelevant third-party integrations.

## 4.2 Sidebar Appearance

- Light neutral background.
- Store logo and name at the top.
- Small section labels.
- Compact navigation items.
- Active item highlighted.
- Subtle hover states.
- Logout positioned separately at the bottom.

The sidebar should remain visually quiet and not compete with the main content.

---

# 5. HEADER DESIGN

## 5.1 Header Composition

Desktop:

```text
┌──────────────────────────────────────────────────────────────┐
│ Page Context          Date        Notifications    Profile   │
└──────────────────────────────────────────────────────────────┘
```

Elements:

- Current page context or breadcrumb.
- Current date when useful.
- Notification indicator.
- Seller avatar.
- Seller name.
- Profile dropdown.

## 5.2 Header Behavior

- Keep header height compact.
- Use subtle bottom border.
- Do not overcrowd the header.
- Notifications open a dropdown or panel.
- Profile opens account actions.
- Mobile header should prioritize page title and essential actions.

---

# 6. OVERVIEW DASHBOARD

This page is the main reference for the visual direction.

It must provide an at-a-glance understanding of store operations.

## 6.1 Welcome Section

Example:

```text
Good Morning, Sean!

Here's what's happening with your store today.
```

Display:
- Greeting.
- Seller name.
- Short supporting description.
- Optional date context.

The greeting must use authenticated seller information.

Do not hardcode seller names.

## 6.2 Statistics Cards

Use four compact statistics cards on desktop.

Cards:

1. Total Products.
2. Pending Orders.
3. Completed Orders.
4. Total Customers.

Example:

```text
┌──────────────┐ ┌──────────────┐
│ Total        │ │ Pending      │
│ Products     │ │ Orders       │
│              │ │              │
│ 120          │ │ 08           │
└──────────────┘ └──────────────┘
```

Additional cards:

- Completed Orders.
- Total Customers.

Rules:

- Use subtle neutral surfaces.
- Use small icons inside muted icon backgrounds.
- Keep labels concise.
- Display actual database values.
- Avoid decorative charts inside every card.
- Use comparison indicators only when meaningful historical data exists.
- Never invent percentage changes.

Responsive:
- Desktop: four columns.
- Tablet: two columns.
- Mobile: two columns where readable, otherwise one column.

## 6.3 Sales Report

This section should follow the reference image's main analytical composition.

Desktop:

```text
┌──────────────────────────────────────────────────────────────┐
│ Sales Overview                              Period Selector  │
│                                                              │
│ Total Revenue                                                 │
│ Rp12.450.000                                                  │
│                                                              │
│             Sales Chart                                      │
│                                                              │
│ Today | 7 Days | 30 Days | Custom                             │
└──────────────────────────────────────────────────────────────┘
```

Display:

- Total revenue.
- Total paid transactions.
- Sales trend.
- Period selector.
- Chart tooltip.

Period filters:
- Today.
- Last 7 days.
- Last 30 days.
- Custom date range.

Chart requirements:

- Use a clean line or area chart.
- Keep gridlines subtle.
- Use a neutral main series.
- Use green only for meaningful positive comparisons.
- Use clear tooltips.
- Format values in IDR.
- Adapt chart dimensions to screen width.

Important:
Revenue must only include successfully verified payments according to the reporting rules.

Do not count:
- Pending payments.
- Rejected payments.
- Expired orders.
- Cancelled orders.
- Unpaid orders.

Do not show fabricated trends when historical data is unavailable.

For insufficient data, show an appropriate empty state.

## 6.4 Recent Orders

The reference uses a clean transaction table.

Apply the same approach to our order data.

Desktop columns:

| Column | Description |
|---|---|
| Order ID | Unique order number |
| Customer | Customer name |
| Date | Transaction date |
| Items | Number of products |
| Total | Order total |
| Payment | Payment status |
| Status | Order status |
| Action | Open details |

Example:

```text
Recent Orders

┌────────────────────────────────────────────────────────────┐
│ Order ID    Customer   Date       Total     Status          │
├────────────────────────────────────────────────────────────┤
│ ORD-001     Sean       24 Nov     Rp45.000  Paid            │
│ ORD-002     Alex       24 Nov     Rp30.000  Pending         │
│ ORD-003     Mia        23 Nov     Rp75.000  Completed       │
└────────────────────────────────────────────────────────────┘
```

Requirements:

- Use subtle row separators.
- Avoid excessive borders.
- Use consistent row heights.
- Highlight rows on hover.
- Clicking a row opens order details.
- Provide pagination.
- Provide search.
- Provide status filters.
- Sort by newest by default.

Mobile:

Transform the table into compact order cards.

Example:

```text
┌──────────────────────────┐
│ ORD-001          PAID    │
│ Sean                     │
│ 2 products               │
│                          │
│ 24 Nov 2026              │
│ Rp45.000                 │
│ View Details →           │
└──────────────────────────┘
```

Do not force a full desktop table onto a mobile viewport.

## 6.5 Quick Insights

The reference includes a product highlight area.

Adapt it into a useful business insight section.

Suggested content:

- Best-selling product.
- Most ordered category.
- Product with low stock.
- Recent operational insight.

Only display information supported by real database data.

If there is no sufficient data, use a useful empty state rather than fabricated recommendations.

---

# 7. ORDERS PAGE DESIGN

Route: `/seller/orders`

## 7.1 Page Header

```text
Orders

Manage and monitor your customer orders.

[Search Orders]              [Filter]
```

## 7.2 Order Status Tabs

- All.
- Pending Payment.
- Waiting Verification.
- Paid.
- Processing.
- Completed.
- Cancelled.
- Expired.

Use compact tabs or segmented controls.

Avoid oversized pill navigation.

## 7.3 Order List

Desktop:
- Table layout.
- Search input.
- Date filters.
- Status filter.
- Pagination.

Mobile:
- Stacked order cards.
- Clear order ID.
- Customer name.
- Total.
- Status badge.
- Quick detail action.

## 7.4 Order Detail

Display:

- Order number.
- Customer information.
- Order creation time.
- Product items.
- Price breakdown.
- Payment information.
- Order status timeline.

Payment verification section:

```text
Payment Verification

Order: ORD-001

Expected Amount: Rp45.000
Method: QRIS Physical

Payment Status: Waiting Verification

Seller Checklist:
[ ] Transaction found in merchant application
[ ] Amount matches
[ ] Transaction not used previously

[Confirm Payment]
[Reject Payment]
```

The confirmation button must only work after the seller-side checks have been completed.

The backend must independently validate the transaction state.

Do not make checkbox completion equivalent to proof of payment.

---

# 8. PRODUCTS PAGE DESIGN

Route: `/seller/products`

## 8.1 Layout

```text
Products

Manage your store catalog.

[Search Products]       [Category Filter]

[+ Add Product]

Product Listing
```

Desktop:
- Table or compact grid.
- Product thumbnail.
- Product name.
- Category.
- Price.
- Stock.
- Availability.
- Actions.

Mobile:
- Product cards.
- Thumbnail.
- Product information.
- Price.
- Stock.
- Overflow action menu.

## 8.2 Product Form

Fields:

- Product image.
- Product name.
- Description.
- Category.
- Price.
- Stock.
- Availability.

Use a clean form layout.

Provide:
- Validation messages.
- Image preview.
- Upload progress.
- Save feedback.
- Cancel action.

Avoid placing every field inside a separate card.

---

# 9. CATEGORIES PAGE DESIGN

Route: `/seller/categories`

Design:

- Compact category list.
- Category name.
- Number of associated products.
- Active/inactive status.
- Display order.
- Edit action.
- Archive action.

Provide a clear create-category action.

Use simple modal or drawer forms where appropriate.

On mobile, use stacked category rows.

---

# 10. REPORTS PAGE DESIGN

Route: `/seller/reports`

Use the same analytical design language as Overview.

Sections:

1. Revenue Overview.
2. Total Orders.
3. Average Order Value.
4. Best-Selling Products.
5. Sales by Date.
6. Order Status Distribution.

Date filters:
- Today.
- 7 Days.
- 30 Days.
- Custom Range.

Requirements:

- All metrics must come from actual database data.
- Use consistent IDR formatting.
- Provide clear empty states.
- Avoid unnecessary chart complexity.
- Optimize queries for larger transaction histories.

---

# 11. STORE SETTINGS DESIGN

Route: `/seller/settings/store`

Sections:

### Store Information
- Store name.
- Store slug.
- Description.
- Logo.
- Address.
- Contact number.

### Store Availability
- Active/inactive.
- Store availability information.

### Store QR Code
- Generated catalog URL.
- QR preview.
- Download QR image.
- Copy store link.

Keep all settings organized and easy to understand.

---

# 12. PAYMENT SETTINGS DESIGN

Route: `/seller/settings/payment`

Sections:

### Payment Method

QRIS Physical.

### QRIS Configuration

- Upload QRIS image.
- Preview QRIS.
- Replace QRIS.
- Remove QRIS.
- Save changes.

Requirements:

- Validate image MIME type.
- Validate file size.
- Store image in Supabase Storage.
- Do not expose private storage credentials.
- Display a clear preview.

Explain to sellers that physical QRIS payments require manual verification.

---

# 13. COMPONENT SYSTEM

Create reusable UI components.

Suggested components:

```text
components/
  ui/
    Button
    Input
    Select
    Dialog
    Drawer
    Dropdown
    Badge
    Tooltip
    Skeleton
    EmptyState
    ErrorState
    Pagination

  dashboard/
    Sidebar
    MobileNavigation
    DashboardHeader
    PageHeader
    StatCard
    SalesChart
    RecentOrders
    QuickInsights

  orders/
    OrderTable
    OrderCard
    OrderStatusBadge
    PaymentStatusBadge
    OrderDetail
    PaymentVerification

  products/
    ProductTable
    ProductCard
    ProductForm
    ProductImageUpload

  shared/
    SearchInput
    DateRangeFilter
    ConfirmDialog
    NotificationPanel
```

Component requirements:

- Consistent variants.
- Reusable styling.
- Typed props.
- Accessible interaction.
- No duplicated styling logic.
- No unnecessary component abstraction.

Use composition where practical.

---

# 14. INTERACTION AND MOTION

Motion must be subtle and purposeful.

Allowed:
- Short hover transitions.
- Navigation state transitions.
- Dropdown opening and closing.
- Modal transitions.
- Skeleton loading.
- Chart tooltip transitions.

Avoid:
- Large entrance animations.
- Excessive parallax.
- Continuous decorative animation.
- Unnecessary page transitions.

Respect `prefers-reduced-motion`.

---

# 15. DATA INTEGRATION RULES

All dashboard data must use Supabase as its source.

Do not hardcode statistics or orders.

Requirements:

- Fetch metrics from actual records.
- Use pagination.
- Use proper filters.
- Handle loading states.
- Handle query errors.
- Refetch or invalidate queries after mutations.
- Use Realtime for new orders where useful.
- Avoid excessive subscriptions.
- Clean up subscriptions when components unmount.

Never use customer-controlled data for seller dashboard statistics without server-side authorization.

All revenue calculations must follow the payment and order state rules in PRD.md.

---

# 16. EMPTY, LOADING, AND ERROR STATES

Every dashboard page must support these states.

## Empty State

Example:

"No orders yet."

"Your customer orders will appear here."

## Loading State

Use compact skeletons that resemble the final content layout.

## Error State

Example:

"Unable to load orders."

Provide a retry action.

## Permission State

Example:

"You don't have permission to access this page."

Never display an empty white screen when a request fails.

---

# 17. RESPONSIVE ACCEPTANCE CRITERIA

## Desktop

- [ ] Sidebar is visible.
- [ ] Header alignment is consistent.
- [ ] Statistics fit without clipping.
- [ ] Charts remain readable.
- [ ] Tables have proper column widths.
- [ ] Content does not stretch excessively.

## Tablet

- [ ] Navigation is collapsible.
- [ ] Statistics adapt to available width.
- [ ] Tables remain usable.
- [ ] Charts resize correctly.

## Mobile

- [ ] No horizontal page overflow.
- [ ] Sidebar is replaced by mobile navigation.
- [ ] Header is compact.
- [ ] Statistics remain readable.
- [ ] Tables transform into cards where appropriate.
- [ ] Forms are touch-friendly.
- [ ] Buttons have sufficient touch area.
- [ ] Critical actions remain accessible.
- [ ] No text clipping.
- [ ] No overlapping components.

---

# 18. IMPLEMENTATION INSTRUCTIONS FOR AI CODING AGENT

You must treat this document as the design specification for the seller dashboard.

The uploaded reference image is inspiration only.

Do not reproduce its exact content, branding, colors, product cards, or navigation structure.

Adapt the visual language to our actual product requirements.

Before implementation:

1. Inspect the existing repository.
2. Read `PRD.md`.
3. Read this `DESIGN.md`.
4. Inspect the current component architecture.
5. Identify reusable components.
6. Identify existing design tokens.
7. Create a design implementation plan.

During implementation:

- Use React and TypeScript.
- Use Tailwind CSS.
- Use Lucide React icons.
- Use actual Supabase data.
- Follow the existing database schema.
- Follow the existing authorization rules.
- Build responsive layouts from mobile upward.
- Reuse components consistently.
- Maintain visual consistency across all seller pages.

Do not:

- Build only the overview page and leave other pages inconsistent.
- Introduce fake data into production.
- Create buttons without functionality.
- Ignore mobile layouts.
- Use excessive cards.
- Add unrelated dashboard modules.
- Replace existing architecture without justification.
- Introduce a second design system.

Before completion:

1. Verify all dashboard pages.
2. Verify mobile and desktop layouts.
3. Verify all interactions.
4. Verify loading and empty states.
5. Verify data integration.
6. Verify accessibility.
7. Run the production build.
8. Report incomplete functionality honestly.

# 19. FINAL DESIGN DIRECTION

The final seller dashboard should communicate:

**Clarity. Control. Simplicity. Professionalism.**

It should look like a modern commerce management platform.

The uploaded reference image should guide the overall visual composition, but the final product must have its own identity and must be designed around QR-based ordering operations.

The most important rule:

**A beautiful dashboard is not enough. Every element must support a real seller workflow and remain usable across desktop, tablet, and mobile devices.**