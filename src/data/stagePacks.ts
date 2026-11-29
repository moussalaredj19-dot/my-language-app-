import { getLanguageByName } from './languages';
import {
  ExercisePack,
  InteractiveSprintStep,
  StageDefinition,
  WordWritingItem,
} from '../types';

export type LangKey = 'en' | 'fr' | 'es' | 'de' | 'it' | 'pt' | 'ru' | 'ar';

interface TopicWord {
  w: string;
  pron: string;
  mean: string;
  ex: string;
  exAr: string;
}

interface TopicPhrase {
  p: string;
  phon: string;
  tr: string;
}

interface TopicData {
  words: TopicWord[];
  phrases: TopicPhrase[];
  reading: {
    title: string;
    text: string;
    tr: string;
    q: string;
    opts: string[];
    ok: number;
  };
}

type TopicCatalog = Record<LangKey, TopicData>;

/* ============================================================================
   LEVEL 1 EXCLUSIVE: NUMBERS 0-100 (الأرقام والعدّ الأساسي)
   ============================================================================ */
const TOPIC_NUMBERS: TopicCatalog = {
  en: {
    words: [
      { w: 'One', pron: 'وان', mean: 'واحد (1)', ex: 'I have one book.', exAr: 'لدي كتاب واحد.' },
      { w: 'Five', pron: 'فايف', mean: 'خمسة (5)', ex: 'Five minutes please.', exAr: 'خمس دقائق من فضلك.' },
      { w: 'Ten', pron: 'تين', mean: 'عشرة (10)', ex: 'I count from one to ten.', exAr: 'أعد من واحد إلى عشرة.' },
      { w: 'Twenty', pron: 'توينتي', mean: 'عشرون (20)', ex: 'Twenty pages today.', exAr: 'عشرون صفحة اليوم.' },
      { w: 'Hundred', pron: 'هاندرد', mean: 'مئة (100)', ex: 'One hundred points.', exAr: 'مئة نقطة.' },
    ],
    phrases: [
      { p: 'One, two, three, four, five', phon: 'وان، تو، ثري، فور، فايف', tr: 'واحد، اثنان، ثلاثة، أربعة، خمسة' },
      { p: 'Ten, twenty, fifty, one hundred', phon: 'تين، توينتي، فيفتي، وان هاندرد', tr: 'عشرة، عشرون، خمسون، مئة' },
    ],
    reading: {
      title: 'أرقام اليوم',
      text: 'I study for ten minutes in the morning and read twenty words every day.',
      tr: 'أدرس لمدة عشر دقائق في الصباح وأقرأ عشرين كلمة كل يوم.',
      q: 'كم دقيقة يدرس المتحدث صباحاً؟',
      opts: ['عشر دقائق', 'ساعة كاملة', 'عشرون دقيقة'],
      ok: 0,
    },
  },
  fr: {
    words: [
      { w: 'Un', pron: 'أَن', mean: 'واحد (1)', ex: 'Un livre sur la table.', exAr: 'كتاب واحد على الطاولة.' },
      { w: 'Cinq', pron: 'سانك', mean: 'خمسة (5)', ex: 'Cinq minutes.', exAr: 'خمس دقائق.' },
      { w: 'Dix', pron: 'ديس', mean: 'عشرة (10)', ex: 'Dix mots nouveaux.', exAr: 'عشر كلمات جديدة.' },
      { w: 'Vingt', pron: 'فان', mean: 'عشرون (20)', ex: 'J’ai vingt ans.', exAr: 'عمري عشرون عاماً.' },
      { w: 'Cent', pron: 'صون', mean: 'مئة (100)', ex: 'Cent pour cent.', exAr: 'مئة بالمئة.' },
    ],
    phrases: [
      { p: 'Un, deux, trois, quatre, cinq', phon: 'أَن، دو، تروا، كاتر، سانك', tr: 'واحد، اثنان، ثلاثة، أربعة، خمسة' },
      { p: 'Dix, vingt, cinquante, cent', phon: 'ديس، فان، سانكونت، صون', tr: 'عشرة، عشرون، خمسون، مئة' },
    ],
    reading: {
      title: 'الأرقام الأولى',
      text: 'Chaque matin, je compte de un à dix et j’apprends cinq nouveaux mots.',
      tr: 'كل صباح أعد من واحد إلى عشرة وأتعلم خمس كلمات جديدة.',
      q: 'كم كلمة يتعلمها كل صباح؟',
      opts: ['خمس كلمات', 'عشرون كلمة', 'مئة كلمة'],
      ok: 0,
    },
  },
  es: {
    words: [
      { w: 'Uno', pron: 'أونو', mean: 'واحد (1)', ex: 'Tengo un libro.', exAr: 'لدي كتاب واحد.' },
      { w: 'Cinco', pron: 'ثينكو / سينكو', mean: 'خمسة (5)', ex: 'Cinco minutos.', exAr: 'خمس دقائق.' },
      { w: 'Diez', pron: 'دييث / دييس', mean: 'عشرة (10)', ex: 'Diez palabras hoy.', exAr: 'عشر كلمات اليوم.' },
      { w: 'Veinte', pron: 'بينتي', mean: 'عشرون (20)', ex: 'Veinte euros.', exAr: 'عشرون يورو.' },
      { w: 'Cien', pron: 'ثيين / سيين', mean: 'مئة (100)', ex: 'Cien puntos.', exAr: 'مئة نقطة.' },
    ],
    phrases: [
      { p: 'Uno, dos, tres, cuatro, cinco', phon: 'أونو، دوس، تريس، كواترو، سينكو', tr: 'واحد، اثنان، ثلاثة، أربعة، خمسة' },
      { p: 'Diez, veinte, cincuenta, cien', phon: 'دييس، بينتي، سينكوينتا، سيين', tr: 'عشرة، عشرون، خمسون، مئة' },
    ],
    reading: {
      title: 'تعلم الأرقام',
      text: 'Hoy practico los números del uno al diez y escribo cinco frases cortas.',
      tr: 'اليوم أتدرب على الأرقام من واحد إلى عشرة وأكتب خمس جمل قصيرة.',
      q: 'كم جملة قصيرة يكتب اليوم؟',
      opts: ['خمس جمل', 'عشر جمل', 'مئة جملة'],
      ok: 0,
    },
  },
  de: {
    words: [
      { w: 'Eins', pron: 'آينس', mean: 'واحد (1)', ex: 'Eins, zwei, drei.', exAr: 'واحد، اثنان، ثلاثة.' },
      { w: 'Fünf', pron: 'فونف', mean: 'خمسة (5)', ex: 'Fünf Minuten bitte.', exAr: 'خمس دقائق من فضلك.' },
      { w: 'Zehn', pron: 'تسين', mean: 'عشرة (10)', ex: 'Zehn Wörter lernen.', exAr: 'تعلم عشر كلمات.' },
      { w: 'Zwanzig', pron: 'تسفانتسيغ', mean: 'عشرون (20)', ex: 'Zwanzig Euro.', exAr: 'عشرون يورو.' },
      { w: 'Hundert', pron: 'هوندرت', mean: 'مئة (100)', ex: 'Hundert Punkte.', exAr: 'مئة نقطة.' },
    ],
    phrases: [
      { p: 'Eins, zwei, drei, vier, fünf', phon: 'آينس، تسفاي، دراي، فيير، فونف', tr: 'واحد، اثنان، ثلاثة، أربعة، خمسة' },
      { p: 'Zehn, zwanzig, fünfzig, hundert', phon: 'تسين، تسفانتسيغ، فونفتسيغ، هوندرت', tr: 'عشرة، عشرون، خمسون، مئة' },
    ],
    reading: {
      title: 'الأرقام بالألمانية',
      text: 'Ich lerne heute zehn neue Wörter und übe fünf Minuten laut.',
      tr: 'أتعلم اليوم عشر كلمات جديدة وأتدرب خمس دقائق بصوت مسموع.',
      q: 'كم دقيقة يتدرب بصوت مسموع؟',
      opts: ['خمس دقائق', 'عشرون دقيقة', 'ساعة'],
      ok: 0,
    },
  },
  it: {
    words: [
      { w: 'Uno', pron: 'أونو', mean: 'واحد (1)', ex: 'Un caffè per favore.', exAr: 'قهوة واحدة من فضلك.' },
      { w: 'Cinque', pron: 'تشينكوي', mean: 'خمسة (5)', ex: 'Cinque minuti.', exAr: 'خمس دقائق.' },
      { w: 'Dieci', pron: 'دييتشي', mean: 'عشرة (10)', ex: 'Dieci parole nuove.', exAr: 'عشر كلمات جديدة.' },
      { w: 'Venti', pron: 'فينتي', mean: 'عشرون (20)', ex: 'Venti euro.', exAr: 'عشرون يورو.' },
      { w: 'Cento', pron: 'تشينتو', mean: 'مئة (100)', ex: 'Cento punti.', exAr: 'مئة نقطة.' },
    ],
    phrases: [
      { p: 'Uno, due, tre, quattro, cinque', phon: 'أونو، دوي، تريه، كواترو، تشينكوي', tr: 'واحد، اثنان، ثلاثة، أربعة، خمسة' },
      { p: 'Dieci, venti, cinquanta, cento', phon: 'دييتشي، فينتي، تشينكوانتا، تشينتو', tr: 'عشرة، عشرون، خمسون، مئة' },
    ],
    reading: {
      title: 'العد باللغة الإيطالية',
      text: 'Ogni giorno conto fino a venti e ripeto dieci parole ad alta voce.',
      tr: 'كل يوم أعد حتى عشرين وأكرر عشر كلمات بصوت مرتفع.',
      q: 'حتى أي رقم يعد كل يوم؟',
      opts: ['عشرين', 'مئة', 'خمسة'],
      ok: 0,
    },
  },
  pt: {
    words: [
      { w: 'Um', pron: 'أوم', mean: 'واحد (1)', ex: 'Um livro novo.', exAr: 'كتاب جديد واحد.' },
      { w: 'Cinco', pron: 'سينكو', mean: 'خمسة (5)', ex: 'Cinco minutos.', exAr: 'خمس دقائق.' },
      { w: 'Dez', pron: 'ديز / ديش', mean: 'عشرة (10)', ex: 'Dez palavras.', exAr: 'عشر كلمات.' },
      { w: 'Vinte', pron: 'فينتي', mean: 'عشرون (20)', ex: 'Vinte páginas.', exAr: 'عشرون صفحة.' },
      { w: 'Cem', pron: 'سَين', mean: 'مئة (100)', ex: 'Cem pontos.', exAr: 'مئة نقطة.' },
    ],
    phrases: [
      { p: 'Um, dois, três, quatro, cinco', phon: 'أوم، دويش، تريش، كواترو، سينكو', tr: 'واحد، اثنان، ثلاثة، أربعة، خمسة' },
      { p: 'Dez, vinte, cinquenta, cem', phon: 'ديش، فينتي، سينكوينتا، سَين', tr: 'عشرة، عشرون، خمسون، مئة' },
    ],
    reading: {
      title: 'الأرقام الأساسية',
      text: 'Eu estudo dez minutos por dia e aprendo cinco números novos.',
      tr: 'أدرس عشر دقائق يومياً وأتعلم خمسة أرقام جديدة.',
      q: 'كم رقماً جديداً يتعلم يومياً؟',
      opts: ['خمسة أرقام', 'عشرون رقماً', 'مئة رقم'],
      ok: 0,
    },
  },
  ru: {
    words: [
      { w: 'Один', pron: 'أدين', mean: 'واحد (1)', ex: 'Один вопрос.', exAr: 'سؤال واحد.' },
      { w: 'Пять', pron: 'پيات', mean: 'خمسة (5)', ex: 'Пять минут.', exAr: 'خمس دقائق.' },
      { w: 'Десять', pron: 'ديسيات', mean: 'عشرة (10)', ex: 'Десять слов.', exAr: 'عشر كلمات.' },
      { w: 'Двадцать', pron: 'دفادتسات', mean: 'عشرون (20)', ex: 'Двадцать рублей.', exAr: 'عشرون روبلاً.' },
      { w: 'Сто', pron: 'ستو', mean: 'مئة (100)', ex: 'Сто процентов.', exAr: 'مئة بالمئة.' },
    ],
    phrases: [
      { p: 'Один, два, три, четыре, пять', phon: 'أدين، دفا، تري، تشيتيري، پيات', tr: 'واحد، اثنان، ثلاثة، أربعة، خمسة' },
      { p: 'Десять, двадцать, пятьдесят, сто', phon: 'ديسيات، دفادتسات، پياديسيات، ستو', tr: 'عشرة، عشرون، خمسون، مئة' },
    ],
    reading: {
      title: 'الأرقام بالروسية',
      text: 'Каждое утро я учу десять слов и считаю от одного до двадцати.',
      tr: 'كل صباح أتعلم عشر كلمات وأعد من واحد إلى عشرين.',
      q: 'كم كلمة يتعلمها كل صباح؟',
      opts: ['عشر كلمات', 'خمس كلمات', 'مئة كلمة'],
      ok: 0,
    },
  },
  ar: {
    words: [
      { w: 'واحد', pron: 'Wāḥid', mean: 'One (1)', ex: 'لدي كتاب واحد.', exAr: 'I have one book.' },
      { w: 'خمسة', pron: 'Khamsa', mean: 'Five (5)', ex: 'خمس دقائق فقط.', exAr: 'Only five minutes.' },
      { w: 'عشرة', pron: 'ʿAshara', mean: 'Ten (10)', ex: 'عشر كلمات جديدة.', exAr: 'Ten new words.' },
      { w: 'عشرون', pron: 'ʿIshrūn', mean: 'Twenty (20)', ex: 'عشرون صفحة.', exAr: 'Twenty pages.' },
      { w: 'مئة', pron: 'Miʾa', mean: 'Hundred (100)', ex: 'مئة نقطة.', exAr: 'One hundred points.' },
    ],
    phrases: [
      { p: 'واحد، اثنان، ثلاثة، أربعة، خمسة', phon: 'Wāḥid, ithnān, thalātha, arbaʿa, khamsa', tr: '1, 2, 3, 4, 5' },
      { p: 'عشرة، عشرون، خمسون، مئة', phon: 'ʿAshara, ʿishrūn, khamsūn, miʾa', tr: '10, 20, 50, 100' },
    ],
    reading: {
      title: 'الأرقام العربية',
      text: 'أتدرب على العد من واحد إلى عشرة كل صباح، وأكتب خمس كلمات في دفتري.',
      tr: 'I practice counting from one to ten every morning and write five words in my notebook.',
      q: 'كم كلمة يكتبها في دفتره؟',
      opts: ['خمس كلمات', 'عشرون كلمة', 'مئة كلمة'],
      ok: 0,
    },
  },
};

/* ============================================================================
   SITUATIONAL STAGES FOR LEVELS 2..5 (12 REAL-WORLD THEMATIC STAGES)
   ============================================================================ */
