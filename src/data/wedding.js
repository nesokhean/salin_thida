import heroImage from '../assets/images/couple-5.jpg'
import couple1 from '../assets/images/couple-1.jpg'
import couple2 from '../assets/images/couple-2.jpg'
import couple3 from '../assets/images/couple-3.jpg'
import couple4 from '../assets/images/couple-4.jpg'
import couple5 from '../assets/images/couple-5.jpg'
import couple6 from '../assets/images/couple-6.jpg'

export const couple = {
  groom: { en: 'SALIN', kh: 'សាលីន' },
  bride: { en: 'THYDA', kh: 'ធីតា' },
  monogram: 'S ❤ T',
}

export const navLinks = [
  { label: 'ទំព័រដើម', href: '#home' },
  { label: 'រឿងរ៉ាវស្នេហា', href: '#story' },
  { label: 'វិចិត្រសាល', href: '#gallery' },
  { label: 'កម្មវិធីមង្គលការ', href: '#events' },
  { label: 'ទីតាំង', href: '#location' },
  { label: 'RSVP', href: '#rsvp' },
]

export const wedding = {
  couple,
  hero: {
    eyebrow: 'Our Wedding Day',
    image: heroImage,
    dateDisplay: '17 • 01 • 2027',
    dateEn: '17 January 2027',
    dateKh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧',
    invitationKh:
      'យើងខ្ញុំសូមអញ្ជើញលោកអ្នកចូលរួមក្នុងថ្ងៃដ៏មានអត្ថន័យ និងពិសេសបំផុតនៃជីវិតរបស់យើងខ្ញុំ។',
  },
  // Cambodia time (UTC+7)
  countdownTarget: '2027-01-17T17:00:00+07:00',
  hashtag: '#SalinAndThyda',
  invitation: {
    headingKh: 'សេចក្ដីអញ្ជើញ',
    introKh:
      'ដោយក្តីគោរព និងសេចក្តីស្រឡាញ់ យើងខ្ញុំសូមគោរពអញ្ជើញ លោក លោកស្រី អ្នកនាង កញ្ញា ព្រមទាំងបុត្រធីតា ចូលរួមអបអរសាទរពិធីមង្គលការរបស់យើងខ្ញុំ។',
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
}

export const loveStory = [
  {
    year: '2019',
    title: 'The First Meeting',
    titleKh: 'ថ្ងៃដំបូងដែលពួកយើងបានស្គាល់គ្នា',
    text: 'A quiet afternoon, a shared coffee and a conversation that never really ended.',
  },
  {
    year: '2020',
    title: 'Our First Date',
    titleKh: 'ពេលវេលាដ៏ស្រស់ស្អាតដែលចាប់ផ្តើមពីមិត្តភាព',
    text: 'Long walks, laughter and the first feeling that this friendship could become something more.',
  },
  {
    year: '2023',
    title: 'A New Chapter',
    titleKh: 'យើងបានសម្រេចចិត្តដើរជាមួយគ្នា',
    text: 'Through every season and every distance, we chose each other, again and again.',
  },
  {
    year: '2026',
    title: 'Forever Begins',
    titleKh: 'ថ្ងៃដែលពួកយើងចាប់ផ្តើមជីវិតជាមួយគ្នា',
    text: 'With grateful hearts and our families beside us, we step into a lifetime together.',
  },
]

export const weddingMusic = {
  title: 'Pleng Ka',
  artist: "I'mkizz Solonly",
  playlistUrl: 'https://api.soundcloud.com/playlists/173934539',
  pageUrl: 'https://soundcloud.com/imkizz-solonly/sets/pleng-ka',
}

export const galleryPhotos = [
  { src: couple1, alt: 'A tender moment between the couple', caption: 'Our quiet moments' },
  { src: couple2, alt: 'The couple together in a romantic portrait', caption: 'Together, always' },
  { src: couple3, alt: 'The couple sharing a quiet glance', caption: 'Quietly in love' },
  { src: couple4, alt: 'Portrait of the bride', caption: 'The bride' },
  { src: couple5, alt: 'Romantic portrait of the couple', caption: 'Our favourite place' },
  { src: couple6, alt: 'The couple holding each other close', caption: 'Holding on to forever' },
]

export const weddingEvents = [
  {
    icon: 'bi-flower2',
    title: 'ពិធីសូត្រមន្ត',
    titleEn: 'Traditional Blessing',
    day: '16',
    dayKh: '១៦',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    time: '05:00 PM',
    timeKh: 'ម៉ោង ៥:០០ ល្ងាច',
    description: 'ពិធីសូត្រមន្តជូនពរឱ្យគូស្វាមីភរិយាថ្មី មានសុភមង្គល និងសុខភាពល្អ។',
  },
  {
    icon: 'bi-gift',
    title: 'ពិធីហែជំនូន',
    titleEn: 'Gift Procession',
    day: '17',
    dayKh: '១៧',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    time: '08:00 AM',
    timeKh: 'ម៉ោង ៨:០០ ព្រឹក',
    description: 'ការហែជំនូនដ៏រីករាយ និងពោរពេញទៅដោយស្នាមញញឹមពីក្រុមគ្រួសារ។',
  },
  {
    icon: 'bi-heart',
    title: 'ពិធីមង្គលការ',
    titleEn: 'Wedding Ceremony',
    day: '17',
    dayKh: '១៧',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    time: '05:00 PM',
    timeKh: 'ម៉ោង ៥:០០ ល្ងាច',
    description: 'ពិធីកាត់សក់ បង្វេចខ្សែដៃ និងពិធីដ៏ពិសិដ្ឋនៃជីវិតគូស្វាមីភរិយា។',
  },
  {
    icon: 'bi-stars',
    title: 'ពិធីជប់លៀង',
    titleEn: 'Wedding Reception',
    day: '17',
    dayKh: '១៧',
    month: 'January',
    monthKh: 'មករា',
    year: '2027',
    yearKh: '២០២៧',
    time: '06:00 PM',
    timeKh: 'ម៉ោង ៦:០០ ល្ងាច',
    description: 'ពិភោជន៍សាច់ញាតិ ភ្ញៀវកិត្តិយស និងការអបអរសាទរយ៉ាងកក់ក្តៅ។',
  },
]

export const location = {
  nameKh: 'ភូមិកកោះ ឃុំតំបែរ ស្រុកតំបែរ ខេត្តត្បូងឃ្មុំ',
  nameEn: 'Kokoh Village, Tambe Commune, Tambe District, Tboung Khmum Province',
  venue: 'ផ្ទះក្រុមគ្រួសារកូនក្រមុំ',
  dateKh: 'ថ្ងៃទី១៦–១៧ ខែមករា ឆ្នាំ២០២៧',
  time: '05:00 PM',
  timeKh: 'ម៉ោង ៥:០០ ល្ងាច',
  mapEmbed:
    'https://maps.google.com/maps?q=Kokoh%20Village%2C%20Tambe%20Commune%2C%20Tambe%20District%2C%20Tboung%20Khmum%20Province%2C%20Cambodia&t=&z=13&ie=UTF8&iwloc=&output=embed',
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=Kokoh%20Village%2C%20Tambe%20Commune%2C%20Tambe%20District%2C%20Tboung%20Khmum%20Province%2C%20Cambodia',
}

export const sampleWishes = []
