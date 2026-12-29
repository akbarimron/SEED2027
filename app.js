/* ==========================================================================
   S.E.E.D. INDONESIA 2027 — Interactive Data & Behavior
   ========================================================================== */

const SPEAKERS = [
  {
    name: "Prof. Kwanwoo Shin",
    affiliation: "Sogang University, Korea",
    country: "Korea",
    photo: "assets/speakers/kwanwoo-shin.png",
    role: "Founder & Chair, S.E.E.D. · SEWB Korea",
    session: "Day 1 (19:30–20:00) — S.E.E.D. Special Lecture & Day 2 Judge (Capstone Design #2)"
  },
  {
    name: "Dr. Dimas Gilang Ramadhani",
    affiliation: "Universitas Negeri Semarang, Indonesia",
    country: "Indonesia",
    photo: "assets/speakers/dimas-ramadhani.jpg",
    role: "Invited Speaker (ToT)",
    session: "Day 1 (15:00–15:30) — How to use 'Wain Box' in Education"
  },
  {
    name: "Prof. Keunhong Jeong",
    affiliation: "Sogang University, Korea",
    country: "Korea",
    photo: "assets/speakers/keunhong-jeong.jpg",
    role: "Invited Speaker & Competition Chair",
    session: "Day 1 (15:00–15:30) — AI and Quantum in Chemistry & Day 2 Science Competition Chair"
  },
  {
    name: "Prof. Hyewon Park",
    affiliation: "Changwon National University, Korea",
    country: "Korea",
    photo: "assets/speakers/hyewon-park.jpg",
    role: "Keynote & Special Lecturer",
    session: "Day 1 (15:50–16:20) — STEAM Education through Fashion & Craft; Day 2 (19:50–20:20) — From Here to the World: How Local Culture Shapes the Future of Fashion"
  },
  {
    name: "Prof. Hosuk Sean Lee",
    affiliation: "Sogang University, Korea",
    country: "Korea",
    photo: "assets/speakers/hosuk-sean-lee.png",
    role: "Invited Speaker & Judge",
    session: "Day 1 (16:20–16:50) — Startup Interdisciplinary Major at Sogang University: Beyond Academia, Into the Real World"
  },
  {
    name: "Maria Violita Sekar Ayu Kencana",
    affiliation: "Sogang University, Korea",
    country: "Korea",
    photo: "assets/speakers/maria-violita.jpg",
    role: "Invited Speaker (EC & ToT)",
    session: "Day 1 (15:00–15:30) — The Power of 3D Printers; Day 3 (09:30–10:00) — Introduction to the FabLab Ecosystem & Laboratory Safety Standards"
  },
  {
    name: "Sarath Kin",
    affiliation: "Sogang University, Korea",
    country: "Korea",
    photo: "assets/speakers/sarath-kin.jpg",
    role: "Invited Speaker (EC & ToT)",
    session: "Day 1 (15:00–15:30) — Arduino and Its Utilization in Digital Technology; Day 3 (11:20–11:50) — FabLab-Based Applied Research Development for Scientific Publications"
  },
  {
    name: "Clara J. Choi",
    affiliation: "University of Texas at Rio Grande Valley, USA",
    country: "USA",
    photo: "assets/speakers/clara-choi.jpg",
    role: "Invited Speaker & Competition Chair",
    session: "Day 1 (15:50–16:20) — Design Thinking and Creativity & Day 2 Capstone Design #1 Chair"
  },
  {
    name: "Triannisa Rahmawati, S.Pd., M.Si.",
    affiliation: "Universitas Pendidikan Indonesia, Indonesia",
    country: "Indonesia",
    photo: "assets/speakers/triannisa-rahmawati.jpg",
    role: "Invited Speaker & Secretary/Treasurer",
    session: "Day 3 (10:00–10:30) — Capstone Design Class in UPI"
  },
  {
    name: "Dr. Monica Cahyaning Ratri",
    affiliation: "Universitas Sanata Dharma, Indonesia",
    country: "Indonesia",
    photo: "assets/speakers/monica-ratri.jpg",
    role: "Invited Speaker (ToT)",
    session: "Day 3 (10:50–11:20) — Interdisciplinary Capstone Design: Connecting Knowledge, Creating Impact"
  },
  {
    name: "Dr. Minsoo Maeng",
    affiliation: "Dankook University, Korea",
    country: "Korea",
    photo: "assets/speakers/minsoo-maeng.jpg",
    role: "Invited Speaker & Judge",
    session: "Day 3 (09:30–10:00) — Project of Biogas Plant for Sustainable Renewable Energy in Developing Countries"
  },
  {
    name: "Dr. Seongpil Jeong",
    affiliation: "Korea Institute of Science and Technology (KIST), Korea",
    country: "Korea",
    photo: "assets/speakers/seongpil-jeong.jpg",
    role: "Invited Speaker & Judge",
    session: "Day 3 (10:00–10:30) — Application of Desalination Technology for Water Treatment"
  },
  {
    name: "Prof. Kyubong Jo",
    affiliation: "Sogang University, Korea",
    country: "Korea",
    photo: "assets/speakers/kyubong-jo.jpg",
    role: "Invited Speaker & Competition Chair",
    session: "Day 3 (10:50–11:20) — Science Education Using AI & Day 2 Capstone Design #2 Chair"
  },
  {
    name: "Dr. Sunkyung Shin",
    affiliation: "Scientists and Engineers Without Borders, Korea",
    country: "Korea",
    photo: "assets/speakers/sunkyung-shin.jpg",
    role: "Invited Speaker & Judge",
    session: "Day 3 (11:20–11:50) — Level Up Your Resume and Career by 200% with Your Capstone Project"
  }
];