const TOPIC_BANK: Record<string, TopicCatalog> = {
  intro: {
    en: {
      words: [
        { w: 'Introduce', pron: 'إنتروديوس', mean: 'يُقدّم نفسه', ex: 'Let me introduce myself.', exAr: 'دعني أقدم نفسي.' },
        { w: 'Nice to meet you', pron: 'نايس تو ميت يو', mean: 'تشرفت بمعرفتك', ex: 'Hello Sami, nice to meet you!', exAr: 'مرحباً سامي، تشرفت بمعرفتك!' },
        { w: 'From', pron: 'فروم', mean: 'من (البلد)', ex: 'I am from Algeria.', exAr: 'أنا من الجزائر.' },
        { w: 'Speak', pron: 'سبيك', mean: 'يتحدث', ex: 'I speak Arabic and English.', exAr: 'أتحدث العربية والإنجليزية.' },
      ],
      phrases: [
        { p: 'Hello, my name is Karim. Nice to meet you!', phon: 'هيلو، ماي نيم إز كريم. نايس تو ميت يو', tr: 'مرحباً، اسمي كريم. تشرفت بمعرفتك!' },
        { p: 'Where are you from and what languages do you speak?', phon: 'وير آر يو فروم آند وات لانغوجز دو يو سبيك؟', tr: 'من أين أنت وما اللغات التي تتحدثها؟' },
      ],
      reading: {
        title: 'التعارف الأول',
        text: 'Hello! My name is Sara. I am a student and I live in Cairo. Nice to meet you all!',
        tr: 'مرحباً! اسمي سارة. أنا طالبة وأعيش في القاهرة. تشرفت بمعرفتكم جميعاً!',
        q: 'ما اسم المتحدثة وما عملها؟',
        opts: ['سارة وهي طالبة', 'سلمى وهي طبيبة', 'نور وهي مهندسة'],
        ok: 0,
      },
    },
    fr: {
      words: [
        { w: 'Présenter', pron: 'بريزونتي', mean: 'يُقدّم', ex: 'Je me présente.', exAr: 'أقدّم نفسي.' },
        { w: 'Enchanté', pron: 'أونشانتي', mean: 'تشرفت بمعرفتك', ex: 'Enchanté de vous voir.', exAr: 'تشرفت برؤيتك.' },
        { w: 'Habiter', pron: 'أبيتي', mean: 'يسكن', ex: 'J’habite à Paris.', exAr: 'أسكن في باريس.' },
        { w: 'Langue', pron: 'لونغ', mean: 'لغة', ex: 'J’apprends cette langue.', exAr: 'أتعلم هذه اللغة.' },
      ],
      phrases: [
        { p: 'Bonjour, je m’appelle Karim. Enchanté!', phon: 'بونجور، جو مابيل كريم. أونشانتي!', tr: 'مرحباً، اسمي كريم. تشرفت بمعرفتك!' },
        { p: 'D’où venez-vous et comment allez-vous?', phon: 'دو فوني فو إي كومو تالي فو؟', tr: 'من أين أنتم وكيف حالكم؟' },
      ],
      reading: {
        title: 'تقديم النفس بالفرنسية',
        text: 'Bonjour à tous! Je m’appelle Nadia, j’habite à Lyon et je parle arabe et français.',
        tr: 'مرحباً بالجميع! اسمي نادية، أسكن في ليون وأتحدث العربية والفرنسية.',
        q: 'أين تسكن نادية؟',
        opts: ['في ليون', 'في مدريد', 'في برلين'],
        ok: 0,
      },
    },
    es: {
      words: [
        { w: 'Presentarme', pron: 'بريسينتارمي', mean: 'أقدم نفسي', ex: 'Permíteme presentarme.', exAr: 'اسمح لي أن أقدم نفسي.' },
        { w: 'Mucho gusto', pron: 'موتشو غوستو', mean: 'تشرفت بمعرفتك', ex: 'Hola, mucho gusto.', exAr: 'مرحباً، تشرفت بك.' },
        { w: 'Vivo', pron: 'بيبو', mean: 'أعيش', ex: 'Vivo en Madrid.', exAr: 'أعيش في مدريد.' },
        { w: 'Idioma', pron: 'إيديوما', mean: 'لغة', ex: 'Me gusta este idioma.', exAr: 'أحب هذه اللغة.' },
      ],
      phrases: [
        { p: 'Hola, me llamo Tariq. Mucho gusto!', phon: 'أولا، مي يامو طارق. موتشو غوستو!', tr: 'مرحباً، اسمي طارق. تشرفت بمعرفتك!' },
        { p: '¿De dónde eres y cómo estás hoy?', phon: 'دي دوندي إيريس إي كومو إستاس أوي؟', tr: 'من أين أنت وكيف حالك اليوم؟' },
      ],
      reading: {
        title: 'تعارف جديد',
        text: '¡Buenos días! Me llamo Omar, soy estudiante y aprendo español todos los días.',
        tr: 'صباح الخير! اسمي عمر، أنا طالب وأتعلم الإسبانية كل يوم.',
        q: 'ماذا يتعلم عمر كل يوم؟',
        opts: ['اللغة الإسبانية', 'العزف', 'الطبخ'],
        ok: 0,
      },
    },
    de: {
      words: [
        { w: 'Vorstellen', pron: 'فورشتيلن', mean: 'يُعرّف / يُقدّم', ex: 'Darf ich mich vorstellen?', exAr: 'هل لي أن أقدم نفسي؟' },
        { w: 'Freut mich', pron: 'فرويت ميخ', mean: 'تشرفت بلقائك', ex: 'Hallo! Freut mich sehr.', exAr: 'مرحباً! سررت جداً بلقائك.' },
        { w: 'Wohnen', pron: 'فونين', mean: 'يسكن', ex: 'Ich wohne hier.', exAr: 'أسكن هنا.' },
        { w: 'Sprechen', pron: 'شبريخن', mean: 'يتكلم', ex: 'Ich spreche Deutsch.', exAr: 'أتكلم الألمانية.' },
      ],
      phrases: [
        { p: 'Hallo, ich heiße Sami. Freut mich sehr!', phon: 'هالو، إخ هايسه سامي. فرويت ميخ زير!', tr: 'مرحباً، اسمي سامي. سررت جداً بلقائك!' },
        { p: 'Woher kommen Sie und wie geht es Ihnen?', phon: 'فوهير كومن زي أوند في غيت إس إينن؟', tr: 'من أين حضرتك وكيف حالك؟' },
      ],
      reading: {
        title: 'التعريف بالنفس',
        text: 'Guten Tag! Ich heiße Lina, ich wohne in Berlin und lerne gern Sprachen.',
        tr: 'طاب يومك! اسمي لينا، أسكن في برلين وأحب تعلم اللغات.',
        q: 'أين تسكن لينا؟',
        opts: ['في برلين', 'في روما', 'في موسكو'],
        ok: 0,
      },
    },
    it: {
      words: [
        { w: 'Presentarmi', pron: 'بريزينتارمي', mean: 'أقدم نفسي', ex: 'Posso presentarmi?', exAr: 'هل يمكنني تقديم نفسي؟' },
        { w: 'Piacere', pron: 'بياتشيري', mean: 'تشرفت بمعرفتك', ex: 'Ciao, piacere di conoscerti!', exAr: 'مرحباً، تشرفت بمعرفتك!' },
        { w: 'Abito', pron: 'أبيتو', mean: 'أسكن', ex: 'Abito a Roma.', exAr: 'أسكن في روما.' },
        { w: 'Lingua', pron: 'لينغوا', mean: 'لغة', ex: 'Studio la lingua italiana.', exAr: 'أدرس اللغة الإيطالية.' },
      ],
      phrases: [
        { p: 'Ciao, mi chiamo Adam. Piacere!', phon: 'تشاو، مي كيامو آدم. بياتشيري!', tr: 'مرحباً، اسمي آدم. تشرفت بمعرفتك!' },
        { p: 'Di dove sei e come stai oggi?', phon: 'دي دوفي سَي إي كومي ستاي أودجي؟', tr: 'من أين أنت وكيف حالك اليوم؟' },
      ],
      reading: {
        title: 'لقاء وتعارف',
        text: 'Buongiorno! Mi chiamo Marco e abito a Milano con la mia famiglia.',
        tr: 'صباح الخير! اسمي ماركو وأسكن في ميلانو مع عائلتي.',
        q: 'مع من يعيش ماركو في ميلانو؟',
        opts: ['مع عائلته', 'بمفرده', 'مع زملاء العمل'],
        ok: 0,
      },
    },
    pt: {
      words: [
        { w: 'Apresentar', pron: 'أبريزينتار', mean: 'يُقدّم', ex: 'Quero me apresentar.', exAr: 'أريد أن أقدم نفسي.' },
        { w: 'Prazer', pron: 'برازير', mean: 'سررت بلقائك', ex: 'Muito prazer em conhecer!', exAr: 'سررت جداً بمعرفتك!' },
        { w: 'Moro', pron: 'مورو', mean: 'أعيش', ex: 'Moro em Lisboa.', exAr: 'أعيش في لشبونة.' },
        { w: 'Falo', pron: 'فالو', mean: 'أتكلم', ex: 'Falo português e árabe.', exAr: 'أتكلم البرتغالية والعربية.' },
      ],
      phrases: [
        { p: 'Olá, o meu nome é Yasmin. Muito prazer!', phon: 'أولا، أو ميو نومي إيه ياسمين. مويتو برازير!', tr: 'مرحباً، اسمي ياسمين. تشرفت بمعرفتك!' },
        { p: 'De onde você é e como está hoje?', phon: 'دي أوندي فوسي إيه إي كومو إستا أوجي؟', tr: 'من أين أنت وكيف حالك اليوم؟' },
      ],
      reading: {
        title: 'أول تعارف',
        text: 'Bom dia! Sou o Lucas, moro no Porto e estudo idiomas todas as manhãs.',
        tr: 'صباح الخير! أنا لوكاس، أسكن في بورتو وأدرس اللغات كل صباح.',
        q: 'متى يدرس لوكاس اللغات؟',
        opts: ['كل صباح', 'في نهاية الأسبوع فقط', 'في الليل'],
        ok: 0,
      },
    },
    ru: {
      words: [
        { w: 'Познакомиться', pron: 'پازناكوميتسا', mean: 'يتعرف على', ex: 'Давайте познакомимся!', exAr: 'هيا نتعرف!' },
        { w: 'Очень приятно', pron: 'أوتشين پرياتنو', mean: 'تشرفت بمعرفتك', ex: 'Очень приятно с вами познакомиться.', exAr: 'تشرفت جداً بمعرفتكم.' },
        { w: 'Живу', pron: 'جيفو', mean: 'أعيش', ex: 'Я живу в Казани.', exAr: 'أعيش في قازان.' },
        { w: 'Говорю', pron: 'غافاريو', mean: 'أتحدث', ex: 'Я говорю по-русски.', exAr: 'أتحدث بالروسية.' },
      ],
      phrases: [
        { p: 'Здравствуйте! Меня зовут Карим. Очень приятно!', phon: 'زدراستفويتي! مينيا زافوت كريم. أوتشين پرياتنو!', tr: 'مرحباً! اسمي كريم. تشرفت بمعرفتكم!' },
        { p: 'Откуда вы и на каких языках говорите?', phon: 'أتكودا في إي نا كاكيخ يازيكاخ غافاريتي؟', tr: 'من أين أنتم وبأي لغات تتحدثون؟' },
      ],
      reading: {
        title: 'التعارف الرسمي والودي',
        text: 'Привет! Меня зовут Амина. Я учусь в университете и изучаю русский язык.',
        tr: 'مرحباً! اسمي أمينة. أدرس في الجامعة وأتعلم اللغة الروسية.',
        q: 'أين تدرس أمينة؟',
        opts: ['في الجامعة', 'في المدرسة الابتدائية', 'في المصنع'],
        ok: 0,
      },
    },
    ar: {
      words: [
        { w: 'أعرّف بنفسي', pron: 'Uʿarrif bi-nafsī', mean: 'Introduce myself', ex: 'دعني أعرّف بنفسي أولاً.', exAr: 'Let me introduce myself first.' },
        { w: 'تشرفت بمعرفتك', pron: 'Tasharraftu bi-maʿrifatik', mean: 'Nice to meet you', ex: 'أهلاً بك، تشرفت بمعرفتك.', exAr: 'Welcome, nice to meet you.' },
        { w: 'أقيم في', pron: 'Uqīmu fī', mean: 'I live in', ex: 'أقيم في مدينة جميلة.', exAr: 'I live in a beautiful city.' },
        { w: 'أتحدث', pron: 'Ataḥaddath', mean: 'I speak', ex: 'أتحدث العربية بطلاقة.', exAr: 'I speak Arabic fluently.' },
      ],
      phrases: [
        { p: 'أهلاً وسهلاً، اسمي طارق وتشرفت بمعرفتك!', phon: 'Ahlan wa sahlan, ismī Ṭāriq wa tasharraftu bi-maʿrifatik', tr: 'Hello, my name is Tariq and nice to meet you!' },
        { p: 'من أي بلد أنت وما هي لغتك الأم؟', phon: 'Min ayyi baladin anta wa mā hiya lughatuka al-umm?', tr: 'What country are you from and what is your native language?' },
      ],
      reading: {
        title: 'لقاء التعارف',
        text: 'السلام عليكم، اسمي ليلى وأنا مهندسة معمارية. يسعدني التعرف عليكم وتبادل الثقافات.',
        tr: 'Peace be upon you, my name is Layla and I am an architect. Happy to meet you and exchange cultures.',
        q: 'ما مهنة ليلى؟',
        opts: ['مهندسة معمارية', 'طبيبة', 'معلمة'],
        ok: 0,
      },
    },
  },

  cafe: {
    en: {
      words: [
        { w: 'Menu', pron: 'مينيو', mean: 'قائمة الطعام', ex: 'Could I see the menu please?', exAr: 'هل يمكنني رؤية قائمة الطعام من فضلك؟' },
        { w: 'Coffee', pron: 'كوفي', mean: 'قهوة', ex: 'One black coffee, please.', exAr: 'قهوة سوداء واحدة من فضلك.' },
        { w: 'Waiter', pron: 'ويتر', mean: 'نادل', ex: 'Excuse me, waiter!', exAr: 'عفواً يا نادل!' },
        { w: 'Bill', pron: 'بيل', mean: 'الحساب / الفاتورة', ex: 'Can we have the bill?', exAr: 'هل يمكننا الحصول على الفاتورة؟' },
      ],
      phrases: [
        { p: 'I would like a cup of coffee and a sandwich, please.', phon: 'آي وود لايك أ كب أوف كوفي آند أ ساندويتش، بليز', tr: 'أود كوباً من القهوة وشطيرة من فضلك.' },
        { p: 'Excuse me, could you bring the menu and the bill?', phon: 'إكسكيوز مي، كود يو برينغ ذا مينيو آند ذا بيل؟', tr: 'عفواً، هل يمكنك إحضار القائمة والفاتورة؟' },
      ],
      reading: {
        title: 'في المقهى الصباحي',
        text: 'Every Friday morning, Adel visits a quiet café near the park. He orders fresh orange juice, warm bread, and asks the waiter politely for the bill.',
        tr: 'صباح كل جمعة، يزور عادل مقهى هادئاً قرب الحديقة. يطلب عصير برتقال طازجاً وخبزاً دافئاً ويطلب الفاتورة بأدب.',
        q: 'ماذا يطلب عادل في المقهى؟',
        opts: ['عصير برتقال وخبزاً دافئاً', 'شاي مثلج وسمك', 'بيتزا ومثلجات'],
        ok: 0,
      },
    },
    fr: {
      words: [
        { w: 'La carte', pron: 'لا كارت', mean: 'قائمة الطعام', ex: 'La carte, s’il vous plaît.', exAr: 'القائمة من فضلك.' },
        { w: 'Café', pron: 'كافيه', mean: 'قهوة / مقهى', ex: 'Je prends un café crème.', exAr: 'سآخذ قهوة بالكريمة.' },
        { w: 'L’addition', pron: 'لاديسيون', mean: 'الفاتورة / الحساب', ex: 'L’addition, s’il vous plaît.', exAr: 'الحساب من فضلك.' },
        { w: 'Serveur', pron: 'سيرفور', mean: 'نادل', ex: 'Monsieur le serveur!', exAr: 'يا حضرة النادل!' },
      ],
      phrases: [
        { p: 'Je voudrais un café et un croissant, s’il vous plaît.', phon: 'جو فودريه أن كافيه إي أن كرواسون، سيل فو بليه', tr: 'أود قهوة وكرواسون من فضلك.' },
        { p: 'Excusez-moi, puis-je avoir l’addition?', phon: 'إكسكوزيه موا، بوي-جو أفوار لاديسيون؟', tr: 'عفواً، هل يمكنني الحصول على الحساب؟' },
      ],
      reading: {
        title: 'طلب الغداء في المطعم',
        text: 'Nous sommes au restaurant du quartier. Je commande une soupe chaude, un plat principal et une bouteille d’eau minérale.',
        tr: 'نحن في مطعم الحي. أطلب حساءً ساخناً وطبقاً رئيسياً وزجاجة ماء معدني.',
        q: 'ماذا يشرب المتحدث مع الغداء؟',
        opts: ['ماءً معدنياً', 'قهوة باردة', 'حليباً'],
        ok: 0,
      },
    },
    es: {
      words: [
        { w: 'La carta', pron: 'لا كارتا', mean: 'قائمة الطعام', ex: '¿Me trae la carta, por favor?', exAr: 'هل تحضر لي القائمة من فضلك؟' },
        { w: 'Café', pron: 'كافيه', mean: 'قهوة', ex: 'Quiero un café con leche.', exAr: 'أريد قهوة بالحليب.' },
        { w: 'Camarero', pron: 'كاماريرو', mean: 'نادل', ex: 'Disculpe, camarero.', exAr: 'عفواً يا نادل.' },
        { w: 'La cuenta', pron: 'لا كوينتا', mean: 'الفاتورة / الحساب', ex: 'La cuenta, por favor.', exAr: 'الحساب من فضلك.' },
      ],
      phrases: [
        { p: 'Quisiera pedir un café con leche y un vaso de agua.', phon: 'كيسييرا بيدير أون كافيه كون ليتشي إي أون باسو دي أغوا', tr: 'أود طلب قهوة بالحليب وكوب ماء.' },
        { p: 'Por favor, ¿nos puede traer la cuenta?', phon: 'بور فابور، نوس بويدي تراير لا كوينتا؟', tr: 'من فضلك، هل يمكنك إحضار الحساب لنا؟' },
      ],
      reading: {
        title: 'في المقهى الإسباني',
        text: 'En la cafetería pedimos dos cafés y tostadas con aceite. El servicio es muy rápido y amable.',
        tr: 'في المقهى نطلب فنجاني قهوة وخبزاً محمصاً بالزيت. الخدمة سريعة ولطيفة جداً.',
        q: 'كيف كانت الخدمة في المقهى؟',
        opts: ['سريعة ولطيفة', 'بطيئة جداً', 'مغلقة'],
        ok: 0,
      },
    },
    de: {
      words: [
        { w: 'Speisekarte', pron: 'شبايزيكارتي', mean: 'قائمة الطعام', ex: 'Die Speisekarte, bitte.', exAr: 'قائمة الطعام من فضلك.' },
        { w: 'Kaffee', pron: 'كافي', mean: 'قهوة', ex: 'Ich hätte gern einen Kaffee.', exAr: 'أرغب في فنجان قهوة.' },
        { w: 'Kellner', pron: 'كيلنر', mean: 'نادل', ex: 'Entschuldigung, Herr Kellner!', exAr: 'عفواً يا حضرة النادل!' },
        { w: 'Rechnung', pron: 'ريشنونغ', mean: 'الفاتورة', ex: 'Die Rechnung, bitte.', exAr: 'الفاتورة من فضلك.' },
      ],
      phrases: [
        { p: 'Ich möchte bitte einen Kaffee und ein Stück Kuchen bestellen.', phon: 'إخ موشتي بيته آينن كافي أوند آين شتوك كوخين بيشتيلن', tr: 'أود طلب قهوة وقطعة كعك من فضلك.' },
        { p: 'Entschuldigung, wir möchten gern bezahlen.', phon: 'إنتشولديغونغ، فير موشتن غيرن بيتسالن', tr: 'عفواً، نود الدفع من فضلك.' },
      ],
      reading: {
        title: 'وجبة في المطعم',
        text: 'Heute essen wir in einem gemütlichen Restaurant. Wir bestellen eine Suppe, frischen Salat und Wasser.',
        tr: 'اليوم نأكل في مطعم مريح. نطلب حساءً وسلطة طازجة وماءً.',
        q: 'ماذا يطلبون بجانب الحساء؟',
        opts: ['سلطة طازجة وماء', 'حساء فقط', 'حلوى دون ماء'],
        ok: 0,
      },
    },
    it: {
      words: [
        { w: 'Menu', pron: 'مينو', mean: 'قائمة الطعام', ex: 'Posso vedere il menu?', exAr: 'هل يمكنني رؤية القائمة؟' },
        { w: 'Caffè', pron: 'كافيه', mean: 'قهوة', ex: 'Un caffè espresso, per favore.', exAr: 'قهوة إسبريسو من فضلك.' },
        { w: 'Cameriere', pron: 'كاميرييري', mean: 'نادل', ex: 'Scusi, cameriere!', exAr: 'عفواً يا نادل!' },
        { w: 'Conto', pron: 'كونتو', mean: 'الحساب', ex: 'Il conto, per favore.', exAr: 'الحساب من فضلك.' },
      ],
      phrases: [
        { p: 'Vorrei ordinare un cappuccino e un cornetto, per favore.', phon: 'فورّي أورديناري أون كابوتشينو إي أون كورنيتو، بير فافوري', tr: 'أود طلب كابتشينو وكرواسون من فضلك.' },
        { p: 'Mi scusi, può portare il conto?', phon: 'مي سكوزي، بوو بورتاري إل كونتو؟', tr: 'عذراً، هل يمكنك إحضار الفاتورة؟' },
      ],
      reading: {
        title: 'فطور في مقهى إيطالي',
        text: 'La mattina vado al bar sotto casa, ordino un cappuccino caldo e saluto sempre tutti con un sorriso.',
        tr: 'في الصباح أذهب إلى المقهى أسفل المنزل، أطلب كابتشينو ساخناً وأحيي الجميع بابتسامة.',
        q: 'أين يقع المقهى الذي يذهب إليه؟',
        opts: ['أسفل المنزل', 'في المطار', 'خارج المدينة'],
        ok: 0,
      },
    },
    pt: {
      words: [
        { w: 'Cardápio', pron: 'كارداپيو', mean: 'قائمة الطعام', ex: 'Pode trazer o cardápio?', exAr: 'هل يمكنك إحضار القائمة؟' },
        { w: 'Café', pron: 'كافيه', mean: 'قهوة', ex: 'Quero um café quente.', exAr: 'أريد قهوة ساخنة.' },
        { w: 'Garçom', pron: 'غارسوم', mean: 'نادل', ex: 'Com licença, garçom!', exAr: 'لو سمحت يا نادل!' },
        { w: 'Conta', pron: 'كونتا', mean: 'الحساب', ex: 'A conta, por favor.', exAr: 'الحساب من فضلك.' },
      ],
      phrases: [
        { p: 'Eu gostaria de pedir um café e um suco natural, por favor.', phon: 'إيو غوستاريا دي بيدير أوم كافيه إي أوم سوكو ناتورال', tr: 'أود طلب قهوة وعصير طبيعي من فضلك.' },
        { p: 'Com licença, pode trazer a conta?', phon: 'كوم ليسينسا، بودي ترازير أ كونتا؟', tr: 'لو سمحت، هل يمكنك إحضار الفاتورة؟' },
      ],
      reading: {
        title: 'في المقهى',
        text: 'À tarde, encontro meu amigo no café. Pedimos chá com limão e conversamos sobre nossos estudos.',
        tr: 'بعد الظهر ألتقي بصديقي في المقهى. نطلب شاياً بالليمون ونتحدث عن دراستنا.',
        q: 'ماذا طلب الصديقان؟',
        opts: ['شاياً بالليمون', 'طعام غداء كامل', 'ماءً بارداً فقط'],
        ok: 0,
      },
    },
    ru: {
      words: [
        { w: 'Меню', pron: 'مينيو', mean: 'قائمة الطعام', ex: 'Дайте, пожалуйста, меню.', exAr: 'أعطني القائمة من فضلك.' },
        { w: 'Кофе', pron: 'كوفي', mean: 'قهوة', ex: 'Я буду чёрный кофе.', exAr: 'سأطلب قهوة سوداء.' },
        { w: 'Официант', pron: 'أوفيتسيانت', mean: 'نادل', ex: 'Извините, официант!', exAr: 'عفواً يا نادل!' },
        { w: 'Счёт', pron: 'شتشوت', mean: 'الحساب / الفاتورة', ex: 'Принесите, пожалуйста, счёт.', exAr: 'أحضر الحساب من فضلك.' },
      ],
      phrases: [
        { p: 'Я хотел бы заказать чашку кофе и салат, пожалуйста.', phon: 'يا خاتيل بي زاكازات تشاشكو كوفي إي سالات، باجالوستا', tr: 'أود طلب فنجان قهوة وسلطة من فضلك.' },
        { p: 'Извините, можно принести меню и счёт?', phon: 'إزفينيتي، موجنو برينيستي مينيو إي شتشوت؟', tr: 'عفواً، هل يمكن إحضار القائمة والحساب؟' },
      ],
      reading: {
        title: 'في المقهى',
        text: 'Мы сидим в уютном кафе в центре города. Я заказываю горячий чай и яблочный пирог.',
        tr: 'نجلس في مقهى مريح في وسط المدينة. أطلب شاياً ساخناً وفطيرة تفاح.',
        q: 'أين يقع المقهى؟',
        opts: ['في وسط المدينة', 'بجانب البحر', 'داخل المحطة'],
        ok: 0,
      },
    },
    ar: {
      words: [
        { w: 'قائمة الطعام', pron: 'Qāʾimat al-ṭaʿām', mean: 'Menu', ex: 'هل يمكنني رؤية قائمة الطعام؟', exAr: 'May I see the menu?' },
        { w: 'قهوة', pron: 'Qahwa', mean: 'Coffee', ex: 'فنجان قهوة ساخنة من فضلك.', exAr: 'A hot cup of coffee, please.' },
        { w: 'نادل', pron: 'Nādil', mean: 'Waiter', ex: 'عفواً يا نادل، أود الطلب.', exAr: 'Excuse me waiter, I would like to order.' },
        { w: 'الفاتورة', pron: 'Al-fātūra', mean: 'The bill', ex: 'أحضر الفاتورة من فضلك.', exAr: 'Bring the bill, please.' },
      ],
      phrases: [
        { p: 'من فضلك، أود طلب كوب من القهوة وقطعة حلوى.', phon: 'Min faḍlik, awaddu ṭalab kūb min al-qahwa wa qiṭʿat ḥalwā', tr: 'Please, I would like to order a cup of coffee and a dessert.' },
        { p: 'عفواً، هل يمكنك إحضار الحساب الآن؟', phon: 'ʿAfwan, hal yumkinuka iḥḍār al-ḥisāb al-ān?', tr: 'Excuse me, can you bring the bill now?' },
      ],
      reading: {
        title: 'في المطعم الهادئ',
        text: 'دخلت المطعم مع عائلتي، وطلبنا من النادل قائمة الطعام ثم اخترنا أطباقاً طازجة وعصيراً بارداً.',
        tr: 'I entered the restaurant with my family, asked the waiter for the menu, then chose fresh dishes and cold juice.',
        q: 'مع من دخل المتحدث المطعم؟',
        opts: ['مع عائلته', 'مع مدربه', 'بمفرده'],
        ok: 0,
      },
    },
  },

  shop: {
    en: {
      words: [
        { w: 'Supermarket', pron: 'سوبرماركت', mean: 'سوبرماركت', ex: 'I go to the supermarket.', exAr: 'أذهب إلى السوبرماركت.' },
        { w: 'Price', pron: 'برايس', mean: 'سعر', ex: 'What is the price of this?', exAr: 'ما سعر هذا؟' },
        { w: 'Discount', pron: 'ديسكاونت', mean: 'تخفيض / خصم', ex: 'Is there a discount today?', exAr: 'هل يوجد خصم اليوم؟' },
        { w: 'Bag', pron: 'باغ', mean: 'حقيبة / كيس', ex: 'I need a shopping bag.', exAr: 'أحتاج كيس تسوق.' },
      ],
      phrases: [
        { p: 'Excuse me, how much does this fresh bread cost?', phon: 'إكسكيوز مي، هاو ماتش داز ذيس فريش بريد كوست؟', tr: 'عفواً، كم سعر هذا الخبز الطازج؟' },
        { p: 'Can I pay by card at the supermarket checkout?', phon: 'كان آي باي باي كارد أت ذا سوبرماركت تشيك أوت؟', tr: 'هل يمكنني الدفع بالبطاقة عند صندوق السوبرماركت؟' },
      ],
      reading: {
        title: 'التسوق الأسبوعي',
        text: 'On Saturday morning, Omar buys fruits, milk, and rice from the local supermarket. He checks the prices carefully and pays by card.',
        tr: 'صباح السبت، يشتري عمر الفواكه والحليب والأرز من السوبرماركت المحلي. يتحقق من الأسعار بعناية ويدفع بالبطاقة.',
        q: 'كيف يدفع عمر ثمن المشتريات؟',
        opts: ['بالبطاقة البنكية', 'بالعملات الذهبية', 'لا يشتري شيئاً'],
        ok: 0,
      },
    },
    fr: {
      words: [
        { w: 'Supermarché', pron: 'سوبيرمارشيه', mean: 'سوبرماركت', ex: 'Je vais au supermarché.', exAr: 'أذهب إلى السوبرماركت.' },
        { w: 'Prix', pron: 'بري', mean: 'سعر', ex: 'Quel est le prix?', exAr: 'كم السعر؟' },
        { w: 'Acheter', pron: 'أشتيه', mean: 'يشتري', ex: 'Je veux acheter du pain.', exAr: 'أريد شراء الخبز.' },
        { w: 'Carte', pron: 'كارت', mean: 'بطاقة', ex: 'Je paie par carte.', exAr: 'أدفع بالبطاقة.' },
      ],
      phrases: [
        { p: 'Bonjour, combien coûte ce kilo de pommes, s’il vous plaît?', phon: 'بونجور، كومبيان كوت سو كيلو دو بوم؟', tr: 'مرحباً، كم سعر هذا الكيلو من التفاح من فضلك؟' },
        { p: 'Est-ce que je peux payer par carte bancaire?', phon: 'إيس كو جو بو بيييه بار كارت بونكير؟', tr: 'هل يمكنني الدفع بالبطاقة البنكية؟' },
      ],
      reading: {
        title: 'في المتجر',
        text: 'Le samedi, Lina achète des légumes frais, du fromage et du pain au supermarché du quartier.',
        tr: 'يوم السبت تشتري لينا الخضروات الطازجة والجبن والخبز من سوبرماركت الحي.',
        q: 'متى تذهب لينا للتسوق؟',
        opts: ['يوم السبت', 'يوم الاثنين ليلاً', 'فجر الأحد'],
        ok: 0,
      },
    },
    es: {
      words: [
        { w: 'Supermercado', pron: 'سوبيرميركادو', mean: 'سوبرماركت', ex: 'Voy al supermercado.', exAr: 'أذهب إلى السوبرماركت.' },
        { w: 'Precio', pron: 'بريثيو / بريسيو', mean: 'سعر', ex: '¿Cuál es el precio?', exAr: 'ما هو السعر؟' },
        { w: 'Comprar', pron: 'كومبرار', mean: 'يشتري', ex: 'Necesito comprar leche.', exAr: 'أحتاج شراء الحليب.' },
        { w: 'Efectivo', pron: 'إيفيكتيبو', mean: 'نقداً', ex: 'Pago en efectivo.', exAr: 'أدفع نقداً.' },
      ],
      phrases: [
        { p: 'Disculpe, ¿cuánto cuesta esta botella de aceite?', phon: 'ديسكولبي، كوانتو كويستا إستا بوتييا دي أثيتي؟', tr: 'عفواً، كم سعر زجاجة الزيت هذه؟' },
        { p: '¿Aceptan tarjeta o solo efectivo en esta tienda?', phon: 'أسيبتان تارخيتا أو سولو إيفيكتيبو؟', tr: 'هل تقبلون البطاقة أم النقد فقط في هذا المتجر؟' },
      ],
      reading: {
        title: 'في السوبرماركت',
        text: 'Necesito comprar fruta, pan y arroz para la cena. Pregunto al vendedor dónde están los productos en oferta.',
        tr: 'أحتاج شراء الفاكهة والخبز والأرز للعشاء. أسأل البائع أين توجد المنتجات المخفضة.',
        q: 'لماذا يشتري المتحدث هذه المنتجات؟',
        opts: ['لوجبة العشاء', 'للسفر بالطائرة', 'لهدية'],
        ok: 0,
      },
    },
    de: {
      words: [
        { w: 'Supermarkt', pron: 'زوبرماركت', mean: 'سوبرماركت', ex: 'Ich bin im Supermarkt.', exAr: 'أنا في السوبرماركت.' },
        { w: 'Preis', pron: 'برايس', mean: 'سعر', ex: 'Der Preis ist gut.', exAr: 'السعر جيد.' },
        { w: 'Kaufen', pron: 'كاوفن', mean: 'يشتري', ex: 'Wir kaufen Obst.', exAr: 'نشتري فاكهة.' },
        { w: 'Kasse', pron: 'كاسّه', mean: 'صندوق الدفع', ex: 'Die Kasse ist dort.', exAr: 'صندوق الدفع هناك.' },
      ],
      phrases: [
        { p: 'Entschuldigung, wie viel kostet dieses Brot bitte?', phon: 'إنتشولديغونغ، في فيل كوستيت ديزيس بروت بيته؟', tr: 'عفواً، كم يكلف هذا الخبز من فضلك؟' },
        { p: 'Kann ich an der Kasse mit Karte bezahlen?', phon: 'كان إخ آن دير كاسه ميت كارته بيتسالن؟', tr: 'هل أستطيع الدفع بالبطاقة عند الصندوق؟' },
      ],
      reading: {
        title: 'شراء البقالة',
        text: 'Am Nachmittag kaufe ich im Supermarkt frisches Gemüse, Käse und Milch. An der Kasse bezahle ich schnell mit der Karte.',
        tr: 'بعد الظهر أشتري من السوبرماركت خضاراً طازجة وجبناً وحليباً. وعند الصندوق أدفع بسرعة بالبطاقة.',
        q: 'أين يدفع المشتري حسابه؟',
        opts: ['عند صندوق الدفع', 'في المطار', 'في الحديقة'],
        ok: 0,
      },
    },
    it: {
      words: [
        { w: 'Supermercato', pron: 'سوبيرميركاتو', mean: 'سوبرماركت', ex: 'Vado al supermercato.', exAr: 'أذهب للسوبرماركت.' },
        { w: 'Prezzo', pron: 'بريتسو', mean: 'سعر', ex: 'Qual è il prezzo?', exAr: 'ما السعر؟' },
        { w: 'Comprare', pron: 'كومبراري', mean: 'يشتري', ex: 'Devo comprare il pane.', exAr: 'يجب أن أشتري الخبز.' },
        { w: 'Sconto', pron: 'سكونتو', mean: 'خصم / تخفيض', ex: 'C’è uno sconto oggi?', exAr: 'هل يوجد تخفيض اليوم؟' },
      ],
      phrases: [
        { p: 'Scusi, quanto costa questa bottiglia di olio d’oliva?', phon: 'سكوزي، كوانتو كوستا كويستا بوتيليا؟', tr: 'عفواً، كم سعر زجاجة زيت الزيتون هذه؟' },
        { p: 'Vorrei pagare alla cassa con la carta.', phon: 'فورّي باغاري ألا كاسّا كون لا كارتا', tr: 'أود الدفع عند الصندوق بالبطاقة.' },
      ],
      reading: {
        title: 'التسوق في المتجر',
        text: 'Nel negozio trovo frutta fresca e pasta italiana. Chiedo al commesso il prezzo e prendo una borsa.',
        tr: 'في المتجر أجد فاكهة طازجة ومعكرونة إيطالية. أسأل البائع عن السعر وآخذ حقيبة.',
        q: 'عمّن يسأل المشتري البائع؟',
        opts: ['عن السعر', 'عن الطقس', 'عن الفندق'],
        ok: 0,
      },
    },
    pt: {
      words: [
        { w: 'Supermercado', pron: 'سوپيرميركادو', mean: 'سوبرماركت', ex: 'Estou no supermercado.', exAr: 'أنا في السوبرماركت.' },
        { w: 'Preço', pron: 'بريسو', mean: 'سعر', ex: 'Qual é o preço disso?', exAr: 'ما سعر هذا؟' },
        { w: 'Comprar', pron: 'كومبرار', mean: 'يشتري', ex: 'Quero comprar frutas.', exAr: 'أريد شراء فاكهة.' },
        { w: 'Sacola', pron: 'ساكولا', mean: 'كيس تسوق', ex: 'Preciso de uma sacola.', exAr: 'أحتاج كيس تسوق.' },
      ],
      phrases: [
        { p: 'Com licença, quanto custa este queijo fresco?', phon: 'كوم ليسينسا، كوانتو كوستا إستي كيجو فريسكو؟', tr: 'لو سمحت، كم سعر هذا الجبن الطازج؟' },
        { p: 'Posso pagar com cartão no caixa?', phon: 'بوسو باگار كوم كارتاو نو كايشا؟', tr: 'هل يمكنني الدفع بالبطاقة عند الصندوق؟' },
      ],
      reading: {
        title: 'في السوبرماركت',
        text: 'Hoje faço compras no mercado perto de casa. Compro arroz, feijão, leite e frutas frescas.',
        tr: 'اليوم أتسوق في السوق القريب من المنزل. أشتري الأرز والفاصوليا والحليب والفواكه الطازجة.',
        q: 'أين يقع السوق؟',
        opts: ['قريب من المنزل', 'في مدينة أخرى', 'بجوار المطار'],
        ok: 0,
      },
    },
    ru: {
      words: [
        { w: 'Магазин', pron: 'ماغازين', mean: 'متجر', ex: 'Я иду в магазин.', exAr: 'أنا ذاهب إلى المتجر.' },
        { w: 'Цена', pron: 'تسينا', mean: 'سعر', ex: 'Хорошая цена!', exAr: 'سعر جيد!' },
        { w: 'Купить', pron: 'كوپيت', mean: 'يشتري', ex: 'Я хочу купить хлеб.', exAr: 'أريد شراء الخبز.' },
        { w: 'Пакет', pron: 'باكيت', mean: 'كيس تسوق', ex: 'Мне нужен пакет.', exAr: 'أحتاج كيس تسوق.' },
      ],
      phrases: [
        { p: 'Скажите, пожалуйста, сколько стоит этот сыр?', phon: 'سكاجيتي، باجالوستا، سكولكو ستويت إيتوت سير؟', tr: 'أخبرني من فضلك، كم سعر هذا الجبن؟' },
        { p: 'Можно оплатить покупку банковской картой?', phon: 'موجنو أبلاتيت باكوبكو بانكوفسكوي كارتوي؟', tr: 'هل يمكن دفع ثمن المشتريات بالبطاقة البنكية؟' },
      ],
      reading: {
        title: 'التسوق في السوبرماركت',
        text: 'В субботу утром я хожу в большой супермаркет. Я покупаю овощи, фрукты, молоко и свежий хлеб.',
        tr: 'في صباح السبت أذهب إلى سوبرماركت كبير. أشتري الخضروات والفواكه والحليب والخبز الطازج.',
        q: 'ماذا يشتري المتحدث صباح السبت؟',
        opts: ['الخضروات والفواكه والحليب والخبز', 'ملابس شتوية فقط', 'تذاكر سفر'],
        ok: 0,
      },
    },
    ar: {
      words: [
        { w: 'متجر', pron: 'Matjar', mean: 'Store', ex: 'أشتري حاجياتي من المتجر.', exAr: 'I buy my essentials from the store.' },
        { w: 'السعر', pron: 'Al-siʿr', mean: 'Price', ex: 'كم السعر بعد الخصم؟', exAr: 'What is the price after discount?' },
        { w: 'الدفع بالبطاقة', pron: 'Al-dafʿ bi-l-biṭāqa', mean: 'Card payment', ex: 'هل يتوفر الدفع بالبطاقة؟', exAr: 'Is card payment available?' },
        { w: 'كيس تسوق', pron: 'Kīs tasawwuq', mean: 'Shopping bag', ex: 'أحتاج كيس تسوق من فضلك.', exAr: 'I need a shopping bag, please.' },
      ],
      phrases: [
        { p: 'لو سمحت، كم سعر هذه الفواكه الطازجة؟', phon: 'Law samaḥt, kam siʿr hādhihi al-fawākih al-ṭāzija?', tr: 'Excuse me, how much are these fresh fruits?' },
        { p: 'هل يمكنني الدفع بالبطاقة عند صندوق الحساب؟', phon: 'Hal yumkinunī al-dafʿ bi-l-biṭāqa ʿinda ṣundūq al-ḥisāb?', tr: 'Can I pay by card at the checkout?' },
      ],
      reading: {
        title: 'في السوبرماركت',
        text: 'ذهبت إلى السوبرماركت لأشتري الخبز والحليب والفواكه، وسألت البائع عن العروض المخفضة لهذا الأسبوع.',
        tr: 'I went to the supermarket to buy bread, milk, and fruits, and asked the seller about this week’s discounts.',
        q: 'عمّن سأل المشتري البائع؟',
        opts: ['عن العروض المخفضة', 'عن الطقس', 'عن حجز طيران'],
        ok: 0,
      },
    },
  },

  job: {
    en: {
      words: [
        { w: 'Resume', pron: 'ريزومي', mean: 'سيرة ذاتية', ex: 'Here is my updated resume.', exAr: 'تفضل سيرتي الذاتية المحدثة.' },
        { w: 'Interview', pron: 'إنترفيو', mean: 'مقابلة عمل', ex: 'I have a job interview tomorrow.', exAr: 'لدي مقابلة عمل غداً.' },
        { w: 'Experience', pron: 'إكسبيرينس', mean: 'خبرة مهنية', ex: 'I have three years of experience.', exAr: 'لدي ثلاث سنوات من الخبرة.' },
        { w: 'Teamwork', pron: 'تيم وورك', mean: 'عمل جماعي', ex: 'I enjoy teamwork and problem solving.', exAr: 'أستمتع بالعمل الجماعي وحل المشكلات.' },
      ],
      phrases: [
        { p: 'I am applying for the position and have strong team experience.', phon: 'آي آم أبلاينغ فور ذا بوزيشن آند هاف سترونغ تيم إكسبيرينس', tr: 'أتقدم لهذه الوظيفة ولدي خبرة قوية في العمل الجماعي.' },
        { p: 'Thank you for the interview, when does the job start?', phon: 'ثانك يو فور ذا إنترفيو، وين داز ذا جوب ستارت؟', tr: 'شكراً على المقابلة، متى يبدأ العمل؟' },
      ],
      reading: {
        title: 'مقابلة العمل الناجحة',
        text: 'Sami prepared his resume carefully and arrived early for the job interview. He explained his skills clearly and answered every question with confidence.',
        tr: 'أعد سامي سيرته الذاتية بعناية ووصل مبكراً لمقابلة العمل. شرح مهاراته بوضوح وأجاب عن كل سؤال بثقة.',
        q: 'كيف استعد سامي للمقابلة؟',
        opts: ['أعد سيرته الذاتية ووصل مبكراً', 'تأخر عن الموعد', 'نسي سيرته الذاتية'],
        ok: 0,
      },
    },
    fr: {
      words: [
        { w: 'Entretien', pron: 'أونتروتيان', mean: 'مقابلة عمل', ex: 'J’ai un entretien demain.', exAr: 'لدي مقابلة عمل غداً.' },
        { w: 'Expérience', pron: 'إكسبيريونس', mean: 'خبرة', ex: 'J’ai une bonne expérience.', exAr: 'لدي خبرة جيدة.' },
        { w: 'Travail', pron: 'ترافاي', mean: 'عمل / وظيفة', ex: 'Je cherche un travail.', exAr: 'أبحث عن عمل.' },
        { w: 'Compétences', pron: 'كومبيتونْس', mean: 'مهارات', ex: 'Voici mes compétences.', exAr: 'هذه مهاراتي.' },
      ],
      phrases: [
        { p: 'Je cherche un emploi et voici mon CV avec mon expérience.', phon: 'جو شيرش أن أومبلوا إي فواسي مون سي في', tr: 'أبحث عن وظيفة وهذه سيرتي الذاتية مع خبرتي.' },
        { p: 'Quelles sont les responsabilités principales de ce poste?', phon: 'كيل سون لي ريسبونسابيليتي دو سو بوست؟', tr: 'ما المسؤوليات الرئيسية لهذا المنصب؟' },
      ],
      reading: {
        title: 'البحث عن وظيفة',
        text: 'Karim cherche un nouvel emploi dans une entreprise internationale. Il envoie son CV et prépare ses réponses pour l’entretien.',
        tr: 'يبحث كريم عن عمل جديد في شركة دولية. يرسل سيرته الذاتية ويجهز إجاباته للمقابلة.',
        q: 'ما نوع الشركة التي يتقدم لها كريم؟',
        opts: ['شركة دولية', 'مخبز حي', 'ملعب رياضي'],
        ok: 0,
      },
    },
    es: {
      words: [
        { w: 'Entrevista', pron: 'إنتريبيستا', mean: 'مقابلة عمل', ex: 'Tengo una entrevista hoy.', exAr: 'لدي مقابلة عمل اليوم.' },
        { w: 'Currículum', pron: 'كوريكولوم', mean: 'سيرة ذاتية', ex: 'Adjunto mi currículum.', exAr: 'أرفق سيرتي الذاتية.' },
        { w: 'Experiencia', pron: 'إكسبيريينثيا', mean: 'خبرة', ex: 'Tengo experiencia previa.', exAr: 'لدي خبرة سابقة.' },
        { w: 'Empleo', pron: 'إيمبليو', mean: 'وظيفة', ex: 'Busco empleo a tiempo completo.', exAr: 'أبحث عن وظيفة بدوام كامل.' },
      ],
      phrases: [
        { p: 'Estoy buscando trabajo y tengo experiencia en atención al cliente.', phon: 'إستوي بوسكاندو تراباخو إي تينغو إكسبيريينثيا', tr: 'أبحث عن عمل ولدي خبرة في خدمة العملاء.' },
        { p: '¿Cuál es el horario de trabajo en esta empresa?', phon: 'كوال إس إل أوراريو دي تراباخو؟', tr: 'ما ساعات العمل في هذه الشركة؟' },
      ],
      reading: {
        title: 'مقابلة مهنية',
        text: 'María prepara su currículum con sus estudios y su experiencia. En la entrevista habla con calma y muestra entusiasmo por el puesto.',
        tr: 'تجهز ماريا سيرتها الذاتية بدراستها وخبرتها. في المقابلة تتحدث بهدوء وتظهر حماسها للوظيفة.',
        q: 'كيف تتحدث ماريا أثناء المقابلة؟',
        opts: ['بهدوء وحماس', 'بخوف وصمت', 'بغضب'],
        ok: 0,
      },
    },
    de: {
      words: [
        { w: 'Bewerbung', pron: 'بيفيربونغ', mean: 'طلب توظيف', ex: 'Ich schreibe eine Bewerbung.', exAr: 'أكتب طلب توظيف.' },
        { w: 'Lebenslauf', pron: 'ليبنسلاوف', mean: 'سيرة ذاتية', ex: 'Hier ist mein Lebenslauf.', exAr: 'هذه سيرتي الذاتية.' },
        { w: 'Erfahrung', pron: 'إرفارونغ', mean: 'خبرة', ex: 'Ich habe viel Erfahrung.', exAr: 'لدي خبرة كبيرة.' },
        { w: 'Vorstellungsgespräch', pron: 'فورشتيلونغزغشبريخ', mean: 'مقابلة عمل', ex: 'Das Gespräch war positiv.', exAr: 'كانت المقابلة إيجابية.' },
      ],
      phrases: [
        { p: 'Ich bewerbe mich um die Stelle und bringe Teamerfahrung mit.', phon: 'إخ بيفيربه ميخ أوم دي شتيلي أوند برينغي تيم إرفارونغ ميت', tr: 'أتقدم لهذه الوظيفة ولدي خبرة في العمل الجماعي.' },
        { p: 'Wann kann ich im neuen Team anfangen?', phon: 'فان كان إخ إم نوين تيم أنفانغن؟', tr: 'متى يمكنني البدء مع الفريق الجديد؟' },
      ],
      reading: {
        title: 'البحث عن عمل',
        text: 'Am Montag hat Tariq ein wichtiges Vorstellungsgespräch. Er bringt seinen Lebenslauf mit und erklärt seine Stärken.',
        tr: 'يوم الاثنين لدى طارق مقابلة عمل مهمة. يحضر سيرته الذاتية ويشرح نقاط قوته.',
        q: 'متى موعد مقابلة طارق؟',
        opts: ['يوم الاثنين', 'يوم الأحد مساءً', 'الشهر الماضي'],
        ok: 0,
      },
    },
    it: {
      words: [
        { w: 'Colloquio', pron: 'كولوكويو', mean: 'مقابلة عمل', ex: 'Ho un colloquio alle dieci.', exAr: 'لدي مقابلة في العاشرة.' },
        { w: 'Curriculum', pron: 'كوريكولوم', mean: 'سيرة ذاتية', ex: 'Invio il mio curriculum.', exAr: 'أرسل سيرتي الذاتية.' },
        { w: 'Esperienza', pron: 'إسبيريَنتسا', mean: 'خبرة', ex: 'Ho esperienza nel settore.', exAr: 'لدي خبرة في المجال.' },
        { w: 'Lavoro', pron: 'لافورو', mean: 'عمل / وظيفة', ex: 'Cerco un nuovo lavoro.', exAr: 'أبحث عن عمل جديد.' },
      ],
      phrases: [
        { p: 'Cerco lavoro e ho esperienza nella gestione di progetti.', phon: 'تشيركو لافورو إي أو إسبيرينتسا', tr: 'أبحث عن عمل ولدي خبرة في إدارة المشاريع.' },
        { p: 'Quali competenze cercate per questa posizione?', phon: 'كوالي كومبيتينتسي تشيركاتي؟', tr: 'ما المهارات التي تبحثون عنها لهذه الوظيفة؟' },
      ],
      reading: {
        title: 'البحث عن وظيفة',
        text: 'Luca cerca un lavoro stimolante. Aggiorna il suo curriculum e si prepara bene per il colloquio di domani.',
        tr: 'يبحث لوكا عن عمل محفز. يحدث سيرته الذاتية ويستعد جيداً لمقابلة الغد.',
        q: 'متى موعد مقابلة لوكا؟',
        opts: ['غداً', 'الأسبوع الماضي', 'منتصف الليل'],
        ok: 0,
      },
    },
    pt: {
      words: [
        { w: 'Entrevista', pron: 'إينتريفيستا', mean: 'مقابلة عمل', ex: 'Tenho entrevista hoje.', exAr: 'لدي مقابلة اليوم.' },
        { w: 'Currículo', pron: 'كوريكولو', mean: 'سيرة ذاتية', ex: 'Enviei meu currículo.', exAr: 'أرسلت سيرتي الذاتية.' },
        { w: 'Experiência', pron: 'إيكسبيرينسيا', mean: 'خبرة', ex: 'Tenho experiência em vendas.', exAr: 'لدي خبرة في المبيعات.' },
        { w: 'Vaga', pron: 'فاغا', mean: 'شاغر وظيفي', ex: 'Candidatei-me à vaga.', exAr: 'تقدمت للشاغر الوظيفي.' },
      ],
      phrases: [
        { p: 'Estou procurando emprego e tenho experiência em atendimento.', phon: 'إستو بروكوراندا إمبريغو إي تينيو إيكسبيرينسيا', tr: 'أبحث عن عمل ولدي خبرة في خدمة العملاء.' },
        { p: 'Quando vocês dão a resposta da entrevista?', phon: 'كواندو فوسيش داو أ ريسبوستا دا إينتريفيستا؟', tr: 'متى تعلنون نتيجة المقابلة؟' },
      ],
      reading: {
        title: 'مقابلة وظيفة',
        text: 'Ana enviou seu currículo para uma vaga de gestão. Na entrevista, falou sobre suas conquistas com muita clareza.',
        tr: 'أرسلت آنا سيرتها الذاتية لوظيفة إدارية. وفي المقابلة تحدثت عن إنجازاتها بوضوح كبير.',
        q: 'لأي مجال تقدمت آنا؟',
        opts: ['الإدارة', 'الزراعة', 'الغناء'],
        ok: 0,
      },
    },
    ru: {
      words: [
        { w: 'Резюме', pron: 'ريزيومي', mean: 'سيرة ذاتية', ex: 'Вот моё резюме.', exAr: 'هذه سيرتي الذاتية.' },
        { w: 'Собеседование', pron: 'سابيسيدافانييه', mean: 'مقابلة عمل', ex: 'Завтра у меня собеседование.', exAr: 'غداً لدي مقابلة عمل.' },
        { w: 'Опыт работы', pron: 'أوبيت رابوتي', mean: 'خبرة عمل', ex: 'У меня есть опыт работы.', exAr: 'لدي خبرة عمل.' },
        { w: 'Вакансия', pron: 'فاكانسيا', mean: 'وظيفة شاغرة', ex: 'Меня интересует эта вакансия.', exAr: 'تهمني هذه الوظيفة الشاغرة.' },
      ],
      phrases: [
        { p: 'Я ищу работу и хотел бы отправить своё резюме.', phon: 'يا إشتشو رابوتو إي خاتيل بي أتبرافيت سفايو ريزيومي', tr: 'أبحث عن عمل وأود إرسال سيرتي الذاتية.' },
        { p: 'Какие требования предъявляются к кандидату?', phon: 'كاكييه تريبافانيا بريديافليايوتسا ك كانديداتو؟', tr: 'ما المتطلبات المطلوبة من المرشح؟' },
      ],
      reading: {
        title: 'البحث عن وظيفة',
        text: 'Антон ищет работу программистом. Он подготовил резюме и успешно прошёл первое собеседование в компании.',
        tr: 'يبحث أنطون عن عمل كمبرمج. جهّز سيرته الذاتية واجتاز بنجاح المقابلة الأولى في الشركة.',
        q: 'ما المهنة التي يبحث عنها أنطون؟',
        opts: ['مبرمج', 'سائق حافلة', 'طباخ'],
        ok: 0,
      },
    },
    ar: {
      words: [
        { w: 'السيرة الذاتية', pron: 'Al-sīra al-dhātiyya', mean: 'Resume', ex: 'أرسلت سيرتي الذاتية للشركة.', exAr: 'I sent my resume to the company.' },
        { w: 'مقابلة عمل', pron: 'Muqābalat ʿamal', mean: 'Job interview', ex: 'استعد لمقابلة العمل غداً.', exAr: 'Prepare for tomorrow’s job interview.' },
        { w: 'خبرة مهنية', pron: 'Khibra mihaniyya', mean: 'Work experience', ex: 'لدي خبرة مهنية واسعة.', exAr: 'I have extensive work experience.' },
        { w: 'العمل الجماعي', pron: 'Al-ʿamal al-jamāʿī', mean: 'Teamwork', ex: 'أجيد العمل الجماعي.', exAr: 'I excel at teamwork.' },
      ],
      phrases: [
        { p: 'أبحث عن وظيفة تناسب خبرتي ومهاراتي في الإدارة.', phon: 'Abḥath ʿan waẓīfa tunāsib khibratī wa mahārātī fī al-idāra', tr: 'I am looking for a job matching my management experience and skills.' },
        { p: 'شكراً على المقابلة، متى يبدأ الدوام الرسمي؟', phon: 'Shukran ʿalā al-muqābala, matā yabdaʾ al-dawām al-rasmī?', tr: 'Thank you for the interview, when does official work start?' },
      ],
      reading: {
        title: 'الاستعداد للوظيفة',
        text: 'حدّث خالد سيرته الذاتية وتدرب على أسئلة مقابلة العمل، فأعجب المدير بوضوحه وثقته ومهاراته.',
        tr: 'Khaled updated his resume and practiced interview questions, impressing the manager with his clarity, confidence, and skills.',
        q: 'بماذا أعجب المدير؟',
        opts: ['بوضوح خالد وثقته ومهاراته', 'بملابسه فقط', 'بتأخره'],
        ok: 0,
      },
    },
  },

  time_weather: {
    en: {
      words: [
        { w: 'Time', pron: 'تايم', mean: 'الوقت', ex: 'What time is it now?', exAr: 'كم الساعة الآن؟' },
        { w: 'Where', pron: 'وير', mean: 'أين (المكان)', ex: 'Where is the library?', exAr: 'أين المكتبة؟' },
        { w: 'Weather', pron: 'ويذر', mean: 'الطقس', ex: 'How is the weather today?', exAr: 'كيف الطقس اليوم؟' },
        { w: 'Sunny', pron: 'صني', mean: 'مشمس', ex: 'Today is warm and sunny.', exAr: 'اليوم دافئ ومشمس.' },
      ],
      phrases: [
        { p: 'Excuse me, what time is it and where is the nearest station?', phon: 'إكسكيوز مي، وات تايم إز إت آند وير إز ذا نيرست ستيشن؟', tr: 'عفواً، كم الساعة الآن وأين تقع أقرب محطة؟' },
        { p: 'The weather is sunny and pleasant this morning.', phon: 'ذا ويذر إز صني آند بليزنت ذيس مورنينغ', tr: 'الطقس مشمس ولطيف هذا الصباح.' },
      ],
      reading: {
        title: 'الوقت والمكان والطقس',
        text: 'It is nine o’clock in the morning. The weather is sunny outside, so we meet at the central park near the clock tower.',
        tr: 'الساعة التاسعة صباحاً. الطقس مشمس في الخارج، لذلك نلتقي في الحديقة المركزية قرب برج الساعة.',
        q: 'كيف حال الطقس في الخارج؟',
        opts: ['مشمس', 'مثلج وعاصف', 'ممطر بغزارة'],
        ok: 0,
      },
    },
    fr: {
      words: [
        { w: 'L’heure', pron: 'لور', mean: 'الساعة / الوقت', ex: 'Quelle heure est-il?', exAr: 'كم الساعة الآن؟' },
        { w: 'Où', pron: 'أو', mean: 'أين (المكان)', ex: 'Où est la gare?', exAr: 'أين المحطة؟' },
        { w: 'Le temps', pron: 'لو توم', mean: 'الطقس / الوقت', ex: 'Quel temps fait-il?', exAr: 'كيف الطقس؟' },
        { w: 'Ensoleillé', pron: 'أونسولييه', mean: 'مشمس', ex: 'Il fait ensoleillé.', exAr: 'الجو مشمس.' },
      ],
      phrases: [
        { p: 'Pardon, quelle heure est-il et où se trouve le musée?', phon: 'باردون، كيل أور إيتيل إي أو سو تروف لو موزيه؟', tr: 'عفواً، كم الساعة وأين يقع المتحف؟' },
        { p: 'Aujourd’hui il fait beau et le ciel est clair.', phon: 'أوجوردوي إل في بو إي لو سييل إيه كلير', tr: 'اليوم الجو جميل والسماء صافية.' },
      ],
      reading: {
        title: 'السؤال عن الوقت والطقس',
        text: 'Il est dix heures du matin. Il fait chaud et ensoleillé, alors je marche jusqu’à la place centrale.',
        tr: 'الساعة العاشرة صباحاً. الجو دافئ ومشمس، لذا أمشي إلى الساحة المركزية.',
        q: 'كم الساعة في النص؟',
        opts: ['العاشرة صباحاً', 'السادسة مساءً', 'الثانية ليلاً'],
        ok: 0,
      },
    },
    es: {
      words: [
        { w: 'La hora', pron: 'لا أورا', mean: 'الساعة / الوقت', ex: '¿Qué hora es?', exAr: 'كم الساعة؟' },
        { w: 'Dónde', pron: 'دوندي', mean: 'أين', ex: '¿Dónde está el parque?', exAr: 'أين الحديقة؟' },
        { w: 'El clima', pron: 'إل كليما', mean: 'الطقس', ex: '¿Cómo está el clima?', exAr: 'كيف حال الطقس؟' },
        { w: 'Soleado', pron: 'سوليادو', mean: 'مشمس', ex: 'El día está soleado.', exAr: 'اليوم مشمس.' },
      ],
      phrases: [
        { p: 'Disculpe, ¿qué hora es y dónde está la estación?', phon: 'ديسكولبي، كي أورا إس إي دوندي إستا لا إستاسيون؟', tr: 'عفواً، كم الساعة وأين المحطة؟' },
        { p: 'Hoy hace buen tiempo y está muy soleado.', phon: 'أوي أسي بوين تيمبو إي إستا موي سوليادو', tr: 'اليوم الطقس جميل ومشمس جداً.' },
      ],
      reading: {
        title: 'الموعد والطقس',
        text: 'Son las ocho de la mañana. Hace fresco pero no llueve. Nos vemos frente a la biblioteca.',
        tr: 'الساعة الثامنة صباحاً. الجو منعش لكن لا تمطر. نلتقي أمام المكتبة.',
        q: 'أين يلتقيان؟',
        opts: ['أمام المكتبة', 'في المطار', 'في البنك'],
        ok: 0,
      },
    },
    de: {
      words: [
        { w: 'Uhrzeit', pron: 'أورسايت', mean: 'الوقت / الساعة', ex: 'Wie spät ist es?', exAr: 'كم الساعة؟' },
        { w: 'Wo', pron: 'فو', mean: 'أين', ex: 'Wo liegt der Bahnhof?', exAr: 'أين تقع المحطة؟' },
        { w: 'Wetter', pron: 'فيتر', mean: 'الطقس', ex: 'Wie ist das Wetter heute?', exAr: 'كيف الطقس اليوم؟' },
        { w: 'Sonnig', pron: 'زونيغ', mean: 'مشمس', ex: 'Es ist sonnig und mild.', exAr: 'الجو مشمس ومعتدل.' },
      ],
      phrases: [
        { p: 'Entschuldigung, wie spät ist es und wo ist der Platz?', phon: 'إنتشولديغونغ، في شبيت إست إس أوند فو إست دير بلاتس؟', tr: 'عفواً، كم الساعة وأين الساحة؟' },
        { p: 'Heute ist das Wetter sonnig und sehr angenehm.', phon: 'هويته إست داس فيتر زونيغ أوند زير أنغينيم', tr: 'اليوم الطقس مشمس ومريح جداً.' },
      ],
      reading: {
        title: 'الوقت والطقس',
        text: 'Es ist halb zehn. Die Sonne scheint und der Wind ist leicht. Wir treffen uns direkt vor dem Rathaus.',
        tr: 'الساعة التاسعة والنصف. الشمس مشرقة والرياح خفيفة. نلتقي مباشرة أمام مبنى البلدية.',
        q: 'كيف هي الرياح في النص؟',
        opts: ['خفيفة', 'عاصفة شديدة', 'باردة مثلجة'],
        ok: 0,
      },
    },
    it: {
      words: [
        { w: 'Ora', pron: 'أورا', mean: 'ساعة / وقت', ex: 'Che ora è adesso?', exAr: 'كم الساعة الآن؟' },
        { w: 'Dove', pron: 'دوفي', mean: 'أين', ex: 'Dov’è la piazza?', exAr: 'أين الساحة؟' },
        { w: 'Tempo', pron: 'تيمبو', mean: 'طقس / وقت', ex: 'Che tempo fa oggi?', exAr: 'كيف الطقس اليوم؟' },
        { w: 'Soleggiato', pron: 'سوليدجاتو', mean: 'مشمس', ex: 'Oggi è soleggiato.', exAr: 'اليوم مشمس.' },
      ],
      phrases: [
        { p: 'Scusi, che ore sono e dove si trova il centro?', phon: 'سكوزي، كي أوري سونو إي دوفي سي تروفا إل تشينترو؟', tr: 'عفواً، كم الساعة وأين يقع وسط المدينة؟' },
        { p: 'Oggi fa bel tempo e c’è un sole splendido.', phon: 'أودجي فا بيل تيمبو إي تشي أون سولي سبلينديدو', tr: 'اليوم الطقس جميل والشمس ساطعة.' },
      ],
      reading: {
        title: 'ساعة المدينة',
        text: 'Sono le undici del mattino. Il cielo è sereno e passeggiamo vicino alla fontana centrale.',
        tr: 'الساعة الحادية عشرة صباحاً. السماء صافية ونتمشى قرب النافورة المركزية.',
        q: 'كيف تبدو السماء؟',
        opts: ['صافية', 'غائمة تماماً', 'ممطرة'],
        ok: 0,
      },
    },
    pt: {
      words: [
        { w: 'Horas', pron: 'أوراش', mean: 'الساعات / الوقت', ex: 'Que horas são?', exAr: 'كم الساعة؟' },
        { w: 'Onde', pron: 'أوندي', mean: 'أين', ex: 'Onde fica o museu?', exAr: 'أين يقع المتحف؟' },
        { w: 'Clima', pron: 'كليما', mean: 'الطقس / المناخ', ex: 'Como está o clima?', exAr: 'كيف حال الطقس؟' },
        { w: 'Ensolarado', pron: 'إينسولارادو', mean: 'مشمس', ex: 'O dia está ensolarado.', exAr: 'اليوم مشمس.' },
      ],
      phrases: [
        { p: 'Com licença, que horas são e onde fica a praça?', phon: 'كوم ليسينسا، كي أوراش ساو إي أوندي فيكا أ براسا؟', tr: 'لو سمحت، كم الساعة وأين تقع الساحة؟' },
        { p: 'Hoje o tempo está ensolarado e muito agradável.', phon: 'أوجي أو تيمبو إستا إينسولارادو إي مويتو أغرادافيل', tr: 'اليوم الطقس مشمس ولطيف جداً.' },
      ],
      reading: {
        title: 'نزهة صباحية',
        text: 'São nove horas da manhã. Faz um dia claro e quente, perfeito para caminhar até o jardim da cidade.',
        tr: 'الساعة التاسعة صباحاً. إنه يوم صافٍ ودافئ، مثالي للمشي إلى حديقة المدينة.',
        q: 'ما الوقت المذكور في النص؟',
        opts: ['التاسعة صباحاً', 'الرابعة عصراً', 'الثانية ليلاً'],
        ok: 0,
      },
    },
    ru: {
      words: [
        { w: 'Время', pron: 'فريميا', mean: 'الوقت', ex: 'Который сейчас час?', exAr: 'كم الساعة الآن؟' },
        { w: 'Где', pron: 'غديه', mean: 'أين', ex: 'Где находится парк?', exAr: 'أين تقع الحديقة؟' },
        { w: 'Погода', pron: 'باغودا', mean: 'الطقس', ex: 'Какая сегодня погода?', exAr: 'كيف الطقس اليوم؟' },
        { w: 'Солнечно', pron: 'سولنيتشنو', mean: 'مشمس', ex: 'Сегодня тепло и солнечно.', exAr: 'اليوم دافئ ومشمس.' },
      ],
      phrases: [
        { p: 'Извините, который час и где находится центр города?', phon: 'إزفينيتي، كاتوري تشاس إي غديه ناخوديتسا تسينتر غارودا؟', tr: 'عفواً، كم الساعة وأين يقع وسط المدينة؟' },
        { p: 'Сегодня солнечная погода и дует лёгкий ветер.', phon: 'سيفودنيا سولنيتشايا باغودا إي دويت ليغكي فيتير', tr: 'اليوم الطقس مشمس وتهب ريح خفيفة.' },
      ],
      reading: {
        title: 'الوقت والطقس',
        text: 'Сейчас десять часов утра. На улице светит солнце, и мы встречаемся на главной площади рядом с метро.',
        tr: 'الآن الساعة العاشرة صباحاً. في الخارج تشرق الشمس، ونلتقي في الساحة الرئيسية بجانب المترو.',
        q: 'أين يلتقي المتحدثون؟',
        opts: ['في الساحة الرئيسية بجانب المترو', 'داخل المستشفى', 'في المطار'],
        ok: 0,
      },
    },
    ar: {
      words: [
        { w: 'الساعة الآن', pron: 'Al-sāʿa al-ān', mean: 'Time now', ex: 'كم الساعة الآن من فضلك؟', exAr: 'What time is it now please?' },
        { w: 'المكان', pron: 'Al-makān', mean: 'Place / Location', ex: 'أين يقع هذا المكان؟', exAr: 'Where is this place located?' },
        { w: 'الطقس', pron: 'Al-ṭaqs', mean: 'Weather', ex: 'كيف حالة الطقس اليوم؟', exAr: 'How is the weather today?' },
        { w: 'مشمس', pron: 'Mushmis', mean: 'Sunny', ex: 'الطقس مشمس ومعتدل.', exAr: 'The weather is sunny and mild.' },
      ],
      phrases: [
        { p: 'عفواً، كم الساعة الآن وأين تقع المحطة الرئيسية؟', phon: 'ʿAfwan, kam al-sāʿa al-ān wa ayna taqaʿ al-maḥaṭṭa al-raʾīsiyya?', tr: 'Excuse me, what time is it and where is the main station?' },
        { p: 'الطقس اليوم مشمس ولطيف جداً للتنزه في المدينة.', phon: 'Al-ṭaqs al-yawm mushmis wa laṭīf jiddan li-l-tanazzuh', tr: 'Today’s weather is sunny and very pleasant for walking.' },
      ],
      reading: {
        title: 'موعد في الصباح',
        text: 'الساعة الآن التاسعة صباحاً، والسماء صافية والجو مشمس. التقينا في الحديقة القريبة من المكتبة العامة.',
        tr: 'It is now nine in the morning, the sky is clear and sunny. We met in the park near the public library.',
        q: 'أين التقى الجميع؟',
        opts: ['في الحديقة القريبة من المكتبة', 'في سوق السمك', 'في محطة القطار'],
        ok: 0,
      },
    },
  },
};

