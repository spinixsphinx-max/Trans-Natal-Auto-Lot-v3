# Trans Natal Autolot — Website Proposal & Architecture Specification

> [!NOTE]
> **Business:** Trans Natal Autolot  
> **Location:** 60 Chief Albert Luthuli Street, KwaDukuza Central, Stanger, KwaZulu-Natal, South Africa  
> **Contact Numbers:** 083 233 5420 / 081 7444 583  
> **Email:** dezini04@gmail.com  
> **Live Local Preview Server:** `http://localhost:8080/`

---

## 1. Project Overview & Client Alignment

This project delivers a custom-crafted, production-ready website proposal for **Trans Natal Autolot**, a reputable automotive supplier in **KwaDukuza Central (Stanger), KwaZulu-Natal**.

The website is engineered specifically as a high-trust digital showroom:
- Allows prospective customers and commercial fleet operators to **view** the business, its offerings, and physical location.
- Presents the **7 core automotive categories** with feature highlights and compatibility indicators.
- Employs a direct, frictionless contact system (dual-line WhatsApp routing, click-to-call, email, and directions) rather than an unnecessary checkout/ecommerce pipeline.
- Adheres strictly to verified business data without inventing prices, stock levels, historical claims, or false testimonials.

---

## 2. Information Architecture & Site Hierarchy

```mermaid
flowchart TD
    A["Trans Natal Autolot Website"] --> B["Header & Live Business Status"]
    A --> C["Hero: Quality Automotive Solutions"]
    A --> D["About Us: KwaDukuza & KZN Automotive Specialist"]
    A --> E["Product Showroom: 7 Core Categories"]
    A --> F["Visual Automotive Gallery"]
    A --> G["Interactive Vehicle Fitment Enquiry Builder"]
    A --> H["Brand Identity System & Logo Variations"]
    A --> I["FAQs: Purchasing, Fitments & Visiting"]
    A --> J["Contact, Location & Operating Hours"]
    A --> K["Footer & Floating Speed-Dial"]

    E --> E1["Bakkie Canopies"]
    E --> E2["Tailgates"]
    E --> E3["Loading Bins"]
    E --> E4["Flatdecks"]
    E --> E5["Dropside Bodies"]
    E --> E6["Truck Body Components"]
    E --> E7["Automotive Accessories"]
    E --> EModal["Product Detail Modal with Fitment Specs"]

    J --> J1["Line 1: 083 233 5420 (Call / WhatsApp)"]
    J --> J2["Line 2: 081 7444 583 (Call / WhatsApp)"]
    J --> J3["Official Email: dezini04@gmail.com"]
    J --> J4["Physical Address & Google Maps Embed"]
    J --> J5["Mon-Fri 08:30-17:00 (Lunch 13:00-14:00)"]
    J --> J6["Weekend Hours: Strictly Unconfirmed Pending Note"]
```

---

## 3. Brand Identity & Visual Language

### Palette
| Element | Hex Code | Purpose |
| :--- | :--- | :--- |
| **Obsidian Base** | `#090B0E` | Main website background; deep, glare-free automotive backdrop |
| **Gunmetal Surface** | `#11151F` | Elevated product cards, modals, and input fields |
| **Metallic Titanium** | `#94A3B8` / `#CBD5E1` | Brushed metallic accents, divider lines, and subtle chrome highlights |
| **Performance Crimson** | `#E11D48` | Strategic focal point: badges, speed lines, active state rings, and primary CTAs |
| **Signal Emerald** | `#10B981` | WhatsApp contact triggers and live "Open Now" status badge |

### Typography
- **Headings:** `Barlow Condensed` & `Montserrat` — strong, bold industrial weights (700–900) inspired by high-performance automotive badges and commercial vehicle badging.
- **Body:** `Inter` — modern, crisp, and readable across all viewport sizes.

### Bespoke Logo System
The logo is an SVG vector emblem comprising:
1. **Outer Hexagonal Shield Frame:** Precision-beveled metallic silver rim symbolizing structural strength and load-bearing durability.
2. **Aerodynamic Wing Blades:** Dual titanium airflow louvres symbolizing motion, transport, and commercial momentum.
3. **Crimson Keystone Core:** Stylized diamond and highway perspective line anchoring the monogram.
4. **Typography Lockup:** Chiseled `TRANS NATAL` uppercase heading with wide-tracked `AUTOLOT` crimson subline.
5. **Theme Versatility:** Renders cleanly across dark website themes and light stationery/invoice documents (inspectable via the interactive switcher on the site).

---

## 4. Technical Implementation & Directory Layout

The application has been deployed to the workspace directory:  
[trans-natal-autolot](file:///C:/Users/oams/.gemini/antigravity/scratch/trans-natal-autolot)

```
trans-natal-autolot/
├── index.html                  # Single-file production browser build with React 18, Tailwind, Babel & Schema.org
├── server.ps1                  # Native PowerShell HTTP server (Port 8080)
├── package.json                # Project manifest for Vite/Node development
├── vite.config.js              # Vite bundler configuration
├── README.md                   # Complete documentation and proposal guide
├── public/                     # Static assets
└── src/
    ├── App.jsx                 # Root React component
    ├── config/
    │   └── businessInfo.js     # Central business configuration (single source of truth)
    ├── styles/
    │   └── main.css            # Custom automotive styling, metallic gradients & scrollbars
    └── components/
        ├── Logo.jsx            # Multi-variant SVG Logo (horizontal, stacked, mark)
        ├── Header.jsx          # Glassmorphic header with live business status & mobile drawer
        ├── Hero.jsx            # High-impact hero section with primary CTAs and contact bar
        ├── About.jsx           # Grounded, non-invented business overview with proposal notice
        ├── Products.jsx        # 7 automotive categories with filter tabs & WhatsApp triggers
        ├── ProductDetailModal.jsx # Full-spec vehicle fitment modal
        ├── Gallery.jsx         # Interactive filterable gallery with Lightbox modal
        ├── EnquiryBuilder.jsx  # Interactive vehicle fitment inquiry generator
        ├── BrandIdentitySection.jsx # Corporate identity showcase with light/dark preview
        ├── FAQSection.jsx      # Helpful questions on fitments, visiting, and hours
        ├── Contact.jsx         # Contact cards, dual-line WhatsApp, Google Maps & business hours
        ├── Footer.jsx          # Dark automotive footer with full navigation & proposal notes
        ├── FloatingContactBar.jsx # Sticky mobile bottom bar & floating desktop speed-dial
        └── WhatsAppModal.jsx   # Dual-line selector modal (083 233 5420 / 081 7444 583)
```

---

## 5. Adherence to Client Constraints

> [!IMPORTANT]
> - **Zero Fabricated Claims:** No fictitious customer testimonials, awards, years in business, or certifications were added.
> - **Zero Invented Pricing/Stock:** Specific pricing and availability were intentionally omitted in favor of direct telephonic and WhatsApp fitment consultations.
> - **Weekend Hours Kept Unconfirmed:** Exactly as instructed, Saturday and Sunday operating hours are marked as pending confirmation with a note directing users to call or WhatsApp.
> - **Correct South African WhatsApp Links:** All WhatsApp actions route via international numbers `27832335420` and `27817444583` with pre-formatted vehicle inquiries.
> - **Local Context:** Chief Albert Luthuli Street, KwaDukuza Central, Stanger, KwaZulu-Natal is prominently referenced for local search engine relevance and easy customer navigation.
