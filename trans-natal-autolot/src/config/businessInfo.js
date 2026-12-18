/**
 * Trans Natal Autolot - Central Business Information & Configuration
 * 
 * All business details, contact information, hours, and product data
 * are centralized here for easy future updates.
 */

export const BUSINESS_INFO = {
  name: "Trans Natal Autolot",
  legalName: "Trans Natal Autolot",
  shortName: "Trans Natal",
  tagline: "Specializing in All Makes and Models of Bins, Canopies, Tailgates, Repairs and Accessories.",
  subTagline: "Commercial bakkie canopies, replacement load bins, tailgates, repairs & accessories in KwaDukuza Central, Stanger, KwaZulu-Natal.",
  
  // Brand Colors
  brandColors: {
    primaryBlack: "#07080b",
    pureBlack: "#000000",
    accentYellow: "#ffb800",
    accentYellowHover: "#e5a700",
    metallicChrome: "#cbd5e1",
    surfaceDark: "#0f131a"
  },
  
  // Location
  location: {
    street: "60 Chief Albert Luthuli Street",
    area: "KwaDukuza Central",
    city: "Stanger",
    province: "KwaZulu-Natal",
    country: "South Africa",
    postalCode: "4450",
    fullAddress: "60 Chief Albert Luthuli Street, KwaDukuza Central, Stanger, KwaZulu-Natal, South Africa",
    coordinates: {
      lat: -29.3364,
      lng: 31.2885
    },
    googleMapsEmbedUrl: "https://www.google.com/maps?q=60+Chief+Albert+Luthuli+Street,+KwaDukuza+Central,+Stanger,+South+Africa&output=embed",
    googleMapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=60+Chief+Albert+Luthuli+Street,+KwaDukuza+Central,+Stanger,+South+Africa"
  },

  // Contact Numbers
  contact: {
    email: "dezini04@gmail.com",
    phones: [
      {
        id: "line-1",
        label: "Contact Line 1",
        display: "083 233 5420",
        raw: "0832335420",
        telUrl: "tel:0832335420",
        whatsappRaw: "27832335420",
        whatsappUrl: "https://wa.me/27832335420",
        preferredFor: "General Enquiries & Parts"
      },
      {
        id: "line-2",
        label: "Contact Line 2",
        display: "081 7444 583",
        raw: "0817444583",
        telUrl: "tel:0817444583",
        whatsappRaw: "27817444583",
        whatsappUrl: "https://wa.me/27817444583",
        preferredFor: "Orders & Fitment Enquiries"
      }
    ]
  },

  // Business Operating Hours
  hours: {
    weekdays: {
      days: "Monday - Friday",
      morning: "08:30 - 13:00",
      lunch: "13:00 - 14:00 (Lunch Break)",
      afternoon: "14:00 - 17:00",
      totalSpan: "08:30 - 17:00"
    },
    lunchBreak: "13:00 - 14:00"
  },

  // Automotive Product Categories
  categories: [
    {
      id: "bakkie-canopies",
      title: "Bakkie Canopies",
      shortDesc: "High-grade commercial, utility, and leisure canopies engineered for South African working bakkies.",
      fullDesc: "Robust fibreglass and heavy-duty canopies built to withstand commercial usage, sugarcane farming conditions, and coastal weather. Suitable for single cabs, extra/club cabs, and double cabs across leading vehicle brands.",
      image: "./images/stock/canopy-single-open.jpg",
      placeholderNotice: "Representative category image. Actual inventory photographs can be updated upon confirmation.",
      features: [
        "Single Cab, Club Cab & Double Cab fitments",
        "Commercial blank side & window options",
        "Lockable rear door with dual slam locks",
        "Reinforced roof rack mounting options"
      ],
      popularVehicles: ["Toyota Hilux", "Ford Ranger", "Isuzu D-Max", "Nissan NP200", "Nissan Navara"]
    },
    {
      id: "tailgates",
      title: "Tailgates",
      shortDesc: "Durable replacement and heavy-duty tailgates with reliable latching and hinge mechanisms.",
      fullDesc: "Direct-fit OEM-style and heavy-duty replacement tailgates designed for light commercial vehicles, bakkies, and utility dropsides. Built for rigorous everyday loading and offloading.",
      image: "./images/stock/bins-with-tailgates.jpg",
      placeholderNotice: "Representative category image. Stock photographs to be supplied by business owner.",
      features: [
        "Precision hinge alignment & heavy-duty latches",
        "Reinforced steel inner panels",
        "Corrosion-resistant primer / finish",
        "Factory badge & handle recess options"
      ],
      popularVehicles: ["Toyota Hilux", "Isuzu D-Max / KB", "Ford Ranger", "Mahindra Pik Up", "Colt / Triton"]
    },
    {
      id: "loading-bins",
      title: "Loading Bins",
      shortDesc: "Complete replacement bakkie load tubs, cargo bins, and protective tub assemblies.",
      fullDesc: "Factory-spec and reinforced commercial load beds. Perfect for vehicle refurbishments, fleet conversions, or accidental damage replacements.",
      image: "./images/stock/load-bins-white-stock.jpg",
      placeholderNotice: "Representative category image. Fitment variations available upon enquiry.",
      features: [
        "Heavy-gauge steel floor ribs for load distribution",
        "Integrated tie-down hooks and rope rails",
        "Rust prevention treated seams",
        "Single cab & double cab configurations"
      ],
      popularVehicles: ["Toyota Hilux", "Ford Ranger", "Isuzu D-Max", "NP200 Commercial", "Changan / GWM"]
    },
    {
      id: "flatdecks",
      title: "Flatdecks",
      shortDesc: "Heavy-duty commercial flatdeck load platforms for agricultural, industrial, and transport haulage.",
      fullDesc: "Custom and standard flatdeck platforms engineered for maximum deck space, convenient forklift loading, and oversized cargo transport across KwaZulu-Natal.",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
      placeholderNotice: "Representative category image. Custom steel fabrication photos will be updated upon provision.",
      features: [
        "Expanded perimeter channel for robust tie-down",
        "Checker plate or timber-inlaid deck options",
        "Heavy-duty headboard / cab protector",
        "Rear light guard protections"
      ],
      popularVehicles: ["Toyota Hilux Workhorse", "Hyundai H100", "Kia K2700", "Isuzu D-Max Fleetside", "Land Cruiser 79"]
    },
    {
      id: "dropside-bodies",
      title: "Dropside Bodies",
      shortDesc: "Versatile folding-side steel and aluminium cargo bodies for commercial utility trucks.",
      fullDesc: "Fold-down dropside load bodies allowing effortless side and rear access for construction, farming produce, delivery routes, and bulk material transport.",
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80",
      placeholderNotice: "Representative category image. Sizing specifications confirmed on enquiry.",
      features: [
        "Dual-action drop-down and detachable side panels",
        "Quick-release over-centre spring lock fasteners",
        "Heavy-duty tubular cab protector frame",
        "Removable rear corner posts"
      ],
      popularVehicles: ["Hyundai H100 Bakkie", "Kia K2700 / K2500", "Tata Super Ace", "Toyota Dyna", "Isuzu N-Series"]
    },
    {
      id: "truck-body-components",
      title: "Truck Body Components",
      shortDesc: "Essential chassis mountings, mudguards, toolboxes, hinges, and structural hardware.",
      fullDesc: "A complete selection of structural hardware, replacement posts, hinges, latch mechanisms, cab guards, and underbody utility boxes to keep your commercial vehicles road-ready.",
      image: "./images/stock/load-bins-floor-undercarriage.jpg",
      placeholderNotice: "Representative category image. Specific component availability on enquiry.",
      features: [
        "Commercial steel & aluminium mudguards",
        "Lockable underbody toolboxes",
        "Forged heavy-duty container & body hinges",
        "Anti-luce fasteners & spring latch pins"
      ],
      popularVehicles: ["Light Commercial Vehicles", "Medium Duty Trucks", "Custom Transporters", "Fleet Utility Bakkies"]
    },
    {
      id: "automotive-accessories",
      title: "Automotive Accessories",
      shortDesc: "Protective and functional enhancements including tow bars, nudge bars, and utility gear.",
      fullDesc: "Quality commercial accessories designed to protect your vehicle investment and boost day-to-day functionality on the road, job site, and farm.",
      image: "./images/stock/load-bins-side-stack.jpg",
      placeholderNotice: "Representative category image. Accessory catalog updated periodically.",
      features: [
        "SABS-approved tow bars & hitch systems",
        "Commercial nudge bars & bull bars",
        "Roll bars & sports styling bars",
        "Heavy-duty roof rack systems"
      ],
      popularVehicles: ["All popular bakkies and commercial utility vehicles"]
    }
  ],

  // Gallery Items (Authentic TNA Stock Photos Categorized)
  gallery: [
    {
      id: "gal-1",
      title: "Double Cab Commercial Canopy (Open Rear Glass)",
      category: "Bakkie Canopies",
      tag: "Canopy",
      image: "./images/stock/canopy-single-open.jpg",
      desc: "Fibreglass bakkie canopy featuring sliding side windows and gas-strut lift rear door."
    },
    {
      id: "gal-2",
      title: "Multi-Tier Commercial Canopy Stock",
      category: "Bakkie Canopies",
      tag: "Canopy Racks",
      image: "./images/stock/canopies-tier-stack.jpg",
      desc: "Extensive racked inventory covering Single Cab, Club Cab, and Double Cab fitments."
    },
    {
      id: "gal-3",
      title: "Yard Aisle Stocked Bakkie Canopies",
      category: "Bakkie Canopies",
      tag: "In Stock",
      image: "./images/stock/canopies-yard-aisle.jpg",
      desc: "Ready-to-fit white and colour-coded canopies stocked on our Stanger premises."
    },
    {
      id: "gal-4",
      title: "High-Density Canopy Storage Racks",
      category: "Bakkie Canopies",
      tag: "All Makes",
      image: "./images/stock/canopies-racks-overview.jpg",
      desc: "Commercial blank-side and glazed window canopies for leading South African bakkies."
    },
    {
      id: "gal-5",
      title: "Reinforced Interior Canopy Shells",
      category: "Bakkie Canopies",
      tag: "Shell Check",
      image: "./images/stock/canopies-interior-shells.jpg",
      desc: "Inspected fibreglass shells, internal window seals, and frame structures ready for fitment."
    },
    {
      id: "gal-6",
      title: "TNA Yard & Security-Grated Fleet Canopies",
      category: "Bakkie Canopies",
      tag: "TNA Yard",
      image: "./images/stock/tna-yard-workshop.jpg",
      desc: "Roof-rail and rear-security-mesh commercial canopies lined up outside our TNA Stanger workshop."
    },
    {
      id: "gal-7",
      title: "White Replacement Bakkie Loading Bins",
      category: "Loading Bins",
      tag: "Load Bins",
      image: "./images/stock/load-bins-white-stock.jpg",
      desc: "Factory-spec replacement load tubs with wheel-arch flares, fuel flaps, and lamp recesses."
    },
    {
      id: "gal-8",
      title: "Nested Commercial Bakkie Load Tubs",
      category: "Loading Bins",
      tag: "Load Tubs",
      image: "./images/stock/load-bins-nested-tubs.jpg",
      desc: "Deep-ribbed cargo beds stacked and ready for fleet refurbishments or accident replacements."
    },
    {
      id: "gal-9",
      title: "Load Bin Floor Ribs & Underbody Mounts",
      category: "Loading Bins",
      tag: "Underbody",
      image: "./images/stock/load-bins-floor-undercarriage.jpg",
      desc: "Heavy-gauge steel floor channels, tie-down hooks, and chassis mounting points."
    },
    {
      id: "gal-10",
      title: "Replacement Load Bins (Full Side Row)",
      category: "Loading Bins",
      tag: "Yard Stock",
      image: "./images/stock/load-bins-brickwall-row.jpg",
      desc: "Wide selection of long-wheelbase and short-wheelbase replacement load beds in stock."
    },
    {
      id: "gal-11",
      title: "Load Bins & Tubular Steel Rollbars",
      category: "Loading Bins",
      tag: "Bins & Bars",
      image: "./images/stock/load-bins-side-stack.jpg",
      desc: "Assorted bakkie replacement tubs alongside tubular bullbars and nudge bars."
    },
    {
      id: "gal-12",
      title: "Bakkie Load Bins With OEM Tailgates",
      category: "Tailgates",
      tag: "Tailgates",
      image: "./images/stock/bins-with-tailgates.jpg",
      desc: "Marked stock including Isuzu SWB with tailgate and Stallion replacement rear beds."
    },
    {
      id: "gal-13",
      title: "Complete Rear Tailgate & Lamp Assemblies",
      category: "Tailgates",
      tag: "Rear End",
      image: "./images/stock/tailgates-rear-assemblies.jpg",
      desc: "Complete rear load-bed assemblies fitted with tailgates, hinges, and tail-light housings."
    },
    {
      id: "gal-14",
      title: "Canopy Glazing, Seals & Frame Refurbishment",
      category: "Automotive Accessories",
      tag: "Repairs",
      image: "./images/stock/canopies-frame-inspection.jpg",
      desc: "Workshop canopy seal, sliding window, strut, and latch repair services."
    },
    {
      id: "gal-15",
      title: "Heavy-Duty Utility Flatdeck Body",
      category: "Flatdecks",
      tag: "Flatdeck Conversion",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80",
      desc: "Durable steel flatdeck configuration engineered for bulk agricultural and commercial loads."
    },
    {
      id: "gal-16",
      title: "Commercial Dropside Body System",
      category: "Dropside Bodies",
      tag: "Dropside Utility",
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=80",
      desc: "Multi-point dropside body offering side and rear access for cargo loading."
    }
  ],

  // Frequently Asked Questions (Strictly informative, no fake testimonials)
  faqs: [
    {
      question: "Where is Trans Natal Autolot located in Stanger?",
      answer: "We are situated at 60 Chief Albert Luthuli Street, in KwaDukuza Central, Stanger, KwaZulu-Natal. Our central location offers convenient access for local clients and businesses across the North Coast."
    },
    {
      question: "How can I check if a canopy, bin, or component fits my specific vehicle?",
      answer: "Vehicle models and bed dimensions vary by year, cab size (single, extra, or double cab), and manufacturer. Please call us directly or click the WhatsApp buttons on this website with your vehicle make, model, and year for accurate fitment guidance."
    },
    {
      question: "Can I get a quote directly via WhatsApp?",
      answer: "Yes! Click either of our WhatsApp contact buttons (083 233 5420 or 081 7444 583). You can send through your vehicle details and requirements for prompt assistance during business hours."
    },
    {
      question: "What are your business operating hours?",
      answer: "We are open Monday to Friday from 08:30 to 17:00, with a daily lunch break from 13:00 to 14:00."
    },
    {
      question: "Can I inspect the products in person?",
      answer: "Yes, customers are welcome to visit our premises at 60 Chief Albert Luthuli Street during business hours to view available stock and discuss fitment requirements."
    }
  ]
};