// Reusable helper generating tailored thematic data for stages 6..12 across all 8 languages
const EXTRA_STAGE_TEMPLATES: Record<
  string,
  Record<LangKey, { words: [string, string, string][]; p1: TopicPhrase; p2: TopicPhrase; title: string; text: string; tr: string; q: string; opts: string[] }>
> = {
  travel: {
    en: {
      words: [['Passport', 'باسپورت', 'جواز سفر'], ['Gate', 'غيت', 'بوابة الصعود'], ['Reservation', 'ريزيرفيشن', 'حجز فندق'], ['Luggage', 'لاغيچ', 'أمتعة']],
      p1: { p: 'I have a hotel reservation and my passport is ready.', phon: 'آي هاف أ هوتيل ريزيرفيشن آند ماي باسپورت إز ريدي', tr: 'لدي حجز فندق وجواز سفري جاهز.' },
      p2: { p: 'Where is the boarding gate for my flight?', phon: 'وير إز ذا بوردينغ غيت فور ماي فلايت؟', tr: 'أين بوابة الصعود لرحلتي؟' },
      title: 'في المطار والفندق',
      text: 'At the airport, I check my luggage and go to gate four. Later, I arrive at the hotel and show my reservation.',
      tr: 'في المطار أسجل أمتعتي وأتوجه إلى البوابة الرابعة. ولاحقاً أصل إلى الفندق وأعرض حجزي.',
      q: 'إلى أي بوابة يتجه المسافر؟',
      opts: ['البوابة الرابعة', 'البوابة العاشرة', 'بوابة القطارات'],
    },
    fr: {
      words: [['Passeport', 'باسبور', 'جواز سفر'], ['Chambre', 'شومبر', 'غرفة فندق'], ['Billet', 'بيييه', 'تذكرة'], ['Valise', 'فاليز', 'حقيبة سفر']],
      p1: { p: 'J’ai réservé une chambre pour trois nuits.', phon: 'جي ريزيرفي أون شومبر بور تروا نوي', tr: 'حجزت غرفة لثلاث ليالٍ.' },
      p2: { p: 'Où est la porte d’embarquement, s’il vous plaît?', phon: 'أو إيه لا بورت دومباركومون؟', tr: 'أين بوابة الصعود للطائرة من فضلك؟' },
      title: 'حجز الفندق والمطار',
      text: 'À l’hôtel, je donne mon passeport à la réception et je récupère la clé de ma chambre calme.',
      tr: 'في الفندق أسلم جواز سفري في الاستقبال وأستلم مفتاح غرفتي الهادئة.',
      q: 'ماذا يستلم المسافر من الاستقبال؟',
      opts: ['مفتاح غرفته', 'تذكرة قطار', 'قائمة طعام'],
    },
    es: {
      words: [['Pasaporte', 'باسابورتي', 'جواز سفر'], ['Habitación', 'أبيتاثيون', 'غرفة فندق'], ['Vuelo', 'بويلو', 'رحلة طيران'], ['Maleta', 'ماليتا', 'حقيبة سفر']],
      p1: { p: 'Tengo una reserva de hotel para dos noches.', phon: 'تينغو أونا ريسيربا دي أوتيل بارا دوس نوتشيس', tr: 'لدي حجز فندق لليلتين.' },
      p2: { p: '¿Cuál es la puerta de embarque de mi vuelo?', phon: 'كوال إس لا بويرتا دي إمباركي دي مي بويلو؟', tr: 'ما هي بوابة الصعود لرحلتي؟' },
      title: 'الوصول إلى الفندق',
      text: 'Llegamos al aeropuerto a tiempo, recogemos nuestras maletas y tomamos un taxi directo al hotel.',
      tr: 'نصل إلى المطار في الوقت المحدد، نأخذ حقائبنا ونستقل سيارة أجرة مباشرة إلى الفندق.',
      q: 'كيف يتوجهون إلى الفندق؟',
      opts: ['بسيارة أجرة', 'بالدراجة', 'بالسفينة'],
    },
    de: {
      words: [['Reisepass', 'رايزيباس', 'جواز سفر'], ['Zimmer', 'تسيمر', 'غرفة'], ['Flug', 'فلوغ', 'رحلة جوية'], ['Koffer', 'كوفر', 'حقيبة سفر']],
      p1: { p: 'Ich habe ein Zimmer mit Frühstück reserviert.', phon: 'إخ هابه آين تسيمر ميت فروشتوك ريزيرفيرت', tr: 'حجزت غرفة مع وجبة إفطار.' },
      p2: { p: 'Wo befindet sich das Gate für meinen Flug?', phon: 'فو بيفينديت زيخ داس غيت فور ماينن فلوغ؟', tr: 'أين تقع بوابة الصعود لرحلتي؟' },
      title: 'في المطار والفندق',
      text: 'Am Schalter zeige ich meinen Reisepass und bekomme meine Bordkarte und den Zimmerschlüssel.',
      tr: 'عند الكاونتر أعرض جواز سفري وأحصل على بطاقة الصعود ومفتاح الغرفة.',
      q: 'ما الوثيقة التي يعرضها المسافر؟',
      opts: ['جواز السفر', 'رخصة قيادة', 'فاتورة مطعم'],
    },
    it: {
      words: [['Passaporto', 'باسابورتو', 'جواز سفر'], ['Camera', 'كاميرا', 'غرفة'], ['Volo', 'فولو', 'رحلة طيران'], ['Valigia', 'فاليدجا', 'حقيبة']],
      p1: { p: 'Ho prenotato una camera doppia in questo albergo.', phon: 'أو برينوتاتو أونا كاميرا دوبيا', tr: 'حجزت غرفة مزدوجة في هذا الفندق.' },
      p2: { p: 'Dove si trova il gate del mio volo?', phon: 'دوفي سي تروفا إل غيت ديل ميو فولو؟', tr: 'أين تقع بوابة رحلتي؟' },
      title: 'السفر والإقامة',
      text: 'In aeroporto controllo il tabellone dei voli e poi prendo la mia valigia prima di uscire.',
      tr: 'في المطار أتحقق من لوحة الرحلات ثم آخذ حقيبتي قبل الخروج.',
      q: 'ماذا يفحص المسافر في المطار؟',
      opts: ['لوحة الرحلات', 'أسعار الكتب', 'قائمة الطعام'],
    },
    pt: {
      words: [['Passaporte', 'باسابورتي', 'جواز سفر'], ['Quarto', 'كوارتو', 'غرفة'], ['Voo', 'فو', 'رحلة طيران'], ['Mala', 'مالا', 'حقيبة']],
      p1: { p: 'Tenho uma reserva confirmada neste hotel.', phon: 'تينيو أوما ريزيرفا كونفيرمادا نيستي أوتيل', tr: 'لدي حجز مؤكد في هذا الفندق.' },
      p2: { p: 'Qual é o portão de embarque do meu voo?', phon: 'كوال إيه أو بورتاو دي إمباركي دو ميو فو؟', tr: 'ما هي بوابة الصعود لرحلتي؟' },
      title: 'إجراءات السفر',
      text: 'No hotel apresento meu passaporte na recepção e pergunto o horário do café da manhã.',
      tr: 'في الفندق أقدم جواز سفري في الاستقبال وأسأل عن موعد وجبة الإفطار.',
      q: 'عن أي موعد يسأل المسافر في الاستقبال؟',
      opts: ['موعد الإفطار', 'موعد القطار', 'موعد البنك'],
    },
    ru: {
      words: [['Паспорт', 'باسپورت', 'جواز سفر'], ['Номер', 'نومير', 'غرفة فندق'], ['Рейс', 'ريس', 'رحلة طيران'], ['Багаж', 'باغاج', 'أمتعة']],
      p1: { p: 'У меня забронирован номер в гостинице.', phon: 'أو مينيا زابرانيروفان نومير ف غاستينيتسي', tr: 'لدي غرفة محجوزة في الفندق.' },
      p2: { p: 'Где находится выход на посадку на мой рейс?', phon: 'غديه ناخوديتسا فيخود نا باسادكو نا موي ريس؟', tr: 'أين تقع بوابة الصعود لرحلتي؟' },
      title: 'في المطار والفندق',
      text: 'В аэропорту я получаю посадочный талон, прохожу контроль и иду к своему выходу на посадку.',
      tr: 'في المطار أستلم بطاقة الصعود، وأمر بالتفتيش ثم أتوجه إلى بوابة الصعود.',
      q: 'ماذا يستلم المسافر في المطار؟',
      opts: ['بطاقة الصعود', 'مفتاح سيارة', 'تذكرة متحف'],
    },
    ar: {
      words: [['جواز السفر', 'Jawāz al-safar', 'Passport'], ['حجز الفندق', 'Ḥajz al-funduq', 'Hotel booking'], ['بوابة الصعود', 'Bawwābat al-ṣuʿūd', 'Boarding gate'], ['الأمتعة', 'Al-amtiʿa', 'Luggage']],
      p1: { p: 'لدي حجز مؤكد في الفندق وجواز سفري جاهز.', phon: 'Ladayya ḥajz muʾakkad fī al-funduq wa jawāz safarī jāhiz', tr: 'I have a confirmed hotel reservation and my passport is ready.' },
      p2: { p: 'أين تقع بوابة الصعود الخاصة برحلتي؟', phon: 'Ayna taqaʿ bawwābat al-ṣuʿūd al-khāṣṣa bi-riḥlatī?', tr: 'Where is the boarding gate for my flight?' },
      title: 'السفر والإقامة',
      text: 'وصلت إلى المطار مبكراً، سلمت حقيبتي، ثم توجهت إلى بوابة الصعود بهدوء.',
      tr: 'I arrived at the airport early, checked in my bag, and walked calmly to the boarding gate.',
      q: 'متى وصل المسافر إلى المطار؟',
      opts: ['مبكراً', 'متأخراً', 'بعد إغلاق البوابة'],
    },
  },
  health: {
    en: {
      words: [['Doctor', 'دوكتر', 'طبيب'], ['Pharmacy', 'فارمسي', 'صيدلية'], ['Medicine', 'ميديسن', 'دواء'], ['Appointment', 'أبوينتمنت', 'موعد طبي']],
      p1: { p: 'I need an appointment with a doctor today.', phon: 'آي نيد أن أبوينتمنت ويذ أ دوكتر توداي', tr: 'أحتاج موعداً مع الطبيب اليوم.' },
      p2: { p: 'Where is the nearest open pharmacy?', phon: 'وير إز ذا نيرست أوبن فارمسي؟', tr: 'أين أقرب صيدلية مفتوحة؟' },
      title: 'عند الطبيب',
      text: 'When I have a headache, I visit the clinic, listen to the doctor, and buy medicine at the pharmacy.',
      tr: 'عندما أشعر بصداع، أزور العيادة، أستمع للطبيب وأشتري الدواء من الصيدلية.',
      q: 'من أين يشتري الدواء؟',
      opts: ['من الصيدلية', 'من المقهى', 'من المحطة'],
    },
    fr: {
      words: [['Médecin', 'ميدسان', 'طبيب'], ['Pharmacie', 'فارماسي', 'صيدلية'], ['Médicament', 'ميديكامون', 'دواء'], ['Rendez-vous', 'رونديفو', 'موعد']],
      p1: { p: 'Je voudrais prendre rendez-vous avec le médecin.', phon: 'جو فودريه بروندر رونديفو أفيك لو ميدسان', tr: 'أود حجز موعد مع الطبيب.' },
      p2: { p: 'Où se trouve la pharmacie la plus proche?', phon: 'أو سو تروف لا فارماسي لا بلو بروش؟', tr: 'أين تقع أقرب صيدلية؟' },
      title: 'في العيادة والصيدلية',
      text: 'Le médecin m’examine avec attention et me donne une ordonnance pour la pharmacie du coin.',
      tr: 'يفحصني الطبيب باهتمام ويعطيني وصفة طبية لصيدلية الحي.',
      q: 'ماذا يعطي الطبيب للمريض؟',
      opts: ['وصفة طبية', 'فاتورة مطعم', 'تذكرة سفر'],
    },
    es: {
      words: [['Médico', 'ميديكو', 'طبيب'], ['Farmacia', 'فارماثيا', 'صيدلية'], ['Medicina', 'ميديثينا', 'دواء'], ['Cita', 'ثيتا / سيتا', 'موعد']],
      p1: { p: 'Necesito pedir una cita médica hoy.', phon: 'نيثيسيتو بيدير أونا سيتا ميديكا أوي', tr: 'أحتاج حجز موعد طبي اليوم.' },
      p2: { p: '¿Dónde hay una farmacia abierta cerca de aquí?', phon: 'دوندي آي أونا فارماثيا أبييرتا ثيركا دي أكي؟', tr: 'أين توجد صيدلية مفتوحة قريبة؟' },
      title: 'الصحة والعلاج',
      text: 'Voy a la clínica por la mañana, hablo con el médico sobre mis síntomas y descanso en casa.',
      tr: 'أذهب إلى العيادة صباحاً، أتحدث مع الطبيب عن أعراضي وأرتاح في المنزل.',
      q: 'متى يذهب المريض إلى العيادة؟',
      opts: ['صباحاً', 'منتصف الليل', 'بعد السفر'],
    },
    de: {
      words: [['Arzt', 'آرتست', 'طبيب'], ['Apotheke', 'أبوتيِكه', 'صيدلية'], ['Medizin', 'ميديتسين', 'دواء'], ['Termin', 'تيرمين', 'موعد']],
      p1: { p: 'Ich brauche heute einen Termin beim Arzt.', phon: 'إخ براوخه هويته آينن تيرمين بايم آرتست', tr: 'أحتاج موعداً عند الطبيب اليوم.' },
      p2: { p: 'Wo ist die nächste Apotheke in dieser Straße?', phon: 'فو إست دي نيخسته أبوتيكه؟', tr: 'أين أقرب صيدلية في هذا الشارع؟' },
      title: 'زيارة الطبيب',
      text: 'Der Arzt gibt mir ein Rezept. Danach gehe ich in die Apotheke und hole die Medizin ab.',
      tr: 'يعطيني الطبيب وصفة طبية، وبعدها أذهب إلى الصيدلية وأحصل على الدواء.',
      q: 'أين يذهب بعد الطبيب؟',
      opts: ['إلى الصيدلية', 'إلى المقهى', 'إلى العمل'],
    },
    it: {
      words: [['Medico', 'ميديكو', 'طبيب'], ['Farmacia', 'فارماتشيا', 'صيدلية'], ['Medicina', 'ميديتشينا', 'دواء'], ['Appuntamento', 'أبونتمينتو', 'موعد']],
      p1: { p: 'Vorrei fissare un appuntamento dal medico.', phon: 'فورّي فيسّاري أون أبونتمينتو دال ميديكو', tr: 'أود تحديد موعد عند الطبيب.' },
      p2: { p: 'Dov’è la farmacia aperta più vicina?', phon: 'دوفي لا فارماتشيا أبييرتا بيو فيتشينا؟', tr: 'أين أقرب صيدلية مفتوحة؟' },
      title: 'في الصيدلية',
      text: 'Chiedo consiglio al farmacista e compro le vitamine e la medicina consigliata dal medico.',
      tr: 'أطلب نصيحة الصيدلي وأشتري الفيتامينات والدواء الذي وصفه الطبيب.',
      q: 'من يصف الدواء؟',
      opts: ['الطبيب', 'النادل', 'السائق'],
    },
    pt: {
      words: [['Médico', 'ميديكو', 'طبيب'], ['Farmácia', 'فارماسيا', 'صيدلية'], ['Remédio', 'ريميديو', 'دواء'], ['Consulta', 'كونسولتا', 'استشارة / موعد']],
      p1: { p: 'Preciso marcar uma consulta médica hoje.', phon: 'بريسيسو ماركار أوما كونسولتا ميديكا أوجي', tr: 'أحتاج حجز استشارة طبية اليوم.' },
      p2: { p: 'Onde fica a farmácia mais próxima?', phon: 'أوندي فيكا أ فارماسيا مايش بروسما؟', tr: 'أين تقع أقرب صيدلية؟' },
      title: 'العيادة الطبية',
      text: 'Na consulta, o médico recomenda beber bastante água e descansar bem durante a semana.',
      tr: 'في الاستشارة ينصح الطبيب بشرب الكثير من الماء والراحة الجيدة خلال الأسبوع.',
      q: 'بماذا ينصح الطبيب؟',
      opts: ['شرب الماء والراحة', 'السهر الطويل', 'العمل المتواصل'],
    },
    ru: {
      words: [['Врач', 'فراتش', 'طبيب'], ['Аптека', 'أبتيكا', 'صيدلية'], ['Лекарство', 'ليكارستفو', 'دواء'], ['Приём', 'پريوم', 'موعد معاينة']],
      p1: { p: 'Мне нужно записаться на приём к врачу.', phon: 'منيه نوجنو زابيساتسا نا بريوم ك فراتشو', tr: 'أحتاج حجز موعد عند الطبيب.' },
      p2: { p: 'Подскажите, где ближайшая аптека?', phon: 'پودسكاجيتي، غديه بليجايشايا أبتيكا؟', tr: 'أخبرني من فضلك، أين أقرب صيدلية؟' },
      title: 'في العيادة',
      text: 'Врач внимательно выслушал меня и выписал рецепт, который я сразу отнёс в аптеку.',
      tr: 'استمع الطبيب إلي باهتمام وكتب وصفة طبية أخذتها مباشرة إلى الصيدلية.',
      q: 'إلى أين أخذ الوصفة الطبية؟',
      opts: ['إلى الصيدلية', 'إلى المطعم', 'إلى البنك'],
    },
    ar: {
      words: [['طبيب', 'Ṭabīb', 'Doctor'], ['صيدلية', 'Ṣaydaliyya', 'Pharmacy'], ['دواء', 'Dawāʾ', 'Medicine'], ['موعد', 'Mawʿid', 'Appointment']],
      p1: { p: 'أحتاج إلى حجز موعد عند الطبيب اليوم.', phon: 'Aḥtāj ilā ḥajz mawʿid ʿinda al-ṭabīb al-yawm', tr: 'I need to book a doctor’s appointment today.' },
      p2: { p: 'أين تقع أقرب صيدلية مفتوحة الآن؟', phon: 'Ayna taqaʿ aqrab ṣaydaliyya maftūḥa al-ān?', tr: 'Where is the nearest open pharmacy now?' },
      title: 'الرعاية الصحية',
      text: 'شعرت بتعب خفيف فزرت الطبيب الذي طمأنني ونصحني بالراحة وشرب الماء الدافئ.',
      tr: 'I felt slightly tired so I visited the doctor who reassured me and advised rest and warm water.',
      q: 'بماذا نصح الطبيب المريض؟',
      opts: ['بالراحة وشرب الماء الدافئ', 'بالركض السريع', 'بتناول المثلجات'],
    },
  },
  transport: {
    en: {
      words: [['Train', 'ترين', 'قطار'], ['Subway', 'ساب واي', 'مترو الأنفاق'], ['Left', 'ليفت', 'يساراً'], ['Straight', 'ستريت', 'للأمام مباشرة']],
      p1: { p: 'Go straight ahead and turn left at the corner.', phon: 'غو ستريت أهيد آند تيرن ليفت أت ذا كورنر', tr: 'امشِ للأمام مباشرة وانعطف يساراً عند الزاوية.' },
      p2: { p: 'Which bus goes to the central station?', phon: 'ويتش باص غوز تو ذا سينترال ستيشن؟', tr: 'أي حافلة تذهب إلى المحطة المركزية؟' },
      title: 'الاتجاهات والمواصلات',
      text: 'Take the subway line two for three stops, then walk straight for five minutes to reach the museum.',
      tr: 'خذ خط المترو الثاني لثلاث محطات، ثم امشِ مباشرة لخمس دقائق للوصول إلى المتحف.',
      q: 'كم محطة يركب المترو؟',
      opts: ['ثلاث محطات', 'عشر محطات', 'محطة واحدة'],
    },
    fr: {
      words: [['Métro', 'ميترو', 'مترو'], ['Bus', 'بوس', 'حافلة'], ['À gauche', 'آ غوش', 'إلى اليسار'], ['Tout droit', 'تو دروا', 'مباشرة للأمام']],
      p1: { p: 'Allez tout droit puis tournez à gauche.', phon: 'آليه تو دروا بوي تورنيه آ غوش', tr: 'امشِ للأمام مباشرة ثم انعطف يساراً.' },
      p2: { p: 'Quel bus va vers le centre-ville?', phon: 'كيل بوس فا فير لو سونتر فيل؟', tr: 'أي حافلة تتجه إلى وسط المدينة؟' },
      title: 'التنقل في المدينة',
      text: 'Prenez le métro jusqu’à la gare centrale, ensuite marchez tout droit pendant deux minutes.',
      tr: 'اركب المترو حتى المحطة المركزية، ثم امشِ مباشرة لدقيقتين.',
      q: 'بأي وسيلة يذهب إلى المحطة المركزية؟',
      opts: ['بالمترو', 'بالقارب', 'بالطائرة'],
    },
    es: {
      words: [['Autobús', 'أوتوبوس', 'حافلة'], ['Metro', 'ميترو', 'مترو'], ['Derecha', 'ديريتشا', 'يميناً'], ['Recto', 'ريكتو', 'مباشرة']],
      p1: { p: 'Siga todo recto y gire a la derecha.', phon: 'سيغا تودو ريكتو إي خيري آ لا ديريتشا', tr: 'تابع مباشرة للأمام وانعطف يميناً.' },
      p2: { p: '¿Dónde está la parada de autobús más cercana?', phon: 'دوندي إستا لا بارادا دي أوتوبوس؟', tr: 'أين أقرب موقف حافلات؟' },
      title: 'الطريق إلى المحطة',
      text: 'El tren sale desde la vía tres. Camina recto hasta el final del pasillo y baja las escaleras.',
      tr: 'يغادر القطار من الرصيف الثالث. امشِ مباشرة حتى نهاية الممر وانزل السلالم.',
      q: 'من أي رصيف يغادر القطار؟',
      opts: ['الرصيف الثالث', 'الرصيف العاشر', 'الرصيف الأول'],
    },
    de: {
      words: [['Zug', 'تسوغ', 'قطار'], ['U-Bahn', 'أو-بان', 'مترو'], ['Links', 'لينكس', 'يساراً'], ['Geradeaus', 'غيرادياوس', 'مباشرة للأمام']],
      p1: { p: 'Gehen Sie geradeaus und dann links abbiegen.', phon: 'غيهين زي غيرادياوس أوند دان لينكس', tr: 'اذهب للأمام مباشرة ثم انعطف يساراً.' },
      p2: { p: 'Welche U-Bahn fährt zum Hauptbahnhof?', phon: 'فيلشه أو-بان فيرت تسوم هاوبت بانهوف؟', tr: 'أي مترو يذهب إلى المحطة الرئيسية؟' },
      title: 'التنقل في المدينة',
      text: 'Die Straßenbahn hält direkt vor dem Hotel und bringt uns in zehn Minuten ins Zentrum.',
      tr: 'يتوقف الترام مباشرة أمام الفندق ويوصلنا في عشر دقائق إلى وسط المدينة.',
      q: 'كم دقيقة يستغرق الوصول إلى وسط المدينة؟',
      opts: ['عشر دقائق', 'ساعتان', 'خمسون دقيقة'],
    },
    it: {
      words: [['Treno', 'ترينو', 'قطار'], ['Autobus', 'أوتوبوس', 'حافلة'], ['Sinistra', 'سينيسترا', 'يساراً'], ['Sempre dritto', 'سيمبري دريتّو', 'على طول للأمام']],
      p1: { p: 'Vada sempre dritto e poi giri a sinistra.', phon: 'فادا سيمبري دريتّو إي بوي جيري أ سينيسترا', tr: 'سر للأمام مباشرة ثم انعطف يساراً.' },
      p2: { p: 'Dove si trova la fermata dell’autobus?', phon: 'دوفي سي تروفا لا فيرماتا ديل أوتوبوس؟', tr: 'أين تقع محطة الحافلات؟' },
      title: 'المواصلات العامة',
      text: 'Prendo il treno regionale per arrivare in centro senza traffico in soli quindici minuti.',
      tr: 'أستقل القطار الإقليمي للوصول إلى الوسط دون زحام خلال خمس عشرة دقيقة فقط.',
      q: 'لماذا يختار القطار الإقليمي؟',
      opts: ['للوصول دون زحام', 'لأنه يطير', 'للتسوق داخله'],
    },
    pt: {
      words: [['Ônibus', 'أونيبوس', 'حافلة'], ['Metrô', 'ميترو', 'مترو'], ['Direita', 'ديريتا', 'يميناً'], ['Em frente', 'إم فرينتي', 'للأمام']],
      p1: { p: 'Siga em frente e vire à direita no semáforo.', phon: 'سيغا إم فرينتي إي فيري أ ديريتا', tr: 'سر للأمام وانعطف يميناً عند الإشارة.' },
      p2: { p: 'Qual metrô vai para o centro da cidade?', phon: 'كوال ميترو فاي بارا أو سينترو؟', tr: 'أي مترو يذهب إلى وسط المدينة؟' },
      title: 'المواصلات والاتجاهات',
      text: 'O metrô é rápido e pontual. Descemos na estação central e caminhamos até a avenida.',
      tr: 'المترو سريع ودقيق المواعيد. ننزل في المحطة المركزية ونمشي إلى الشارع الرئيسي.',
      q: 'أين ينزل الركاب؟',
      opts: ['في المحطة المركزية', 'في المطار', 'عند البحر'],
    },
    ru: {
      words: [['Метро', 'ميترو', 'مترو'], ['Автобус', 'أفتوبوس', 'حافلة'], ['Налево', 'ناليفا', 'إلى اليسار'], ['Прямо', 'پرياما', 'للأمام مباشرة']],
      p1: { p: 'Идите прямо, а потом поверните налево.', phon: 'إيديتي پرياما، أ باتوم بافيرنيتي ناليفا', tr: 'امشِ للأمام مباشرة ثم انعطف يساراً.' },
      p2: { p: 'Какой автобус идёт до центрального вокзала?', phon: 'كاكوي أفتوبوس إيديوت دا تسينترالنافا فاكزالا؟', tr: 'أي حافلة تذهب إلى المحطة المركزية؟' },
      title: 'في شوارع المدينة',
      text: 'Я сажусь на автобус на остановке рядом с домом и через три остановки выхожу у университета.',
      tr: 'أركب الحافلة من الموقف القريب من البيت وبعد ثلاث محطات أنزل عند الجامعة.',
      q: 'أين ينزل المتحدث؟',
      opts: ['عند الجامعة', 'عند المطار', 'عند المخبز'],
    },
    ar: {
      words: [['الحافلة', 'Al-ḥāfila', 'Bus'], ['المترو', 'Al-mitrū', 'Subway'], ['يساراً', 'Yasāran', 'Left'], ['مباشرة للأمام', 'Mubāsharatan', 'Straight ahead']],
      p1: { p: 'اتجه للأمام مباشرة ثم انعطف يساراً عند الإشارة.', phon: 'Ittajih li-l-amām mubāsharatan thumma inʿaṭif yasāran', tr: 'Go straight ahead then turn left at the light.' },
      p2: { p: 'أي حافلة تصل إلى وسط المدينة؟', phon: 'Ayyu ḥāfila taṣil ilā wasaṭ al-madīna?', tr: 'Which bus reaches the city center?' },
      title: 'المواصلات اليومية',
      text: 'أستقل المترو في الصباح لأنه سريع ودقيق، ثم أمشي دقائق قليلة حتى أصل إلى مقر عملي.',
      tr: 'I take the subway in the morning because it is fast and punctual, then walk a few minutes to work.',
      q: 'لماذا يفضل المتحدث المترو؟',
      opts: ['لأنه سريع ودقيق', 'لأنه باهظ الثمن', 'لأنه مزدحم جداً'],
    },
  },
  bank: {
    en: {
      words: [['Account', 'أكاونت', 'حساب بنكي'], ['Transfer', 'ترانسفير', 'تحويل مالي'], ['Signature', 'سيغنتشر', 'توقيع'], ['Currency', 'كارنسي', 'عملة']],
      p1: { p: 'I would like to open a new bank account.', phon: 'آي وود لايك تو أوبن أ نيو بانك أكاونت', tr: 'أود فتح حساب بنكي جديد.' },
      p2: { p: 'Where can I exchange currency or make a transfer?', phon: 'وير كان آي إكستشينج كارنسي أور ميك أ ترانسفير؟', tr: 'أين يمكنني صرف العملة أو إجراء تحويل؟' },
      title: 'في البنك',
      text: 'At the bank, I bring my ID card to verify my account and ask about the transfer fee.',
      tr: 'في البنك أحضر بطاقة هويتي لتأكيد حسابي وأسأل عن رسوم التحويل.',
      q: 'ماذا يُحضر العميل معه إلى البنك؟',
      opts: ['بطاقة هويته', 'حقيبة سفر', 'أدوات رياضية'],
    },
    fr: {
      words: [['Compte', 'كومت', 'حساب بنكي'], ['Virement', 'فيرمون', 'تحويل مالي'], ['Signature', 'سينياتور', 'توقيع'], ['Monnaie', 'مونيه', 'عملة / فكة']],
      p1: { p: 'Je souhaite ouvrir un compte bancaire aujourd’hui.', phon: 'جو سويت أوفرير أن كومت بونكير', tr: 'أرغب في فتح حساب بنكي اليوم.' },
      p2: { p: 'Comment faire un virement international?', phon: 'كومو فير أن فيرمون أنتيرناسيونال؟', tr: 'كيف أجري تحويلاً دولياً؟' },
      title: 'الخدمات البنكية',
      text: 'Le conseiller vérifie mes documents et m’explique comment activer ma carte en ligne.',
      tr: 'يفحص المستشار وثائقي ويشرح لي كيفية تفعيل بطاقتي عبر الإنترنت.',
      q: 'ماذا يشرح المستشار البنكي؟',
      opts: ['كيفية تفعيل البطاقة عبر الإنترنت', 'وصفة طبخ', 'حجز طائرة'],
    },
    es: {
      words: [['Cuenta', 'كوينتا', 'حساب بنكي'], ['Transferencia', 'ترانسفيرينثيا', 'تحويل'], ['Firma', 'فيرما', 'توقيع'], ['Cambio', 'كامبيو', 'صرف عملة']],
      p1: { p: 'Quiero abrir una cuenta bancaria hoy.', phon: 'كييرو أبرير أونا كوينتا بانكاريا أوي', tr: 'أريد فتح حساب بنكي اليوم.' },
      p2: { p: '¿Dónde puedo hacer una transferencia bancaria?', phon: 'دوندي بويدو أثير أونا ترانسفيرينثيا؟', tr: 'أين يمكنني إجراء تحويل بنكي؟' },
      title: 'معاملة في البنك',
      text: 'Firmo el formulario en la ventanilla del banco y recibo el comprobante de mi transferencia.',
      tr: 'أوقع الاستمارة عند شباك البنك وأستلم إيصال التحويل الخاص بي.',
      q: 'ماذا يستلم العميل بعد التوقيع؟',
      opts: ['إيصال التحويل', 'تذكرة قطار', 'مفتاح شقة'],
    },
    de: {
      words: [['Konto', 'كونتو', 'حساب بنكي'], ['Überweisung', 'أوبيرفايزونغ', 'تحويل بنكي'], ['Unterschrift', 'أونترشريفت', 'توقيع'], ['Ausweis', 'آوسفايس', 'هوية']],
      p1: { p: 'Ich möchte heute ein Bankkonto eröffnen.', phon: 'إخ موشتي هويته آين بانك كونتو إرأوفنن', tr: 'أود فتح حساب بنكي اليوم.' },
      p2: { p: 'Wie lange dauert eine Auslandsüberweisung?', phon: 'في لانغي داويرت آينه أوسلاندز أوبرفايزونغ؟', tr: 'كم تستغرق الحوالة الخارجية؟' },
      title: 'في المصرف',
      text: 'Für ein Konto braucht man einen gültigen Ausweis und eine klare Unterschrift auf dem Vertrag.',
      tr: 'لفتح حساب تحتاج إلى بطاقة هوية سارية وتوقيع واضح على العقد.',
      q: 'ماذا يلزم لفتح الحساب؟',
      opts: ['هوية سارية وتوقيع', 'تذكرة سينما', 'حقيبة ظهر'],
    },
    it: {
      words: [['Conto', 'كونتو', 'حساب'], ['Bonifico', 'بونيفيكو', 'تحويل بنكي'], ['Firma', 'فيرما', 'توقيع'], ['Documento', 'دوكومينتو', 'وثيقة']],
      p1: { p: 'Vorrei aprire un nuovo conto corrente.', phon: 'فورّي أبريري أون نووفو كونتو كورينتي', tr: 'أود فتح حساب جارٍ جديد.' },
      p2: { p: 'Come posso effettuare un bonifico bancario?', phon: 'كومي بوسّو إفيتوواري أون بونيفيكو؟', tr: 'كيف يمكنني إجراء تحويل بنكي؟' },
      title: 'الخدمات المصرفية',
      text: 'Allo sportello consegno il mio documento e firmo i moduli per attivare i servizi bancari.',
      tr: 'عند الشباك أقدم وثيقتي وأوقّع النماذج لتفعيل الخدمات المصرفية.',
      q: 'لماذا يوقّع النماذج؟',
      opts: ['لتفعيل الخدمات المصرفية', 'لحجز فندق', 'لطلب قهوة'],
    },
    pt: {
      words: [['Conta', 'كونتا', 'حساب'], ['Transferência', 'ترانسفيرينسيا', 'تحويل'], ['Assinatura', 'أسيناتورا', 'توقيع'], ['Banco', 'بانكو', 'بنك']],
      p1: { p: 'Quero abrir uma conta neste banco hoje.', phon: 'كيرو أبرير أوما كونتا نيستي بانكو أوجي', tr: 'أريد فتح حساب في هذا البنك اليوم.' },
      p2: { p: 'Como faço uma transferência pelo aplicativo?', phon: 'كومو فاسو أوما ترانسفيرينسيا بيلو أبليكاتيفو؟', tr: 'كيف أجري تحويلاً عبر التطبيق؟' },
      title: 'معاملات البنك',
      text: 'Hoje em dia podemos consultar o saldo e pagar contas diretamente pelo celular com segurança.',
      tr: 'في هذه الأيام نستطيع الاطلاع على الرصيد ودفع الفواتير عبر الهاتف بأمان.',
      q: 'كيف يدفع الفواتير بسهولة؟',
      opts: ['عبر الهاتف بأمان', 'بالبريد الورقي فقط', 'في المطار'],
    },
    ru: {
      words: [['Счёт', 'شتشوت', 'حساب بنكي'], ['Перевод', 'بيريفود', 'تحويل مالي'], ['Подпись', 'پوتپيس', 'توقيع'], ['Банк', 'بانك', 'بنك']],
      p1: { p: 'Я хочу открыть новый банковский счёт.', phon: 'يا خاتشو أتكريت نوفي بانكوفسكي شتشوت', tr: 'أريد فتح حساب بنكي جديد.' },
      p2: { p: 'Как сделать быстрый денежный перевод?', phon: 'كاك زدييلات بيستري دينيژني بيريفود؟', tr: 'كيف أقوم بتحويل مالي سريع؟' },
      title: 'في البنك',
      text: 'Сотрудник банка проверил мой паспорт, помог заполнить заявление и выдал новую карту.',
      tr: 'فحص موظف البنك جواز سفري وساعدني في تعبئة الطلب وسلمني البطاقة الجديدة.',
      q: 'ماذا سلم موظف البنك للعميل؟',
      opts: ['بطاقة جديدة', 'تذكرة قطار', 'كتاباً'],
    },
    ar: {
      words: [['حساب بنكي', 'Ḥisāb bankī', 'Bank account'], ['تحويل مالي', 'Taḥwīl mālī', 'Money transfer'], ['توقيع', 'Tawqīʿ', 'Signature'], ['بطاقة الهوية', 'Biṭāqat al-huwiyya', 'ID card']],
      p1: { p: 'أرغب في فتح حساب بنكي وتفعيل خدمة التحويل.', phon: 'Arghab fī fatḥ ḥisāb bankī wa tafʿīl khidmat al-taḥwīl', tr: 'I want to open a bank account and enable transfers.' },
      p2: { p: 'أين أوقّع على استمارة المعاملة البنكية؟', phon: 'Ayna uwaqqiʿ ʿalā istimārat al-muʿāmala al-bankiyya?', tr: 'Where do I sign the bank transaction form?' },
      title: 'المعاملات البنكية',
      text: 'توجهت إلى البنك صباحاً ومعي بطاقة الهوية، وأنهيت معاملة التحويل خلال عشر دقائق.',
      tr: 'I went to the bank in the morning with my ID card and completed the transfer in ten minutes.',
      q: 'كم استغرقت المعاملة؟',
      opts: ['عشر دقائق', 'ثلاث ساعات', 'يومين'],
    },
  },
  friends: {
    en: {
      words: [['Hobby', 'هوبي', 'هواية'], ['Opinion', 'أوبينيون', 'رأي'], ['Agree', 'أغري', 'يوافق'], ['Weekend', 'ويك إند', 'عطلة نهاية الأسبوع']],
      p1: { p: 'In my opinion, learning with friends is really fun.', phon: 'إن ماي أوبينيون، ليرنينغ ويذ فريندز إز ريلي فن', tr: 'في رأيي، التعلم مع الأصدقاء ممتع حقاً.' },
      p2: { p: 'What are your favorite hobbies on the weekend?', phon: 'وات آر يور فيفوريت هوبيز أون ذا ويك إند؟', tr: 'ما هواياتك المفضلة في عطلة نهاية الأسبوع؟' },
      title: 'الصداقات والهوايات',
      text: 'On weekends, my friends and I play football, read novels, and practice speaking new languages together.',
      tr: 'في عطلة نهاية الأسبوع، نلعب أنا وأصدقائي كرة القدم ونقرأ الروايات ونتدرب على التحدث بلغات جديدة معاً.',
      q: 'ماذا يمارسون معاً بجانب كرة القدم والقراءة؟',
      opts: ['التحدث بلغات جديدة', 'السباحة في الجليد', 'قيادة الطائرات'],
    },
    fr: {
      words: [['Loisir', 'لوازير', 'هواية'], ['Avis', 'أفي', 'رأي'], ['D’accord', 'داكور', 'موافق'], ['Amis', 'أمي', 'أصدقاء']],
      p1: { p: 'À mon avis, pratiquer avec des amis aide beaucoup.', phon: 'آ مون أفي، براتيكيه أفيك دي زامي أيد بوكو', tr: 'في رأيي، الممارسة مع الأصدقاء تساعد كثيراً.' },
      p2: { p: 'Quels sont tes loisirs préférés le week-end?', phon: 'كيل سون تي لوازير بريفيري؟', tr: 'ما هواياتك المفضلة في العطلة؟' },
      title: 'حديث الأصدقاء',
      text: 'Je suis tout à fait d’accord avec toi: lire et voyager ouvrent l’esprit et créent de belles amitiés.',
      tr: 'أتفق معك تماماً: القراءة والسفر يوسعان الآفاق ويصنعان صداقات جميلة.',
      q: 'ماذا تصنع القراءة والسفر حسب النص؟',
      opts: ['صداقات جميلة وتوسيع الآفاق', 'الملل', 'التعب'],
    },
    es: {
      words: [['Pasatiempo', 'باساتيمبو', 'هواية'], ['Opinión', 'أوبينيون', 'رأي'], ['Acuerdo', 'أكويردو', 'موافق'], ['Amigos', 'أميغوس', 'أصدقاء']],
      p1: { p: 'En mi opinión, hablar todos los días mejora la fluidez.', phon: 'إن مي أوبينيون، أبلار تودوس لوس دياس ميخورا لا فلويديث', tr: 'في رأيي، التحدث كل يوم يحسّن الطلاقة.' },
      p2: { p: '¿Qué te gusta hacer en tu tiempo libre?', phon: 'كي تي غوستا أثير إن تو تيمبو ليبري؟', tr: 'ماذا تحب أن تفعل في وقت فراغك؟' },
      title: 'الهوايات والصداقة',
      text: 'Me encanta conversar con mis amigos los domingos mientras caminamos por el parque y compartimos ideas.',
      tr: 'أحب التحدث مع أصدقائي أيام الأحد بينما نمشي في الحديقة ونتبادل الأفكار.',
      q: 'متى يتمشى الأصدقاء في الحديقة؟',
      opts: ['أيام الأحد', 'أيام الثلاثاء فجراً', 'في الشتاء فقط'],
    },
    de: {
      words: [['Hobby', 'هوبي', 'هواية'], ['Meinung', 'ماينونغ', 'رأي'], ['Einverstanden', 'آينفيرشتاندن', 'موافق'], ['Freizeit', 'فرايتسايت', 'وقت الفراغ']],
      p1: { p: 'Meiner Meinung nach ist tägliches Üben am besten.', phon: 'ماينر ماينونغ ناخ إست تيغليخيس أوبن أم بيستن', tr: 'برأيي أن التدريب اليومي هو الأفضل.' },
      p2: { p: 'Was machst du gern in deiner Freizeit?', phon: 'فاس ماخست دو غيرن إن داينر فرايتسايت؟', tr: 'ماذا تحب أن تفعل في وقت فراغك؟' },
      title: 'الأصدقاء والآراء',
      text: 'In meiner Freizeit lese ich Bücher, treffe Freunde und tausche meine Meinung über Filme aus.',
      tr: 'في وقت فراغي أقرأ الكتب، وألتقي بأصدقائي، وأتبادل الرأي حول الأفلام.',
      q: 'حول ماذا يتبادلون الرأي؟',
      opts: ['حول الأفلام', 'حول الفواتير', 'حول المطار'],
    },
    it: {
      words: [['Passatempo', 'باساتيمبو', 'هواية'], ['Opinione', 'أوبينيوني', 'رأي'], ['D’accordo', 'داكوردو', 'موافق'], ['Amici', 'أميتشي', 'أصدقاء']],
      p1: { p: 'Secondo me, parlare con gli amici è molto utile.', phon: 'سيكوندو مي، بارلاري كون لي أميتشي إيه مولتو أوتيلي', tr: 'في رأيي، التحدث مع الأصدقاء مفيد جداً.' },
      p2: { p: 'Quali sono i tuoi hobby nel fine settimana?', phon: 'كوالي سونو إي توي هوبي نيل فيني سيتيمانا؟', tr: 'ما هواياتك في عطلة نهاية الأسبوع؟' },
      title: 'الأصدقاء والآراء',
      text: 'Sono d’accordo con la tua idea: uscire con gli amici rende il fine settimana molto più allegro.',
      tr: 'أنا موافق على فكرتك: الخروج مع الأصدقاء يجعل عطلة نهاية الأسبوع أكثر بهجة.',
      q: 'هل يوافق المتحدث على الفكرة؟',
      opts: ['نعم، يوافق تماماً', 'لا يوافق', 'لم يقرر بعد'],
    },
    pt: {
      words: [['Passatempo', 'باساتيمپو', 'هواية'], ['Opinião', 'أوپينياو', 'رأي'], ['Concordo', 'كونكوردو', 'أوافق'], ['Amigos', 'أميغوش', 'أصدقاء']],
      p1: { p: 'Na minha opinião, praticar com amigos é ótimo.', phon: 'نا مينيا أوبينياو، براتيكار كوم أميغوش إيه أوتيمو', tr: 'برأيي، التدرب مع الأصدقاء رائع.' },
      p2: { p: 'O que você gosta de fazer nas horas livres?', phon: 'أو كي فوسي غوستا دي فازير ناش أوراش ليفريش؟', tr: 'ماذا تحب أن تفعل في أوقات الفراغ؟' },
      title: 'الآراء والهوايات',
      text: 'Eu concordo totalmente com você! Ler, caminhar e conversar são meus passatempos favoritos.',
      tr: 'أوافقك تماماً! القراءة والمشي والدردشة هي هواياتي المفضلة.',
      q: 'ما الهوايات المذكورة في النص؟',
      opts: ['القراءة والمشي والدردشة', 'الغوص فقط', 'الطبخ'],
    },
    ru: {
      words: [['Хобби', 'خوبي', 'هواية'], ['Мнение', 'منينييه', 'رأي'], ['Согласен', 'ساغلاسين', 'موافق'], ['Друзья', 'دروزيا', 'أصدقاء']],
      p1: { p: 'По моему мнению, общение с друзьями очень помогает.', phon: 'با ماييمو منينيو، أبشينييه س دروزيامي أوتشين باماغايت', tr: 'في رأيي، التواصل مع الأصدقاء يساعد كثيراً.' },
      p2: { p: 'Чем ты любишь заниматься в свободное время?', phon: 'تشيم تي ليوبيش زانيماتسا ف سفابودنوي فريميا؟', tr: 'بماذا تحب أن تنشغل في وقت فراغك؟' },
      title: 'الهوايات وتبادل الآراء',
      text: 'Я полностью согласен с тобой. В выходные мы с друзьями читаем книги и обсуждаем интересные фильмы.',
      tr: 'أتفق معك تماماً. في العطلة نقرأ الكتب مع الأصدقاء ونناقش الأفلام الشيقة.',
      q: 'ماذا يفعل الأصدقاء في العطلة؟',
      opts: ['يقرؤون الكتب ويناقشون الأفلام', 'ينامون طوال اليوم', 'يزورون البنك'],
    },
    ar: {
      words: [['هواية', 'Hiwāya', 'Hobby'], ['رأي', 'Raʾy', 'Opinion'], ['أوافقك الرأي', 'Uwāfiquka al-raʾy', 'I agree with you'], ['عطلة نهاية الأسبوع', 'ʿUṭlat nihāyat al-usbūʿ', 'Weekend']],
      p1: { p: 'في رأيي، ممارسة اللغة مع الأصدقاء تسرّع التعلم.', phon: 'Fī raʾyī, mumārasat al-lugha maʿa al-aṣdiqāʾ tusarriʿ al-taʿallum', tr: 'In my opinion, practicing with friends speeds up learning.' },
      p2: { p: 'ما هواياتك المفضلة في أوقات الفراغ؟', phon: 'Mā hiwāyātuka al-mufaḍḍala fī awqāt al-farāgh?', tr: 'What are your favorite hobbies in your free time?' },
      title: 'الصداقة وتبادل الآراء',
      text: 'أوافقك الرأي تماماً؛ فالمشاركة مع الأصدقاء في الهوايات والقراءة تجعل أوقاتنا ممتعة ومفيدة.',
      tr: 'I completely agree with you; sharing hobbies and reading with friends makes our time enjoyable and useful.',
      q: 'بماذا تصف القراءة والهوايات مع الأصدقاء؟',
      opts: ['ممتعة ومفيدة', 'مضيعة للوقت', 'مملة'],
    },
  },
  tech: {
    en: {
      words: [['Meeting', 'ميتينغ', 'اجتماع'], ['Project', 'بروجيكت', 'مشروع'], ['Screen', 'سكرين', 'شاشة'], ['Connection', 'كونيكشن', 'اتصال']],
      p1: { p: 'Let us schedule an online meeting for the new project.', phon: 'ليت أس سكيديول أن أونلاين ميتينغ فور ذا نيو بروجيكت', tr: 'لنحدد اجتماعاً عبر الإنترنت للمشروع الجديد.' },
      p2: { p: 'Can you share your screen and send the file?', phon: 'كان يو شير يور سكرين آند سيند ذا فايل؟', tr: 'هل يمكنك مشاركة شاشتك وإرسال الملف؟' },
      title: 'العمل التقني عن بُعد',
      text: 'Our remote team meets every morning via video call to review project tasks and share updates clearly.',
      tr: 'يجتمع فريقنا عن بُعد كل صباح عبر مكالمة فيديو لمراجعة مهام المشروع ومشاركة التحديثات بوضوح.',
      q: 'كيف يجتمع الفريق كل صباح؟',
      opts: ['عبر مكالمة فيديو', 'في المطار', 'في الحديقة'],
    },
    fr: {
      words: [['Réunion', 'ريونيون', 'اجتماع'], ['Projet', 'بروجيه', 'مشروع'], ['Écran', 'إيكران', 'شاشة'], ['Fichier', 'فيشييه', 'ملف']],
      p1: { p: 'Organisons une réunion en ligne pour ce projet.', phon: 'أورغانيزون أون ريونيون أون لين بور سو بروجيه', tr: 'لننظم اجتماعاً عبر الإنترنت لهذا المشروع.' },
      p2: { p: 'Pouvez-vous partager votre écran maintenant?', phon: 'بوفي فو بارتاجي فوتر إيكران مانتنون؟', tr: 'هل يمكنك مشاركة شاشتك الآن؟' },
      title: 'التعاون الرقمي',
      text: 'Pendant la visioconférence, l’équipe partage l’écran et planifie les prochaines étapes du projet.',
      tr: 'أثناء الاجتماع المرئي يشارك الفريق الشاشة ويخطط للخطوات القادمة للمشروع.',
      q: 'ماذا يخطط الفريق أثناء الاجتماع؟',
      opts: ['الخطوات القادمة للمشروع', 'قائمة تسوق', 'رحلة بحرية'],
    },
    es: {
      words: [['Reunión', 'ريؤنيون', 'اجتماع'], ['Proyecto', 'بروييكتو', 'مشروع'], ['Pantalla', 'بانتايا', 'شاشة'], ['Archivo', 'أرتشيبو', 'ملف']],
      p1: { p: 'Tenemos una reunión virtual sobre el proyecto hoy.', phon: 'تينيموس أونا ريؤنيون بيرتوال سوبري إل بروييكتو', tr: 'لدينا اجتماع افتراضي حول المشروع اليوم.' },
      p2: { p: '¿Puedes compartir tu pantalla y enviar el archivo?', phon: 'بويديس كومبارتير تو بانتايا إي إنبيار إل أرتشيبو؟', tr: 'هل يمكنك مشاركة شاشتك وإرسال الملف؟' },
      title: 'التكنولوجيا والاجتماعات',
      text: 'El trabajo remoto permite colaborar en tiempo real, compartir archivos y resolver dudas rápidamente.',
      tr: 'يتيح العمل عن بُعد التعاون في الوقت الفعلي ومشاركة الملفات وحل الاستفسارات بسرعة.',
      q: 'ماذا يتيح العمل عن بُعد؟',
      opts: ['التعاون ومشاركة الملفات بسرعة', 'السفر فقط', 'تأجيل العمل'],
    },
    de: {
      words: [['Besprechung', 'بيشبريخونغ', 'اجتماع'], ['Projekt', 'برويكت', 'مشروع'], ['Bildschirm', 'بيلدشيرم', 'شاشة'], ['Datei', 'داتاي', 'ملف']],
      p1: { p: 'Wir planen eine Online-Besprechung für das Projekt.', phon: 'فير بلانين آينه أونلاين بيشبريخونغ فور داس برويكت', tr: 'نخطط لاجتماع عبر الإنترنت للمشروع.' },
      p2: { p: 'Können Sie bitte Ihren Bildschirm teilen?', phon: 'كونين زي بيته إيرن بيلدشيرم تايلن؟', tr: 'هل يمكنك مشاركة شاشتك من فضلك؟' },
      title: 'الاجتماعات الرقمية',
      text: 'Im digitalen Büro nutzen wir schnelle Werkzeuge, um Aufgaben klar zu verteilen und Dateien zu sichern.',
      tr: 'في المكتب الرقمي نستخدم أدوات سريعة لتوزيع المهام بوضوح وحفظ الملفات.',
      q: 'لماذا يستخدمون الأدوات السريعة؟',
      opts: ['لتوزيع المهام وحفظ الملفات', 'للطهي', 'للسفر'],
    },
    it: {
      words: [['Riunione', 'ريونيوني', 'اجتماع'], ['Progetto', 'بروجيتّو', 'مشروع'], ['Schermo', 'سكيرمو', 'شاشة'], ['File', 'فايل', 'ملف']],
      p1: { p: 'Fissiamo una riunione online per il nuovo progetto.', phon: 'فيسيامو أونا ريونيوني أونلاين بير إل نووفو بروجيتّو', tr: 'لنحدد اجتماعاً عبر الإنترنت للمشروع الجديد.' },
      p2: { p: 'Puoi condividere lo schermo e inviare il file?', phon: 'بوي كونديفيديري لو سكيرمو إي إنفياري إل فايل؟', tr: 'هل يمكنك مشاركة الشاشة وإرسال الملف؟' },
      title: 'فريق التقنية',
      text: 'Durante la videochiamata di lavoro analizziamo i risultati e aggiorniamo il calendario condiviso.',
      tr: 'خلال مكالمة الفيديو العملية نحلل النتائج ونحدث الجدول المشترك.',
      q: 'ماذا يحدّثون خلال مكالمة الفيديو؟',
      opts: ['الجدول المشترك', 'قائمة الطعام', 'حجز الفندق'],
    },
    pt: {
      words: [['Reunião', 'ريونياو', 'اجتماع'], ['Projeto', 'بروژيتو', 'مشروع'], ['Tela', 'تيلا', 'شاشة'], ['Arquivo', 'أركيفو', 'ملف']],
      p1: { p: 'Vamos marcar uma reunião online sobre o projeto.', phon: 'فاموش ماركار أوما ريونياو أونلاين سوبري أو بروژيتو', tr: 'هيا نحدد اجتماعاً عبر الإنترنت حول المشروع.' },
      p2: { p: 'Você pode compartilhar a sua tela agora?', phon: 'فوسي بودي كومبارتيلهار أ سوا تيلا أغورا؟', tr: 'هل يمكنك مشاركة شاشتك الآن؟' },
      title: 'الاجتماعات والعمل الرقمي',
      text: 'A equipe utiliza ferramentas na nuvem para editar relatórios juntos e melhorar a produtividade diária.',
      tr: 'يستخدم الفريق أدوات سحابية لتحرير التقارير معاً وتحسين الإنتاجية اليومية.',
      q: 'لماذا يستخدم الفريق الأدوات السحابية؟',
      opts: ['لتحرير التقارير وتحسين الإنتاجية', 'للنوم', 'للسباحة'],
    },
    ru: {
      words: [['Встреча', 'فستريتشا', 'اجتماع'], ['Проект', 'برايكت', 'مشروع'], ['Экран', 'إكران', 'شاشة'], ['Файл', 'فايل', 'ملف']],
      p1: { p: 'Давайте проведём онлайн-встречу по новому проекту.', phon: 'دافايتي برافيديوم أونلاين فستريتشو با نوفامو برايكتو', tr: 'لنعقد اجتماعاً عبر الإنترنت حول المشروع الجديد.' },
      p2: { p: 'Вы можете показать свой экран и отправить файл?', phon: 'في موجيتي باكازات سفوي إكران إي أتبرافيت فايل؟', tr: 'هل يمكنك عرض شاشتك وإرسال الملف؟' },
      title: 'التقنية والعمل عن بُعد',
      text: 'На утреннем созвоне команда обсуждает задачи проекта и проверяет технические обновления сайта.',
      tr: 'في المكالمة الصباحية يناقش الفريق مهام المشروع ويتحقق من التحديثات التقنية للموقع.',
      q: 'متى تُعقد المكالمة؟',
      opts: ['صباحاً', 'منتصف الليل', 'مرة في السنة'],
    },
    ar: {
      words: [['اجتماع', 'Ijtimāʿ', 'Meeting'], ['مشروع', 'Mashrūʿ', 'Project'], ['مشاركة الشاشة', 'Mushārakat al-shāsha', 'Screen share'], ['ملف', 'Milaff', 'File']],
      p1: { p: 'لنحدد اجتماعاً عبر الإنترنت لمناقشة المشروع الجديد.', phon: 'Li-nuḥaddid ijtimāʿan ʿabra al-intarnit li-munāqashat al-mashrūʿ', tr: 'Let us schedule an online meeting to discuss the new project.' },
      p2: { p: 'هل يمكنك مشاركة شاشتك وإرسال الملف؟', phon: 'Hal yumkinuka mushārakat shāshatik wa irsāl al-milaff?', tr: 'Can you share your screen and send the file?' },
      title: 'التقنية والاجتماعات',
      text: 'تسهّل أدوات الاتصال الحديثة إدارة المشاريع عن بُعد وتبادل الملفات والعروض بسرعة واحترافية.',
      tr: 'Modern communication tools make remote project management and file sharing fast and professional.',
      q: 'بماذا تتميز أدوات الاتصال الحديثة؟',
      opts: ['بإدارة المشاريع وتبادل الملفات بسرعة', 'بإبطاء العمل', 'بمنع الاجتماعات'],
    },
  },
  culture: {
    en: {
      words: [['Culture', 'كالتشر', 'ثقافة'], ['News', 'نيوز', 'أخبار'], ['History', 'هيستوري', 'تاريخ'], ['Dialogue', 'دايلوغ', 'حوار ثقافي']],
      p1: { p: 'Reading international news broadens our cultural perspective.', phon: 'ريدينغ إنترناشونال نيوز برودينز أور كالتشرال بيرسبيكتيف', tr: 'قراءة الأخبار العالمية توسّع منظورنا الثقافي.' },
      p2: { p: 'What cultural traditions are famous in your city?', phon: 'وات كالتشرال ترادشنز آر فيمس إن يور سيتي؟', tr: 'ما التقاليد الثقافية المشهورة في مدينتك؟' },
      title: 'الثقافة والأخبار العالمية',
      text: 'Learning a language opens doors to history, literature, and meaningful dialogue with people across continents.',
      tr: 'تعلم لغة يفتح أبواب التاريخ والأدب والحوار الهادف مع الناس عبر القارات.',
      q: 'ما الذي يفتحه تعلم اللغات حسب النص؟',
      opts: ['أبواب التاريخ والأدب والحوار', 'المتاجر فقط', 'حساباً بنكياً'],
    },
    fr: {
      words: [['Culture', 'كولتور', 'ثقافة'], ['Actualités', 'أكتواليتي', 'أخبار'], ['Histoire', 'إستوار', 'تاريخ'], ['Dialogue', 'ديالوغ', 'حوار']],
      p1: { p: 'Lire les actualités enrichit notre culture générale.', phon: 'لير لي زاكتواليتي أونريشي نوتر كولتور جينيرال', tr: 'قراءة الأخبار تثري ثقافتنا العامة.' },
      p2: { p: 'Quelles traditions culturelles aimez-vous découvrir?', phon: 'كيل تراديسيون كولتوريل إيميه فو ديكوفرير؟', tr: 'ما التقاليد الثقافية التي تحب اكتشافها؟' },
      title: 'جسر الثقافات',
      text: 'La maîtrise des langues permet de lire les journaux du monde et de comprendre diverses traditions avec respect.',
      tr: 'إتقان اللغات يتيح قراءة صحف العالم وفهم التقاليد المتنوعة باحترام.',
      q: 'ماذا يتيح إتقان اللغات؟',
      opts: ['قراءة الصحف وفهم التقاليد', 'نسيان التاريخ', 'رفض الحوار'],
    },
    es: {
      words: [['Cultura', 'كولتورا', 'ثقافة'], ['Noticias', 'نوتيثياس', 'أخبار'], ['Historia', 'إيستوريا', 'تاريخ'], ['Tradición', 'تراديثيون', 'تقاليد']],
      p1: { p: 'Leer las noticias diarias nos mantiene bien informados.', phon: 'ليير لاس نوتيثياس ديارياس نوس مانتيني إنفورمادوس', tr: 'قراءة الأخبار اليومية تبقينا على اطلاع جيد.' },
      p2: { p: '¿Qué libro o película refleja mejor tu cultura?', phon: 'كي ليبرو أو بيليكولا ريفليخا تو كولتورا؟', tr: 'أي كتاب أو فيلم يعكس ثقافتك بشكل أفضل؟' },
      title: 'الثقافة والانفتاح',
      text: 'Cada idioma guarda siglos de historia, arte y sabiduría popular que enriquecen la mente de quien lo estudia.',
      tr: 'كل لغة تحفظ قروناً من التاريخ والفن والحكمة الشعبية التي تثري عقل من يدرسها.',
      q: 'ماذا تحفظ كل لغة في طياتها؟',
      opts: ['التاريخ والفن والحكمة', 'الأرقام فقط', 'الطرق السريعة'],
    },
    de: {
      words: [['Kultur', 'كولتور', 'ثقافة'], ['Nachrichten', 'ناخريختن', 'أخبار'], ['Geschichte', 'غيشيخته', 'تاريخ'], ['Austausch', 'آوستاوش', 'تبادل ثقافي']],
      p1: { p: 'Der kulturelle Austausch verbindet Menschen weltweit.', phon: 'دير كولتوريله أوستاوش فيربيندت مينشن فيلتفايت', tr: 'التبادل الثقافي يربط الناس حول العالم.' },
      p2: { p: 'Welche Nachrichten interessieren Sie heute am meisten?', phon: 'فيلشه ناخريختن إنتيريسيرن زي هويته؟', tr: 'أي أخبار تهمك أكثر اليوم؟' },
      title: 'آفاق الثقافة',
      text: 'Wer internationale Medien liest und historische Orte besucht, versteht Zusammenhänge tief und differenziert.',
      tr: 'من يقرأ الإعلام الدولي ويزور المواقع التاريخية يفهم السياقات بعمق وتوازن.',
      q: 'ماذا يفهم من يقرأ الإعلام ويزور المواقع التاريخية؟',
      opts: ['السياقات بعمق وتوازن', 'الأسعار فقط', 'الطقس'],
    },
    it: {
      words: [['Cultura', 'كولتورا', 'ثقافة'], ['Notizie', 'نوتيتسييه', 'أخبار'], ['Storia', 'ستوريا', 'تاريخ'], ['Arte', 'آرتي', 'فن']],
      p1: { p: 'L’arte e la storia raccontano l’identità di un popolo.', phon: 'لارتي إي لا ستوريا راكونتانو ليدينتيتا', tr: 'الفن والتاريخ يرويان هوية الشعوب.' },
      p2: { p: 'Quali notizie culturali segui con più interesse?', phon: 'كوالي نوتيتسييه كولتورالي سيغوي؟', tr: 'أي أخبار ثقافية تتابع باهتمام أكبر؟' },
      title: 'التراث والفنون',
      text: 'Visitare i musei e leggere la stampa locale ci aiuta a scoprire nuove prospettive sul mondo contemporaneo.',
      tr: 'زيارة المتاحف وقراءة الصحافة المحلية تساعداننا على اكتشاف وجهات نظر جديدة حول العالم المعاصر.',
      q: 'ماذا تساعدنا زيارة المتاحف؟',
      opts: ['على اكتشاف وجهات نظر جديدة', 'على شراء الخبز', 'على حجز قطار'],
    },
    pt: {
      words: [['Cultura', 'كولتورا', 'ثقافة'], ['Notícias', 'نوتيسياس', 'أخبار'], ['História', 'إيستوريا', 'تاريخ'], ['Diálogo', 'ديالوغو', 'حوار']],
      p1: { p: 'Aprender idiomas fortalece o diálogo entre culturas.', phon: 'أبريندر إيديوماش فورتاليسي أو ديالوغو', tr: 'تعلم اللغات يعزز الحوار بين الثقافات.' },
      p2: { p: 'Como você acompanha as notícias internacionais?', phon: 'كومو فوسي أكومبانيا أش نوتيسياس؟', tr: 'كيف تتابع الأخبار الدولية؟' },
      title: 'الأدب والأخبار',
      text: 'Através da leitura de livros e jornais, ampliamos nosso vocabulário e compreendemos melhor o mundo.',
      tr: 'من خلال قراءة الكتب والصحف نوسع مفرداتنا ونفهم العالم بشكل أفضل.',
      q: 'كيف نوسع مفرداتنا حسب النص؟',
      opts: ['بقراءة الكتب والصحف', 'بالصمت الدائم', 'بتجنب القراءة'],
    },
    ru: {
      words: [['Культура', 'كولتورا', 'ثقافة'], ['Новости', 'نوفاستي', 'أخبار'], ['История', 'إيستوريا', 'تاريخ'], ['Диалог', 'ديالوغ', 'حوار']],
      p1: { p: 'Изучение языков открывает путь к мировой культуре.', phon: 'إيزوتشينييه يازيكوف أتكريفايت بوت ك ميرافوي كولتوري', tr: 'تعلم اللغات يفتح الطريق نحو الثقافة العالمية.' },
      p2: { p: 'Какие культурные события вам наиболее интересны?', phon: 'كاكييه كولتورنييه سابيتيا فام إنتيريسني؟', tr: 'ما الفعاليات الثقافية الأكثر إثارة لاهتمامك؟' },
      title: 'الثقافة والأخبار',
      text: 'Чтение литературы и мировых новостей на языке оригинала помогает глубоко понимать традиции других народов.',
      tr: 'قراءة الأدب والأخبار العالمية بلغتها الأصلية تساعد على فهم تقاليد الشعوب الأخرى بعمق.',
      q: 'بأي لغة يقرأ المتحدث الأخبار والأدب؟',
      opts: ['بلغتها الأصلية', 'بالرموز فقط', 'دون قراءة'],
    },
    ar: {
      words: [['ثقافة', 'Thaqāfa', 'Culture'], ['أخبار', 'Akhbār', 'News'], ['تاريخ', 'Tārīkh', 'History'], ['حوار حضاري', 'Ḥiwār ḥaḍārī', 'Cultural dialogue']],
      p1: { p: 'قراءة الأخبار والأدب تعزز الحوار الثقافي بين الشعوب.', phon: 'Qirāʾat al-akhbār wa al-adab tuʿazziz al-ḥiwār al-thaqāfī', tr: 'Reading news and literature strengthens cultural dialogue among peoples.' },
      p2: { p: 'ما أبرز التقاليد الثقافية التي تشتهر بها مدينتك؟', phon: 'Mā abraz al-taqālīd al-thaqāfiyya allatī tashtahir bihā madīnatuk?', tr: 'What prominent cultural traditions is your city famous for?' },
      title: 'جسر الثقافات',
      text: 'يفتح إتقان اللغات نافذة واسعة على التاريخ والأدب العالمي، ويبني جسور الاحترام والتفاهم المتبادل.',
      tr: 'Mastering languages opens a wide window into world history and literature, building bridges of mutual respect.',
      q: 'ماذا يبني إتقان اللغات؟',
      opts: ['جسور الاحترام والتفاهم', 'الانعزال', 'الحواجز'],
    },
  },
};

