export const DAYS = [
  { id: 1, weekday: 'Wednesday', date: 'January 13', name: 'Learn and meet', before: 'Tuesday, January 12: the Korean team arrives in Bandung.', night: 'S.E.E.D. Night: Ignite the Future' },
  { id: 2, weekday: 'Thursday', date: 'January 14', name: 'Compete', night: 'S.E.E.D. Night: Illuminate the Impact' },
  { id: 3, weekday: 'Friday', date: 'January 15', name: 'Take it home', night: null },
]

// kind: 'main' is highlighted; `sessions: n` pulls in the parallel sessions of that block.
export const AGENDA = {
  1: [
    { t: '12:30–13:30', title: 'Booth setup, coffee and networking' },
    { t: '13:30–14:30', title: 'Registration' },
    { t: '14:30–15:30', title: 'Parallel sessions', block: '1a' },
    { t: '15:30–15:50', title: 'Coffee break', kind: 'break' },
    { t: '15:50–16:50', title: 'Parallel sessions', block: '1b' },
    { t: '16:50–17:20', title: 'FabLab and microteaching lab tour', text: 'With a visit to the instruments.' },
    { t: '17:20–18:20', title: 'Prayer time', kind: 'break' },
    { t: '18:20–19:00', title: 'Welcome dinner', kind: 'break' },
    { t: '19:00–19:30', title: 'Opening ceremony and welcome speech', kind: 'main', text: 'S.E.E.D. Night: Ignite the Future' },
    { t: '19:30–20:00', title: 'S.E.E.D. Special Lecture', kind: 'main', speaker: 'kwanwoo-shin' },
    { t: '20:00–20:50', title: 'Meet the Makers', text: 'Speed networking with team pitches.' },
    { t: '20:50–21:30', title: 'S.E.E.D. Mixer', text: 'Games and songs to break the ice.' },
  ],
  2: [
    { t: '08:00–09:00', title: 'Booth setup, coffee and networking' },
    { t: '09:00–09:30', title: 'S.E.E.D. 2027 opening ceremony', kind: 'main' },
    { t: '09:30–09:45', title: 'Break and photo time', kind: 'break' },
    { t: '09:45–10:00', title: 'Rules and evaluation' },
    { t: '10:00–12:00', title: 'Competition, round 1-1', kind: 'main', text: 'Four rooms run at the same time. See the rooms below.' },
    { t: '12:00–13:00', title: 'Lunch', kind: 'break' },
    { t: '13:00–15:00', title: 'Competition, round 1-2', kind: 'main' },
    { t: '15:00–15:10', title: 'Final round teams announced' },
    { t: '15:10–15:30', title: 'Coffee and snacks', kind: 'break' },
    { t: '15:30–17:30', title: 'Final round: the final 8 present in public', kind: 'main' },
    { t: '17:30–18:00', title: 'Prayer time', kind: 'break' },
    { t: '18:00–19:00', title: 'Dinner', kind: 'break' },
    { t: '19:00–19:50', title: 'S.E.E.D. Night: Illuminate the Impact' },
    { t: '19:50–20:20', title: 'From Here to the World: How Local Culture Shapes the Future of Fashion', kind: 'main', text: 'Special lecture', speaker: 'hyewon-park' },
    { t: '20:20–20:50', title: 'Award ceremony', kind: 'main' },
  ],
  3: [
    { t: '08:00–09:00', title: 'Booth setup, coffee and networking' },
    { t: '09:00–09:30', title: 'Registration' },
    { t: '09:30–10:30', title: 'Parallel sessions', block: '3a' },
    { t: '10:30–10:50', title: 'Coffee break', kind: 'break' },
    { t: '10:50–11:50', title: 'Parallel sessions', block: '3b' },
    { t: '11:50–12:50', title: 'Lunch', kind: 'break' },
    { t: '12:50–13:00', title: 'Closing', kind: 'main' },
  ],
}

export const TRACK_INFO = {
  tot: { short: 'Lecturers', long: 'Training of Trainers (ToT)' },
  ec: { short: 'Students', long: 'Extracurricular (EC)' },
}

