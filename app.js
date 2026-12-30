/**
 * MOHAMED RISHAN // GRAPHIC DESIGNER, UI/UX & MOTION GRAPHICS BATTLESTATION
 * Interactive Studio Controller, 3D WebGL Bridge & Web Audio Synth Engine
 */

// ==========================================================================
// 1. PROJECT MONOGRAPHS DATA ARCHIVE
// ==========================================================================
const PROJECTS_DATA = {
  1: {
    id: 1,
    bookTitle: "BOOK 01 // MOBILE DESIGN",
    pages: [
      {
        title: "KICKOFF — LIVE MATCH TELEMETRY",
        tagline: "High-fidelity live match telemetry and dark mode sports UI screen",
        cover: "assets/portfolio/mobile-ui-cookies3.png",
        category: "MOBILE DESIGN // KICKOFF APP",
        caseNumber: "MOBILE // 01",
        metrics: [
          { val: "120+", lbl: "FIGMA COMPONENTS" },
          { val: "DARK UI", lbl: "HIGH CONTRAST" },
          { val: "2026", lbl: "YEAR" }
        ],
        desc: "Real-time football match telemetry interface engineered for modern leagues, managers, and sports analysts with instant player heatmaps and live score feeds.",
        deliverables: [
          "Complete High-Fidelity Figma Mobile App System (120+ Components)",
          "Dark Mode Contrast Architecture & Accessibility Standards",
          "Live Match Telemetry Cards & Player Stat Overlays",
          "Micro-Interactions and Sound-Synced Transitions"
        ],
        tags: ["Figma", "iOS UI", "Dark Theme", "Sports UI"]
      },
      {
        title: "KICKOFF — TACTICAL PITCH BOARD",
        tagline: "Interactive tactical pitch formation and player stats mobile view",
        cover: "assets/portfolio/mobile-ui-cookies2.png",
        category: "MOBILE DESIGN // KICKOFF APP",
        caseNumber: "MOBILE // 02",
        metrics: [
          { val: "4-3-3", lbl: "TACTICAL FORMATIONS" },
          { val: "VECTOR", lbl: "PITCH TOKENS" },
          { val: "FIGMA", lbl: "PROTOTYPE" }
        ],
        desc: "Interactive tactical formation board (4-3-3, 4-2-3-1) with drag-and-drop player positioning, custom pitch vector visualization, and match-day lineup sharing.",
        deliverables: [
          "Interactive Tactical Pitch Vector Formation Tokens",
          "Real-Time Player Substitution & Role Indicators",
          "Responsive Mobile Layout for Coach & Analyst Workflows",
          "Component-Driven Auto-Layout System"
        ],
        tags: ["Figma", "Prototyping", "Sports UI", "Adobe Illustrator"]
      },
      {
        title: "COOKIES — BAKERY & ORDERING APP",
        tagline: "Warm, conversion-focused bakery and food delivery mobile app interface",
        cover: "assets/portfolio/mobile-ui-cookies.png",
        category: "MOBILE DESIGN // COOKIES EXPRESS",
        caseNumber: "MOBILE // 03",
        metrics: [
          { val: "+42%", lbl: "BOOKING CONVERSION" },
          { val: "1-TAP", lbl: "CHECKOUT FLOW" },
          { val: "2025", lbl: "YEAR" }
        ],
        desc: "Intuitive food discovery and rapid checkout mobile application designed to simplify multi-vendor bakery orders with personalized deal carousels and dynamic cart calculations.",
        deliverables: [
          "End-to-End User Flow & Wireframe System",
          "Component-Driven Design Library with Auto-Layout in Figma",
          "High-Converting Promotional Banner Graphics",
          "Mobile Usability & Heuristic Evaluation"
        ],
        tags: ["Figma", "UI/UX", "E-Commerce", "Design Systems"]
      },
      {
        title: "MOTOVAULT — VEHICLE DATA WALLET",
        tagline: "All-in-one digital garage application for vehicle documents & service tracking",
        cover: "assets/portfolio/workbanner05.png",
        category: "MOBILE DESIGN // MOTOVAULT",
        caseNumber: "MOBILE // 04",
        metrics: [
          { val: "DIGITAL", lbl: "GARAGE WALLET" },
          { val: "AUTO", lbl: "SERVICE ALERTS" },
          { val: "2024", lbl: "YEAR" }
        ],
        desc: "MotoVault is an all-in-one digital garage application designed to store vehicle documents, track service histories, and deliver automated maintenance reminders right to your pocket.",
        deliverables: [
          "Complete High-Fidelity Figma Mobile App System",
          "Document Vault & Quick-Scan Insurance Cards",
          "Service History Timeline & Maintenance Reminders",
          "Dark Mode Contrast Architecture"
        ],
        tags: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Prototyping"]
      }
    ]
  },
  2: {
    id: 2,
    bookTitle: "BOOK 02 // WEB DESIGN",
    pages: [
      {
        title: "KICKOFF WEB — SPORTS PORTAL",
        tagline: "Live fixtures, league tables, and sports analytics web dashboard",
        cover: "assets/portfolio/web-ui-kickoff.jpg",
        category: "WEB DESIGN // SPORTS PORTALS",
        caseNumber: "WEB // 01",
        metrics: [
          { val: "4K GRID", lbl: "RESPONSIVE UI" },
          { val: "LIVE", lbl: "FIXTURES & TABLES" },
          { val: "2026", lbl: "YEAR" }
        ],
        desc: "Comprehensive web sports portal engineered with responsive grid hierarchy, featuring live fixtures, league standings, player telemetry cards, and tactical pitch breakdowns.",
        deliverables: [
          "Complete High-Fidelity Figma Website System",
          "Responsive Grid Layout Architecture for Desktop & Tablet",
          "Live Fixture Scoreboards & Analytics Dashboards",
          "Interactive Motion Prototyping"
        ],
        tags: ["Figma", "Web UI", "Responsive Grid", "HTML5 / CSS3"]
      },
      {
        title: "ARSENAL FC — MATCHDAY WEB HUB",
        tagline: "Immersive club matchday hub featuring fixtures, player spotlights & editorial storytelling",
        cover: "assets/portfolio/web-ui-arsenal.png",
        category: "WEB DESIGN // SPORTS PORTALS",
        caseNumber: "WEB // 02",
        metrics: [
          { val: "4K + TAB", lbl: "RESPONSIVE" },
          { val: "CSS / JS", lbl: "INTERACTIVE FLOW" },
          { val: "2025", lbl: "YEAR" }
        ],
        desc: "Flagship interactive desktop and tablet sports portal for Arsenal FC matchday experience. Packed with responsive ball mastery stats, live telemetry feeds, player spotlight cards, and seamless ticket reservation flows.",
        deliverables: [
          "Responsive Grid Layout Architecture for 4K & Mobile",
          "Live Fixture Scoreboards & Dynamic Player Match Ratings",
          "High-Fidelity Matchday Visual Collaterals",
          "CSS/JS Interactive Motion Prototyping"
        ],
        tags: ["Figma", "Web Design", "Interaction Flow", "JavaScript"]
      }
    ]
  },
  3: {
    id: 3,
    bookTitle: "BOOK 03 // ADOBE DESIGN",
    pages: [
      {
        title: "CYBER RETRO WAVE EVENT 02",
        tagline: "High-impact promotional poster with neon lighting and cyber-wave typography",
        cover: "assets/portfolio/poster-cyber-wave.jpg",
        category: "ADOBE DESIGN // POSTERS",
        caseNumber: "ADOBE // 01",
        metrics: [
          { val: "300 DPI", lbl: "CMYK PRINT READY" },
          { val: "85K+", lbl: "IMPRESSIONS" },
          { val: "Ps", lbl: "PHOTOSHOP" }
        ],
        desc: "High-impact promotional poster composition with neon lighting, cyber-wave typography, and layered photo manipulation crafted for maximum visual punch.",
        deliverables: [
          "A1/A2 Print-Ready CMYK Poster Files with 300 DPI Separation",
          "Social Media Ad Packs (1:1 Feed & 9:16 Story Formats)",
          "Advanced Color Grading & Glow Lighting Layers"
        ],
        tags: ["Adobe Photoshop", "Color Grading", "Poster Art"]
      },
      {
        title: "NIGHT CLUB PARTY WEEKEND",
        tagline: "Weekend DJ & live club event poster engineered with dramatic contrast",
        cover: "assets/portfolio/poster-night-party.jpg",
        category: "ADOBE DESIGN // POSTERS",
        caseNumber: "ADOBE // 02",
        metrics: [
          { val: "1:1 & 9:16", lbl: "SOCIAL PACKS" },
          { val: "SOLD OUT", lbl: "EVENT CAMPAIGN" },
          { val: "Ps", lbl: "PHOTOSHOP" }
        ],
        desc: "Weekend DJ & live club event poster engineered with dramatic contrast, glow accents, and bold editorial type.",
        deliverables: [
          "High-Contrast Event Flyer Composition",
          "Custom Glow & Atmospheric Lighting Effects",
          "Typography Hierarchy & Print/Digital Exports"
        ],
        tags: ["Adobe Photoshop", "Photo Manipulation", "Event Flyer"]
      },
      {
        title: "MERRY XMAS FESTIVE SALE",
        tagline: "Festive holiday retail campaign visual featuring vector illustration",
        cover: "assets/portfolio/poster-xmas-festive.jpg",
        category: "ADOBE DESIGN // CAMPAIGNS",
        caseNumber: "ADOBE // 03",
        metrics: [
          { val: "VECTOR", lbl: "ILLUSTRATION" },
          { val: "RETAIL", lbl: "HOLIDAY SUITE" },
          { val: "Ai", lbl: "ILLUSTRATOR" }
        ],
        desc: "Festive holiday retail campaign visual featuring vector illustration, seasonal palette, and conversion-focused hierarchy.",
        deliverables: [
          "Custom Vector Holiday Artwork",
          "E-Commerce Holiday Banner Suites & Display Ads",
          "Cohesive Brand Color Harmony System"
        ],
        tags: ["Adobe Illustrator", "Vector Art", "Campaign"]
      },
      {
        title: "CYBER TECH GAMING MOUSE",
        tagline: "3D glowing hardware product creative designed for high-converting digital ads",
        cover: "assets/portfolio/poster-cyber-mouse.jpg",
        category: "ADOBE DESIGN // PRODUCT AD",
        caseNumber: "ADOBE // 04",
        metrics: [
          { val: "3D GLOW", lbl: "PRODUCT RENDER" },
          { val: "HIGH CTR", lbl: "AD CREATIVE" },
          { val: "Ai + Ps", lbl: "ADOBE SUITE" }
        ],
        desc: "3D glowing hardware product creative designed for high-converting digital ads and social campaigns.",
        deliverables: [
          "High-Resolution Hardware Product Creative",
          "Neon Rim Lighting & Specular Retouching",
          "Multi-Format Social Ad Deliverables"
        ],
        tags: ["Adobe Illustrator", "Adobe Photoshop", "Product Ad"]
      },
      {
        title: "AGATTI ISLAND TOURISM",
        tagline: "Adventure tourism social media poster for TripSogo highlighting island escapes",
        cover: "assets/portfolio/adventure tourism post 01.jpg",
        category: "ADOBE DESIGN // TRAVEL",
        caseNumber: "ADOBE // 05",
        metrics: [
          { val: "TRIPSOGO", lbl: "CLIENT" },
          { val: "SOCIAL", lbl: "FEED CREATIVE" },
          { val: "Ps", lbl: "PHOTOSHOP" }
        ],
        desc: "Adventure tourism social media poster for TripSogo highlighting island escapes and vibrant travel storytelling.",
        deliverables: [
          "Destination Photo Compositing & Color Grading",
          "Travel Typography & Call-to-Action Layout",
          "Instagram & Meta Feed Optimization"
        ],
        tags: ["Adobe Photoshop", "Social Media", "Travel Creative"]
      },
      {
        title: "TRIPSOGO TRAVEL FEATURE",
        tagline: "Promotional travel & destination social post built for high engagement",
        cover: "assets/portfolio/tripsogo (2).jpg",
        category: "ADOBE DESIGN // TRAVEL",
        caseNumber: "ADOBE // 06",
        metrics: [
          { val: "139+", lbl: "ADOBE WORKS" },
          { val: "META/IG", lbl: "ENGAGEMENT" },
          { val: "Ps", lbl: "PHOTOSHOP" }
        ],
        desc: "Promotional travel & destination social post built for high engagement across Instagram and Meta feeds.",
        deliverables: [
          "Campaign Visual Layout & Brand Consistency",
          "High-Impact Travel Photography Treatment",
          "Ready-to-Publish Social Media Creative"
        ],
        tags: ["Adobe Photoshop", "Layout Design", "Brand Ad"]
      }
    ]
  },
  4: {
    id: 4,
    bookTitle: "BOOK 04 // ADOBE VIDEOS",
    pages: [
      {
        title: "UI FLOW LABS — CLEAN TECH COMMERCIAL",
        tagline: "High-energy commercial advertisement and kinetic motion reveal",
        cover: "assets/portfolio/video-finergy-cover.png",
        video: "assets/portfolio/uiflow v7.mp4",
        category: "ADOBE VIDEOS // COMMERCIAL",
        caseNumber: "VIDEO // 01",
        metrics: [
          { val: "0:15", lbl: "COMMERCIAL" },
          { val: "60 FPS", lbl: "KINETIC MOTION" },
          { val: "Pr + Ae", lbl: "ADOBE SUITE" }
        ],
        desc: "High-energy commercial advertisement and kinetic motion reveal engineered in Premiere Pro and After Effects with synchronized sound design.",
        deliverables: [
          "15-Second High-Impact Commercial Broadcast Ad",
          "Cinematic 3D Particle Flow & Neon Lighting FX",
          "Custom Kinetic Typography & Synchronized Sound Design"
        ],
        tags: ["Adobe Premiere Pro", "After Effects", "Sound Design"]
      },
      {
        title: "PONMANI RICE AD REEL",
        tagline: "Dynamic food ad reel with rhythm-cut pacing and warm golden color grading",
        cover: "assets/portfolio/video-ponmani-banner.jpg",
        video: "assets/portfolio/PONMANI VD.mp4",
        category: "ADOBE VIDEOS // REELS",
        caseNumber: "VIDEO // 02",
        metrics: [
          { val: "0:15", lbl: "FOOD AD REEL" },
          { val: "LUMETRI", lbl: "COLOR GRADING" },
          { val: "Pr + Ae", lbl: "ADOBE SUITE" }
        ],
        desc: "Crisp, appetizing food commercial reel crafted for Ponmani Rice combining warm golden color grading, rhythm-synced product cuts, and clean kinetic callouts.",
        deliverables: [
          "15-Second High-Retention Social Media Food Reel",
          "Warm Golden Color Grading & Appetizing Lighting",
          "Beat-Synced Editorial Cuts & Brand End-Card Motion"
        ],
        tags: ["Adobe Premiere Pro", "Color Grading", "Reels"]
      },
      {
        title: "TRIPSOGO KERALA TRAVEL REEL",
        tagline: "Cinematic Kerala tourism & cultural wanderlust reel with speed ramps",
        cover: "assets/portfolio/video-tripsogo-cover.jpg",
        video: "assets/portfolio/tripsogo-travel-reel.mp4",
        category: "ADOBE VIDEOS // TRAVEL FILM",
        caseNumber: "VIDEO // 03",
        metrics: [
          { val: "90K+", lbl: "ORGANIC REACH" },
          { val: "4K", lbl: "COLOR GRADING" },
          { val: "Pr + Ae", lbl: "ADOBE SUITE" }
        ],
        desc: "Vibrant, rhythm-synchronized travel film highlighting Kerala's scenic backwaters, houseboats, and rich cultural traditions for TripSogo tourism.",
        deliverables: [
          "Cinematic 4K Color Grading & Lumetri Looks",
          "Rhythmic Beat-Matched Jump Cuts & Speed Ramps",
          "Spatial Ambient Sound Design & Music Scoring"
        ],
        tags: ["Adobe Premiere Pro", "Lumetri Color", "Travel Film"]
      },
      {
        title: "FINERGY COMMERCIAL MOTION AD",
        tagline: "Clean energy commercial motion piece highlighting solar grids & 3D transitions",
        cover: "assets/portfolio/video-finergy-commercial-banner.jpg",
        video: "assets/portfolio/finergy-commercial.mp4",
        category: "ADOBE VIDEOS // COMMERCIAL",
        caseNumber: "VIDEO // 04",
        metrics: [
          { val: "3D FX", lbl: "MOTION DESIGN" },
          { val: "SOLAR", lbl: "CLEAN TECH" },
          { val: "Ae + Pr", lbl: "ADOBE SUITE" }
        ],
        desc: "Clean energy commercial motion piece highlighting solar grids, electrical particle arcs, and sleek 3D mechanical transitions.",
        deliverables: [
          "3D Energy Particle Flow & Mechanical Transitions",
          "Multi-Platform Delivery (16:9 & 9:16)",
          "Full Sound Design & Kinetic Titles"
        ],
        tags: ["Adobe After Effects", "Premiere Pro", "3D Motion"]
      },
      {
        title: "VALENTINE'S CAMPAIGN MOTION",
        tagline: "Seasonal promotional motion graphics creative with kinetic typography",
        cover: "assets/portfolio/video-valentines-banner.jpg",
        video: "assets/portfolio/valentines-motion.mp4",
        category: "ADOBE VIDEOS // MOTION GRAPHICS",
        caseNumber: "VIDEO // 05",
        metrics: [
          { val: "21+", lbl: "VIDEO REELS" },
          { val: "KINETIC", lbl: "TYPOGRAPHY" },
          { val: "Ae + Pr", lbl: "ADOBE SUITE" }
        ],
        desc: "Seasonal promotional motion graphics creative with kinetic typography and fluid transitions crafted for high social engagement.",
        deliverables: [
          "Animated Social Media Ad Creative",
          "Kinetic Typography & Fluid Motion Curves",
          "Synchronized Audio & Brand Stinger"
        ],
        tags: ["Adobe After Effects", "Premiere Pro", "Motion Ad"]
      }
    ]
  }
};

