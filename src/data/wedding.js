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

const weddingDate = '2027-01-17'

export const groom = {
  khmer: 'សាលីន',
  english: 'SALIN',
  kh: 'សាលីន',
  en: 'SALIN',
}

export const bride = {
  khmer: 'ធីតា',
  english: 'THYDA',
  kh: 'ធីតា',
  en: 'THYDA',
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
  { label: 'RSVP', href: '#rsvp' },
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
    year: '2026',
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
      ? 'Salin and Thyda in a romantic pre-wedding portrait'
      : `Salin and Thyda pre-wedding portrait ${index + 1}`,
  caption: galleryCaptions[index],
  featured: index === 0,
}))

export const weddingEvents = [
  {
    icon: 'bi-flower2',
    title: 'ពិធីសូត្រមន្ត',
    titleEn: 'Traditional Blessing',
    date: '17 January 2027',
    time: '05:00 PM',
    day: '17',
    dayKh: '១៧',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    timeKh: 'ម៉ោង ៥:០០ ល្ងាច',
    description: 'ពិធីសូត្រមន្តជូនពរឱ្យគូស្វាមីភរិយាថ្មី មានសុភមង្គល និងសុខភាពល្អ។',
  },
  {
    icon: 'bi-gift',
    title: 'ពិធីហែជំនូន',
    titleEn: 'Gift Procession',
    date: '18 January 2027',
    time: '08:00 AM',
    day: '18',
    dayKh: '១៨',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    timeKh: 'ម៉ោង ៨:០០ ព្រឹក',
    description: 'ការហែជំនូនដ៏រីករាយ និងពោរពេញទៅដោយស្នាមញញឹមពីក្រុមគ្រួសារ។',
  },
  {
    icon: 'bi-scissors',
    title: 'ពិធីកាត់សក់',
    titleEn: 'Hair Cutting Ceremony',
    date: '18 January 2027',
    time: '09:30 AM to 10:30 AM',
    day: '18',
    dayKh: '១៨',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    timeKh: 'ម៉ោង ០៩:៣០ ព្រឹក ដល់ ម៉ោង ១០:៣០ ព្រឹក',
    description: 'ពិធីកាត់សក់ជាទំនៀមទម្លាប់ខ្មែរ តំណាងឱ្យការចាប់ផ្តើមជីវិតថ្មីរបស់គូស្វាមីភរិយា។',
  },
  {
    icon: 'bi-heart',
    title: 'ពិធីសំពះផ្ទឹម',
    titleEn: 'Blessing & Union Ceremony',
    date: '18 January 2027',
    time: '10:30 AM to 11:30 AM',
    day: '18',
    dayKh: '១៨',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    timeKh: 'ម៉ោង ១០:៣០ ព្រឹក ដល់ ម៉ោង ១១:៣០ ព្រឹក',
    description: 'ពិធីសំពះផ្ទឹម បង្វេចខ្សែដៃ និងការជូនពរដ៏ពិសិដ្ឋពីម្តាយឪពុក និងញាតិមិត្ត។',
  },
  {
    icon: 'bi-stars',
    title: 'ពិធីទទួលភ្ញៀវ',
    titleEn: 'Wedding Reception',
    date: '18 January 2027',
    time: '06:00 PM',
    day: '18',
    dayKh: '១៨',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    timeKh: 'ម៉ោង ៦:០០ ល្ងាច',
    description: 'ពិភោជន៍សាច់ញាតិ ភ្ញៀវកិត្តិយស និងការអបអរសាទរយ៉ាងកក់ក្តៅ។',
  },
]

const addressKh = 'ភូមិកកោះ ឃុំតំបែរ ស្រុកតំបែរ ខេត្តត្បូងឃ្មុំ'
const addressEn = 'Kokoh Village, Tambe Commune, Tambe District, Tboung Khmum Province, Cambodia'
const mapsQuery = encodeURIComponent(addressEn)

export const location = {
  khmer: addressKh,
  english: addressEn,
  mapsUrl: '',
  nameKh: addressKh,
  nameEn: addressEn,
  venue: 'ផ្ទះក្រុមគ្រួសារកូនក្រមុំ',
  dateKh: 'ថ្ងៃទី១៧–១៨ ខែមករា ឆ្នាំ២០២៧',
  time: '05:00 PM',
  timeKh: 'ម៉ោង ៥:០០ ល្ងាច',
  mapEmbed: `https://www.google.com/maps?q=${mapsQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`,
  mapsLink: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
}

export const sampleWishes = []

export const wedding = reactive({
  couple,
  groom,
  bride,
  weddingDate,
  countdownTarget: `${weddingDate}T00:00:00+07:00`,
  navLinks,
  introImage,
  hero: {
    eyebrow: 'OUR WEDDING DAY',
    image: heroImage,
    dateDisplay: '17 – 18 • 01 • 2027',
    dateEn: '17–18 January 2027',
    dateKh: 'ថ្ងៃទី១៧–១៨ ខែមករា ឆ្នាំ២០២៧',
    invitationLinesKh: [
      'ក្តីស្រឡាញ់របស់យើង',
      'នឹងចាប់ផ្តើមជំពូកថ្មី',
      'ជាមួយគ្នាជារៀងរហូត',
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
    headingKh: 'សេចក្ដីអញ្ជើញ',
    introKh:
      'ដោយក្តីគោរព និងសេចក្តីស្រឡាញ់ យើងខ្ញុំសូមគោរពអញ្ជើញ លោក លោកស្រី អ្នកនាងកញ្ញា ចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ។',
    parents: {
      groom: {
        role: 'ខាងកូនកំលោះ',
        names: 'ក្រុមគ្រួសារខាងកូនកំលោះ',
      },
      bride: {
        role: 'ខាងកូនក្រមុំ',
        names: 'ក្រុមគ្រួសារខាងកូនក្រមុំ',
      },
    },
    closingKh: 'វត្តមានរបស់លោកអ្នក គឺជាកិត្តិយស និងជាអំណរដ៏ធំបំផុតសម្រាប់យើងខ្ញុំ។',
  },
  location,
  events: weddingEvents,
  gallery: galleryPhotos,
  story: loveStory,
  wishes: sampleWishes,
  music: {
    title: 'អប្សរលើដី',
    playlistUrl: 'https://api.soundcloud.com/tracks/2433323784',
    pageUrl: 'https://soundcloud.com/tholsophiti-music/dmfrsnyxseou',
  },
  hashtag: '#SalinAndThyda',
})