function convertTemplateToCatalog(templateKey: string): TopicCatalog {
  const src = EXTRA_STAGE_TEMPLATES[templateKey];
  const out = {} as TopicCatalog;
  (Object.keys(src) as LangKey[]).forEach((k) => {
    const entry = src[k];
    out[k] = {
      words: entry.words.map(([w, pron, mean]) => ({
        w,
        pron,
        mean,
        ex: entry.p1.p,
        exAr: entry.p1.tr,
      })),
      phrases: [entry.p1, entry.p2],
      reading: {
        title: entry.title,
        text: entry.text,
        tr: entry.tr,
        q: entry.q,
        opts: entry.opts,
        ok: 0,
      },
    };
  });
  return out;
}

const ALL_TOPICS: Record<string, TopicCatalog> = {
  numbers: TOPIC_NUMBERS,
  intro: TOPIC_BANK.intro,
  cafe: TOPIC_BANK.cafe,
  shop: TOPIC_BANK.shop,
  job: TOPIC_BANK.job,
  time_weather: TOPIC_BANK.time_weather,
  travel: convertTemplateToCatalog('travel'),
  health: convertTemplateToCatalog('health'),
  transport: convertTemplateToCatalog('transport'),
  bank: convertTemplateToCatalog('bank'),
  friends: convertTemplateToCatalog('friends'),
  tech: convertTemplateToCatalog('tech'),
  culture: convertTemplateToCatalog('culture'),
};

