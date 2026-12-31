/**
 * ЧАТ-БОТТУН ЖООПТОРУ / ОТВЕТЫ ЧАТ-БОТА
 * Жылкылар жана байланыштар `siteData.ts` файлынан алынат, ошондуктан
 * каталогду өзгөртсөңүз, бот да жаңы маалымат менен жооп берет.
 */
import { buildWhatsAppLink, Horse, HORSES, SITE_CONFIG } from './siteData';

export type Lang = 'ky' | 'ru';

export interface BotLink {
  label: string;
  href: string;
}

export interface BotReply {
  lang: Lang;
  text: string;
  links?: BotLink[];
  /** Сүйлөшүү кайсы жылкы жөнүндө экенин эстеп калуу үчүн */
  horseId?: string;
}

/** Сөздүн башынан издейт: \b кириллица менен иштебейт. */
const words = (stems: string) => new RegExp(`(?<!\\p{L})(?:${stems})`, 'u');

const COLORS_RU: Record<string, { label: string; pattern: RegExp }> = {
  Кара: { label: 'вороной', pattern: words('ч[её]рн|ворон') },
  Тору: { label: 'гнедой', pattern: words('гнед|коричнев') },
  Жээрде: { label: 'рыжий', pattern: words('рыж|золот') },
  'Көк боз': { label: 'серый', pattern: words('сер(?:ый|ая|ого|ой|ую|ые)|бел') },
};

const PURPOSES_RU: Record<Horse['purpose'], string> = {
  сатуу: 'продажа',
  'той-топурга': 'для торжеств',
  'экөө тең': 'продажа и торжества',
};

export const CHAT_UI = {
  ky: {
    title: 'Тулпар жардамчы',
    subtitle: 'Автоматтык жооптор',
    open: 'Чат-ботту ачуу',
    close: 'Чатты жабуу',
    placeholder: 'Сурооңузду жазыңыз…',
    send: 'Жөнөтүү',
    log: 'Чат билдирүүлөрү',
    greeting:
      'Саламатсызбы! Мен «Тулпар Арашан» чат-ботумун. Жылкылар, баасы, той-топур же дарек боюнча сураңыз.',
    quick: ['Кандай жылкылар бар?', 'Баасы канча?', 'Тойго жылкы керек', 'Дарегиңер кайда?'],
  },
  ru: {
    title: 'Помощник Тулпар',
    subtitle: 'Автоматические ответы',
    open: 'Открыть чат-бот',
    close: 'Закрыть чат',
    placeholder: 'Напишите вопрос…',
    send: 'Отправить',
    log: 'Сообщения чата',
    greeting:
      'Здравствуйте! Я чат-бот «Тулпар Арашан». Спросите о лошадях, цене, торжествах или адресе.',
    quick: ['Какие есть лошади?', 'Сколько стоит?', 'Нужна лошадь на свадьбу', 'Где вы находитесь?'],
  },
} satisfies Record<Lang, unknown>;

const KYRGYZ = words(
  'салам|кандай|канча|кайда|кайсы|кана|барбы|жылкы|айгыр|керек|баасы|дарек|рахмат|рахмад|той|сатып ал|сатасы|болобу|жаш|бою|тууралуу|жөнүндө|эмне|ким|качан|жеткир'
);
const RUSSIAN = words(
  'здравств|привет|добр|как|сколько|скок|где|есть|лошад|кон[ьяи]|жереб|цен|стои|нужн|хочу|можно|куп|прода|адрес|свадьб|доставк|спасибо|что|кто|когда|расскаж|покаж|порода|телефон|оператор|возраст|рост'
);

function detectLang(text: string, current: Lang): Lang {
  if (/[өүң]/.test(text)) return 'ky';
  const ky = KYRGYZ.test(text);
  const ru = RUSSIAN.test(text);
  return ky === ru ? current : ky ? 'ky' : 'ru';
}

function findHorses(text: string): Horse[] {
  const byFullName = HORSES.filter((h) => text.includes(h.name.toLowerCase()));
  if (byFullName.length) return byFullName;

  const tokens = text.split(/[^\p{L}]+/u);
  return HORSES.filter((h) => {
    // «Тулпар» — бренддин да аты, ошондуктан ал боюнча издебейбиз.
    const nameParts = h.name.toLowerCase().split(' ').filter((p) => p.length > 3 && p !== 'тулпар');
    return (
      nameParts.some((p) => tokens.some((t) => t === p || (p.length > 4 && t.startsWith(p)))) ||
      ` ${tokens.join(' ')} `.includes(` ${h.color.toLowerCase()} `) ||
      COLORS_RU[h.color]?.pattern.test(text)
    );
  });
}