const COMMITTEE = [
  { name: "Prof. Fitri Khoerunnisa, Ph.D.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Co-Chair", group: "Leadership" },
  { name: "Prof. Won Koo Lee", affil: "Sogang University, Korea", role: "Co-Chair", group: "Leadership" },
  { name: "Prof. Kwanwoo Shin", affil: "SEWB / Sogang University, Korea", role: "Co-Chair", group: "Leadership" },
  { name: "Prof. Dr. Asep Kadarohman, M.Si.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Steering Committee", group: "Steering" },
  { name: "Prof. rer. nat. Adi Rahmat, M.Si.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Steering Committee", group: "Steering" },
  { name: "Prof. Dr. Hendrawan, M.Si.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Steering Committee", group: "Steering" },
  { name: "Prof. Dr. Wiji, M.Si.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Steering Committee", group: "Steering" },
  { name: "Prof. Dr. Heli Siti Halimatul Munawaroh, M.Si., Ph.D., Sc.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Steering Committee", group: "Steering" },
  { name: "Tuszie Widhiyanti, Ph.D.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Steering Committee", group: "Steering" },
  { name: "Dr. Iqbal Mustapha, M.Si.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Steering Committee", group: "Steering" },
  { name: "Triannisa Rahmawati, S.Pd., M.Si.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Secretary / Treasurer", group: "Secretariat" },
  { name: "Sun Yeol Lee", affil: "Sogang University, Korea", role: "Secretary / Treasurer", group: "Secretariat" },
  { name: "Jeongmi Kim / Sungmin Kim", affil: "Sogang University, Korea", role: "Secretary / Treasurer", group: "Secretariat" },
  { name: "Miarti Khikmatun Nais, M.Pd.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Secretariat Division", group: "Secretariat" },
  { name: "Hyeyoung Kim", affil: "SEWB / Sogang University, Korea", role: "Secretariat Division", group: "Secretariat" },
  { name: "Rosi Oktiani, M.Pd.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Program Division", group: "Program" },
  { name: "Siti Aisyah, Ph.D.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Program Division", group: "Program" },
  { name: "Galuh Yuliani, Ph.D.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Competition Division", group: "Program" },
  { name: "Qonita Mu'minah, S.Pd., M.Si.P.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Competition Division", group: "Program" },
  { name: "Dr. Soja Siti Fatimah, M.Si.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Accommodation Division", group: "Logistics" },
  { name: "Dra. Wiwi Siswaningsih, M.Si.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Accommodation Division", group: "Logistics" },
  { name: "Atep Rian Nurhadi, M.Pd.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Transportation Division", group: "Logistics" },
  { name: "Muhammad Nurul Hana, M.Pd.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Documentation Division", group: "Logistics" },
  { name: "Rosyidah Syafaatur Rohmah, M.Pd.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Documentation Division", group: "Logistics" },
  { name: "Adinda Melinda Ceria Ajie, M.Pd.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Documentation Division", group: "Logistics" },
  { name: "Prof. Dr. Asep Kadarohman, M.Si.", affil: "Universitas Pendidikan Indonesia, Indonesia", role: "Advisory Board", group: "Advisory" },
  { name: "Prof. Woro Sumarni", affil: "Universitas Negeri Semarang, Indonesia", role: "Advisory Board", group: "Advisory" },
  { name: "Prof. I Wayan Muderawan", affil: "Universitas Pendidikan Ganesha, Indonesia", role: "Advisory Board", group: "Advisory" },
  { name: "Prof. Lucia Wiwid Wijayanti", affil: "Universitas Sanata Dharma, Indonesia", role: "Advisory Board", group: "Advisory" }
];