function resolveLangKey(targetLanguage: string): LangKey {
  const id = getLanguageByName(targetLanguage).id;
  if (
    id === 'en' ||
    id === 'fr' ||
    id === 'es' ||
    id === 'de' ||
    id === 'it' ||
    id === 'pt' ||
    id === 'ru' ||
    id === 'ar'
  ) {
    return id;
  }
  return 'en';
}

const LEVEL_EXPLANATION_PREFIX: Record<number, string> = {
  1: 'مفردة تأسيسية للمبتدئ — ركّز على حفظ نطقها وكتابتها.',
  2: 'تعبير عملي يومي — يُستخدم بكثرة في المواقف الحياتية المباشرة.',
  3: 'مفردة متوسطة البناء — ادعمها بزمن الفعل والضمير المناسبين.',
  4: 'صيغة متقدمة — تضفي دقة واحترافية على حديثك.',
  5: 'أسلوب رفيع وطلاقة كاملة — وظّفها في الحوارات المتقنة.',
};

function buildPackFromTopic(topic: TopicData, level: number, targetLanguage: string): ExercisePack {
  const lvlNote = LEVEL_EXPLANATION_PREFIX[level] || LEVEL_EXPLANATION_PREFIX[2];

  const wordWriting: WordWritingItem[] = topic.words.map((item) => ({
    word: item.w,
    pronunciation: item.pron,
    meaning: item.mean,
    explanation: `${lvlNote} في ${targetLanguage} تُكتب "${item.w}" وتُنطق (${item.pron}).`,
    example: item.ex,
    exampleTranslation: item.exAr,
  }));

  const writing = topic.phrases.map((ph, idx) => ({
    prompt: `اكتب بـ ${targetLanguage}: ${ph.tr}`,
    expected: ph.p,
    hint:
      idx === 0
        ? `استعن بمفردات مثل: ${topic.words
            .slice(0, 2)
            .map((w) => w.w)
            .join(' · ')}`
        : `تذكّر النطق التقريبي: ${ph.phon}`,
  }));

  const speaking = topic.phrases.map((ph) => ({
    phrase: ph.p,
    phonetic: ph.phon,
    translation: ph.tr,
  }));

  const distractorsPool = topic.words.map((w) => w.w);
  const fillBlanks = topic.words.slice(0, 3).map((item, idx) => {
    const cleanWord = item.w.split(/\s+/)[0];
    const ex = item.ex;
    const pos = ex.toLowerCase().indexOf(cleanWord.toLowerCase());
    let before = ex;
    let after = '';
    let correct = cleanWord;
    if (pos >= 0) {
      before = ex.slice(0, pos).trim();
      correct = ex.slice(pos, pos + cleanWord.length);
      after = ex.slice(pos + cleanWord.length).trim();
    } else {
      before = topic.phrases[idx % topic.phrases.length].p.split(' ').slice(0, 3).join(' ');
      after = '...';
      correct = item.w;
    }

    const opts = Array.from(new Set([correct, ...distractorsPool.filter((d) => d !== correct)])).slice(
      0,
      4
    );
    while (opts.length < 4 && distractorsPool.length > 0) {
      opts.push(distractorsPool[(opts.length + idx) % distractorsPool.length]);
    }
    const sortedOpts = [...opts].sort((a, b) => a.localeCompare(b));

    return {
      before: before || '—',
      after,
      options: sortedOpts,
      correct,
      translation: item.exAr,
    };
  });

  const matching = topic.words.map((item) => ({
    target: item.w,
    native: item.mean,
    pronunciation: item.pron,
  }));

  return {
    wordWriting,
    writing,
    speaking,
    fillBlanks,
    matching,
    reading: {
      title: topic.reading.title,
      paragraph: topic.reading.text,
      translation: topic.reading.tr,
      question: topic.reading.q,
      options: topic.reading.opts,
      correctIndex: topic.reading.ok ?? 0,
    },
  };
}

