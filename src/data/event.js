// Everything about the event that may change lives in this folder.

export const EVENT = {
  start: '2027-01-13T12:30:00+07:00',
  dates: 'January 13–15, 2027',
  venue: 'FPMIPA A Building (JICA), Universitas Pendidikan Indonesia',
  address: 'Jl. Dr. Setiabudhi No. 229, Bandung 40154, West Java, Indonesia',
  tagline: 'Sustainable Ideas through Education, Engineering, and Design',
}

export const LINKS = {
  register:
    'https://docs.google.com/forms/u/1/d/e/1FAIpQLScweDEkUbGE6gSCNPW_f6acxKTDo-TjnmilEaemf0volTbiBA/viewform?usp=send_form',
  guideline: 'https://drive.google.com/file/d/1V12pZYzX7OMigz5rewiZ9dvUK6wgplQt/view?usp=drive_link',
  archive: 'https://sites.google.com/view/2025seed/seed2025',
  map: 'https://www.google.com/maps/search/?api=1&query=FPMIPA+A+JICA+Universitas+Pendidikan+Indonesia+Bandung',
  mapEmbed: 'https://www.google.com/maps?q=FPMIPA+A+JICA+Universitas+Pendidikan+Indonesia+Bandung&z=16&output=embed',
  calendar:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=S.E.E.D.+2027&dates=20270113T053000Z/20270115T060000Z&location=FPMIPA+A+(JICA),+Universitas+Pendidikan+Indonesia,+Bandung&details=Sustainable+Ideas+through+Education,+Engineering,+and+Design',
}

export const CONTACTS = [
  { name: 'Triannisa Rahmawati, M.Si.', role: 'Secretary, registration', phone: '+62 853 1519 1639', wa: '6285315191639', email: 'triannisa.ra@upi.edu' },
  { name: "Qonita Mu'minah, M.Si.P.", role: 'Competition division', phone: '+62 856 1445 278', wa: '628561445278', email: 'qonitamuminah@upi.edu' },
  { name: 'Prof. Fitri Khoerunnisa, Ph.D.', role: 'Co-chair', phone: '+62 812 2078 1409', wa: '6281220781409' },
]

// Dates are read in Bandung time (WIB, UTC+7).
export const STAGES = [
  { id: 'registration', title: 'Registration', dates: 'December 9–31, 2026', from: '2026-12-09', to: '2026-12-31', text: 'Register your team and send the documentation video and executive summary.' },
  { id: 'selection', title: 'Selection', dates: 'January 4–6, 2027', from: '2027-01-04', to: '2027-01-06', text: 'Registered teams from outside the LUPIC consortium go through selection.' },
  { id: 'announcement', title: 'Announcement', dates: 'January 7, 2027', from: '2027-01-07', to: '2027-01-07', text: 'The selected teams are announced on this website.' },
  { id: 'final', title: 'Final', dates: 'January 14, 2027', from: '2027-01-14', to: '2027-01-14', text: 'Presentations, demonstrations and final judging at UPI Bandung.' },
]

export function wibDate(now = new Date()) {
  return new Date(now.getTime() + 7 * 3600e3).toISOString().slice(0, 10)
}

const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5)

/** Where are we on the timeline? Drives the notice in the hero and the timeline marker. */
export function status(now = new Date()) {
  const today = wibDate(now)
  const reg = STAGES[0]
  if (today <= reg.to) {
    const left = days(today, reg.to)
    return {
      open: true,
      stage: 0,
      notice: left === 0 ? 'Registration closes today' : left === 1 ? 'Registration closes tomorrow' : `Registration closes in ${left} days`,
      detail: 'Last day: December 31, 2026',
    }
  }
  const next = STAGES.findIndex((s) => today <= s.to)
  if (next > 0) {
    const s = STAGES[next]
    return {
      open: false,
      stage: next,
      notice: today >= s.from ? `${s.title} is happening now` : `Next: ${s.title.toLowerCase()}`,
      detail: s.dates,
    }
  }
  return { open: false, stage: STAGES.length, notice: 'The final has been held', detail: 'Thank you for growing with us' }
}

export const ABOUT = [
  {
    id: 'why',
    label: 'Why we run it',
    body: [
      'Higher education has to give students theory and also practical, problem-solving skill. Many undergraduates find it hard to connect what they learn in class with what communities and industry need, and good ideas stop early because there is nowhere to test them and get feedback.',
      'S.E.E.D. 2027 gives those ideas a place. Fablab Edu at Universitas Pendidikan Indonesia hosts it with Sogang University, Korea, under the Leading University Project for International Cooperation (LUPIC), building on S.E.E.D. 2025.',
    ],
  },
  {
    id: 'purpose',
    label: 'What we aim for',
    points: [
      ['Keep the collaboration growing', 'Strengthen the partnership between Sogang University, Fablab Edu UPI and partner universities through LUPIC.'],
      ['Learn by making', 'Encourage students to use what they know to build practical prototypes and science projects.'],
      ['Exchange ideas', 'Bring students and lecturers from many universities together for lectures, new skills and feedback.'],
    ],
  },
  {
    id: 'output',
    label: 'What comes out of it',
    points: [
      ['Prototypes and science projects', 'Working designs that can be developed further for community or classroom use.'],
      ['A stronger network', 'Closer academic ties and joint programs between the participating campuses.'],
      ['Better skills', 'Practical, presentation and problem-solving experience for every participant.'],
      ['A program that continues', 'Documentation and evaluation so S.E.E.D. can return as a flagship program.'],
    ],
  },
]

export const ACTIVITIES = [
  { id: 'capstone', title: 'Capstone Design', text: 'Engineering, digital fabrication and product development. Teams present a working prototype that answers a real problem in education, technology or daily life.', to: '/competition?track=capstone', cta: 'Rules and scoring' },
  { id: 'science', title: 'Science Project', text: 'Research, experiments and STEM innovation. Teams show a science project, a teaching aid or applied research findings.', to: '/competition?track=science', cta: 'Rules and scoring' },
  { id: 'lectures', title: 'Guest lectures', text: 'Fourteen invited speakers from Korea, Indonesia and the USA, with parallel sessions for lecturers and for students.', to: '/speakers', cta: 'Meet the speakers' },
]
