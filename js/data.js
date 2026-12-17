/* Tafa3ul Hub · 2026 Annual Impact Report
   All editable report data lives in this file.
   Change a figure, a date or an entry here and the page updates; no other file needs editing. */

window.REPORT = {
  meta: {
    period: "January – December 2026",
    dataUpdated: "14 December 2026",
    instagram: "",   /* add the Instagram profile URL to show a link in the footer */
    linkedin: ""
  },

  months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  monthsShort: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],

  kinds: {
    hub:      { label: "Hub-led program",         plural: "Hub-led programs",                  color: "#001038" },
    b2b:      { label: "Organizational training", plural: "Organizational training projects",  color: "#F85030" },
    collab:   { label: "Collaborative program",   plural: "Collaborative program",             color: "#F9B6A3" },
    media:    { label: "HubCast",                 plural: "HubCast: studio and Live",          color: "#8EC9F0" },
    article:  { label: "Article",                 plural: "Articles",                          color: "#C9E5F7" },
    partner:  { label: "Media partnership",       plural: "Media partnership",                 color: "#5A6178" },
    external: { label: "External session",        plural: "Sessions at other events",          color: "#B8AE9F" }
  },

  tracks: {
    career:    { name: "Career readiness",           blurb: "Linking education and employment, so students and graduates enter the job market better prepared." },
    venture:   { name: "Entrepreneurship by doing",  blurb: "Spaces for experimentation, where people test ideas and make business decisions before the stakes are real." },
    org:       { name: "Organizational development", blurb: "Strengthening private-sector capability by moving teams from training to applied innovation." },
    knowledge: { name: "Knowledge and dialogue",     blurb: "Widening access to knowledge and connecting local audiences with national conversations." },
    ecosystem: { name: "Ecosystem collaboration",    blurb: "Supporting creative and tech communities alongside national and local partners." }
  },

  /* The activity inventory. months: 1–12 for 2026; [] = shown under "Also through the year". */
  activities: [
    { id: "career-go", title: "Career Go", kind: "hub", track: "career", months: [1],
      date: "14 December 2025 – 29 January 2026", place: "Online",
      desc: "A five-module training program for university students and recent graduates, ending with final simulation projects. It began in 2025 and closed in January 2026.",
      figures: ["30 participants", "36 training hours", "5 trainers and 4 guests", "8 letters of distinction", "4 internship referrals"],
      partners: "" },

    { id: "fasil", title: "Fasil Ramadani", kind: "hub", track: "knowledge", months: [2, 3],
      date: "21 and 26 February, 5 and 13 March", place: "Basra",
      desc: "Four conversation evenings during Ramadan for students, graduates and early-career professionals, with five guests and a moderator.",
      figures: ["388 registrations", "220 attendance records", "4 evenings"],
      partners: "Asiacell (strategic partner) · Mas for Event, Le Moulin D'or and FiberX (sponsors)", feature: "f-fasil" },

    { id: "article-crisis", title: "How Do Companies Adapt to Crises?", kind: "article", track: "knowledge", months: [4],
      date: "April 2026", place: "Published article (in Arabic)",
      desc: "A case study of an Iraqi company whose core service stopped suddenly, and how it redefined its role to keep its customers' trust, with questions put to its founder and CEO.",
      figures: ["Case study", "Founder interview"],
      partners: "", link: "https://6a047aed2a271934fc01b12b--resonant-chimera-479de3.netlify.app", linkLabel: "Read the article" },

    { id: "hubcast", title: "HubCast Season Two", kind: "media", track: "knowledge", months: [6, 7, 8, 9],
      date: "15 June – 9 September", place: "Studio",
      desc: "Season Two of the Hub's podcast, The Architecture of Change: long-form conversations with leaders and specialists about how Iraqi institutions adapt to change.",
      figures: ["8 episodes", "About 16 h 15 min", "12,186,474 views on Instagram, YouTube and TikTok"],
      partners: "Why Production (production)", feature: "f-hubcast" },

    { id: "article-productivity", title: "On World Productivity Day: How Our Thinking About Productivity Has Changed", kind: "article", track: "knowledge", months: [],
      date: "2026", place: "LinkedIn (in Arabic)",
      desc: "An article for World Productivity Day on how our understanding of productivity at work has changed.",
      figures: ["LinkedIn article"],
      partners: "", link: "https://www.linkedin.com/pulse/%D8%A8%D9%8A%D9%88%D9%85-%D8%A7%D9%84%D8%A5%D9%86%D8%AA%D8%A7%D8%AC%D9%8A%D8%A9-%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%D9%8A-%D8%B4%D9%84%D9%88%D9%86-%D8%AA%D8%BA%D9%8A%D8%B1-%D8%AA%D9%81%D9%83%D9%8A%D8%B1%D9%86%D8%A7-%D8%A8%D8%A7%D9%84%D8%A5%D9%86%D8%AA%D8%A7%D8%AC%D9%8A%D8%A9-tafa3ulhub-diizf/", linkLabel: "Read on LinkedIn" },

    { id: "aymen-training", title: "Aymen Library Staff Training", kind: "b2b", track: "org", months: [],
      date: "2026", place: "Aymen Library",
      desc: "A training and professional development program for the library's frontline teams, delivered in two groups.",
      figures: ["50 staff", "2 groups", "3 trainers"],
      partners: "Aymen Library (client)", feature: "f-aymen" },

    { id: "sprint", title: "Aymen Library Innovation Sprint", kind: "b2b", track: "org", months: [7],
      date: "19–22 July", place: "Aymen Library",
      desc: "An innovation sprint in which staff teams worked on four real challenges from their own organization. Management chose to develop the winning solutions.",
      figures: ["42 staff", "7 teams", "7 solution concepts", "4 challenges"],
      partners: "Aymen Library (client)", feature: "f-aymen" },

    { id: "summer-hub", title: "Summer Hub 2026", kind: "hub", track: "career", months: [7, 8],
      date: "6 July – 30 August", place: "Southern Technical University, Basra",
      desc: "Eight weeks of applied career-readiness training linking what final-year students and recent graduates learn at university with what employers look for.",
      figures: ["53 active participants", "16 sessions", "7 trainers", "39 CVs", "7 portfolios", "48 certificates"],
      partners: "Southern Technical University (academic partner) · Durrat Al-Khaleej (sponsor)", feature: "f-summer" },

    { id: "game-jam", title: "Iraq Game Jam 2026, Basra site", kind: "collab", track: "ecosystem", months: [8, 9],
      date: "27–29 August, Basra · National showcase 11 September, Baghdad", place: "Basra and Baghdad",
      desc: "The Hub hosted the Basra site of a three-day national game-making event, connecting local developers, designers and artists with the national game-development community. The games were presented at the national showcase in Baghdad.",
      figures: ["46 registrations", "24 participants", "6 teams", "6 games", "100% completion"],
      partners: "Baghdad Game Lab (national organizer) · DUDES Studio (technical and organizing partner) · Aymen Library, FiberX and Cafe 1971 (Basra site sponsors)", feature: "f-gamejam" },

    { id: "smartsuite", title: "SmartSuite AI Challenge", kind: "partner", track: "ecosystem", months: [9],
      date: "September", place: "",
      desc: "An AI competition organized by Foundation Hub, with Tafa3ul Hub as its media partner.",
      figures: ["Media partnership"],
      partners: "Foundation Hub (organizer)" },

    { id: "hubcast-live", title: "HubCast Live", kind: "media", track: "knowledge", months: [10],
      date: "October", place: "IGF Iraq 2026, Baghdad",
      desc: "Conversations recorded at the HubCast booth during the forum, with guests from government, telecommunications, the private sector, research and international development.",
      figures: ["9 full episodes", "About 8 hours"],
      partners: "Tech4Peace (forum organizer) · Why Production (production)", feature: "f-hubcast" },

    { id: "gew-sim", title: "GEW 2026: Simulation Game", kind: "hub", track: "venture", months: [11],
      date: "19–21 November", place: "Basra",
      desc: "Three days in which teams ran virtual companies through a twelve-month game year, with facilitators and investors.",
      figures: ["120 registrations", "70 places", "60 attendance records", "10 teams", "9 facilitators", "3 investors", "7 awards", "Rated 4.38 / 5 (21 respondents)"],
      partners: "Tafa3ul Group (design partner) · DUDES Studio (tech partner) · Flag (silver sponsor) · GEW 2026 partners and sponsors", feature: "f-gew" },

    { id: "gew-fic", title: "GEW 2026: From Idea to Connection", kind: "hub", track: "venture", months: [11],
      date: "22 November", place: "Basra",
      desc: "A day for professionals and business owners, in which teams took real problems from Basra and turned them into 3D concept models.",
      figures: ["136 registrations", "60 places", "50 attendance records", "6 teams", "6 3D models"],
      partners: "Al Tazaj Bakery (silver sponsor and venue) · GEW 2026 partners and sponsors", feature: "f-gew" },

    { id: "bdw-1", title: "Session at Baghdad Design Week", kind: "external", track: "knowledge", months: [12],
      date: "3 December", place: "Baghdad",
      desc: "A session with Ali Reda Kahit during Baghdad Design Week.",
      figures: ["Session"], partners: "Baghdad Design Week (host)" },

    { id: "bdw-2", title: "Conversation session at Baghdad Design Week", kind: "external", track: "knowledge", months: [12],
      date: "3 December", place: "Baghdad",
      desc: "A conversation session with Hussein Ali Kahit during Baghdad Design Week.",
      figures: ["Conversation session"], partners: "Baghdad Design Week (host)" }
  ],

  /* Headline figures (Chapter 02). */
  stats: [
    { n: "15", label: "programs and contributions", note: "In seven different forms, shown in the bar below.", accent: true },
    { n: "529", label: "attendance records", note: "Documented attendance across Hub-led programs, organizational training and the Game Jam. One person may attend more than one activity." },
    { n: "690", label: "registrations in three open calls", note: "Fasil Ramadani (388), GEW 2026 (256) and the Iraq Game Jam Basra site (46). A measure of demand, counted separately from attendance." },
    { n: "36", label: "pieces of team work", note: "Virtual companies, solution concepts, portfolios, games and models." },
    { n: "42", label: "trainers, guests, facilitators and investors", note: "Unique people, counted once each." },
    { n: "19", label: "organizations in documented roles", note: "Partners, sponsors, organizers and hosts." }
  ],

  /* Team outputs (Chapter 09). */
  outputs: [
    { n: 10, label: "virtual companies completed a full game year", src: "Simulation Game · GEW 2026" },
    { n: 7,  label: "solution concepts for real challenges", src: "Innovation Sprint · Aymen Library" },
    { n: 7,  label: "professional portfolios", src: "Summer Hub 2026" },
    { n: 6,  label: "games built by teams", src: "Iraq Game Jam · Basra" },
    { n: 6,  label: "3D concept models", src: "From Idea to Connection · GEW 2026" }
  ],

  /* Guests and trainers hosted in 2026 (Chapter 12 portrait gallery).
     photo: file in /img/people. size: "xl" (largest), "l2" (large on every screen) or "l" (large on wide screens). */
  people: [
    { name: "Mustafa Jabbar Sanad", title: "Minister of Communications", photo: "mustafa-jabbar-sanad.webp", size: "xl" },
    { name: "Ahmed Ali Al-Moosawi", title: "Co-Founder & CEO at Tafa3ul Group", photo: "ahmed-ali-al-moosawi.webp" },
    { name: "Ali Murtadha", title: "Co-Founder & PR Director at Tafa3ul Group", photo: "ali-murtadha.webp" },
    { name: "Ahmed Oudah", title: "Growth Marketing Manager at 1001", photo: "ahmed-oudah.webp" },
    { name: "Taha Ahmed", title: "Founder & Creative Director at Kashida Studio", photo: "taha-ahmed.webp" },
    { name: "Bahaa Al-Din Salem", title: "Chairman of Nas Iraq Holding Group", photo: "bahaa-al-din-salem.webp", size: "l2" },
    { name: "Hassan Ali", title: "Team Leader at Tafa3ul Media & Senior Graphic Designer", photo: "hassan-ali.webp" },
    { name: "Dr. Ali Samir", title: "Director of Al-Thaqalain Hospital, Basra", photo: "ali-samir.webp" },
    { name: "Abubakr Osamah", title: "Operations Manager at Sindibad", photo: "abubakr-osamah.webp" },
    { name: "Ammar Al-Khatib", title: "Executive Director, MCT; Founder at Uplevel", photo: "ammar-al-khatib.webp" },
    { name: "Manar Al-Obaidi", title: "Member of the Board of Directors of the International Development Bank; CEO of Al-Oula Financial Solutions", photo: "manar-al-obaidi.webp", size: "l" },
    { name: "Jad El Jamous", title: "Head of Growth & Analytics at 1001.TV", photo: "jad-el-jamous.webp" },
    { name: "Hussein Abbas", title: "Co-Founder & Operations Manager at Fedshi", photo: "hussein-abbas.webp" },
    { name: "Khalid Najm Alsaady", title: "Founder & CEO, Jaamila.com", photo: "khalid-najm-alsaady.webp" },
    { name: "Muslim Aqeel", title: "Product Development and Operations Lead", photo: "muslim-aqeel.webp" },
    { name: "Dr. Ali Jalil", title: "Dentist, entrepreneur and founder of Project U", photo: "ali-jalil.webp" },
    { name: "Hussain Haider", title: "Recruitment and HR Specialist at an oil and gas company, with 15 years in the sector", photo: "hussain-haider.webp" },
    { name: "Ahmed Jasim", title: "Director of Cybersecurity at the Ministry of Communications", photo: "ahmed-jasim.webp", size: "l" },
    { name: "Ahmed Fahad Al-Shagra", title: "Co-Founder and CPO of 1001", photo: "ahmed-fahad-al-shagra.webp" },
    { name: "Anas Al-Murshid", title: "Business Development & Public Relations Consultant", photo: "anas-al-murshid.webp" },
    { name: "Mohammed Al-Hilo", title: "CEO of Fasila Agency", photo: "mohammed-al-hilo.webp" },
    { name: "Azhar Majed Al-Ghalom", title: "HR Specialist at International Links", photo: "azhar-majed-al-ghalom.webp" },
    { name: "Michael Lilier", title: "Head of the Promoting Employment in Iraq's Digital and Green Economy (ProDIGI) Project, GIZ Iraq", photo: "michael-lilier.webp", size: "l" },
    { name: "Mohammed Hilfi", title: "Business Development Manager at Noon Academy", photo: "mohammed-hilfi.webp" },
    { name: "Eman Aqeel", title: "Team Leader & Senior Digital Media Buyer at Tafa3ul Group", photo: "eman-aqeel.webp" },
    { name: "Eman Kareem", title: "Product Developer at DUDES Studio", photo: "eman-kareem.webp" },
    { name: "Ali Al-Hilli", title: "Chief Commercial & Strategy Officer at FiberX", photo: "ali-al-hilli.webp" },
    { name: "Jaafar Sadiq", title: "Co-Founder & CEO of Bcorp", photo: "jaafar-sadiq.webp" },
    { name: "Ahmed Sadiq", title: "Director of Abwab Iraq", photo: "ahmed-sadiq.webp" },
    { name: "Dr. Hassan Al-Shammaa", title: "Psychologist; Founder & Director of Insight Mental Health Clinic", photo: "hassan-al-shammaa.webp" },
    { name: "Taha Iyad Jabbar", title: "Orthopedic Resident Surgeon; CEO and Co-Founder of Saleem App", photo: "taha-iyad-jabbar.webp" },
    { name: "Sinan Safaa", title: "Chief Technical Officer at Masarat Company, Iraqi Engineers Union", photo: "sinan-safaa.webp" },
    { name: "Dr. Azad Hassan", title: "Entrepreneur and digital economy advocate", photo: "azad-hassan.webp" },
    { name: "Mohammed Jamal", title: "CEO of Kapita Research", photo: "mohammed-jamal.webp" }
  ],

  /* One compact acknowledgment section. logo: file in /logos, or "" to show the name as text. Only logos are shown; roles are kept for reference.
     dark: true for logos supplied in white only. */
  partners: [
    { name: "Tafa3ul Group", logo: "group.png", role: "Design partner, Simulation Game" },
    { name: "DUDES Studio", logo: "dudes.png", role: "Tech partner, GEW 2026 and Iraq Game Jam" },
    { name: "Why Production", logo: "why.png", role: "Production, HubCast" },
    { name: "Asiacell", logo: "asiacell.png", role: "Strategic partner, Fasil Ramadani · GEW 2026 sponsor through Asas Platform" },
    { name: "Asas Platform", logo: "asas.png", role: "Sponsor, GEW 2026" },
    { name: "Irada", logo: "irada.png", role: "Official partner, GEW 2026" },
    { name: "Communications and Media Commission", logo: "cmc.png", role: "Official partner, GEW 2026" },
    { name: "Digital Zone", logo: "dz.png", role: "Sponsor, GEW 2026" },
    { name: "Flag", logo: "flag.png", role: "Silver sponsor, Simulation Game" },
    { name: "Al Tazaj Bakery", logo: "tazaj.png", role: "Silver sponsor and venue, From Idea to Connection" },
    { name: "Southern Technical University", logo: "stu.png", dark: true, role: "Academic partner and venue, Summer Hub" },
    { name: "Durrat Al-Khaleej", logo: "durrat.png", dark: true, role: "Sponsor, Summer Hub" },
    { name: "Baghdad Game Lab", logo: "bgl.png", role: "National organizer, Iraq Game Jam" },
    { name: "Aymen Library", logo: "aymen.png", role: "Organizational training client · Basra site sponsor, Iraq Game Jam" },
    { name: "FiberX", logo: "fiberx.png", role: "Sponsor, Fasil Ramadani and the Iraq Game Jam Basra site" },
    { name: "Cafe 1971", logo: "1971.png", dark: true, role: "Basra site sponsor, Iraq Game Jam" },
    { name: "Le Moulin D'or", logo: "moulin.png", role: "Sponsor, Fasil Ramadani" },
    { name: "Mas for Event", logo: "mas.png", dark: true, role: "Sponsor, Fasil Ramadani" },
    { name: "Tech4Peace", logo: "t4p.png", role: "Organizer of IGF Iraq 2026, host forum of HubCast Live" },
    { name: "Foundation Hub", logo: "foundation.png", role: "Organizer, SmartSuite AI Challenge (Tafa3ul Hub as media partner)" },
    { name: "Baghdad Design Week", logo: "bdw.png", role: "Host of the December sessions" }
  ]
};