function buildSprintFromTopic(topic: TopicData): InteractiveSprintStep[] {
  const steps: InteractiveSprintStep[] = [];
  const p1 = topic.phrases[0];
  const p2 = topic.phrases[1] || topic.phrases[0];

  if (p1) {
    const cleanWords = p1.p
      .replace(/[.,!?؟،¡¿]/g, '')
      .split(/\s+/)
      .filter(Boolean);
    const extra = topic.words[0]?.w.split(/\s+/)[0];
    const tiles = [...cleanWords, ...(extra && !cleanWords.includes(extra) ? [extra] : [])];
    // Deterministic rotate shuffle so UI is playable & reproducible
    const rotated = tiles.map((_, i) => tiles[(i * 3 + 1) % tiles.length]);

    steps.push({
      id: 'st-sprint-1',
      type: 'arrange',
      prompt: `رتّب الكلمات لتكوين: ${p1.tr}`,
      targetSentence: cleanWords.join(' '),
      tiles: rotated,
    });
  }

  if (topic.words.length >= 3) {
    const targetWord = topic.words[1];
    const opts = topic.words.slice(0, 4).map((w) => w.mean);
    steps.push({
      id: 'st-sprint-2',
      type: 'listen',
      prompt: 'استمع إلى المتحدث الناطق ثم اختر المعنى الصحيح:',
      audioText: targetWord.w,
      options: opts,
      correctIndex: 1,
    });
  }

  if (p2) {
    const wrongOpts = topic.words
      .slice(0, 2)
      .map((w) => w.exAr);
    const options = [p2.tr, ...wrongOpts].slice(0, 3);
    steps.push({
      id: 'st-sprint-3',
      type: 'choice',
      prompt: `ما الترجمة الأدق للعبارة التالية؟`,
      audioText: p2.p,
      options,
      correctIndex: 0,
    });
  }

  if (topic.words.length >= 4) {
    const w3 = topic.words[3];
    const opts = topic.words.slice(0, 4).map((w) => w.w);
    steps.push({
      id: 'st-sprint-4',
      type: 'choice',
      prompt: `اختر الكلمة المناسبة لمعنى "${w3.mean}":`,
      audioText: w3.ex,
      options: opts,
      correctIndex: 3,
    });
  }

  return steps;
}