export const SESSION_THEMES = {
  1: {
    tot: { title: 'Future Innovation through Interdisciplinary Convergence', chair: 'Prof. Dr. Heli Siti Halimatul Munawaroh, M.Si.' },
    ec: { title: 'Creative Innovation: Design Thinking and Digital Prototyping', chair: 'Galuh Yuliani, Ph.D.' },
  },
  3: {
    tot: { title: 'Hands-on Innovation: FabLab Ecosystems and Capstone Design', chair: 'Miarti Khikmatun Nais, M.Pd.' },
    ec: { title: 'Applied Innovation: Sustainable Tech and Education for the Future', chair: 'Tuszie Widhiyanti, Ph.D.' },
  },
}

export const SESSIONS = [
  { day: 1, block: '1a', track: 'tot', t: '14:30–15:00', title: "How to Use 'Wain Box' in Education", speaker: 'dimas-ramadhani' },
  { day: 1, block: '1a', track: 'tot', t: '15:00–15:30', title: 'AI and Quantum in Chemistry', speaker: 'keunhong-jeong' },
  { day: 1, block: '1a', track: 'ec', t: '14:30–15:00', title: 'The Power of 3D Printers', speaker: 'maria-violita' },
  { day: 1, block: '1a', track: 'ec', t: '15:00–15:30', title: 'Arduino and Its Utilization in Digital Technology', speaker: 'sarath-kin' },
  { day: 1, block: '1b', track: 'tot', t: '15:50–16:20', title: 'From Asian Traditions to Sustainable Futures: STEAM Education through Fashion and Craft in Korea and Indonesia', speaker: 'hyewon-park' },
  { day: 1, block: '1b', track: 'tot', t: '16:20–16:50', title: 'Startup Interdisciplinary Major at Sogang University: Beyond Academia, Into the Real World', speaker: 'hosuk-sean-lee' },
  { day: 1, block: '1b', track: 'ec', t: '15:50–16:40', title: 'Design Thinking and Creativity', speaker: 'clara-choi' },
  { day: 3, block: '3a', track: 'tot', t: '09:30–10:00', title: 'Introduction to the FabLab Ecosystem and Laboratory Safety Standards', speaker: 'maria-violita' },
  { day: 3, block: '3a', track: 'tot', t: '10:00–10:30', title: 'Capstone Design Class in UPI', speaker: 'triannisa-rahmawati' },
  { day: 3, block: '3a', track: 'ec', t: '09:30–10:00', title: 'Project of Biogas Plant for Sustainable Renewable Energy in Developing Countries', speaker: 'minsoo-maeng' },
  { day: 3, block: '3a', track: 'ec', t: '10:00–10:30', title: 'Application of Desalination Technology for Water Treatment', speaker: 'seongpil-jeong' },
  { day: 3, block: '3b', track: 'tot', t: '10:50–11:20', title: 'Interdisciplinary Capstone Design: Connecting Knowledge, Creating Impact', speaker: 'monica-ratri' },
  { day: 3, block: '3b', track: 'tot', t: '11:20–11:50', title: 'FabLab-Based Applied Research Development for Scientific Publications', speaker: 'sarath-kin' },
  { day: 3, block: '3b', track: 'ec', t: '10:50–11:20', title: 'Science Education Using AI', speaker: 'kyubong-jo' },
  { day: 3, block: '3b', track: 'ec', t: '11:20–11:50', title: 'Level Up Your Resume and Career by 200% with Your Capstone Project', speaker: 'sunkyung-shin' },
]

export const ROOMS = [
  { name: 'Capstone Design 1', venue: 'Auditorium JICA', chairs: ['Prof. Won Koo Lee', 'Prof. Clara J. Choi', 'Prof. Fitri Khoerunnisa'], ids: ['clara-choi'] },
  { name: 'Capstone Design 2', venue: 'Smartclass Room', chairs: ['Prof. Kwanwoo Shin', 'Prof. Kyubong Jo', 'Bartolomeus Kristri B. P., M.Pd.'], ids: ['kwanwoo-shin', 'kyubong-jo'] },
  { name: 'Science Project', venue: 'Room S30X', chairs: ['Prof. Keunhong Jeong', 'Prof. Hosuk Sean Lee', 'Cepi Kurniawan'], ids: ['keunhong-jeong', 'hosuk-sean-lee'] },
  { name: 'High school', venue: 'Room to be confirmed', chairs: ['Prof. Hyewon Park', 'Dr. Sunkyung Shin', 'Dr. Seongpil Jeong', 'Dr. Minsoo Maeng'], ids: ['hyewon-park', 'sunkyung-shin', 'seongpil-jeong', 'minsoo-maeng'] },
]