const WELCOME_MESSAGES = {
  wonkoo: {
    name: "Prof. Won Koo Lee",
    role: "Co-Chair, S.E.E.D. Indonesia 2027 · Program Director, LUPIC",
    affil: "Professor, Sogang University, Korea",
    photo: "assets/speakers/won-koo-lee.jpg",
    paragraphs: [
      "<strong>Welcome to S.E.E.D. Indonesia 2027!</strong> We are delighted to invite students, mentors, faculty members, and partners from across Indonesia to S.E.E.D. Indonesia 2027, hosted at Universitas Pendidikan Indonesia (UPI) in Bandung from January 13 to 15, 2027.",
      "As the Program Director of LUPIC (Leading University Project for International Cooperation), I look forward to welcoming bright, passionate minds ready to shape the future of science. This event is made possible through the dedicated partnership of UPI's leadership and organizing committee, alongside the invaluable support of the Ministry of Education of the Republic of Korea and the National Research Foundation of Korea (NRF).",
      "<strong>Fostering Innovation and Global Partnership:</strong> At LUPIC, our mission is rooted in sustainable collaboration and mutual growth. By connecting Korean and Indonesian universities, we strive to strengthen science and chemistry education, enhance research capacities, and empower the next generation of global innovators.",
      "<strong>Why Join the S.E.E.D. Competition?</strong> A seed may seem small, yet within it lies the potential to grow into a towering tree that bears fruit and shelters generations to come. Building on the inspiring success of our inaugural event, this year's competition offers a dynamic platform to embrace curiosity, collaborate to solve real-world challenges in sustainability, energy, health, and the environment, and build lifelong connections across Indonesia.",
      "Join us in Bandung as we plant the seeds of tomorrow's breakthroughs. We cannot wait to see your ideas flourish! — <em>December 2026</em>"
    ]
  },
  kwanwoo: {
    name: "Prof. Kwanwoo Shin",
    role: "Founder & Chair, S.E.E.D. · The Scientists and Engineers Without Borders",
    affil: "Professor, Sogang University, Korea",
    photo: "assets/speakers/kwanwoo-shin-bw.png",
    paragraphs: [
      "<strong>Welcome!</strong> It is with great joy and pride that I welcome all participants, educators, and supporters to S.E.E.D. Indonesia 2027, held at Universitas Pendidikan Indonesia (UPI) in the culturally vibrant city of Bandung.",
      "As the founder and chair of S.E.E.D. — <em>Sustainable Ideas through Education, Engineering, and Design</em> — I am deeply honored to witness this vision take root here in Indonesia, a country with immense potential, rich creativity, and a new generation eager to lead with purpose.",
      "This event would not have been possible without the warm collaboration and dedication of our partner universities and the tireless commitment of the LUPIC team. I extend my heartfelt thanks for your support in making this initiative a reality.",
      "<strong>S.E.E.D. Indonesia is not merely a competition.</strong> It is a transformative step toward reimagining science and technology education — away from rote learning and toward student-centered, creativity-driven learning. Most importantly, this event empowers future educators and innovators to become agents of change in how science is taught, learned, and applied in society.",
      "Let us make this moment the beginning of a lasting movement — for sustainable ideas, for responsible action, and for a future shaped by inspired learners and educators. — <em>December 2026</em>"
    ]
  }
};

// 1. Live Countdown Timer to Jan 13, 2027 08:00 WIB
function initCountdown() {
  const target = new Date("2027-01-13T08:00:00+07:00").getTime();
  function update() {
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById("cd-d").textContent = String(d).padStart(2, "0");
    document.getElementById("cd-h").textContent = String(h).padStart(2, "0");
    document.getElementById("cd-m").textContent = String(m).padStart(2, "0");
    document.getElementById("cd-s").textContent = String(s).padStart(2, "0");
  }
  update();
  setInterval(update, 1000);
}

