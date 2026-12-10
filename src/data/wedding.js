import { reactive } from 'vue'
import photo01 from '../assets/images/couple-01.jpeg'
import photo02 from '../assets/images/couple-02.jpeg'
import photo03 from '../assets/images/couple-03.jpeg'
import photo04 from '../assets/images/couple-04.jpeg'
import photo05 from '../assets/images/couple-05.jpeg'
import photo06 from '../assets/images/couple-06.jpeg'
import photo07 from '../assets/images/couple-07.jpeg'
import photo08 from '../assets/images/couple-08.jpeg'
import photo09 from '../assets/images/couple-09.jpeg'
import photo10 from '../assets/images/couple-10.jpeg'
import photo11 from '../assets/images/couple-11.jpeg'
import photo12 from '../assets/images/couple-12.jpeg'
import photo13 from '../assets/images/couple-13.jpeg'
import photo14 from '../assets/images/couple-14.jpeg'
import photo15 from '../assets/images/couple-15.jpeg'
import photo16 from '../assets/images/couple-16.jpeg'
import photo17 from '../assets/images/couple-17.jpeg'
import photo18 from '../assets/images/couple-18.jpeg'
import photo19 from '../assets/images/couple-19.jpeg'
import photo20 from '../assets/images/couple-20.jpeg'
import photo21 from '../assets/images/couple-21.jpeg'

const heroImage = photo01
const introImage = photo02

const weddingDate = '2027-01-18'

export const groom = {
  khmer: 'សាលីន',
  english: 'SALIN',
  fullNameEn: 'Run Salin',
  kh: 'សាលីន',
  en: 'SALIN',
}

export const bride = {
  khmer: 'ធីតា',
  english: 'THIDA',
  fullNameEn: 'Thuok Thida',
  kh: 'ធីតា',
  en: 'THIDA',
}

export const couple = {
  groom,
  bride,
  monogram: 'S ❤ T',
}

export const navLinks = [
  { label: 'ទំព័រដើម', href: '#home' },
  { label: 'រឿងរ៉ាវស្នេហា', href: '#story' },
  { label: 'វិចិត្រសាល', href: '#gallery' },
  { label: 'សេចក្ដីអញ្ជើញ', href: '#invitation' },
  { label: 'កម្មវិធី', href: '#events' },
  { label: 'ទីតាំង', href: '#location' },
]

export const loveStory = [
  {
    year: '2025',
    title: 'FIRST MEETING',
    titleKh: 'ការជួបគ្នាលើកដំបូង',
    text: 'The moment our paths first crossed.',
  },
  {
    year: '2026',
    title: 'DATING',
    titleKh: 'ការចាប់ផ្តើមជាគូ',
    text: 'What began as friendship grew into something more.',
  },
  {
    year: '2026',
    title: 'NEW CHAPTER',
    titleKh: 'ជំពូកថ្មី',
    text: 'Through every season, we chose each other again and again.',
  },
  {
    year: '2027',
    title: 'FOREVER BEGINS',
    titleKh: 'ជារៀងរហូត',
    text: 'With grateful hearts and our families beside us, our forever begins.',
  },
]

const galleryCaptions = [
  'Our forever begins',
  'A quiet glance',
  'Together, always',
  'In your eyes',
  'The way you smile',
  'Our favourite place',
  'Holding on to forever',
  'Just the two of us',
  'Love in every frame',
  'A moment to remember',
  'With all my heart',
  'You and me',
  'Counting our blessings',
  'A love like ours',
  'Wherever you are',
  'My favourite person',
  'Our beautiful story',
  'Always and forever',
  'Two hearts, one journey',
  'The best is yet to come',
  'Home is with you',
]

export const galleryPhotos = [
  photo01,
  photo02,
  photo03,
  photo04,
  photo05,
  photo06,
  photo07,
  photo08,
  photo09,
  photo10,
  photo11,
  photo12,
  photo13,
  photo14,
  photo15,
  photo16,
  photo17,
  photo18,
  photo19,
  photo20,
  photo21,
].map((src, index) => ({
  src,
  alt:
    index === 0
      ? 'Run Salin and Thuok Thida in a romantic pre-wedding portrait'
      : `Run Salin and Thuok Thida pre-wedding portrait ${index + 1}`,
  caption: galleryCaptions[index],
  featured: index === 0,
}))