// Populate ALL 139 Adobe Designs & ALL 21 Adobe Videos from portfolio-catalog.js
if (Array.isArray(window.ADOBE_DESIGNS_RAW) && window.ADOBE_DESIGNS_RAW.length > 0) {
  PROJECTS_DATA[3].isGallery = true;
  const spreads = [];
  for (let i = 0; i < window.ADOBE_DESIGNS_RAW.length; i += 8) {
    const chunk = window.ADOBE_DESIGNS_RAW.slice(i, i + 8);
    spreads.push({
      leftImages: chunk.slice(0, 4).map(p => ({ src: p.image, alt: p.title })),
      rightImages: chunk.slice(4, 8).map(p => ({ src: p.image, alt: p.title })),
      startNum: i + 1,
      endNum: i + chunk.length,
      totalItems: window.ADOBE_DESIGNS_RAW.length
    });
  }
  PROJECTS_DATA[3].pages = spreads;
}

if (Array.isArray(window.ADOBE_VIDEOS_RAW) && window.ADOBE_VIDEOS_RAW.length > 0) {
  PROJECTS_DATA[4].pages = window.ADOBE_VIDEOS_RAW.map((v, idx) => ({
    title: v.title,
    tagline: v.desc,
    cover: v.poster,
    video: v.video,
    category: `ADOBE VIDEOS // ${(v.categoryLabel || "MOTION").toUpperCase()}`,
    caseNumber: `VIDEO // ${String(idx + 1).padStart(2, "0")}`,
    metrics: [
      { val: (v.categoryLabel || "VIDEO").toUpperCase(), lbl: "FORMAT" },
      { val: `#${String(idx + 1).padStart(2, "0")}`, lbl: "REEL NO." },
      { val: `${window.ADOBE_VIDEOS_RAW.length}`, lbl: "TOTAL VIDEOS" }
    ],
    desc: v.desc,
    deliverables: [
      "High-Retention Commercial / Social Video Edit",
      "Color Grading, Kinetic Typography & Sound Design",
      `Category: ${v.categoryLabel || "Adobe Videos"}`
    ],
    tags: Array.isArray(v.tools) ? v.tools : ["Adobe Premiere Pro", "After Effects"]
  }));
}

