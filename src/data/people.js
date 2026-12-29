import { AGENDA, ROOMS, SESSIONS } from './program.js'

export const SPEAKERS = [
  { id: 'kwanwoo-shin', name: 'Prof. Kwanwoo Shin', from: 'Sogang University', country: 'Korea', note: 'Founder and chair of S.E.E.D.' },
  { id: 'dimas-ramadhani', name: 'Dr. Dimas Gilang Ramadhani', from: 'Universitas Negeri Semarang', country: 'Indonesia' },
  { id: 'keunhong-jeong', name: 'Prof. Keunhong Jeong', from: 'Sogang University', country: 'Korea' },
  { id: 'hyewon-park', name: 'Prof. Hyewon Park', from: 'Changwon National University', country: 'Korea' },
  { id: 'hosuk-sean-lee', name: 'Prof. Hosuk Sean Lee', from: 'Sogang University', country: 'Korea' },
  { id: 'maria-violita', name: 'Maria Violita Sekar Ayu Kencana', from: 'Sogang University', country: 'Korea' },
  { id: 'sarath-kin', name: 'Sarath Kin', from: 'Sogang University', country: 'Korea' },
  { id: 'clara-choi', name: 'Prof. Clara J. Choi', from: 'University of Texas Rio Grande Valley', country: 'USA' },
  { id: 'triannisa-rahmawati', name: 'Triannisa Rahmawati, M.Si.', from: 'Universitas Pendidikan Indonesia', country: 'Indonesia' },
  { id: 'monica-ratri', name: 'Dr. Monica Cahyaning Ratri', from: 'Universitas Sanata Dharma', country: 'Indonesia' },
  { id: 'minsoo-maeng', name: 'Dr. Minsoo Maeng', from: 'Dankook University', country: 'Korea' },
  { id: 'seongpil-jeong', name: 'Dr. Seongpil Jeong', from: 'Korea Institute of Science and Technology', country: 'Korea' },
  { id: 'kyubong-jo', name: 'Prof. Kyubong Jo', from: 'Sogang University', country: 'Korea' },
  { id: 'sunkyung-shin', name: 'Dr. Sunkyung Shin', from: 'Scientists and Engineers Without Borders', country: 'Korea' },
]

export const speakerById = Object.fromEntries(SPEAKERS.map((s) => [s.id, s]))

/** Everything a speaker does during the event, in order. */
export function appearances(id) {
  const lectures = Object.entries(AGENDA).flatMap(([day, items]) =>
    items.filter((i) => i.speaker === id).map((i) => ({ day: +day, t: i.t, title: i.title, kind: 'Special lecture' })),
  )
  const sessions = SESSIONS.filter((s) => s.speaker === id).map((s) => ({ ...s, kind: s.track === 'tot' ? 'For lecturers' : 'For students' }))
  const judging = ROOMS.filter((r) => r.ids.includes(id)).map((r) => ({ day: 2, t: '10:00–15:00', title: `${r.name} competition`, kind: 'Judge' }))
  return [...lectures, ...sessions, ...judging].sort((a, b) => a.day - b.day || a.t.localeCompare(b.t))
}

const UPI = 'Universitas Pendidikan Indonesia'
const SOGANG = 'Sogang University, Korea'
const SEWB = 'Scientists and Engineers Without Borders / Sogang University, Korea'

export const COMMITTEE = [
  { group: 'Co-chairs', people: [['Prof. Fitri Khoerunnisa, Ph.D.', UPI], ['Prof. Won Koo Lee', SOGANG], ['Prof. Kwanwoo Shin', SEWB]] },
  {
    group: 'Steering committee',
    people: [
      ['Prof. Dr. Asep Kadarohman, M.Si.', UPI], ['Prof. rer. nat. Adi Rahmat, M.Si.', UPI], ['Prof. Dr. Hendrawan, M.Si.', UPI], ['Prof. Dr. Wiji, M.Si.', UPI],
      ['Prof. Dr. Heli Siti Halimatul Munawaroh, M.Si., Ph.D., Sc.', UPI], ['Tuszie Widhiyanti, Ph.D.', UPI], ['Dr. Iqbal Mustapha, M.Si.', UPI],
    ],
  },
  { group: 'Secretary and treasurer', people: [['Triannisa Rahmawati, S.Pd., M.Si.', UPI], ['Sun Yeol Lee', SOGANG], ['Jeongmi Kim / Sungmin Kim', SOGANG]] },
  { group: 'Secretariat', people: [['Miarti Khikmatun Nais, M.Pd.', UPI], ['Hyeyoung Kim', SEWB]] },
  { group: 'Program', people: [['Rosi Oktiani, M.Pd.', UPI], ['Siti Aisyah, Ph.D.', UPI]] },
  { group: 'Competition', people: [['Galuh Yuliani, Ph.D.', UPI], ["Qonita Mu'minah, S.Pd., M.Si.P.", UPI]] },
  { group: 'Accommodation', people: [['Dr. Soja Siti Fatimah, M.Si.', UPI], ['Dra. Wiwi Siswaningsih, M.Si.', UPI]] },
  { group: 'Transportation', people: [['Atep Rian Nurhadi, M.Pd.', UPI]] },
  { group: 'Documentation', people: [['Muhammad Nurul Hana, M.Pd.', UPI], ['Rosyidah Syafaatur Rohmah, M.Pd.', UPI], ['Adinda Melinda Ceria Ajie, M.Pd.', UPI]] },
  {
    group: 'Advisory board',
    people: [['Prof. Dr. Asep Kadarohman, M.Si.', UPI], ['Prof. Woro Sumarni', 'Universitas Negeri Semarang'], ['Prof. I Wayan Muderawan', 'Universitas Pendidikan Ganesha'], ['Prof. Lucia Wiwid Wijayanti', 'Universitas Sanata Dharma']],
  },
]

