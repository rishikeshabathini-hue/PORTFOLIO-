/**
 * ============================================================
 * RISHI THE EDITOR — CENTRAL PORTFOLIO CONFIGURATION
 * ============================================================
 * Edit ANY text, project, video link, thumbnail, category,
 * order, About Me bio, service, tool, or contact info right
 * here without touching index.html, styles.css, or app.js.
 *
 * TIP: You can also click "Edit Studio" on the website itself
 * to edit visually, adjust your photo position, reorder videos,
 * and click "Export Config" to download an updated copy of this file!
 */

window.PORTFOLIO_CONFIG = {
  brand: {
    name: "RISHI THE EDITOR",
    shortName: "rishi",
    heroTitleTop: "Editing",
    heroTitleBottom: "Portfolio",
    heroYear: "2026",
    heroScriptTag: "by rishi",
    tagline: "Versatile Video Editor & Visual Storyteller",
    availability: "Available for Freelance & Brand Collaborations",
    copyrightYear: "2026",
    footerBadge: "created by RISHI THE EDITOR"
  },

  contact: {
    instagramHandle: "@lifewithrish",
    instagramUrl: "https://www.instagram.com/lifewithrish/",
    email: "rishikeshabathini@gmail.com",
    gmailUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=rishikeshabathini@gmail.com&su=Video%20Editing%20Inquiry%20%E2%80%94%20Rishi%20The%20Editor",
    phone: "8639892527",
    whatsapp: "+91 8639892527",
    whatsappRaw: "918639892527",
    whatsappMessage: "Hi Rishi, I saw your portfolio and would like to book an edit!",
    location: "Hyderabad, India • Working Worldwide",
    ctaHeadline: "Book Your Edit Slot",
    ctaSubtext: "Pick your date, time slot, video type, and format below. I'll receive your booking details (and any cancellations) right away via email and WhatsApp."
  },

  entrySong: {
    enabled: true,
    src: "assets/entry-song.m4a",
    label: "Entry Theme",
    volume: 0.45,
    loop: true
  },

  booking: {
    notifyEmail: "rishikeshabathini@gmail.com",
    notifyWhatsApp: "918639892527",
    timeSlots: [
      "10:00 AM",
      "12:00 PM",
      "02:30 PM",
      "05:00 PM",
      "07:30 PM"
    ],
    videoTypes: [
      "Instagram Reel / Short",
      "YouTube / Storytelling",
      "Cinematic Aftermovie",
      "Commercial / Movie Promo",
      "Motion Graphics / Reveal",
      "Custom / Other"
    ],
    videoFormats: [
      "9:16 Vertical",
      "16:9 Widescreen",
      "4:5 Portrait",
      "1:1 Square",
      "Multi-Format Bundle"
    ]
  },

  about: {
    greeting: "Hey! I'm",
    displayName: "Rishi",
    roleStamp: "aka RISHI THE EDITOR",
    // Leave empty "" to show the editable silhouette + upload prompt,
    // or set to "assets/profile-photo.jpg" once you place your photo there.
    // You can also upload & reposition your photo live in "Edit Studio".
    profilePhoto: "assets/profile-cutout.png",
    isCutout: true,
    photoPositionX: 50,
    photoPositionY: 50,
    photoZoom: 100,
    signatureNote: "Edited with intent",
    paragraphs: [
      "I'm a video editor and visual storyteller who turns raw, unorganized clips into edits people actually stop to watch — and remember. From sponsored campus talent shows and theatrical movie promotions to retention-focused YouTube essays, masked motion reveals, and stylized cultural aftermovies, every timeline I build starts with one question: what should the viewer feel in the first three seconds?",
      "What sets my workflow apart is how quickly I adapt to any type of work. Need crisp, high-retention pacing for a creator channel? Bold rotoscoped typography and dark monochrome restraint for a brand film? High-energy crowd hype for an event recap? Or clean narrative captions and textured film-burn transitions? I don't lock myself into one cookie-cutter template — I study the brief, match your visual language fast, and execute with discipline.",
      "Every project in my archive reflects real-world turnarounds across different formats (9:16 vertical Reels, 16:9 widescreen films, 2.39:1 letterboxed reveals), mixed lighting conditions, and diverse audiences in both English and Telugu. Give me the raw footage and the goal — I'll quickly absorb your style, experiment where it elevates the story, and deliver a cut ready to publish."
    ],
    adaptabilityCallout: {
      label: "Core Strength",
      title: "Fast Adaptation Across Every Format",
      text: "From Reels & promos to documentaries, event films, and kinetic motion graphics — I pick up new styles, references, and client workflows quickly without losing quality or speed."
    },
    highlights: [
      {
        year: "2026",
        title: "Sponsored Live Event & Brand Reels",
        detail: "Edited high-energy recaps for aha Superstar Season 2 (KFC, Big C, Sparx branding) and official Telugu movie campus promos (VOLLEY)."
      },
      {
        year: "2025–26",
        title: "Board of A&C • Lead Visual Editor",
        detail: "Crafted core team reveal films, 25th Orientation Day auditorium aftermovies, and Navrang Utsav story recaps at CMR College."
      },
      {
        year: "Ongoing",
        title: "Creator & YouTube Storytelling",
        detail: "Built long-form retention edits combining B-roll pacing, graph-paper motion explainers, kinetic typography, and active captions."
      }
    ],
    approach: [
      "Hook-first pacing & rhythm",
      "Fast style & brief adaptation",
      "Clean story-driven transitions",
      "Format-native framing (9:16 & 16:9)"
    ],
    tools: [
      { code: "Pr", name: "Premiere Pro", color: "#9999FF", bg: "#1B1638" },
      { code: "Ae", name: "After Effects", color: "#B89BFF", bg: "#1D1536" },
      { code: "DR", name: "DaVinci Resolve", color: "#FF6B5B", bg: "#2B1816" },
      { code: "Ps", name: "Photoshop", color: "#31A8FF", bg: "#0E2438" },
      { code: "CC", name: "CapCut Pro", color: "#FFFFFF", bg: "#1F1F22" }
    ],
    polaroids: [
      { caption: "late night cuts", thumb: "assets/thumbs/p04_board_ac.jpg" },
      { caption: "crowd energy", thumb: "assets/thumbs/p02_volley.jpg" },
      { caption: "frame & mood", thumb: "assets/thumbs/p06_orientation.jpg" }
    ]
  },

  marqueeItems: [
    "Short-form Reels",
    "YouTube Editing",
    "Cinematic Aftermovies",
    "Commercial & Promo",
    "Motion Graphics",
    "Color Grading",
    "Fast Adaptation"
  ],

  showreel: {
    enabled: true,
    title: "Showreel",
    subtitle: "by rishi",
    caption: "Featured showcase — Board of A&C Core Team Reveal Film (monochrome film look + rotoscoped crimson typography). Click any card below to preview.",
    // Point directly to any approved project ID or custom video URL
    featuredProjectId: "board-ac-team-reveal",
    stats: [
      { value: "47+", label: "Projects Audited" },
      { value: "5", label: "Core Editing Formats" },
      { value: "24–48h", label: "Fast Reel Turnaround" }
    ]
  },

  services: [
    {
      num: "01",
      title: "Instagram Reels & Shorts",
      desc: "Scroll-stopping 9:16 vertical cuts engineered with sharp hooks, beat-synced rhythm, rotoscoped outlines, and clean retention captions."
    },
    {
      num: "02",
      title: "YouTube & Storytelling Edits",
      desc: "Long-form creator edits that hold watch time — narrative structure, B-roll layering, kinetic titles, graph-paper explainers, and highlighted subtitles."
    },
    {
      num: "03",
      title: "Cinematic Event Aftermovies",
      desc: "Mood-driven stage showcases, cultural fests, and orientation highlights built with cohesive grading, spotlight masking, and atmospheric pacing."
    },
    {
      num: "04",
      title: "Commercial & Promo Films",
      desc: "Launch reels, film campus promotions, and sponsor-ready event coverage designed to capture real energy and elevate brand credibility."
    },
    {
      num: "05",
      title: "Motion Graphics & Kinetic Type",
      desc: "Rotoscoped text-behind-subject reveals, textured film-burn title sequences, stylized intros, and clean on-screen graphic callouts."
    }
  ],

  categories: [
    {
      id: "instagram-reels",
      indexLabel: "Project 01 / Reels & social",
      filterLabel: "Short-form",
      title: "Short-form",
      subtitle: "Reels that stop the scroll",
      description: "Mobile-first 9:16 edits crafted for energy, hook retention, and crowd connection — combining rotoscoped glow FX, shockwave hits, dynamic speed ramps, and tight story arcs.",
      tools: ["Pr", "Ae", "CC", "Ps"]
    },
    {
      id: "youtube-editing",
      indexLabel: "Project 02 / Long-form & storytelling",
      filterLabel: "YouTube",
      title: "YouTube Editing",
      subtitle: "Long-form built for retention",
      description: "Pacing, narrative clarity, B-roll choreography, animated graph-paper explainer graphics, kinetic typography cards, and word-highlighted subtitles designed to keep viewers watching.",
      tools: ["Pr", "Ae", "Ps"]
    },
    {
      id: "cinematic-editing",
      indexLabel: "Project 03 / Mood & visual craft",
      filterLabel: "Cinematic",
      title: "Cinematic Editing",
      subtitle: "Atmosphere, rhythm & texture",
      description: "Wide-format event aftermovies and stylized film-burn montages balancing spotlight masking, kaleidoscope transitions, monochrome textures, and cohesive tonal grading.",
      tools: ["Pr", "DR", "Ae"]
    },
    {
      id: "commercial-promo",
      indexLabel: "Project 04 / Brand & campaigns",
      filterLabel: "Commercial",
      title: "Commercial & Promo",
      subtitle: "Campaigns that capture crowds",
      description: "Official promotion coverage and brand-safe event reels built to showcase real audience hype, featured talent, sponsor presence, and crisp title-card payoffs.",
      tools: ["Pr", "Ae", "CC"]
    },
    {
      id: "motion-graphics",
      indexLabel: "Project 05 / Type & compositing",
      filterLabel: "Motion",
      title: "Motion Graphics",
      subtitle: "Details you can see",
      description: "Masked text-behind-subject reveals, bold editorial title sequencing, and disciplined monochrome-and-crimson contrast tailored for impactful brand and team introductions.",
      tools: ["Ae", "Pr", "Ps"]
    }
  ],

  /**
   * APPROVED PORTFOLIO PROJECTS (Selected: #1, #2, #3, #4, #6, #8, #9)
   * Note: videoUrl accepts Google Drive (/view or /preview), YouTube, Vimeo, or direct .mp4 links!
   */
  projects: [
    {
      id: "aha-superstar-s2",
      enabled: true,
      order: 1,
      title: "aha Superstar S2 — Campus Audition Reel",
      category: "instagram-reels",
      categoryLabel: "Instagram Reels",
      aspect: "9:16",
      duration: "0:31",
      fps: "30 fps",
      resolution: "1080×1920",
      client: "aha / CMR College Event",
      role: "Lead Video Editor & FX",
      videoUrl: "https://drive.google.com/file/d/1nokSVL2vD2CpDwuMIIFM4CH4gBCzuvmE/view",
      previewUrl: "assets/previews/p01_aha.mp4?v=hd2",
      thumbnail: "assets/thumbs/p01_aha.jpg",
      tools: ["Pr", "Ae", "CC"],
      tags: ["Sponsored Event", "Rotoscope FX", "High Energy"],
      shortSummary: "Sponsored campus talent audition recap featuring neon purple rotoscope outline masking, chest shockwave ripple FX, and fast beat-synced performance cuts.",
      description: "Built for maximum scroll-stop energy during the aha Superstar Season 2 campus auditions (with KFC, Big C, and Sparx stage branding). The edit opens with punchy Dutch-angle crowd framing, transitions through double-exposure camera wipes, highlights key performers with glowing rotoscoped outlines and radial shockwave hits, and closes with crisp stage action."
    },
    {
      id: "volley-movie-promo",
      enabled: true,
      order: 2,
      title: "VOLLEY Movie — Campus Promo Aftermovie",
      category: "commercial-promo",
      categoryLabel: "Commercial & Promo",
      aspect: "9:16",
      duration: "0:26",
      fps: "30 fps",
      resolution: "1080×1920",
      client: "VOLLEY Film Promotions × Artfusion",
      role: "Event Editor & Story Cut",
      videoUrl: "https://drive.google.com/file/d/1xMzZn8l4nT2HC7ioZETR0DropnICOtHj/view",
      previewUrl: "assets/previews/p02_volley.mp4?v=hd2",
      thumbnail: "assets/thumbs/p02_volley.jpg",
      tools: ["Pr", "CC", "Ae"],
      tags: ["Film Promotion", "Live Crowd", "Brand Reel"],
      shortSummary: "Official campus movie promotion reel capturing cast arrival, standee visuals, packed auditorium flashlight waves, Q&A moments, and the VOLLEY title payoff.",
      description: "Real cinema promotion coverage shot on a tight event turnaround. Structured like a mini theatrical promo — opening on the official VOLLEY poster, moving into dynamic cast arrival walks, building crowd anticipation with phone-flashlight auditorium sweeps and stage interaction, and landing on a clean branded Telugu title end-frame."
    },
    {
      id: "phone-addiction-youtube",
      enabled: true,
      order: 3,
      title: "Phone Addiction & Focus — Creator Storytelling Edit",
      category: "youtube-editing",
      categoryLabel: "YouTube Editing",
      aspect: "16:9",
      duration: "1:30",
      fps: "30 fps",
      resolution: "1920×1080",
      client: "Creator Documentary / Essay",
      role: "Story Editor, Motion & Captions",
      videoUrl: "https://drive.google.com/file/d/1GgNf8Gxl0L2qERl_P8LJmdWKI4rPT6DI/view",
      previewUrl: "assets/previews/p03_youtube.mp4?v=hd2",
      thumbnail: "assets/thumbs/p03_youtube.jpg",
      tools: ["Pr", "Ae", "Ps"],
      tags: ["Storytelling", "Retention", "Explainer GFX"],
      shortSummary: "A 90-second YouTube narrative edit blending talking-head pacing, B-roll storytelling, bold red/white kinetic title cards, graph-paper motion graphics, and active captions.",
      description: "Designed to demonstrate full long-form YouTube editing versatility. Instead of a static talking head, the timeline shifts constantly between high-contrast red-and-white hook cards, animated grid-paper explainer visuals, real campus and transit B-roll, conceptual app-screen inserts, and purple-pill active-word captions that hold audience attention."
    },
    {
      id: "board-ac-team-reveal",
      enabled: true,
      order: 4,
      title: "Board of A&C — Core Team Reveal Film",
      category: "motion-graphics",
      categoryLabel: "Motion Graphics",
      aspect: "16:9",
      duration: "1:04",
      fps: "30 fps",
      resolution: "1920×1080",
      client: "Board of Arts & Culture (CMR)",
      role: "Motion Design, Rotoscoping & Grade",
      videoUrl: "https://drive.google.com/file/d/1fRFRpU2oB3wJxQrS2SQlwJwJ7dCbJxdt/view",
      previewUrl: "assets/previews/p04_board_ac.mp4?v=hd2",
      thumbnail: "assets/thumbs/p04_board_ac.jpg",
      tools: ["Ae", "Pr", "Ps"],
      tags: ["Text Behind Subject", "2.39:1 Letterbox", "Monochrome"],
      shortSummary: "Theatrical 2.39:1 letterboxed team reveal pairing disciplined monochrome grading with bold crimson-red typography rotoscoped behind each member.",
      description: "A signature motion-typography introduction built for the Board of A&C leadership team. Every frame is graded in restrained monochrome film contrast so the bold crimson-red role and name titles pop immediately — layered with clean rotoscoped subject masking to give depth and cinematic polish."
    },
    {
      id: "orientation-day-showcase",
      enabled: true,
      order: 5,
      title: "25th Orientation Day — Auditorium Showcase",
      category: "cinematic-editing",
      categoryLabel: "Cinematic Editing",
      aspect: "16:9",
      duration: "0:40",
      fps: "30 fps",
      resolution: "1920×1080",
      client: "CMR College — 25th Orientation",
      role: "Cinematic Editor & Colorist",
      videoUrl: "https://drive.google.com/file/d/1MHmGqjEIz9IsWlJZbBMP8yRuo3071rrs/view",
      previewUrl: "assets/previews/p06_orientation.mp4?v=hd2",
      thumbnail: "assets/thumbs/p06_orientation.jpg",
      tools: ["Pr", "DR", "Ae"],
      tags: ["Aftermovie", "Stage Lighting", "Mask Transitions"],
      shortSummary: "Wide auditorium cultural aftermovie featuring kaleidoscope mandala transitions, spotlight masking, backlit silhouettes, and a ghosted event title finale.",
      description: "Crafted to capture the scale and drama of a packed orientation auditorium. Opens with wide theatrical stage lighting, weaves through classical and mythological dance moments using radial blur vignettes, geometric kaleidoscope transitions, and silhouette frames, and closes with a clean motion-blurred 25th Orientation Day title card."
    },
    {
      id: "navrang-utsav-recap",
      enabled: true,
      order: 6,
      title: "Navrang Utsav — Bathukamma Story Recap",
      category: "instagram-reels",
      categoryLabel: "Instagram Reels",
      aspect: "9:16",
      duration: "0:27",
      fps: "30 fps",
      resolution: "1080×1920",
      client: "Navrang Utsav × Artfusion",
      role: "Event Editor & Storyteller",
      videoUrl: "https://drive.google.com/file/d/1XIfF6gI9dr8_xUehcaz0cBcm6ZavcduH/view",
      previewUrl: "assets/previews/p08_navrang.mp4?v=hd2",
      thumbnail: "assets/thumbs/p08_navrang.jpg",
      tools: ["Pr", "CC", "DR"],
      tags: ["Cultural Fest", "Story Arc", "9:16 Reel"],
      shortSummary: "A complete cultural event story arc compressed into 27 seconds — moving from floral prep BTS to the giant banner reveal, vibrant dance, and a calm water-immersion finale.",
      description: "Shows strong narrative restraint in short-form format. Rather than randomly chaining party clips, the reel builds a clear beginning, middle, and end: intimate behind-the-scenes flower crafting, rising crowd anticipation beneath the Navrang Utsav banner, energetic traditional dance celebration, and a serene final shot of Bathukamma flowers drifting across water."
    },
    {
      id: "campus-fest-film-burn",
      enabled: true,
      order: 7,
      title: "Campus Fest — Film-Burn & Halftone Cut",
      category: "cinematic-editing",
      categoryLabel: "Cinematic Editing",
      aspect: "16:9",
      duration: "0:17",
      fps: "30 fps",
      resolution: "1920×1080",
      client: "Campus Cultural Showcase",
      role: "Creative Editor & Look Design",
      videoUrl: "https://drive.google.com/file/d/1Q7fm6q6DpTn9G6BGaNtcYJpLHJRDxmxf/view",
      previewUrl: "assets/previews/p09_filmburn.mp4?v=hd2",
      thumbnail: "assets/thumbs/p09_filmburn.jpg",
      tools: ["Pr", "DR", "Ae"],
      tags: ["Film Burn", "Color Grade", "Stylized Cut"],
      shortSummary: "Punchy stylized montage opening with gritty monochrome film-burn typography before dropping into a desaturated, high-energy confetti celebration cut.",
      description: "A deliberate stylistic departure from standard bright event edits. Opens with textured analog film-burn title frames (\"Ennada !\" / \"Ok Daa\") to grab immediate curiosity, then snaps into a crisp bleach-bypass/cool-desaturated color grade with overhead confetti choreography and tight rhythmic cuts."
    }
  ]
};