const CERTIFICATES_DATA = {
  "cert-1": {
    badge: "1 YEAR EXPERIENCE CERTIFICATE",
    title: "Graphic Designer | UI/UX Designer | Motion Graphics",
    issuer: "Finnest Technologies Pvt. Ltd.",
    year: "2025 - PRESENT",
    desc: "Completed 1+ year of professional creative leadership spearheading brand overhauls, enterprise UI/UX design systems in Figma, high-converting social ad campaigns, and 60fps commercial motion graphics.",
    tags: ["Figma", "Photoshop", "Illustrator", "Premiere Pro", "After Effects"]
  },
  "cert-2": {
    badge: "INTERNSHIP CERTIFICATE",
    title: "Machine Learning & Artificial Intelligence Internship",
    issuer: "Acutro Technologies",
    year: "2024",
    desc: "Completed intensive ML & AI internship researching intelligent workflow interfaces, visual pattern recognition prototypes, predictive modeling, and data dashboards.",
    tags: ["Python", "TensorFlow", "PyTorch", "Scikit-Learn", "Pandas & NumPy"]
  },
  "cert-3": {
    badge: "BACHELOR OF ENGINEERING DEGREE",
    title: "B.E. in Computer Science & Engineering",
    issuer: "Anna University",
    year: "2020 - 2024",
    desc: "Graduated with First Class Honors in Computer Science & Engineering, building a strong foundation in computing logic, web systems, visual software engineering, and interaction design.",
    tags: ["Computer Science", "First Class Honors", "Web Systems", "UI Engineering"]
  }
};