export const WELCOME = [
  {
    id: 'won-koo-lee',
    photo: 'won-koo-lee',
    focus: '50% 35%',
    name: 'Prof. Won Koo Lee',
    role: 'Co-chair, S.E.E.D. 2027. Program Director, LUPIC. Professor, Sogang University, Korea',
    quote: 'A seed may seem small, yet within it lies the potential to grow into a towering tree that bears fruit and shelters generations to come.',
    letter: [
      'We are delighted to invite students, mentors, faculty members, and partners from across Indonesia to S.E.E.D. 2027, to be hosted at the prestigious Universitas Pendidikan Indonesia (UPI) in Bandung from January 13 to 15, 2027.',
      "As the Program Director of LUPIC (Leading University Project for International Cooperation), I look forward to welcoming bright, passionate minds ready to shape the future of science. This event is made possible through the dedicated partnership of UPI's leadership and organizing committee, alongside the invaluable support of the Ministry of Education of the Republic of Korea and the National Research Foundation of Korea (NRF).",
      { h: 'Fostering Innovation and Global Partnership' },
      'At LUPIC, our mission is rooted in sustainable collaboration and mutual growth. By connecting Korean and Indonesian universities, we strive to strengthen science and chemistry education, enhance research capacities, and empower the next generation of global innovators.',
      { h: 'Why Join the S.E.E.D. Competition?' },
      "A seed may seem small, yet within it lies the potential to grow into a towering tree that bears fruit and shelters generations to come. Similarly, every aspiring student who steps forward for this competition represents a seed of curiosity, creativity, and leadership. Building on the inspiring success of our inaugural event, this year's competition offers a dynamic platform to go beyond prizes and rankings:",
      { li: ['Embrace Curiosity: Challenge the status quo, ask bold questions, and defend your scientific reasoning on stage.', 'Collaborate & Solve: Work alongside your teammates to tackle real-world challenges in sustainability, energy, health, and the environment.', 'Build Lifelong Connections: Network with peers, mentors, and future research partners from diverse regions across Indonesia.'] },
      'True victory lies in the courage to take the initiative, the resilience to overcome obstacles, and the knowledge gained along the way. If you have a passion for science and a desire to solve real-world problems, we invite you to make this event an unforgettable milestone in your academic journey.',
      "Join us in Bandung as we plant the seeds of tomorrow's breakthroughs. We cannot wait to see your ideas flourish!",
    ],
  },
  {
    id: 'kwanwoo-shin',
    photo: 'kwanwoo-shin-bw',
    focus: '50% 30%',
    name: 'Prof. Kwanwoo Shin',
    role: 'Founder and chair, S.E.E.D. Scientists and Engineers Without Borders. Professor, Sogang University, Korea',
    quote: 'By encouraging future educators to experience innovation firsthand, we plant the seeds of a new educational paradigm.',
    letter: [
      'It is with great joy and pride that I welcome all participants, educators, and supporters to S.E.E.D. 2027, held at Universitas Pendidikan Indonesia (UPI) in the culturally vibrant city of Bandung.',
      'As the founder and chair of S.E.E.D. (Sustainable Ideas through Education, Engineering, and Design), I am deeply honored to witness this vision take root here in Indonesia, a country with immense potential, rich creativity, and a new generation eager to lead with purpose.',
      'This event would not have been possible without the warm collaboration and dedication of our partner universities, as well as the tireless commitment of the LUPIC team. I extend my heartfelt thanks for your support in making this initiative a reality.',
      'S.E.E.D. is not merely a competition. It is a transformative step toward reimagining science and technology education, away from rote learning and toward student-centered, creativity-driven learning. Most importantly, this event is designed for future teachers, to empower them to become agents of change in how science is taught, learned, and applied in society.',
      'By encouraging future educators to experience innovation firsthand, we plant the seeds of a new educational paradigm, one that we hope will grow and flourish across Indonesia and beyond, into Southeast Asia.',
      'Let us make this moment the beginning of a lasting movement: for sustainable ideas, for responsible action, and for a future shaped by inspired learners and educators.',
    ],
  },
]
