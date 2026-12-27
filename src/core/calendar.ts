export type Stance = 'ATHEIST' | 'AGNOSTIC'

export interface Person {
  id: string
  name: string
  shortDate: string
  month: number
  day: number
  birthYear: number
  deathYear?: number
  birthLabel: string
  lifespan: string
  field: string
  panelMeta: string
  bio: string
  stance: Stance
  belief: string
  portrait?: string
}

export const people: Person[] = [
  {
    id: 'hawking',
    name: 'Stephen Hawking',
    shortDate: 'JAN 08',
    month: 1,
    day: 8,
    birthYear: 1942,
    deathYear: 2018,
    birthLabel: 'January 8, 1942',
    lifespan: 'January 8, 1942 - March 14, 2018',
    field: 'Theoretical physics and cosmology',
    panelMeta: 'Cosmologist · b. 1942',
    bio: `Theoretical physicist and cosmologist. His work on black holes and the Big Bang, including Hawking radiation and the Penrose-Hawking singularity theorems, reshaped modern cosmology, and A Brief History of Time carried it to millions. Diagnosed with ALS at 21 and given two years to live, he kept working for more than five decades.`,
    stance: 'ATHEIST',
    belief: `Hawking was an outspoken atheist. In The Grand Design he wrote that it is not necessary to invoke God to light the blue touch paper and set the universe going, and in Brief Answers to the Big Questions he called heaven "a fairy story for people afraid of the dark."`,
  },
  {
    id: 'dawkins',
    name: 'Richard Dawkins',
    shortDate: 'MAR 26',
    month: 3,
    day: 26,
    birthYear: 1941,
    birthLabel: 'March 26, 1941',
    lifespan: 'March 26, 1941 - Present',
    field: 'Evolutionary biology and ethology',
    panelMeta: 'Biologist · b. 1941',
    bio: `Evolutionary biologist, ethologist and popular-science writer. His 1976 book The Selfish Gene reframed evolution around the gene as the unit of selection and introduced the idea of the "meme"; later works including The Blind Watchmaker and Climbing Mount Improbable defended natural selection as the explanation for life's apparent design. He was Oxford's Professor for the Public Understanding of Science from 1995 to 2008, and The God Delusion made him the most prominent and controversial atheist voice of his generation.`,
    stance: 'ATHEIST',
    belief: `Dawkins is one of the most prominent and outspoken atheists of his generation. In The God Delusion he wrote: "We are all atheists about most of the gods that humanity has ever believed in. Some of us just go one god further." He argues that faith is belief without evidence and that religious doctrine deserves no special exemption from rational criticism.`,
  },
  {
    id: 'feynman',
    name: 'Richard Feynman',
    shortDate: 'MAY 11',
    month: 5,
    day: 11,
    birthYear: 1918,
    deathYear: 1988,
    birthLabel: 'May 11, 1918',
    lifespan: 'May 11, 1918 - February 15, 1988',
    field: 'Quantum physics',
    panelMeta: 'Physicist · b. 1918',
    bio: `Theoretical physicist and 1965 Nobel laureate for quantum electrodynamics. He invented Feynman diagrams, worked on the atomic bomb at Los Alamos, and later demonstrated the Challenger shuttle O-ring failure in ice water. His lectures and books made him the Great Explainer.`,
    stance: 'AGNOSTIC',
    belief: `Feynman described himself as an agnostic and lived by uncertainty. "I can live with doubt and uncertainty and not knowing," he said. "I think it's much more interesting to live not knowing than to have answers which might be wrong."`,
  },
  {
    id: 'turing',
    name: 'Alan Turing',
    shortDate: 'JUN 23',
    month: 6,
    day: 23,
    birthYear: 1912,
    deathYear: 1954,
    birthLabel: 'June 23, 1912',
    lifespan: 'June 23, 1912 - June 7, 1954',
    field: 'Mathematics and computer science',
    panelMeta: 'Computing · b. 1912',
    bio: `Mathematician, logician and cryptanalyst. His Turing machine laid the theoretical foundation for computer science, his Enigma codebreaking at Bletchley Park shortened the war, and the Turing test helped define artificial intelligence. Prosecuted for his homosexuality, he died in 1954 and received a royal pardon in 2013.`,
    stance: 'ATHEIST',
    belief: `Brought up in the Church of England, Turing became an atheist. In Computing Machinery and Intelligence (1950) he made the "theological objection" the first argument against thinking machines and found it wanting, treating soul and God as assertions without evidence.`,
  },
  {
    id: 'franklin',
    name: 'Rosalind Franklin',
    shortDate: 'JUL 25',
    month: 7,
    day: 25,
    birthYear: 1920,
    deathYear: 1958,
    birthLabel: 'July 25, 1920',
    lifespan: 'July 25, 1920 - April 16, 1958',
    field: 'Chemistry and X-ray crystallography',
    panelMeta: 'Chemistry · b. 1920',
    bio: `Chemist and X-ray crystallographer. Her Photo 51 and diffraction data were the key to the double-helix model of DNA; she also did vital work on coal, graphite and the tobacco mosaic virus. She died of ovarian cancer at 37, four years before the Nobel Prize for DNA was awarded.`,
    stance: 'ATHEIST',
    belief: `Culturally Jewish, Franklin was not religious; Humanists UK remembers her as an atheist and humanist. In a 1940 letter to her father she wrote that faith in this world was "perfectly possible without faith in another world," and that science, based on fact, experience and experiment, gave a partial explanation of life.`,
  },
  {
    id: 'sagan',
    name: 'Carl Sagan',
    shortDate: 'NOV 09',
    month: 11,
    day: 9,
    birthYear: 1934,
    deathYear: 1996,
    birthLabel: 'November 9, 1934',
    lifespan: 'November 9, 1934 - December 20, 1996',
    field: 'Astronomy and planetary science',
    panelMeta: 'Astronomy · b. 1934',
    bio: `Astronomer and planetary scientist. He explained the greenhouse effect on Venus and studied the planets, and his Cosmos series and Pale Blue Dot made him the most widely heard science communicator of his time. He helped send the Voyager record into interstellar space.`,
    stance: 'AGNOSTIC',
    belief: `Sagan called himself an agnostic, not an atheist: "An atheist is someone who is certain that God does not exist, someone who has compelling evidence against the existence of God. I know of no such compelling evidence." He found reverence enough in the cosmos, and spoke of God in Spinoza's sense as the laws of nature, not a person.`,
  },
]