// ==========================================================================
// 2. WEB AUDIO SYNTHESIZER ENGINE (No External Files Required)
// ==========================================================================
class StudioAudioEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = true;
    this.ambientGain = null;
    this.ambientOsc1 = null;
    this.ambientOsc2 = null;
    this.filter = null;
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContext();
  }

  toggle() {
    this.init();
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    this.isMuted = !this.isMuted;
    if (!this.isMuted) {
      this.startAmbientDrone();
    } else {
      this.stopAmbientDrone();
    }
    return !this.isMuted;
  }

  startAmbientDrone() {
    if (!this.ctx || this.ambientGain) return;
    try {
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.ambientGain.gain.exponentialRampToValueAtTime(0.08, this.ctx.currentTime + 2.5);

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.setValueAtTime(340, this.ctx.currentTime);

      this.ambientOsc1 = this.ctx.createOscillator();
      this.ambientOsc1.type = "sawtooth";
      this.ambientOsc1.frequency.setValueAtTime(55, this.ctx.currentTime);

      this.ambientOsc2 = this.ctx.createOscillator();
      this.ambientOsc2.type = "sine";
      this.ambientOsc2.frequency.setValueAtTime(110, this.ctx.currentTime);

      this.ambientOsc1.connect(this.filter);
      this.ambientOsc2.connect(this.filter);
      this.filter.connect(this.ambientGain);
      this.ambientGain.connect(this.ctx.destination);

      this.ambientOsc1.start();
      this.ambientOsc2.start();
    } catch (e) {
      console.warn("Audio drone error:", e);
    }
  }

  stopAmbientDrone() {
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.6);
      setTimeout(() => {
        if (this.ambientOsc1) { this.ambientOsc1.stop(); this.ambientOsc1.disconnect(); this.ambientOsc1 = null; }
        if (this.ambientOsc2) { this.ambientOsc2.stop(); this.ambientOsc2.disconnect(); this.ambientOsc2 = null; }
        this.ambientGain = null;
      }, 700);
    }
  }

  playZoomSound() {
    if (this.isMuted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.4);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);
  }

  playKeyClack() {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    const freqs = [320, 420, 290, 480, 360];
    const pickFreq = freqs[Math.floor(Math.random() * freqs.length)];
    
    osc.type = "triangle";
    osc.frequency.setValueAtTime(pickFreq, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.05);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  playBookTurn() {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.18);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  playChime() {
    if (this.isMuted || !this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const time = this.ctx.currentTime + (idx * 0.07);

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);

      gain.gain.setValueAtTime(0.07, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.4);
    });
  }

  playNeonSwitch() {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.setValueAtTime(60, now + 0.08);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }
}