function ageRu(age: string): string {
  const n = parseInt(age, 10);
  if (Number.isNaN(n)) return age;
  const unit =
    n % 10 === 1 && n % 100 !== 11
      ? 'год'
      : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
        ? 'года'
        : 'лет';
  return `${n} ${unit}`;
}

function describe(h: Horse, lang: Lang): string {
  return lang === 'ky'
    ? `«${h.name}» — ${h.color.toLowerCase()}, ${h.age}, бою ${h.height}. ${h.purposeLabel}.`
    : `«${h.name}» — ${COLORS_RU[h.color]?.label ?? h.color}, ${ageRu(h.age)}, рост ${h.height}. Назначение: ${PURPOSES_RU[h.purpose]}.`;
}

type Intent =
  | 'price' | 'event' | 'delivery' | 'address' | 'contact' | 'origin'
  | 'buy' | 'catalog' | 'thanks' | 'greeting';

/** Тартиби маанилүү: биринчи дал келгени тандалат. */
const INTENTS: [Intent, RegExp][] = [
  ['delivery', words('жеткир|достав|перевоз')],
  ['price', words('баасы|баасын|баа(?!\\p{L})|канча (?:тур|сом|акча)|канчадан|цен|стои|прайс|почем|почём|сколько(?! (?:у вас |всего |есть )?(?:лошад|кон|лет))')],
  ['event', words('тойго|той-|той(?!\\p{L})|тойлор|үлпөт|улпот|юбилей|салтанат|майрам|свадьб|праздн|торжеств|мероприят|аренд|прокат|фотосес')],
  ['address', words('дарек|дареги|кайда|кайсы жер|жайгаш|адрес|где|наход|приехать|посмотреть|келип көр')],
  ['contact', words('байланыш|телефон|номер|чал|whatsapp|ватсап|вацап|инстаграм|instagram|оператор|адам менен|позвон|связ|контакт|менеджер')],
  ['origin', words('польш|пород|тукум|таза канд|кайдан|откуда|чистокров|кровн')],
  ['buy', words('сатып|сатасы|сатыл|сатуу|куп|покуп|прода')],
  ['catalog', words('жылкы|айгыр|каталог|аттар|лошад|кон[ьяие]|жереб')],
  ['thanks', words('рахма|ырахма|спасибо|благодар')],
  ['greeting', words('салам|ассалам|кандай|привет|здравств|добр')],
];