const portraitFiles: Record<string, string> = {
  hawking: '/stephen_hawking.webp',
  dawkins: '/dawkins.jpg',
  feynman: '/RichardFeynman.jpg',
  turing: '/Alan_Turing_Aged_16.jpg',
  franklin: '/rosalind.jpg',
  sagan: '/sagan1.jpg',
}

for (const p of people) {
  p.portrait = portraitFiles[p.id]
}

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

function ymd(d: Date): string {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`
}

function utcStamp(d: Date): string {
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
    d.getUTCHours(),
  )}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
}

function nextOccurrence(month: number, day: number, from: Date = new Date()): Date {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  let date = new Date(from.getFullYear(), month - 1, day)
  if (date.getTime() < today.getTime()) {
    date = new Date(from.getFullYear() + 1, month - 1, day)
  }
  return date
}

function addDays(d: Date, n: number): Date {
  const copy = new Date(d)
  copy.setDate(copy.getDate() + n)
  return copy
}

export function buildIcs(): string {
  const stamp = utcStamp(new Date())
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//The Atheist Almanac//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:The Atheist Almanac',
  ]

  for (const p of people) {
    const start = nextOccurrence(p.month, p.day)
    const end = addDays(start, 1)
    const years = `${p.birthYear}${p.deathYear ? `-${p.deathYear}` : ''}`

    lines.push(
      'BEGIN:VEVENT',
      `UID:${p.id}-birthday@atheist-almanac`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(start)}`,
      `DTEND;VALUE=DATE:${ymd(end)}`,
      'RRULE:FREQ=YEARLY',
      `SUMMARY:${p.name}'s birthday`,
      `DESCRIPTION:Birth anniversary of ${p.name} (${years}). ${p.field}. Added from The Atheist Almanac.`,
      'END:VEVENT',
    )
  }

  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}

export function downloadIcs(): void {
  const ics = buildIcs()
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'atheist-almanac.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