// ==========================================================================
// 3. MAIN APPLICATION INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Mount 100% 3D WebGL Scene
  const canvasContainer = document.getElementById("webglCanvasContainer");
  const scene3D = new window.Battlestation3DScene(canvasContainer);

  // Audio Engine
  const audio = new StudioAudioEngine();

  // DOM Elements
  const navButtons = document.querySelectorAll(".nav-btn");
  const dockTabs = document.querySelectorAll(".dock-tab");
  const bubbleText = document.getElementById("bubbleText");
  const boySpeechBubble = document.getElementById("boySpeechBubble");

  // Monitor Close-up Overlay
  const monitorCloseupOverlay = document.getElementById("monitorCloseupOverlay");
  const btnCloseCloseup = document.getElementById("btnCloseCloseup");
  const btnCloseupHire = document.getElementById("btnCloseupHire");
  const btnCloseupResume = document.getElementById("btnCloseupResume");

  // Header Controls
  const btnAudioToggle = document.getElementById("btnAudioToggle");
  const audioLabel = document.getElementById("audioLabel");
  const themeDots = document.querySelectorAll(".theme-dot");
  const btnFanBoost = document.getElementById("btnFanBoost");
  const fanLabel = document.getElementById("fanLabel");

  // Modals
  const bookModal = document.getElementById("bookModal");
  const openedBookStage = document.getElementById("openedBookStage");
  const btnCloseBook = document.getElementById("btnCloseBook");
  const bookModalBackdrop = document.getElementById("bookModalBackdrop");
  const bookChapterTitle = document.getElementById("bookChapterTitle");
  const bookPageCounter = document.getElementById("bookPageCounter");
  const bookLeftSingle = document.getElementById("bookLeftSingle");
  const bookLeftGallery = document.getElementById("bookLeftGallery");
  const bookRightSingle = document.getElementById("bookRightSingle");
  const bookRightGallery = document.getElementById("bookRightGallery");
  const bookModalCoverImg = document.getElementById("bookModalCoverImg");
  const bookModalVideo = document.getElementById("bookModalVideo");
  const bookCaseNumber = document.getElementById("bookCaseNumber");
  const bookModalTitle = document.getElementById("bookModalTitle");
  const bookModalTagline = document.getElementById("bookModalTagline");
  const bookModalDesc = document.getElementById("bookModalDesc");
  const bookModalDeliverables = document.getElementById("bookModalDeliverables");
  const bookModalTags = document.getElementById("bookModalTags");
  const bookMetric1 = document.getElementById("bookMetric1");
  const bookLabel1 = document.getElementById("bookLabel1");
  const bookMetric2 = document.getElementById("bookMetric2");
  const bookLabel2 = document.getElementById("bookLabel2");
  const bookMetric3 = document.getElementById("bookMetric3");
  const bookLabel3 = document.getElementById("bookLabel3");
  const bookPageCategory = document.getElementById("bookPageCategory");
  const bookPageVolume = document.getElementById("bookPageVolume");
  const btnPrevPage = document.getElementById("btnPrevPage");
  const btnNextPage = document.getElementById("btnNextPage");
  const bookPageDots = document.getElementById("bookPageDots");

  const experienceModal = document.getElementById("experienceModal");
  const btnCloseExperience = document.getElementById("btnCloseExperience");

  const awardsModal = document.getElementById("awardsModal");
  const btnCloseAwards = document.getElementById("btnCloseAwards");

  const certificateModal = document.getElementById("certificateModal");
  const btnCloseCert = document.getElementById("btnCloseCert");
  const certModalBadge = document.getElementById("certModalBadge");
  const certModalTitle = document.getElementById("certModalTitle");
  const certModalIssuer = document.getElementById("certModalIssuer");
  const certModalYear = document.getElementById("certModalYear");
  const certModalDesc = document.getElementById("certModalDesc");
  const certModalTags = document.getElementById("certModalTags");

  const contactModal = document.getElementById("contactModal");
  const btnCloseContact = document.getElementById("btnCloseContact");
  const btnCloseContactX = document.getElementById("btnCloseContactX");

  // State
  let currentCamera = "overview";
  let isTurboFans = false;
  let boyThoughtIndex = 0;
  let currentBookId = 1;
  let currentPageIndex = 0;
  let isFlippingPage = false;

  const boyThoughts = [
    "In the zone // Designing UI/UX systems, posters & motion reels...",
    "Mohamed Rishan // Graphic Designer, UI/UX Specialist & Motion Artist...",
    "Crafting 60fps kinetic motion in Premiere Pro & After Effects...",
    "Click any book on the left table to watch my arm reach out!",
    "Wall Posters active: GRAPHIC DESIGNER, UI/UX DESIGNER & MOTION GRAPHICS!"
  ];

  // ==========================================================================
  // 4. CAMERA VIEW CONTROLLER (GLIDES THREE.JS CAMERA IN 3D SPACE)
  // ==========================================================================
  function setCameraView(viewName) {
    if (currentCamera === viewName && viewName !== "overview") return;
    currentCamera = viewName;
    audio.playZoomSound();

    // Glide Three.js Camera to preset
    scene3D.transitionCamera(viewName);

    // Update Nav Buttons
    navButtons.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.target === viewName);
    });

    // Close any open modals
    if (viewName !== "monitor") monitorCloseupOverlay.classList.remove("active");
    if (viewName !== "projects") {
      bookModal.classList.remove("active");
      if (bookModalVideo) { bookModalVideo.pause(); bookModalVideo.removeAttribute("src"); }
    }
    if (viewName !== "cpu") experienceModal.classList.remove("active");
    if (viewName !== "art") awardsModal.classList.remove("active");
    if (certificateModal && !viewName.startsWith("cert-")) certificateModal.classList.remove("active");
    if (viewName !== "contact") contactModal.classList.remove("active");

    const setBubble = (text) => {
      if (bubbleText) bubbleText.textContent = text;
    };

    if (viewName === "monitor") {
      setBubble("Inspecting Desktop Monitor: Mohamed Rishan Profile & About Me...");
      scene3D.switchMonitorToPortfolio(() => {
        setTimeout(() => {
          monitorCloseupOverlay.classList.add("active");
          audio.playChime();
        }, 350);
      });
    } else if (viewName === "projects") {
      setBubble("Browsing Featured Project Books on Side Table...");
    } else if (viewName === "cpu") {
      setBubble("Inspecting Work Experience, Education & Rig Specs...");
      setTimeout(() => {
        experienceModal.classList.add("active");
        audio.playChime();
      }, 700);
    } else if (viewName === "art") {
      setBubble("Examining GRAPHIC DESIGNER, UI/UX DESIGNER & MOTION GRAPHICS Wall Posters...");
      setTimeout(() => {
        awardsModal.classList.add("active");
        audio.playChime();
      }, 700);
    } else if (viewName === "contact") {
      setBubble("Initializing Secure Dispatch Comms...");
      setTimeout(() => {
        contactModal.classList.add("active");
        audio.playChime();
      }, 700);
    } else {
      setBubble("Full 3D Battlestation overview // Mohamed Rishan Studio.");
    }
  }

  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      setCameraView(btn.dataset.target);
    });
  });

  // ==========================================================================
  // 5. 3D BOY REACHES HAND TO OPEN BOOK + MULTI-PAGE BOOK FLIPPER
  // ==========================================================================
  function triggerBoyReachAndOpen(bookId) {
    const book = PROJECTS_DATA[bookId] || PROJECTS_DATA[1];
    audio.playBookTurn();
    if (bubbleText) bubbleText.textContent = `Opening ${book.bookTitle}...`;

    // Trigger procedural 3D arm reaching on Three.js Boy character!
    scene3D.triggerBoyReachForBook(bookId, () => {
      audio.playChime();
      openProjectBook(bookId);
    });
  }

  function renderBookPage(pageIndex, direction = null) {
    const book = PROJECTS_DATA[currentBookId] || PROJECTS_DATA[1];
    const total = book.pages.length;
    currentPageIndex = ((pageIndex % total) + total) % total;
    const page = book.pages[currentPageIndex];

    // Stop any playing video before switching
    if (bookModalVideo) {
      bookModalVideo.pause();
      bookModalVideo.removeAttribute("src");
      bookModalVideo.style.display = "none";
    }

    if (book.isGallery) {
      if (bookLeftSingle) bookLeftSingle.style.display = "none";
      if (bookRightSingle) bookRightSingle.style.display = "none";
      if (bookLeftGallery) {
        bookLeftGallery.style.display = "grid";
        bookLeftGallery.innerHTML = (page.leftImages || []).map(img =>
          `<div class="book-gallery-item"><img src="${encodeURI(img.src)}" alt="${img.alt}" loading="lazy"></div>`
        ).join("");
      }
      if (bookRightGallery) {
        bookRightGallery.style.display = "grid";
        bookRightGallery.innerHTML = (page.rightImages || []).map(img =>
          `<div class="book-gallery-item"><img src="${encodeURI(img.src)}" alt="${img.alt}" loading="lazy"></div>`
        ).join("");
      }
      const countOnSpread = (page.leftImages ? page.leftImages.length : 0) + (page.rightImages ? page.rightImages.length : 0);
      bookChapterTitle.textContent = book.bookTitle;
      bookPageCounter.textContent = `PAGE ${String(currentPageIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")} • ${countOnSpread} IMAGES`;
      bookPageCategory.textContent = `SHOWING ${page.startNum}–${page.endNum} OF ${page.totalItems} IMAGES`;
      bookPageVolume.textContent = `4 LEFT + 4 RIGHT (FULL VIEW)`;
    } else {
      if (bookLeftGallery) bookLeftGallery.style.display = "none";
      if (bookRightGallery) bookRightGallery.style.display = "none";
      if (bookLeftSingle) bookLeftSingle.style.display = "block";
      if (bookRightSingle) bookRightSingle.style.display = "flex";

      if (page.video && bookModalVideo) {
        bookModalCoverImg.style.display = "none";
        bookModalVideo.style.display = "block";
        bookModalVideo.poster = encodeURI(page.cover);
        bookModalVideo.src = encodeURI(page.video);
        bookModalVideo.muted = false;
        bookModalVideo.autoplay = true;
        bookModalVideo.load();
        const playPromise = bookModalVideo.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            bookModalVideo.muted = true;
            bookModalVideo.play().catch(() => {});
          });
        }
      } else {
        bookModalCoverImg.style.display = "block";
        bookModalCoverImg.src = encodeURI(page.cover);
      }

      bookChapterTitle.textContent = book.bookTitle;
      bookPageCounter.textContent = `PAGE ${String(currentPageIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      bookCaseNumber.textContent = page.caseNumber;
      bookModalTitle.textContent = page.title;
      bookModalTagline.textContent = page.tagline;
      bookModalDesc.textContent = page.desc;
      bookPageCategory.textContent = `CATEGORY // ${page.category}`;
      bookPageVolume.textContent = `PROJECT ${String(currentPageIndex + 1).padStart(2, "0")} OF ${String(total).padStart(2, "0")}`;

      bookMetric1.textContent = page.metrics[0].val;
      bookLabel1.textContent = page.metrics[0].lbl;
      bookMetric2.textContent = page.metrics[1].val;
      bookLabel2.textContent = page.metrics[1].lbl;
      bookMetric3.textContent = page.metrics[2].val;
      bookLabel3.textContent = page.metrics[2].lbl;

      bookModalDeliverables.innerHTML = page.deliverables.map(d => `<li>${d}</li>`).join("");
      bookModalTags.innerHTML = page.tags.map(t => `<span class="tech-tag">${t}</span>`).join("");
    }

    // Render clickable page dots (sliding window of max 9 dots for large books like 139 posters)
    const maxDots = 9;
    let startDot = Math.max(0, currentPageIndex - Math.floor(maxDots / 2));
    let endDot = Math.min(total, startDot + maxDots);
    if (endDot - startDot < maxDots) startDot = Math.max(0, endDot - maxDots);

    let dotsHtml = "";
    for (let idx = startDot; idx < endDot; idx++) {
      dotsHtml += `<button type="button" class="book-page-dot ${idx === currentPageIndex ? "active" : ""}" data-page="${idx}" aria-label="Go to page ${idx + 1}"></button>`;
    }
    bookPageDots.innerHTML = dotsHtml;

    bookPageDots.querySelectorAll(".book-page-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        const targetIdx = parseInt(dot.dataset.page, 10);
        if (targetIdx !== currentPageIndex) {
          flipToBookPage(targetIdx, targetIdx > currentPageIndex ? "next" : "prev");
        }
      });
    });

    if (direction && openedBookStage) {
      openedBookStage.classList.remove("flipping-next", "flipping-prev");
      void openedBookStage.offsetWidth; // trigger reflow
      openedBookStage.classList.add(direction === "next" ? "flipping-next" : "flipping-prev");
    }
  }

  function flipToBookPage(targetIdx, direction) {
    if (isFlippingPage) return;
    isFlippingPage = true;
    audio.playBookTurn();
    renderBookPage(targetIdx, direction);
    setTimeout(() => {
      isFlippingPage = false;
      if (openedBookStage) openedBookStage.classList.remove("flipping-next", "flipping-prev");
    }, 550);
  }

  function openProjectBook(bookId) {
    currentBookId = parseInt(bookId, 10) || 1;
    currentPageIndex = 0;
    renderBookPage(0, null);

    dockTabs.forEach(t => t.classList.toggle("active", parseInt(t.dataset.bookId, 10) === currentBookId));
    bookModal.classList.add("active");
  }

  btnPrevPage.addEventListener("click", () => {
    flipToBookPage(currentPageIndex - 1, "prev");
  });

  btnNextPage.addEventListener("click", () => {
    flipToBookPage(currentPageIndex + 1, "next");
  });

  // Quick Dock Tab Clicks trigger 3D boy reach
  dockTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      triggerBoyReachAndOpen(tab.dataset.bookId);
    });
  });

  // ==========================================================================
  // 6. RAYCASTING INTERACTIVE CLICKS ON 3D SCENE MESHES
  // ==========================================================================
  function getCanvasMouseNDC(e) {
    const rect = scene3D.renderer.domElement.getBoundingClientRect();
    return new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
  }

  function findInteractiveHit(intersects) {
    for (let i = 0; i < intersects.length; i++) {
      let obj = intersects[i].object;
      while (obj && !obj.userData.type && obj.parent) {
        obj = obj.parent;
      }
      if (obj && obj.userData && obj.userData.type) {
        return obj;
      }
    }
    return null;
  }

  // Hover cursor feedback over interactive 3D objects
  window.addEventListener("mousemove", (e) => {
    if (e.target !== scene3D.renderer.domElement) {
      scene3D.renderer.domElement.style.cursor = "";
      return;
    }
    const mouse = getCanvasMouseNDC(e);
    scene3D.raycaster.setFromCamera(mouse, scene3D.camera);
    const bookHits = scene3D.raycaster.intersectObjects(scene3D.projectBooks, true);
    if (bookHits.length > 0) {
      scene3D.renderer.domElement.style.cursor = "pointer";
      return;
    }
    const intersects = scene3D.raycaster.intersectObjects(scene3D.roomGroup.children, true);
    const hit = findInteractiveHit(intersects);
    scene3D.renderer.domElement.style.cursor = hit ? "pointer" : "grab";
  });

  // Track pointerdown position so dragging the camera doesn't trigger a click
  let pointerDownPos = { x: 0, y: 0 };
  window.addEventListener("pointerdown", (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener("click", (e) => {
    // Ignore drag-releases
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    if (Math.hypot(dx, dy) > 8) return;

    // If clicking on HUD header or any open modal/overlay, skip raycasting
    if (e.target.closest(".hud-header") || e.target.closest(".quick-projects-dock") ||
        e.target.closest(".book-modal") || e.target.closest(".dossier-modal") ||
        e.target.closest(".experience-modal") || e.target.closest(".awards-modal") ||
        e.target.closest(".contact-modal") || e.target.closest(".monitor-closeup-overlay") ||
        e.target.closest(".boy-status-bubble")) {
      return;
    }

    const mouse = getCanvasMouseNDC(e);
    scene3D.raycaster.setFromCamera(mouse, scene3D.camera);

    // Check 3D books first for crisp, reliable book clicking
    const bookHits = scene3D.raycaster.intersectObjects(scene3D.projectBooks, true);
    if (bookHits.length > 0) {
      let hitBook = bookHits[0].object;
      while (hitBook && !hitBook.userData.bookId && hitBook.parent) {
        hitBook = hitBook.parent;
      }
      if (hitBook && hitBook.userData.bookId) {
        triggerBoyReachAndOpen(hitBook.userData.bookId);
        return;
      }
    }

    const intersects = scene3D.raycaster.intersectObjects(scene3D.roomGroup.children, true);
    const hit = findInteractiveHit(intersects);

    if (hit) {
      const type = hit.userData.type;
      if (type === "projectBook") {
        triggerBoyReachAndOpen(hit.userData.bookId);
      } else if (type === "monitor") {
        setCameraView("monitor");
      } else if (type === "cpuPanel") {
        audio.playChime();
        scene3D.triggerBoyReachForCpu(() => {
          setCameraView("cpu");
        });
      } else if (type === "cpu") {
        isTurboFans = !isTurboFans;
        scene3D.fanSpeed = isTurboFans ? 0.48 : 0.08;
        if (btnFanBoost) btnFanBoost.classList.toggle("boost", isTurboFans);
        if (fanLabel) fanLabel.textContent = isTurboFans ? "FANS: TURBO" : "FANS: HIGH";
        audio.playNeonSwitch();
      } else if (type === "certificate") {
        const certId = hit.userData.certId || "cert-1";
        const cert = CERTIFICATES_DATA[certId] || CERTIFICATES_DATA["cert-1"];
        audio.playZoomSound();
        scene3D.transitionCamera(certId);
        if (certificateModal) {
          certModalBadge.textContent = cert.badge;
          certModalTitle.textContent = cert.title;
          certModalIssuer.textContent = cert.issuer;
          certModalYear.textContent = cert.year;
          certModalDesc.textContent = cert.desc;
          certModalTags.innerHTML = cert.tags.map(t => `<span class="tech-tag">${t}</span>`).join("");
          setTimeout(() => {
            certificateModal.classList.add("active");
            audio.playChime();
          }, 700);
        }
      } else if (type === "poster") {
        setCameraView("art");
      } else if (type === "boy") {
        boyThoughtIndex = (boyThoughtIndex + 1) % boyThoughts.length;
        if (bubbleText) bubbleText.textContent = boyThoughts[boyThoughtIndex];
        audio.playKeyClack();
      }
    }
  });

  // ==========================================================================
  // 7. MODALS & CLOSE-UPS HANDLERS
  // ==========================================================================
  btnCloseCloseup.addEventListener("click", () => {
    monitorCloseupOverlay.classList.remove("active");
    setCameraView("overview");
  });

  btnCloseupHire.addEventListener("click", () => {
    monitorCloseupOverlay.classList.remove("active");
    setCameraView("contact");
  });

  btnCloseupResume.addEventListener("click", () => {
    audio.playChime();
    const link = document.createElement("a");
    link.href = "assets/Rishan_Resume.pdf";
    link.download = "Rishan_Graphic_Designer_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  btnCloseBook.addEventListener("click", () => {
    bookModal.classList.remove("active");
    if (bookModalVideo) { bookModalVideo.pause(); bookModalVideo.removeAttribute("src"); }
    setCameraView("overview");
  });

  bookModalBackdrop.addEventListener("click", () => {
    bookModal.classList.remove("active");
    if (bookModalVideo) { bookModalVideo.pause(); bookModalVideo.removeAttribute("src"); }
    setCameraView("overview");
  });

  btnCloseExperience.addEventListener("click", () => {
    experienceModal.classList.remove("active");
    setCameraView("overview");
  });

  btnCloseAwards.addEventListener("click", () => {
    awardsModal.classList.remove("active");
    setCameraView("overview");
  });

  if (btnCloseCert) {
    btnCloseCert.addEventListener("click", () => {
      certificateModal.classList.remove("active");
      setCameraView("overview");
    });
  }

  btnCloseContact.addEventListener("click", () => {
    contactModal.classList.remove("active");
    setCameraView("overview");
  });

  btnCloseContactX.addEventListener("click", () => {
    contactModal.classList.remove("active");
    setCameraView("overview");
  });

  if (boySpeechBubble) {
    boySpeechBubble.addEventListener("click", () => {
      boyThoughtIndex = (boyThoughtIndex + 1) % boyThoughts.length;
      if (bubbleText) bubbleText.textContent = boyThoughts[boyThoughtIndex];
      audio.playKeyClack();
    });
  }

  // Header Controls
  btnAudioToggle.addEventListener("click", () => {
    const isPlaying = audio.toggle();
    btnAudioToggle.classList.toggle("active", isPlaying);
    audioLabel.textContent = isPlaying ? "AUDIO: ON" : "AUDIO: OFF";
  });

  btnFanBoost.addEventListener("click", () => {
    isTurboFans = !isTurboFans;
    scene3D.fanSpeed = isTurboFans ? 0.28 : 0.08;
    btnFanBoost.classList.toggle("boost", isTurboFans);
    fanLabel.textContent = isTurboFans ? "FANS: TURBO" : "FANS: HIGH";
    audio.playNeonSwitch();
  });

  themeDots.forEach(dot => {
    dot.addEventListener("click", () => {
      themeDots.forEach(d => d.classList.remove("active"));
      dot.classList.add("active");
      const theme = dot.dataset.theme;
      document.body.className = theme;
      audio.playKeyClack();

      // Update 3D ambient lights based on theme
      if (theme === "theme-synthwave") {
        scene3D.lights.deskLedGlow.color.setHex(0xf43f5e);
      } else if (theme === "theme-cyberpunk") {
        scene3D.lights.deskLedGlow.color.setHex(0x06b6d4);
      } else if (theme === "theme-matrix") {
        scene3D.lights.deskLedGlow.color.setHex(0x10b981);
      } else if (theme === "theme-warm") {
        scene3D.lights.deskLedGlow.color.setHex(0xf59e0b);
      } else {
        scene3D.lights.deskLedGlow.color.setHex(0xa855f7);
      }
    });
  });

  // Keyboard Shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setCameraView("overview");
      return;
    }
    if (bookModal.classList.contains("active")) {
      if (e.key === "ArrowRight") {
        flipToBookPage(currentPageIndex + 1, "next");
        return;
      }
      if (e.key === "ArrowLeft") {
        flipToBookPage(currentPageIndex - 1, "prev");
        return;
      }
    }
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    audio.playKeyClack();
  });

  // Contact Form Dispatch
  window.sendPortfolioMessage = function() {
    const status = document.getElementById("transStatus");
    status.className = "transmission-status success";
    status.textContent = ">> DISPATCH TRANSMITTED // Standby for encrypted response.";
    audio.playChime();
    setTimeout(() => {
      document.getElementById("contactForm").reset();
    }, 2000);
  };
});
