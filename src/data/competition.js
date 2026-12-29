// Source: SEED 2027 Terms of Reference (the Competition Guideline).
const videoAndSummary = ['Documentation video, MP4, 3 to 5 minutes', 'Executive summary, PDF, 2 pages at most']

const rubric = (third) => [
  ['Problem or objective', 20],
  ['Storytelling (video)', 15],
  [third, 25],
  ['Creativity', 20],
  ['Presentation (PPT)', 20],
]

export const TRACKS = [
  {
    id: 'capstone',
    name: 'Capstone Design',
    who: 'University students',
    question: 'How can we design and develop a solution?',
    focus: 'Innovation and implementation',
    text: 'Find a real sustainability problem, understand the people who have it, then design and build a solution that can be put to use.',
    scope: ['Sustainable product design', 'Renewable energy and resource efficiency', 'Environmental engineering and appropriate technology', 'Intelligent systems', 'Design-based social innovation'],
    register: videoAndSummary,
    final: ['Physical prototype (required)', 'Slides, 10 at most, 10–15 minute presentation in English', 'Digital poster'],
    rubric: rubric('Prototype'),
  },
  {
    id: 'science',
    name: 'Science Project',
    who: 'University students',
    question: 'What can we discover, explain, or prove scientifically?',
    focus: 'Research and scientific verification',
    text: 'Study a sustainability issue through a scientific, experimental, computational or analytical approach, and draw conclusions from evidence.',
    scope: ['A clear research question', 'A fitting method', 'Sound data and analysis', 'A contribution to knowledge'],
    register: videoAndSummary,
    final: ['Research report as a digital poster, a related product, or both', 'Slides, 10 at most, 10–15 minute presentation in English', 'Prototype (optional)'],
    rubric: rubric('Method or relevant product'),
  },
  {
    id: 'school',
    name: 'Science Project',
    who: 'High school students',
    question: 'How can we investigate and understand a scientific problem?',
    focus: 'Scientific exploration and investigation',
    text: 'Look into a sustainability issue around you with a simple investigation, experiment, observation, survey or model.',
    scope: ['Simple experiments', 'Observation and surveys', 'Simple models', 'Clear scientific explanation'],
    register: videoAndSummary,
    final: ['Research report as a digital poster, a related product, or both', 'Slides, 10 at most, 10–15 minute presentation in English', 'Prototype (optional)'],
    rubric: rubric('Method or relevant product'),
  },
]

export const RULES = {
  university: [
    'Two or three active undergraduate students from the same university. Different study programs are fine.',
    'One faculty advisor, who is not counted as a team member.',
    'One advisor may guide up to three teams.',
    'A final-year project is allowed if it is not in another competition now and has never won one.',
  ],
  school: [
    'Two or three students from the same high school (SMA, MA, SMK or equivalent). Different grades are fine.',
    'One teacher advisor, who is not counted as a team member.',
    'One advisor may guide up to three teams.',
    'A school project is allowed if it is not in another competition now and has never won one.',
  ],
}

export const FEES = [
  { who: 'LUPIC consortium teams', price: 'Free', text: 'All costs are covered.' },
  { who: 'Other teams', price: 'Rp250.000', unit: 'per team', text: 'Includes a T-shirt, goodie bag, name tag and meals on the final day. Travel and accommodation are not covered.' },
]

// Per category.
export const AWARDS = [
  { id: 'gold', name: 'Gold', teams: '1 team', gets: 'Medal, certificate and prize' },
  { id: 'silver', name: 'Silver', teams: '2 teams', gets: 'Medal, certificate and prize' },
  { id: 'bronze', name: 'Bronze', teams: '3 teams', gets: 'Medal, certificate and prize' },
  { id: 'mention', name: 'Honourable mention', teams: '4 teams', gets: 'Certificate and prize' },
  { id: 'finalist', name: 'Finalist', teams: 'Every team in the final', gets: 'Certificate' },
]

export const SPECS = [
  {
    title: 'Executive summary',
    rows: [
      ['Length', '2 pages at most, no cover page'],
      ['Top of page one', 'Team name, members, advisor, affiliation and address, category'],
      ['Language', 'English'],
      ['Layout', 'A4, 2.5 cm margins, Times New Roman 12 pt, 1.15 spacing'],
      ['File', 'PDF, 10 MB at most'],
      ['File name', 'SEED2027_Category_TeamName_ExecutiveSummary.pdf'],
      ['Note', 'One document per team. It cannot be changed after you send it.'],
    ],
  },
  {
    title: 'Documentation video',
    rows: [
      ['Length', '3 to 5 minutes'],
      ['Format', 'MP4, landscape 16:9, 720p or higher'],
      ['Language', 'English, subtitles recommended'],
      ['File', '500 MB at most'],
    ],
  },
  {
    title: 'Digital poster (finalists)',
    rows: [
      ['Size', 'A0, landscape, 300 dpi for print'],
      ['Contents', 'Title, authors and affiliations, introduction, method, results and discussion, conclusion, impact, references'],
      ['File', 'JPG or PNG, 20 MB at most, in English'],
      ['Deadline', 'Two days before the final'],
    ],
  },
]

export const TERMS = [
  ['Submission and confidentiality', ['Submitted documents are not returned.', 'Ideas and business plans stay confidential during the review.']],
  ['Disqualification and prizes', ['Awards may be cancelled and prize money reclaimed if the project has won a similar competition or receives external incubation support.', 'The same applies to plagiarism or any dishonest conduct.']],
  ['Legal responsibility', ["Participants are responsible for any legal consequences of using others' intellectual property without permission.", 'If a legal issue comes up later, awards may be revoked and liability stays with the participant.']],
  ['Intellectual property', ['We strongly encourage you to apply for protection before or during the competition.', 'The organizers are not responsible for losses caused by missing protection.']],
  ['Changes to an application', ['Team name, project title, members and category cannot change after the deadline.', 'A member may be removed if necessary.']],
  ['Evaluation and awards', ['If no entry meets the standard, an award may be left open.', 'Prize amounts and the number of winners may change with the quality of the entries.']],
  ['Schedule changes', ['Event details and dates may change if the organizers need to change them.']],
  ['Health and safety', ['Everyone must follow the health and safety protocols on site.']],
]
