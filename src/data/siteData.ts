/**
 * ============================================================================
 * «ТУЛПАР АРАШАН — БИШКЕК» САЙТЫНЫН МААЛЫМАТТАРЫ
 * ============================================================================
 * Сүрөттөрдү, жылкылардын тизмесин, видеолорду жана байланыш номерлерин
 * ушул файлдан гана оңой алмаштырса болот.
 *
 * Сүрөт алмаштыруу үчүн:
 * 1. Жаңы сүрөттү `src/assets/images/` папкасына кошуңуз (же түз шилтеме жазыңыз).
 * 2. Төмөнкү `image:` талаасындагы жолду жаңы сүрөттүн атына алмаштырыңыз.
 */

export const SITE_CONFIG = {
  brandName: 'ТУЛПАР АРАШАН',
  brandFullTitle: 'ТУЛПАР АРАШАН — БИШКЕК',
  location: 'Бишкек, Арашан айылы, Кыргызстан',
  whatsappNumberRaw: '996700042870',
  whatsappDisplay: '+996 700 042 870',
  instagramHandle: '@tulpar.arashan_bishkek',
  instagramUrl: 'https://www.instagram.com/tulpar.arashan_bishkek',
  heroImage: '/src/assets/images/hero_tulpar_stallion_1798720083434.jpg',
  heroImageAlt: 'Тулпар Арашан — Польшадан келген таза кандуу кара айгыр, Ала-Тоонун фонунда',
  aboutImage: '/src/assets/images/tulpar_alpine_heritage_1798720086504.jpg',
  aboutImageAlt: 'Арашандын тоо этектериндеги таза кандуу тулпарлар',
  defaultWhatsappMessage:
    'Саламатсызбы! «Тулпар Арашан» сайтынан жазып жатам. Жылкылар тууралуу маалымат алгым келет.',
};

/**
 * WhatsApp чатына түз өтүүчү шилтеме түзүүчү жардамчы функция
 */