/* ============================================================================
   PUBLIC STAGE PATH CATALOG (Strict Level 1 Separation vs Levels 2..5)
   ============================================================================ */
export function buildStagesCatalog(targetLanguage: string, level: number): StageDefinition[] {
  const langTag = targetLanguage || 'اللغة';

  // Level 1 (Beginner): Strictly Letters, Numbers, Pronunciation, Writing & Basic Sentence Building
  if (level === 1) {
    return [
      {
        id: 'st-l1-1',
        order: 1,
        title: `الحروف والأبجدية (${langTag})`,
        subtitle: 'تعلّم حروف اللغة ونطقها باللغة المعاكسة مباشرة تحت كل حرف',
        unitTitle: 'الوحدة 1: الحروف والأرقام والنطق التأسيسي',
        topicId: 'alphabet',
        mode: 'alphabet',
        xpReward: 25,
      },
      {
        id: 'st-l1-2',
        order: 2,
        title: 'الأرقام والعدّ (0 – 100)',
        subtitle: 'اقرأ واكتب وانطق الأرقام الأساسية بوضوح في تمارين تفاعلية',
        unitTitle: 'الوحدة 1: الحروف والأرقام والنطق التأسيسي',
        topicId: 'numbers',
        mode: 'writing',
        writingSubMode: 'words',
        xpReward: 30,
      },
      {
        id: 'st-l1-3',
        order: 3,
        title: 'النطق والرسالة الصوتية الأولى',
        subtitle: 'استمع للأفاتار، اقرأ ما قاله، وأعِد نطقه صوتياً أو كتابةً',
        unitTitle: 'الوحدة 1: الحروف والأرقام والنطق التأسيسي',
        topicId: 'numbers',
        mode: 'speaking',
        xpReward: 35,
      },
      {
        id: 'st-l1-4',
        order: 4,
        title: 'كتابة الكلمات الأولى وإملاؤها',
        subtitle: 'تدرّب على كتابة الكلمات الأساسية وفهم معناها ونطقها',
        unitTitle: 'الوحدة 2: الكتابة وتكوين الجمل الأولى',
        topicId: 'foundation',
        mode: 'writing',
        writingSubMode: 'words',
        xpReward: 30,
      },
      {
        id: 'st-l1-5',
        order: 5,
        title: 'تكوين الجمل القصيرة الأولى',
        subtitle: 'رتّب الكلمات لتبني أولى الجمل البسيطة والسليمة',
        unitTitle: 'الوحدة 2: الكتابة وتكوين الجمل الأولى',
        topicId: 'foundation',
        mode: 'sprint',
        xpReward: 35,
      },
      {
        id: 'st-l1-6',
        order: 6,
        title: 'ربط المفردات وملء الفراغات',
        subtitle: 'اربط كل كلمة بمعناها وأكمل الجمل الأساسية',
        unitTitle: 'الوحدة 2: الكتابة وتكوين الجمل الأولى',
        topicId: 'foundation',
        mode: 'matching',
        xpReward: 30,
      },
      {
        id: 'st-l1-7',
        order: 7,
        title: 'القراءة التأسيسية والتقييم الصوتي',
        subtitle: 'اقرأ فقرتك الأولى بصوتك واجتز المستوى المبتدئ بنجاح',
        unitTitle: 'الوحدة 2: الكتابة وتكوين الجمل الأولى',
        topicId: 'foundation',
        mode: 'reading',
        xpReward: 45,
      },
    ];
  }

  // Levels 2..5: Rich Real-Life Situational Curriculum (12 Progressive Stages across 4 Units)
  const lvlSentenceMode = level >= 3 ? 'sentences' : 'words';
  const bonus = (level - 2) * 5;

  return [
    {
      id: `st-l${level}-1`,
      order: 1,
      title: 'قدّم نفسك وحيّ الآخرين',
      subtitle: 'تعلّم كيف تعرّف عن اسمك وبلدك وتلقي التحية بثقة',
      unitTitle: 'الوحدة 1: التواصل والحياة اليومية',
      topicId: 'intro',
      mode: 'speaking',
      xpReward: 30 + bonus,
    },
    {
      id: `st-l${level}-2`,
      order: 2,
      title: 'اطلب في مقهى أو مطعم',
      subtitle: 'اطلب مشروباتك ووجباتك واسأل عن القائمة والفاتورة',
      unitTitle: 'الوحدة 1: التواصل والحياة اليومية',
      topicId: 'cafe',
      mode: 'sprint',
      xpReward: 35 + bonus,
    },
    {
      id: `st-l${level}-3`,
      order: 3,
      title: 'اشترِ من متجر أو سوبرماركت',
      subtitle: 'اسأل عن الأسعار والعروض وادفع ثمن مشترياتك بسلاسة',
      unitTitle: 'الوحدة 1: التواصل والحياة اليومية',
      topicId: 'shop',
      mode: 'matching',
      xpReward: 35 + bonus,
    },
    {
      id: `st-l${level}-4`,
      order: 4,
      title: 'ابحث عن وظيفة ومقابلة العمل',
      subtitle: 'تحدث عن سيرتك الذاتية وخبراتك ومهاراتك باحترافية',
      unitTitle: 'الوحدة 2: العمل والوقت والسفر',
      topicId: 'job',
      mode: 'writing',
      writingSubMode: lvlSentenceMode,
      xpReward: 40 + bonus,
    },
    {
      id: `st-l${level}-5`,
      order: 5,
      title: 'اسأل عن الوقت والمكان والطقس',
      subtitle: 'حدّد المواعيد واسأل عن الساعة والأماكن وحالة الجو',
      unitTitle: 'الوحدة 2: العمل والوقت والسفر',
      topicId: 'time_weather',
      mode: 'fillBlank',
      xpReward: 35 + bonus,
    },
    {
      id: `st-l${level}-6`,
      order: 6,
      title: 'السفر والمطار وحجز الفندق',
      subtitle: 'تجاوز إجراءات المطار والأمتعة واستلم غرفتك في الفندق',
      unitTitle: 'الوحدة 2: العمل والوقت والسفر',
      topicId: 'travel',
      mode: 'speaking',
      xpReward: 40 + bonus,
    },
    {
      id: `st-l${level}-7`,
      order: 7,
      title: 'الصحة وزيارة الطبيب والصيدلية',
      subtitle: 'اشرح الأعراض للطبيب واطلب الدواء المناسب من الصيدلية',
      unitTitle: 'الوحدة 3: الصحة والمدينة والخدمات',
      topicId: 'health',
      mode: 'sprint',
      xpReward: 40 + bonus,
    },
    {
      id: `st-l${level}-8`,
      order: 8,
      title: 'المواصلات والاتجاهات في المدينة',
      subtitle: 'اركب القطار والحافلة واسأل عن الطريق الصحيح بوضوح',
      unitTitle: 'الوحدة 3: الصحة والمدينة والخدمات',
      topicId: 'transport',
      mode: 'fillBlank',
      xpReward: 35 + bonus,
    },
    {
      id: `st-l${level}-9`,
      order: 9,
      title: 'البنك والمعاملات والمستندات',
      subtitle: 'افتح حساباً وأجرِ التحويلات وافهم المصطلحات المصرفية',
      unitTitle: 'الوحدة 3: الصحة والمدينة والخدمات',
      topicId: 'bank',
      mode: 'writing',
      writingSubMode: 'sentences',
      xpReward: 45 + bonus,
    },
    {
      id: `st-l${level}-10`,
      order: 10,
      title: 'الصداقة والهوايات والتعبير عن الرأي',
      subtitle: 'كوّن صداقات جديدة وناقش أفكارك وهواياتك بطلاقة',
      unitTitle: 'الوحدة 4: الطلاقة والتقنية والثقافة',
      topicId: 'friends',
      mode: 'speaking',
      xpReward: 45 + bonus,
    },
    {
      id: `st-l${level}-11`,
      order: 11,
      title: 'التكنولوجيا والاجتماعات المهنية',
      subtitle: 'أدِر اجتماعات العمل عن بُعد وشارك الملفات والعروض',
      unitTitle: 'الوحدة 4: الطلاقة والتقنية والثقافة',
      topicId: 'tech',
      mode: 'matching',
      xpReward: 45 + bonus,
    },
    {
      id: `st-l${level}-12`,
      order: 12,
      title: 'الثقافة والأخبار والتحدي الختامي',
      subtitle: 'اقرأ النصوص الثقافية والأخبار واجتز التحدي الشامل للمستوى',
      unitTitle: 'الوحدة 4: الطلاقة والتقنية والثقافة',
      topicId: 'culture',
      mode: 'reading',
      xpReward: 60 + bonus,
    },
  ];
}

export function getTopicContentForStage(
  targetLanguage: string,
  level: number,
  topicId?: string
): { pack: ExercisePack; sprint: InteractiveSprintStep[] } | null {
  if (!topicId || topicId === 'alphabet' || topicId === 'foundation') {
    return null;
  }
  const topicCatalog = ALL_TOPICS[topicId];
  if (!topicCatalog) return null;

  const langKey = resolveLangKey(targetLanguage);
  const topicData = topicCatalog[langKey] || topicCatalog.en;
  return {
    pack: buildPackFromTopic(topicData, level, targetLanguage),
    sprint: buildSprintFromTopic(topicData),
  };
}
