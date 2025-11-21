# Library Management System - Design Guidelines

## Design Approach: Functional Design System

**Selected System**: Modern Dashboard Pattern inspired by Linear, Notion, and Stripe's admin interfaces
**Rationale**: As a data-heavy management system prioritizing efficiency and clarity, we'll use clean, functional patterns with strategic modern touches for visual appeal.

**Core Principles**:
- Information hierarchy through typography and spacing, not color
- Dashboard-centric layout with clear navigation
- Data tables and cards as primary content containers
- Strategic use of space to prevent overwhelming density

---

## Typography System

**Font Stack**: 
- Primary: Inter (via Google Fonts) - Clean, highly legible for data
- Monospace: JetBrains Mono - For student IDs, transaction codes

**Hierarchy**:
- Page Titles: text-4xl font-bold tracking-tight
- Section Headers: text-2xl font-semibold
- Card Titles: text-lg font-semibold
- Body Text: text-base font-normal
- Labels/Meta: text-sm font-medium
- Data Tables: text-sm font-normal
- Captions: text-xs

---

## Layout & Spacing System

**Tailwind Spacing Units**: 2, 4, 6, 8, 12, 16, 24
- Tight spacing: p-2, gap-2 (form elements, table cells)
- Standard spacing: p-4, gap-4 (cards, sections)
- Generous spacing: p-8, py-12 (page containers, major sections)

**Page Structure**:
- Fixed sidebar navigation: w-64 with main navigation links
- Main content area: Fluid width with max-w-7xl container
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Data tables: Full width within container

---

## Component Library

### Navigation
- **Sidebar**: Fixed left navigation with logo, main menu items, user profile at bottom
- **Top Bar**: Page title, breadcrumbs, action buttons (+ Add Student, etc.)

### Dashboard Components
- **Stat Cards**: Compact cards showing key metrics (Total Students, Active Subscriptions, Outstanding Fees)
  - Large number display with label
  - Small trend indicator
  - Consistent height: h-32
- **Quick Action Cards**: Prominent CTAs for common tasks
- **Recent Activity Feed**: Timeline-style list of latest actions

### Data Display
- **Student Table**: Striped rows, sortable columns, quick action buttons per row
  - Columns: Student ID, Name, Email, Subscription Status, Fee Status, Actions
  - Hover states on rows
  - Sticky header on scroll
- **Detail Cards**: For individual student/book profiles with tabbed sections
- **Payment History Table**: Transaction records with status badges

### Forms
- **Input Fields**: Consistent height h-10, rounded-md borders
- **Labels**: Block display with mb-2 spacing
- **Field Groups**: Space-y-4 for vertical stacking
- **Multi-Column Forms**: grid-cols-2 gap-6 for desktop efficiency

### Subscription Components
- **Pricing Cards**: Three-tier layout (Basic, Premium, Annual)
  - Vertical cards with plan name, price, features list, CTA button
  - "Most Popular" badge on recommended tier
  - Grid: grid-cols-1 md:grid-cols-3 gap-6
- **Subscription Status Badge**: Small, rounded indicators (Active/Pending/Expired)

### Notifications
- **Fee Reminder Banner**: Dismissible alert at page top for overdue fees
- **Toast Notifications**: Bottom-right corner for action confirmations

### Modals & Overlays
- **Add/Edit Student Modal**: Centered overlay with form, max-w-2xl
- **Payment Processing Modal**: For Stripe checkout flow
- **Confirmation Dialogs**: Small centered modals for destructive actions

---

## Page Layouts

### Landing/Marketing Page (Public)
**Hero Section**: 
- Split layout: 60/40 text/visual
- Left: H1 headline, subheading, dual CTA buttons (Start Free Trial + View Demo)
- Right: Dashboard screenshot or illustration of the system interface
- Height: min-h-screen with proper vertical centering

**Features Section**: 
- Three-column grid showcasing: Student Management, Fee Tracking, Automated Reminders
- Each feature: Icon (Heroicons), heading, 2-3 line description

**Pricing Section**:
- Three subscription tiers displayed as cards
- Monthly/Annual toggle switch above cards

**Trust Section**:
- Statistics bar: "X+ Students Managed", "Y+ Libraries", "Z% On-time Payments"

**Footer**: 
- Multi-column: Product links, Resources, Company, Contact
- Newsletter signup form
- Social media icons

### Admin Dashboard (Authenticated)
**Layout**: Sidebar + Main content area
- Top: Quick stats in 4-column grid
- Middle: Two-column split (Recent Students list + Upcoming Fee Reminders)
- Charts: Subscription growth, Payment trends

### Student Management
- Search/filter bar at top
- Full-width data table
- Pagination controls at bottom

### Individual Student Profile
- Header card with student photo, name, ID, contact info
- Tabbed interface: Details, Subscription, Fee History, Books Borrowed
- Action buttons: Edit Profile, Send Reminder, Process Payment

---

## Icons
**Library**: Heroicons (outline for navigation, solid for actions)
- Navigation: BookOpenIcon, UsersIcon, CreditCardIcon, BellIcon
- Actions: PlusIcon, PencilIcon, TrashIcon, CheckIcon

---

## Images

**Hero Image**: Dashboard preview screenshot showing the admin interface with data tables and charts - positioned on right side of hero split layout, should show the actual UI to build credibility

**Feature Section Icons**: Use Heroicons instead of custom illustrations for consistency

**Student Profiles**: Placeholder circular avatars (use UI Avatars API or similar) with initials fallback

No additional imagery needed - this is a functional dashboard application where clarity trumps decoration.

---

## Animations
Minimal and purposeful only:
- Smooth page transitions (fade in)
- Hover states on interactive elements (scale: 102%)
- Modal enter/exit (fade + scale)
- NO scroll-triggered animations or excessive micro-interactions