export function buildWhatsAppLink(customMessage?: string): string {
  const message = encodeURIComponent(customMessage ?? SITE_CONFIG.defaultWhatsappMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumberRaw}?text=${message}`;
}

export type HorsePurpose = 'сатуу' | 'той-топурга' | 'экөө тең';

export interface Horse {
  id: string;
  name: string;
  breed: string;
  color: string;
  age: string;
  height: string;
  purpose: HorsePurpose;
  purposeLabel: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  origin: string;
}

/**
 * ЖЫЛКЫЛАР КАТАЛОГУ
 * Ар бир жылкынын сүрөтүн жана маалыматын ушул жерден түзөтсө болот.
 */
export const HORSES: Horse[] = [
  {
    id: 'kara-tulpar',
    name: 'Кара Тулпар',
    breed: 'Таза кандуу польшалык',
    color: 'Кара',
    age: '5 жаш',
    height: '168 см',
    purpose: 'экөө тең',
    purposeLabel: 'Сатуу · Той-топурга',
    shortDescription:
      'Түркөйлүгү жок, токтоо мүнөздүү, сөөк-буту бекем кара айгыр. Семиз, келбеттүү, эл алдына чыкканга ылайык.',
    fullDescription:
      'Польшадан алынып келинген таза кандуу кара айгыр. Дене түзүлүшү пропорциялуу, көкүрөгү кенен, жалы коюу жана жүнү жылтырап турат. Сатууга да, кыргыздын салтанаттуу той-топурларына кошо турганга да толук даяр.',
    image: '/src/assets/images/horse_black_stallion_1798720084700.jpg',
    imageAlt: 'Кара Тулпар — Польшадан келген таза кандуу кара айгыр',
    origin: 'Польша',
  },
  {
    id: 'toru-han',
    name: 'Тору Хан',
    breed: 'Таза кандуу польшалык',
    color: 'Тору',
    age: '6 жаш',
    height: '170 см',
    purpose: 'сатуу',
    purposeLabel: 'Сатууга',
    shortDescription:
      'Бою узун, эттүү жана күчтүү тору айгыр. Чоң тойлордо жана өзүнчө чарба үчүн баалуу тандоо.',
    fullDescription:
      'Тору Хан — табигый сөөлөтү жана жүрүшү менен айырмаланган ири тулпар. Польшанын мыкты жылкы чарбасынан тандалып алынган. Ден соолугу чың, тоюту туруктуу, кардардын талабына жараша Арашандан келип көрүп кетүүгө болот.',
    image: '/src/assets/images/horse_bay_stallion_1798720085555.jpg',
    imageAlt: 'Тору Хан — Польшадан келген таза кандуу тору айгыр',
    origin: 'Польша',
  },
  {
    id: 'altyn-zhal',
    name: 'Алтын Жал',
    breed: 'Таза кандуу польшалык',
    color: 'Жээрде',
    age: '4 жаш',
    height: '166 см',
    purpose: 'той-топурга',
    purposeLabel: 'Той-топурга',
    shortDescription:
      'Жалтырак алтын-жээрде түстөгү сымбаттуу тулпар. Күйөө жолдош, конок тосуу жана сүрөткө түшүү үчүн эң кооз.',
    fullDescription:
      'Алтын Жал күн нурунда жездей жылтыраган сейрек түсү менен өзгөчөлөнөт. Адамга ыкташкан, коркпойт, үлпөт тойлордо, туулган күн жана улуттук салтанаттарда элдин көзүн сүйүнтөт.',
    image: '/src/assets/images/horse_chestnut_stallion_1798720085457.jpg',
    imageAlt: 'Алтын Жал — жээрде түстөгү таза кандуу польшалык тулпар',
    origin: 'Польша',
  },
  {
    id: 'ak-shumkar',
    name: 'Ак Шумкар',
    breed: 'Таза кандуу польшалык',
    color: 'Көк боз',
    age: '5 жаш',
    height: '169 см',
    purpose: 'экөө тең',
    purposeLabel: 'Сатуу · Той-топурга',
    shortDescription:
      'Күмүш-боз түстөгү келбеттүү, семиз, сөөлөттүү айгыр. Сейрек кездешкен түс жана мыкты кан тукуму.',
    fullDescription:
      'Ак Шумкар — «Тулпар Арашан» чарбасынын сыймыгы. Чың ден соолугу, салмактуу келбети жана жайдары мүнөзү менен кардарлардын ишенимине ээ. Сатып алуу же салтанатка буюртма берүү боюнча WhatsApp аркылуу байланышыңыз.',
    image: '/src/assets/images/horse_gray_stallion_1798720085797.jpg',
    imageAlt: 'Ак Шумкар — көк боз түстөгү таза кандуу польшалык айгыр',
    origin: 'Польша',
  },
];

export interface Advantage {
  index: string;
  title: string;
  description: string;
}

export const ADVANTAGES: Advantage[] = [
  {
    index: '01',
    title: 'Польшадан келген жылкылар',
    description:
      'Бардык тулпарлар Польшанын ишенимдүү жылкы чарбаларынан тандалып, таза кандуулугу жана ден соолугу текшерилип алынып келинген.',
  },
  {
    index: '02',
    title: 'Семиз, эттүү, келбеттүү аттар',
    description:
      'Жайлоонун таза абасында жана сапаттуу жем-чөптө багылгандыктан, аттардын сөөгү ири, эти семиз, жүнү жылтырак жана сөөлөтү бийик.',
  },
  {
    index: '03',
    title: 'Жылкыларды сатуу',
    description:
      'Жеке чарбаңызга, улуттук оюндарга же багып өстүрүүгө ылайыктуу атты жеринен көрүп, тандап сатып алууга мүмкүнчүлүк бар.',
  },
  {
    index: '04',
    title: 'Той-топурларга жылкы сунуштоо',
    description:
      'Үлпөт тойлорго, бешик тойго, юбилиейге жана ар кандай салтанаттарга татынакай, сабырдуу жана келбеттүү аттарды даярдап беребиз.',
  },
];

export type GalleryItemType = 'photo' | 'video';

export interface GalleryItem {
  id: string;
  type: GalleryItemType;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  /**
   * Видео болгондо: YouTube embed шилтемеси же түз .mp4 шилтемесин коюңуз.
   * Бош калтырылса, кардарды Instagram/WhatsApp видео көрүүгө багыттайт.
   */
  videoUrl?: string;
  duration?: string;
  span?: 'wide' | 'normal';
}

/**
 * ГАЛЕРЕЯ (Сүрөттөр жана видеолор)
 * Өз сүрөттөрүңүздү же видео шилтемелериңизди ушул тизмеге кошсоңуз болот.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    type: 'photo',
    title: 'Арашандын кечки тулпарлары',
    caption: 'Тоо этегиндеги таза кандуу польшалык жылкылардын кечки сейили.',
    image: '/src/assets/images/tulpar_alpine_heritage_1798720086504.jpg',
    imageAlt: 'Арашан тоолорундагы эки тулпар',
    span: 'wide',
  },
  {
    id: 'gal-2',
    type: 'photo',
    title: 'Кара Тулпар — профиль',
    caption: 'Сөөк-буту бекем, кара түстөгү 5 жашар таза кандуу айгыр.',
    image: '/src/assets/images/horse_black_stallion_1798720084700.jpg',
    imageAlt: 'Кара Тулпар айгырынын студиялык сүрөтү',
  },
  {
    id: 'gal-3',
    type: 'photo',
    title: 'Тору Хан',
    caption: 'Семиз, келбеттүү, бийиктиги 170 см болгон тору айгыр.',
    image: '/src/assets/images/horse_bay_stallion_1798720085555.jpg',
    imageAlt: 'Тору Хан айгыры',
  },
  {
    id: 'gal-4',
    type: 'video',
    title: 'Чарбадагы жүрүш — видеообзор',
    caption: 'Тулпарлардын жүрүшүн жана мүнөзүн жакындан көрүңүз. Жаңы видеолор Instagram баракчабызда.',
    image: '/src/assets/images/hero_tulpar_stallion_1798720083434.jpg',
    imageAlt: 'Тулпар Арашан видеообзору',
    duration: '01:15',
    span: 'wide',
  },
  {
    id: 'gal-5',
    type: 'photo',
    title: 'Алтын Жал',
    caption: 'Жээрде түстөгү сымбаттуу тулпар, салтанаттарга ылайыктуу.',
    image: '/src/assets/images/horse_chestnut_stallion_1798720085457.jpg',
    imageAlt: 'Алтын Жал сүрөтү',
  },
  {
    id: 'gal-6',
    type: 'photo',
    title: 'Ак Шумкар',
    caption: 'Сейрек кездешүүчү көк боз түстөгү польшалык айгыр.',
    image: '/src/assets/images/horse_gray_stallion_1798720085797.jpg',
    imageAlt: 'Ак Шумкар сүрөтү',
  },
];
