import heroImage from '../assets/images/couple-3.jpg'
import couple1 from '../assets/images/couple-1.jpg'
import couple2 from '../assets/images/couple-2.jpg'
import couple3 from '../assets/images/couple-3.jpg'
import couple4 from '../assets/images/couple-4.jpg'
import couple5 from '../assets/images/couple-5.jpg'
import couple6 from '../assets/images/couple-6.jpg'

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

export const galleryPhotos = [
  {
    src: couple1,
    alt: 'A tender moment between Salin and Thyda',
    caption: 'Our quiet moments',
    featured: true,
  },
  { src: couple2, alt: 'Salin and Thyda together in a romantic portrait', caption: 'Together, always' },
  { src: couple3, alt: 'Salin and Thyda sharing a quiet glance', caption: 'Quietly in love' },
  { src: couple4, alt: 'Portrait of the bride, Thyda', caption: 'The bride' },
  { src: couple5, alt: 'Romantic portrait of Salin and Thyda', caption: 'Our favourite place' },
  { src: couple6, alt: 'Salin and Thyda holding each other close', caption: 'Holding on to forever' },
]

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
    icon: 'bi-heart',
    title: 'ពិធីមង្គលការ',
    titleEn: 'Wedding Ceremony',
    date: '18 January 2027',
    time: '05:00 PM',
    day: '18',
    dayKh: '១៨',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    timeKh: 'ម៉ោង ៥:០០ ល្ងាច',
    description: 'ពិធីកាត់សក់ បង្វេចខ្សែដៃ និងពិធីដ៏ពិសិដ្ឋនៃជីវិតគូស្វាមីភរិយា។',
  },
  {
    icon: 'bi-stars',
    title: 'ពិធីជប់លៀង',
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

export const wedding = {
  couple,
  groom,
  bride,
  weddingDate,
  countdownTarget: `${weddingDate}T00:00:00+07:00`,
  navLinks,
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
}