// 2. Render Speakers with Interactive Filter + Detail Modal
function renderSpeakers(filter = "All") {
  const grid = document.getElementById("speakers-grid");
  const list = filter === "All" ? SPEAKERS : SPEAKERS.filter(s => s.country === filter);
  grid.innerHTML = list.map((sp, i) => `
    <article class="speaker-card ${i % 2 === 1 ? 'alt-tone' : ''}" onclick="openSpeakerModal('${sp.name.replace(/'/g, "\\'")}')">
      <div class="speaker-photo-wrap">
        <img class="speaker-photo" src="${sp.photo}" alt="${sp.name}" loading="lazy">
      </div>
      <div class="speaker-body">
        <div>
          <div class="speaker-name">${sp.name}</div>
          <div class="speaker-affil">${sp.affiliation}</div>
        </div>
        <span class="speaker-tag">View Session →</span>
      </div>
    </article>
  `).join("");
}

function filterSpeakers(country, btn) {
  document.querySelectorAll("#speaker-filters .pill-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderSpeakers(country);
}

// 3. Render Committee Directory with Division Filter
function renderCommittee(group = "All") {
  const grid = document.getElementById("committee-grid");
  const list = group === "All" ? COMMITTEE : COMMITTEE.filter(c => c.group === group);
  grid.innerHTML = list.map(c => `
    <div class="comm-card">
      <span class="comm-role">${c.role}</span>
      <div class="comm-name">${c.name}</div>
      <div class="comm-affil">${c.affil}</div>
    </div>
  `).join("");
}

function filterCommittee(group, btn) {
  document.querySelectorAll("#committee-filters .pill-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderCommittee(group);
}

const HOTELS = [
  {
    name: "Isola Resort UPI",
    stars: "3-Star · On-Campus",
    tier: "Budget",
    rating: "8.3 / 10",
    price: "Rp350.000 – Rp650.000",
    distance: "~3 min walk (Inside UPI)",
    address: "Jl. Dr. Setiabudhi No. 229, UPI Campus, Bandung",
    maps: "https://maps.google.com/?q=Isola+Resort+UPI+Bandung"
  },
  {
    name: "Travello Hotel Bandung",
    stars: "3-Star",
    tier: "Budget",
    rating: "8.3 / 10",
    price: "Rp460.000 – Rp750.000",
    distance: "~3 min drive (~0.5 km)",
    address: "Jl. Dr. Setiabudhi No. 268, Ledeng, Bandung",
    maps: "https://maps.google.com/?q=Travello+Hotel+Bandung+Setiabudhi"
  },
  {
    name: "The Cipaku Garden Hotel",
    stars: "3-Star",
    tier: "Budget",
    rating: "8.4 / 10",
    price: "Rp500.000 – Rp700.000",
    distance: "~5 min drive (~1.0 km)",
    address: "Jl. Cipaku Indah X No. 2–4, Ledeng, Bandung",
    maps: "https://maps.google.com/?q=The+Cipaku+Garden+Hotel+Bandung"
  },
  {
    name: "Banana Inn Hotel Bandung",
    stars: "4-Star",
    tier: "Mid-Range",
    rating: "8.1 / 10",
    price: "Rp600.000 – Rp800.000",
    distance: "~5 min drive (~1.0 km)",
    address: "Jl. Dr. Setiabudhi No. 191, Gegerkalong, Bandung",
    maps: "https://maps.google.com/?q=Banana+Inn+Hotel+Bandung"
  },
  {
    name: "GH Universal Hotel Bandung",
    stars: "5-Star",
    tier: "Luxury",
    rating: "8.5 / 10",
    price: "Rp750.000 – Rp1.300.000",
    distance: "~5 min drive (~1.2 km)",
    address: "Jl. Dr. Setiabudhi No. 376, Ledeng, Bandung",
    maps: "https://maps.google.com/?q=GH+Universal+Hotel+Bandung"
  },
  {
    name: "Grand Mercure Bandung Setiabudi",
    stars: "5-Star",
    tier: "Luxury",
    rating: "8.7 / 10",
    price: "Rp900.000 – Rp1.400.000",
    distance: "~5 min drive (~0.9 km)",
    address: "Jl. Dr. Setiabudhi No. 269–275, Isola, Bandung",
    maps: "https://maps.google.com/?q=Grand+Mercure+Bandung+Setiabudi"
  }
];

// 3b. Render Nearby Hotels with Interactive Tier Filter
function renderHotels(tier = "All") {
  const grid = document.getElementById("hotels-grid");
  if (!grid) return;
  const list = tier === "All" ? HOTELS : HOTELS.filter(h => h.tier === tier);
  grid.innerHTML = list.map(h => `
    <article class="hotel-card">
      <div class="hotel-top">
        <span class="hotel-stars">${h.stars}</span>
        <span class="hotel-rating">★ ${h.rating}</span>
      </div>
      <h3 class="hotel-name">${h.name}</h3>
      <div class="hotel-dist">${h.distance}</div>
      <div class="hotel-addr">${h.address}</div>
      <div class="hotel-foot">
        <div>
          <div class="hotel-price-lbl">Est. Price / Night</div>
          <div class="hotel-price">${h.price}</div>
        </div>
        <a class="hotel-map-btn" href="${h.maps}" target="_blank" rel="noopener">Maps →</a>
      </div>
    </article>
  `).join("");
}

function filterHotels(tier, btn) {
  document.querySelectorAll("#hotel-filters .pill-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderHotels(tier);
}

// 4. Generic Tab Switcher (About & Schedule)
function switchTab(groupSelector, targetId, btn) {
  const root = document.querySelector(groupSelector);
  root.querySelectorAll(".tab-view").forEach(el => el.classList.remove("active"));
  btn.parentElement.querySelectorAll(".pill-tab").forEach(b => b.classList.remove("active"));
  document.getElementById(targetId).classList.add("active");
  btn.classList.add("active");
}

// 5. Modal Controller (Welcome Messages & Speaker Sessions)
function openWelcomeModal(key) {
  const msg = WELCOME_MESSAGES[key];
  const modal = document.getElementById("modal");
  const content = document.getElementById("modal-content");
  content.innerHTML = `
    <div class="welcome-top" style="margin-bottom:20px;">
      <div class="portrait-frame"><img src="${msg.photo}" alt="${msg.name}"></div>
      <div>
        <div class="welcome-name">${msg.name}</div>
        <div class="welcome-role">${msg.role}</div>
        <div class="welcome-affil">${msg.affil}</div>
      </div>
    </div>
    <div class="modal-body">${msg.paragraphs.map(p => `<p>${p}</p>`).join("")}</div>
  `;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function openSpeakerModal(name) {
  const sp = SPEAKERS.find(s => s.name === name);
  if (!sp) return;
  const modal = document.getElementById("modal");
  const content = document.getElementById("modal-content");
  content.innerHTML = `
    <div class="welcome-top" style="margin-bottom:18px;">
      <div class="portrait-frame"><img src="${sp.photo}" alt="${sp.name}"></div>
      <div>
        <div class="welcome-name">${sp.name}</div>
        <div class="welcome-role">${sp.role}</div>
        <div class="welcome-affil">${sp.affiliation}</div>
      </div>
    </div>
    <div style="background:#F0F7F2;border:1.5px solid #CFE3D4;border-radius:14px;padding:16px 18px;">
      <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#5E8E4A;margin-bottom:6px;">Scheduled Session</div>
      <div style="font-size:14.5px;font-weight:600;color:#1B512D;line-height:1.6;">${sp.session}</div>
    </div>
  `;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(e) {
  if (!e || e.target.id === "modal" || e.target.classList.contains("modal-close")) {
    document.getElementById("modal").classList.remove("open");
    document.body.style.overflow = "";
  }
}

// 6. Mobile Nav & Scroll Spy
function toggleDrawer() {
  document.getElementById("mobile-drawer").classList.toggle("open");
}

function closeDrawer() {
  document.getElementById("mobile-drawer").classList.remove("open");
}

function initScrollSpy() {
  const nav = document.querySelector(".navbar");
  const links = document.querySelectorAll(".nav-links a[href^='#']");
  const sections = [...links].map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 24);
    let current = sections[0]?.id;
    const pos = window.scrollY + 130;
    sections.forEach(sec => {
      if (sec.offsetTop <= pos) current = sec.id;
    });
    links.forEach(a => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  initCountdown();
  renderSpeakers("All");
  renderCommittee("All");
  renderHotels("All");
  initScrollSpy();
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
});