/**
 * Helper function to generate a prefilled WhatsApp enquiry URL
 */
export function getWhatsAppUrl(phoneRaw, message = "") {
  const encoded = encodeURIComponent(message || "Hello Trans Natal Autolot, I would like to enquire about your automotive products.");
  return `https://wa.me/${phoneRaw}?text=${encoded}`;
}

/**
 * Real-time business status calculator based on South African Standard Time (UTC+2)
 */
export function getBusinessStatus() {
  const now = new Date();
  // South African Standard Time is UTC+2
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const sastTime = new Date(utc + (3600000 * 2));
  
  const day = sastTime.getDay(); // 0 is Sunday, 6 is Saturday
  const hours = sastTime.getHours();
  const minutes = sastTime.getMinutes();
  const currentTimeDec = hours + (minutes / 60);

  // Monday - Friday (1 - 5)
  if (day >= 1 && day <= 5) {
    if (currentTimeDec >= 8.5 && currentTimeDec < 13.0) {
      return {
        isOpen: true,
        isLunch: false,
        statusText: "Open Now",
        detailText: "Morning Session: Closes for lunch at 13:00",
        pillColor: "emerald"
      };
    } else if (currentTimeDec >= 13.0 && currentTimeDec < 14.0) {
      return {
        isOpen: false,
        isLunch: true,
        statusText: "Lunch Break",
        detailText: "Reopening at 14:00 (Afternoon Session: 14:00 - 17:00)",
        pillColor: "amber"
      };
    } else if (currentTimeDec >= 14.0 && currentTimeDec < 17.0) {
      return {
        isOpen: true,
        isLunch: false,
        statusText: "Open Now",
        detailText: "Afternoon Session: Closes at 17:00",
        pillColor: "emerald"
      };
    } else {
      return {
        isOpen: false,
        isLunch: false,
        statusText: "Closed",
        detailText: "Opens weekdays at 08:30",
        pillColor: "zinc"
      };
    }
  } else {
    // Saturday or Sunday
    return {
      isOpen: false,
      isLunch: false,
      statusText: "Closed",
      detailText: "Opens Monday at 08:30",
      pillColor: "zinc"
    };
  }
}