export function getBotReply(input: string, currentLang: Lang, lastHorseId?: string): BotReply {
  const text = input.trim().toLowerCase();
  const lang = detectLang(text, currentLang);
  const ky = lang === 'ky';
  const t = (kyText: string, ruText: string) => (ky ? kyText : ruText);

  const whatsapp = (message: string): BotLink => ({
    label: t('WhatsApp аркылуу жазуу', 'Написать в WhatsApp'),
    href: buildWhatsAppLink(message),
  });
  const catalog: BotLink = { label: t('Каталогду көрүү', 'Открыть каталог'), href: '#catalog' };
  const list = (horses: Horse[]) => horses.map((h) => `• ${describe(h, lang)}`).join('\n');

  const intent = INTENTS.find(([, pattern]) => pattern.test(text))?.[0];
  const mentioned = findHorses(text);

  // Баасы: ат аталбаса, мурунку суроодогу жылкы жөнүндө деп эсептейбиз.
  if (intent === 'price') {
    const horse =
      mentioned.length === 1
        ? mentioned[0]
        : mentioned.length === 0
          ? HORSES.find((h) => h.id === lastHorseId)
          : undefined;
    const about = horse ? `«${horse.name}»` : '';
    return {
      lang,
      horseId: horse?.id,
      text: t(
        `${about ? `${about}: б` : 'Б'}аасы сайтта көрсөтүлгөн эмес, аны WhatsApp аркылуу тактап беребиз.`,
        `${about ? `${about}: ц` : 'Ц'}ена на сайте не указана, её подскажут в WhatsApp.`
      ),
      links: [
        whatsapp(
          t(
            `Саламатсызбы! ${about ? `${about} аттуу жылкынын` : 'Жылкылардын'} баасын билейин дедим эле.`,
            `Здравствуйте! Хочу узнать цену${about ? ` лошади ${about}` : ' на лошадей'}.`
          )
        ),
      ],
    };
  }

  const isAboutHorses = !intent || ['catalog', 'greeting', 'buy', 'origin'].includes(intent);
  if (mentioned.length && isAboutHorses) {
    const names = mentioned.map((h) => `«${h.name}»`).join(', ');
    return {
      lang,
      horseId: mentioned.length === 1 ? mentioned[0].id : undefined,
      text: list(mentioned),
      links: [
        catalog,
        whatsapp(t(`Саламатсызбы! ${names} кызыктырып жатат.`, `Здравствуйте! Интересует ${names}.`)),
      ],
    };
  }

  switch (intent) {
    case 'delivery':
      return {
        lang,
        text: t(
          'Жеткирүү шарттарын WhatsApp аркылуу тактаңыз: кайсы жерге керек экенин жазыңыз.',
          'Условия доставки уточните в WhatsApp: напишите, куда нужно доставить.'
        ),
        links: [
          whatsapp(t('Саламатсызбы! Жылкыны жеткирүү боюнча сурайын дедим эле.', 'Здравствуйте! Хочу узнать о доставке лошади.')),
        ],
      };
    case 'event':
      return {
        lang,
        text: `${t('Той-топурга ылайыктуу жылкылар:', 'Для торжеств подойдут:')}\n${list(
          HORSES.filter((h) => h.purpose !== 'сатуу')
        )}\n${t('Күнүн жана жерин WhatsApp аркылуу жазыңыз.', 'Дату и место напишите в WhatsApp.')}`,
        links: [
          whatsapp(t('Саламатсызбы! Той-топурга жылкы керек. Күнү жана жери: ', 'Здравствуйте! Нужна лошадь на торжество. Дата и место: ')),
        ],
      };
    case 'address':
      return {
        lang,
        text: t(
          `Дарегибиз: ${SITE_CONFIG.location}. Келээрден мурун убактысын WhatsApp аркылуу макулдашып алыңыз.`,
          'Мы находимся в селе Арашан, Бишкек, Кыргызстан. Перед приездом договоритесь о времени в WhatsApp.'
        ),
        links: [whatsapp(t('Саламатсызбы! Чарбага келип, жылкыларды көрөйүн дедим эле.', 'Здравствуйте! Хочу приехать и посмотреть лошадей.'))],
      };
    case 'contact':
      return {
        lang,
        text: `WhatsApp: ${SITE_CONFIG.whatsappDisplay}\nInstagram: ${SITE_CONFIG.instagramHandle}`,
        links: [
          whatsapp(t(SITE_CONFIG.defaultWhatsappMessage, 'Здравствуйте! Пишу с сайта «Тулпар Арашан». Хочу узнать о лошадях.')),
          { label: 'Instagram', href: SITE_CONFIG.instagramUrl },
        ],
      };
    case 'origin':
      return {
        lang,
        text: t(
          'Жылкыларыбыз — Польшанын чарбаларынан тандалып алынып келинген таза кандуу аттар.',
          'Наши лошади чистокровные, отобраны и привезены из хозяйств Польши.'
        ),
        links: [catalog],
      };
    case 'buy':
      return {
        lang,
        text: `${t('Сатуудагы жылкылар:', 'На продажу:')}\n${list(
          HORSES.filter((h) => h.purpose !== 'той-топурга')
        )}`,
        links: [catalog, whatsapp(t('Саламатсызбы! Жылкы сатып алайын дедим эле.', 'Здравствуйте! Хочу купить лошадь.'))],
      };
    case 'catalog':
      return {
        lang,
        text: `${t('Каталогдогу жылкылар:', 'Лошади в каталоге:')}\n${list(HORSES)}`,
        links: [catalog],
      };
    case 'thanks':
      return { lang, text: t('Сизге да рахмат! Дагы суроо болсо, жазыңыз.', 'Пожалуйста! Если будут ещё вопросы, пишите.') };
    case 'greeting':
      return { lang, text: CHAT_UI[lang].greeting };
    default:
      return {
        lang,
        text: t(
          'Бул суроого так жооп бере албайм. WhatsApp аркылуу жөнөтсөңүз, чарбадан жооп беришет.',
          'На этот вопрос у меня нет точного ответа. Отправьте его в WhatsApp, и вам ответят из хозяйства.'
        ),
        links: [whatsapp(input.trim())],
      };
  }
}