export const weddingEventDays = [
  {
    key: 'day1',
    dayLabelEn: 'Day 1 — Sunday, January 17, 2027',
    dayLabelKh: 'ថ្ងៃទី១ — ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧',
    date: '2027-01-17',
    events: [
      { time: '2:00 PM', timeKh: 'ម៉ោង ២:០០ រសៀល', titleKh: 'ពិធីក្រុងពាលី', icon: 'bi-flower2' },
      { time: '3:00 PM', timeKh: 'ម៉ោង ៣:០០ រសៀល', titleKh: 'ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត', icon: 'bi-brightness-alt-high' },
      { time: '4:00 PM', timeKh: 'ម៉ោង ៤:០០ រសៀល', titleKh: 'ពិធីជុំពលា និងបួងខាន់ស្លា', icon: 'bi-heart' },
      { time: '5:00 PM', timeKh: 'ម៉ោង ៥:០០ ល្ងាច', titleKh: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច', icon: 'bi-cup-hot' },
    ],
  },
  {
    key: 'day2',
    dayLabelEn: 'Day 2 — Monday, January 18, 2027',
    dayLabelKh: 'ថ្ងៃទី២ — ថ្ងៃចន្ទ ទី១៨ ខែមករា ឆ្នាំ២០២៧',
    date: '2027-01-18',
    events: [
      { time: '6:30 AM', timeKh: 'ម៉ោង ៦:៣០ ព្រឹក', titleKh: 'ជួបជុំភ្ញៀវកិត្តិយស បងប្អូនញាតិមិត្តដើម្បីរៀបចំពិធីហែជំនូន', icon: 'bi-people' },
      { time: '7:00 AM', timeKh: 'ម៉ោង ៧:០០ ព្រឹក', titleKh: 'ពិធីហែជំនូន ៨ហាក់ណាស់ ចូលរោងជ័យ និងអញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលព្រឹក', icon: 'bi-gift' },
      { time: '8:00 AM', timeKh: 'ម៉ោង ៨:០០ ព្រឹក', titleKh: 'ពិធីជូនផ្កាស្លា ពិសាស្លា និងពិធីរៀបរាប់ផ្លែឈើ', icon: 'bi-flower1' },
      { time: '9:00 AM', timeKh: 'ម៉ោង ៩:០០ ព្រឹក', titleKh: 'ពិធីកាត់សក់បង្កក់ចម្រើនកេសា', icon: 'bi-scissors' },
      { time: '10:30 AM', timeKh: 'ម៉ោង ១០:៣០ ព្រឹក', titleKh: 'ពិធីកូនប្រុស កូនស្រីស្បថចំពោះពេលា ផ្ទឹមចងដៃ ជូនផ្លែឈើ បង្ហាញពិល បាចផ្កាស្លា ព្រះថោងតោងជាយ', icon: 'bi-heart-fill' },
      { time: '12:30 PM', timeKh: 'ម៉ោង ១២:៣០ ថ្ងៃត្រង់', titleKh: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារថ្ងៃត្រង់', icon: 'bi-sun' },
      { time: '4:00 PM', timeKh: 'ម៉ោង ៤:០០ ល្ងាច', titleKh: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនាហារដោយមេត្រីភាព', icon: 'bi-stars' },
    ],
  },
]

// Flat list for backwards-compatible admin/event consumers (Firestore shape).
export const weddingEvents = weddingEventDays.flatMap((day) =>
  day.events.map((event) => ({
    icon: event.icon,
    title: event.titleKh,
    titleEn: '',
    date: day.date === '2027-01-17' ? '17 January 2027' : '18 January 2027',
    time: event.time,
    day: day.date === '2027-01-17' ? '17' : '18',
    dayKh: day.date === '2027-01-17' ? '១៧' : '១៨',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    timeKh: event.timeKh,
    description: event.titleKh,
    dayKey: day.key,
  })),
)

const venueCoordinates = '12.054864,105.859186'
const mapsQuery = encodeURIComponent(venueCoordinates)

export const parents = {
  groom: {
    labelKh: 'មាតាបិតាខាងកូនប្រុស',
    labelEn: "Groom's Parents",
    father: 'លោក ប្រាក់ សារុន',
    mother: 'លោកស្រី អ៊ួច ធួក',
  },
  bride: {
    labelKh: 'មាតាបិតាខាងកូនស្រី',
    labelEn: "Bride's Parents",
    father: 'លោក លី ធួក',
    mother: 'លោកស្រី ឈួន ស៊ីនិត',
  },
}

export const weddingDates = {
  day1: {
    date: '2027-01-17',
    dayLabelEn: 'Sunday, January 17, 2027',
    dayLabelKh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧',
  },
  day2: {
    date: '2027-01-18',
    dayLabelEn: 'Monday, January 18, 2027',
    dayLabelKh: 'ថ្ងៃចន្ទ ទី១៨ ខែមករា ឆ្នាំ២០២៧',
  },
  lunarKh: 'ថ្ងៃចន្ទ ១១កើត ខែបុស្ស ឆ្នាំម្សាញ់ អដ្ឋស័ក ព.ស. ២៥៧០',
}

export const location = {
  khmer: 'នៅគេហដ្ឋានខាងស្រី ភូមិកកោះ ឃុំតំបែ ស្រុកតំបែ ខេត្តត្បូងឃ្មុំ',
  english:
    "Bride's Residence, Kakoh Village, Tambae Commune, Tambae District, Tboung Khmum Province, Cambodia",
  mapsUrl: 'https://maps.app.goo.gl/d5V1jm5Wno8g7EKfA',
  nameKh: 'នៅគេហដ្ឋានខាងស្រី ភូមិកកោះ ឃុំតំបែ ស្រុកតំបែ ខេត្តត្បូងឃ្មុំ',
  nameEn:
    "Bride's Residence, Kakoh Village, Tambae Commune, Tambae District, Tboung Khmum Province, Cambodia",
  venue: 'នៅគេហដ្ឋានខាងស្រី',
  venueEn: "Bride's Residence",
  dateKh: 'ថ្ងៃចន្ទ ទី១៨ ខែមករា ឆ្នាំ២០២៧',
  dateEn: 'Monday, January 18, 2027',
  time: '4:00 PM',
  timeKh: 'ម៉ោង ៤:០០ នាទីល្ងាច',
  mapEmbed: `https://www.google.com/maps?q=${mapsQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
  mapsLink: 'https://maps.app.goo.gl/d5V1jm5Wno8g7EKfA',
}

export const sampleWishes = []

export const wedding = reactive({
  couple,
  groom,
  bride,
  parents,
  weddingDate,
  weddingDates,
  countdownTarget: `${weddingDate}T16:00:00+07:00`,
  navLinks,
  introImage,
  hero: {
    eyebrow: 'OUR WEDDING DAY',
    image: heroImage,
    dateDisplay: '17 – 18 • 01 • 2027',
    dateEn: '17–18 January 2027',
    dateKh: 'ថ្ងៃទី១៧–១៨ ខែមករា ឆ្នាំ២០២៧',
    lunarKh: weddingDates.lunarKh,
    invitationLinesKh: [
      'សូមគោរពអញ្ជើញ',
      'ចូលរួមជាភ្ញៀវកិត្តិយស',
      'ក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ',
    ],
  },
  coupleIntro: {
    heading: 'THE COUPLE',
    linesKh: [
      'មនុស្សពីរនាក់',
      'បេះដូងពីរ',
      'ក្តីស្រឡាញ់មួយ',
      'និងអនាគតមួយដែលនឹងដើរជាមួយគ្នា។',
    ],
  },
  invitation: {
    headingKh: 'សិរីមង្គលអាពាហ៍ពិពាហ៍',
    introKh:
      'យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្តម លោកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាងកញ្ញា អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធិពរជ័យ សិរីសួស្តី ជ័យមង្គល ក្នុងពិធីអាពាហ៍ពិពាហ៍ របស់យើងខ្ញុំទាំងពីរ។',
    introEn:
      'Request the honor of Your presence on the auspicious occasion of the wedding reception of our children.',
    detailsEn:
      "On Monday, January 18, 2027, at 4:00 PM, at the bride's residence in Kakoh Village, Tambae Commune, Tambae District, Tboung Khmum Province. Thank you!",
    parents,
    closingKh: 'វត្តមានឯកឧត្តម លោកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាងកញ្ញា គឺជាកិត្តិយសដ៏ឧត្តុង្គឧត្តម ចំពោះគ្រួសាររបស់យើងខ្ញុំទាំងពីរ។',
  },
  reception: {
    date: '2027-01-18',
    dateEn: 'Monday, January 18, 2027',
    dateKh: 'ថ្ងៃចន្ទ ទី១៨ ខែមករា ឆ្នាំ២០២៧',
    time: '4:00 PM',
    timeKh: 'ម៉ោង ៤:០០ នាទីល្ងាច',
  },
  location,
  eventDays: weddingEventDays,
  events: weddingEvents,
  gallery: galleryPhotos,
  story: loveStory,
  wishes: sampleWishes,
  music: {
    title: 'អប្សរលើដី',
    playlistUrl: 'https://api.soundcloud.com/tracks/2433323784',
    pageUrl: 'https://soundcloud.com/tholsophiti-music/dmfrsnyxseou',
  },
  hashtag: '#SalinAndThida',
})
