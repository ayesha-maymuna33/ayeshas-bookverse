export type PoemMood = 'Ishq' | 'Zindagi' | 'Dard' | 'Hope';
export type PoemLanguage = 'Bangla' | 'Hinglish' | 'English';

export interface Poem {
  id: string;
  title: string;
  language: PoemLanguage;
  mood: PoemMood;
  lines: string[];
  transliteration?: string[];
  translation?: string;
  note: string;
}

export interface LanguageMeta {
  language: PoemLanguage;
  nativeLabel: string;
  subtitle: string;
  tradition: string;
  specimen: string;
}

export interface MoodSectionMeta {
  mood: PoemMood;
  indexLabel: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export const MOODS: ReadonlyArray<'all' | PoemMood> = [
  'all',
  'Ishq',
  'Zindagi',
  'Dard',
  'Hope',
];

export const LANGUAGES: ReadonlyArray<'all' | PoemLanguage> = [
  'Hinglish',
  'Bangla',
  'English',
  'all',
];

export const MOOD_SECTIONS: MoodSectionMeta[] = [
  {
    mood: 'Ishq',
    indexLabel: '01',
    title: 'Ishq & Devotion',
    subtitle: 'Couplets of tenderness, unspoken longing, and quiet affection.',
    image: '/src/assets/images/shyari_bg_ishq_1796647134122.jpg',
    imageAlt: 'Crimson and blush rose petals beside a wax-sealed letter and warm candlelight',
  },
  {
    mood: 'Zindagi',
    indexLabel: '02',
    title: 'Zindagi & Seasons',
    subtitle: 'Reflections on time, wandering, and learning to grow gently.',
    image: '/src/assets/images/shyari_bg_zindagi_1796647136231.jpg',
    imageAlt: 'Open wooden window overlooking misty green courtyard foliage after gentle rain',
  },
  {
    mood: 'Dard',
    indexLabel: '03',
    title: 'Dard & Solace',
    subtitle: 'Quiet aches poured into ink until the heart grows lighter.',
    image: '/src/assets/images/shyari_bg_dard_1796647135705.jpg',
    imageAlt: 'Raindrops on twilight window glass with soft warm lantern bokeh',
  },
  {
    mood: 'Hope',
    indexLabel: '04',
    title: 'Hope & Dawn',
    subtitle: 'Patience, morning light, and steady faith in tomorrow.',
    image: '/src/assets/images/shyari_bg_hope_1796647135457.jpg',
    imageAlt: 'Warm golden morning sunlight streaming through linen curtains onto wildflowers',
  },
];

export const DAILY_VERSES: Poem[] = [
  {
    id: 'daily-mohabbat',
    title: 'Geet-e-Khamoshi',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Tumhara zikr aaye toh lafz muskura dete hain,',
      'kuch ehsaas khamoshi mein bhi geet suna dete hain.',
    ],
    translation:
      'At the mere mention of you, words begin to smile; some feelings sing melodies even inside silence.',
    note: 'Shayari of the Day',
  },
  {
    id: 'daily-sabr',
    title: 'Subah ka Noor',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Raat jitni bhi gehri ho, sitaare bolte rehte hain,',
      'sabr rakhne walon ke liye sab darwaze khulte rehte hain.',
    ],
    translation:
      'No matter how deep the night, the stars keep speaking; for those who hold patience, doors continue to open.',
    note: 'Morning Reflection',
  },
  {
    id: 'daily-bangla-alor',
    title: 'Hridoyer Alo',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'তোমার নামেই জমে থাকে সব না বলা কবিতা,',
      'নীরব মনের পাতায় ফোটে ভালোবাসার ছবিটা।',
    ],
    transliteration: [
      'Tomar namei jome thake shob na bola kobita,',
      'nirob moner patay phote bhalobashar chobita.',
    ],
    translation:
      'In your name gather all my unspoken poems; on the quiet pages of the heart blooms the portrait of love.',
    note: 'Bangla Spotlight',
  },
  {
    id: 'daily-stillness',
    title: 'Unwritten Margins',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'Not every season asks you to bloom aloud;',
      'some winters are simply teaching your roots where to stay.',
    ],
    note: 'Editorial Notebook',
  },
];

export const POEMS: Poem[] = [
  // ===================== ISHQ — HINGLISH (10) =====================
  {
    id: 'hinglish-ishq-1',
    title: 'Adhoori Khamoshi',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Tumhare bina bhi har shaam tumhari baat karti hai,',
      'khamosh aankhein aksar lafzon se zyada keh jaati hain.',
    ],
    translation:
      'Even in your absence, every evening speaks of you; quiet eyes often say far more than words.',
    note: 'Dil ki Baatein',
  },
  {
    id: 'hinglish-ishq-2',
    title: 'Chai aur Tum',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Shaam ki chai mein bhi tumhara zikr ghul jaata hai,',
      'bina kahe hi dil tumhare naam muskura jaata hai.',
    ],
    translation:
      'Even evening tea dissolves into memories of you; without a word, the heart smiles at your name.',
    note: 'Evening Table',
  },
  {
    id: 'hinglish-ishq-3',
    title: 'Nazron ka Pata',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Bheed mein bhi nazrein bas ek chehra dhoondhti hain,',
      'jise dekh kar saari thakaan pal mein mit jaati hai.',
    ],
    translation:
      'Even in a crowded room, the eyes search for just one face—the one sight that erases every weariness.',
    note: 'Nazakat',
  },
  {
    id: 'hinglish-ishq-4',
    title: 'Chandni ka Waada',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Tum paas na ho toh kya hua, ehsaas toh saath hai,',
      'dil ke har kone mein ab bhi tumhari hi baat hai.',
    ],
    translation:
      'What does it matter if you are not beside me when the feeling stays near; every corner of my heart still speaks of you.',
    note: 'Raat ki Baat',
  },
  {
    id: 'hinglish-ishq-5',
    title: 'Lafzon ki Khushboo',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Kuch rishte shor nahi karte, bas rooh mein bas jaate hain,',
      'jaise kitaab ke beech rakhe sookhe gulaab mehek jaate hain.',
    ],
    translation:
      'Some bonds make no noise; they simply settle into the soul, like pressed roses perfuming the pages of an old book.',
    note: 'BookVerse Folio',
  },
  {
    id: 'hinglish-ishq-6',
    title: 'Pehli Baarish',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Baarish ki boondon mein bhi tumhara hi naam likha hai,',
      'har bheegi shaam ne bas tumhe hi yaad rakha hai.',
    ],
    translation:
      'Your name seems written even in the falling raindrops; every rain-soaked evening has remembered only you.',
    note: 'Mausam-e-Ishq',
  },
  {
    id: 'hinglish-ishq-7',
    title: 'Khamosh Dua',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Har dua mein labon se pehle dil tumhe maangta hai,',
      'mohabbat dikhaye nahi jaati, bas rooh se jaani jaati hai.',
    ],
    translation:
      'In every prayer, the heart asks for you before the lips move; devotion is rarely displayed, only felt by the soul.',
    note: 'Fajr Margins',
  },
  {
    id: 'hinglish-ishq-8',
    title: 'Muskurahat ki Wajah',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Log poochte hain aajkal itna kyun muskurate ho,',
      'unhein kya pata tum mere har khayal mein aate ho.',
    ],
    translation:
      'People ask why I smile so effortlessly these days; little do they know you visit every single thought.',
    note: 'Dil ki Diary',
  },
  {
    id: 'hinglish-ishq-9',
    title: 'Chaand ki Guftagu',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Raat ko chaand bhi tumhari hi missaal deta hai,',
      'door reh kar bhi dil ko sukoon-e-kamal deta hai.',
    ],
    translation:
      'At night, even the moon becomes a metaphor for you—far away, yet blessing the heart with complete calm.',
    note: 'Chandni Notebook',
  },
  {
    id: 'hinglish-ishq-10',
    title: 'Rooh ka Sukoon',
    language: 'Hinglish',
    mood: 'Ishq',
    lines: [
      'Sab kuch paakar bhi adhoora lagta tha yeh safar,',
      'jab se tum mile ho, har lamha ghar lagta hai.',
    ],
    translation:
      'Even after finding everything, the journey felt incomplete—until you arrived and turned every moment into home.',
    note: 'Ghar Jaisa',
  },

  // ===================== ISHQ — BANGLA (10) =====================
  {
    id: 'bangla-ishq-1',
    title: 'Moner Kotha',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'তোমার কথা ভাবলেই',
      'মনটা অকারণেই হেসে ওঠে।',
    ],
    transliteration: [
      'Tomar kotha bhablei',
      'monta okaronei heshe othe.',
    ],
    translation:
      'At the slightest thought of you, the heart breaks into a quiet smile for no reason at all.',
    note: 'Unspoken Affection',
  },
  {
    id: 'bangla-ishq-2',
    title: 'Nirob Bhalobasha',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'চোখের ভাষায় লেখা থাকে সব কথা,',
      'ভালোবাসা কখনো শব্দ খোঁজে না।',
    ],
    transliteration: [
      'Chokher bhashay lekha thake shob kotha,',
      'bhalobasha kokhono shobdo khoje na.',
    ],
    translation:
      'Every word stays written in the language of the eyes; true affection rarely goes looking for speech.',
    note: 'Hridoyer Chithi',
  },
  {
    id: 'bangla-ishq-3',
    title: 'Bikel Bela',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'হঠাৎ বাতাসে তোমার গন্ধ পেলে,',
      'সময় যেন এক মুহূর্তে থেমে যায়।',
    ],
    transliteration: [
      'Hothat batashe tomar gondho pele,',
      'shomoy jeno ek muhurte theme jay.',
    ],
    translation:
      'Whenever a sudden breeze carries your scent, time itself seems to pause for a heartbeat.',
    note: 'Bikel Notebook',
  },
  {
    id: 'bangla-ishq-4',
    title: 'Tumi O Ami',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'দূরে থাকলেও মন জানে কার ঠিকানা,',
      'ভালোবাসা দূরত্ব মানে না।',
    ],
    transliteration: [
      'Dure thakleo mon jane kar thikana,',
      'bhalobasha durotto mane na.',
    ],
    translation:
      'Even from afar, the heart remembers whose address it belongs to; love pays no mind to distance.',
    note: 'Dure Thekeo',
  },
  {
    id: 'bangla-ishq-5',
    title: 'Brishtir Din',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'বৃষ্টির প্রতিটি ফোঁটায় যেন তোমার নাম লেখা,',
      'মেঘলা দিনেও মন খুঁজে নেয় তোমার দেখা।',
    ],
    transliteration: [
      'Brishtir protiti photay jeno tomar nam lekha,',
      'meghla dineo mon khuje ney tomar dekha.',
    ],
    translation:
      'Every drop of rain seems to carry your name; even on cloudy days, my heart searches for a glimpse of you.',
    note: 'Borshar Pata',
  },
  {
    id: 'bangla-ishq-6',
    title: 'Chander Alo',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'রাতের আকাশে চাঁদ উঠলেই মনে হয়,',
      'তুমি যেন পাশেই আছো আমার নীরব ছায়ায়।',
    ],
    transliteration: [
      'Rater akashe chad uthlei mone hoy,',
      'tumi jeno pashei acho amar nirob chayay.',
    ],
    translation:
      'Whenever the moon rises in the night sky, it feels as though you are standing beside me in quiet shade.',
    note: 'Rater Kobita',
  },
  {
    id: 'bangla-ishq-7',
    title: 'Pranoyer Shur',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'হাজার মানুষের ভিড়েও চোখ তোমাকেই চেনে,',
      'তোমার এক হাসিতেই মন সব ভুলে মেনে নেয়।',
    ],
    transliteration: [
      'Hajar manusher bhireo chokh tomakei chene,',
      'tomar ek hashitei mon shob bhule mene ney.',
    ],
    translation:
      'Even inside a crowd of thousands, my eyes recognize only you; one smile from you makes my heart forget every worry.',
    note: 'Moner Gaan',
  },
  {
    id: 'bangla-ishq-8',
    title: 'Golaper Gondho',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'বইয়ের ভাঁজে রাখা শুকনো গোলাপের মতো,',
      'তোমার ভালোবাসা এখনো সুবাস ছড়ায় অবিরত।',
    ],
    transliteration: [
      'Boiyer bhaje rakha shukno golaper moto,',
      'tomar bhalobasha ekhono shubash choray obiroto.',
    ],
    translation:
      'Like a dried rose pressed between book pages, your love still fills every moment with quiet fragrance.',
    note: 'Purono Boi',
  },
  {
    id: 'bangla-ishq-9',
    title: 'Prarthona',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'প্রতিটি নীরব প্রার্থনায় তোমার নাম রেখেছি,',
      'শব্দ ছাড়াই তোমাকে হৃদয়ে এঁকেছি।',
    ],
    transliteration: [
      'Protiti nirob prarthonay tomar nam rekhechi,',
      'shobdo charai tomake hridoye ekechi.',
    ],
    translation:
      'In every silent prayer I have placed your name; without uttering a word, I have painted you within my heart.',
    note: 'Hridoyer Pata',
  },
  {
    id: 'bangla-ishq-10',
    title: 'Apon Ghar',
    language: 'Bangla',
    mood: 'Ishq',
    lines: [
      'তোমার হাতটা ধরলেই মনে হয়,',
      'পৃথিবীর সব কোলাহল শান্ত হয়ে যায়।',
    ],
    transliteration: [
      'Tomar hatta dhorlei mone hoy,',
      'prithibir shob kolahol shanto hoye jay.',
    ],
    translation:
      'The moment I hold your hand, it feels as if all the noise of the world settles into stillness.',
    note: 'Shanto Chaya',
  },

  // ===================== ISHQ — ENGLISH (10) =====================
  {
    id: 'english-ishq-1',
    title: 'Letters Kept',
    language: 'English',
    mood: 'Ishq',
    lines: [
      'You live in the pause between two sentences,',
      'where language softens into devotion.',
    ],
    note: 'Marginalia',
  },
  {
    id: 'english-ishq-2',
    title: 'Soft Gravity',
    language: 'English',
    mood: 'Ishq',
    lines: [
      'Some names are not spoken aloud,',
      'they are simply folded carefully inside every prayer.',
    ],
    note: 'Quiet Prayer',
  },
  {
    id: 'english-ishq-3',
    title: 'Unfinished Ink',
    language: 'English',
    mood: 'Ishq',
    lines: [
      'I meant to write a simple poem about moonlight,',
      'yet somehow every line still leaned toward you.',
    ],
    note: 'Night Margins',
  },
  {
    id: 'english-ishq-4',
    title: 'Borrowed Calm',
    language: 'English',
    mood: 'Ishq',
    lines: [
      'To be known without having to explain—',
      'perhaps that is the gentlest kind of love.',
    ],
    note: 'Soft Margins',
  },
  {
    id: 'english-ishq-5',
    title: 'Quiet Sanctuary',
    language: 'English',
    mood: 'Ishq',
    lines: [
      'In a noisy world full of hurried goodbyes,',
      'your presence feels like a room where time slows down.',
    ],
    note: 'Evening Table',
  },
  {
    id: 'english-ishq-6',
    title: 'Pressed Petals',
    language: 'English',
    mood: 'Ishq',
    lines: [
      'We kept no grand photographs of that afternoon,',
      'only the warmth of knowing we lingered a little longer.',
    ],
    note: 'BookVerse Folio',
  },
  {
    id: 'english-ishq-7',
    title: 'Familiar Light',
    language: 'English',
    mood: 'Ishq',
    lines: [
      'Love arrived without thunder or spectacle;',
      'it entered quietly, like morning through an open curtain.',
    ],
    note: 'Dawn Notes',
  },
  {
    id: 'english-ishq-8',
    title: 'Echoes',
    language: 'English',
    mood: 'Ishq',
    lines: [
      'Even across miles of quiet distance,',
      'my favorite place to rest is still the thought of you.',
    ],
    note: 'Far & Near',
  },
  {
    id: 'english-ishq-9',
    title: 'Unspoken Fluency',
    language: 'English',
    mood: 'Ishq',
    lines: [
      'Before we even finish the sentence,',
      'your eyes have already answered in kindness.',
    ],
    note: 'Gentle Verse',
  },
  {
    id: 'english-ishq-10',
    title: 'Homeward',
    language: 'English',
    mood: 'Ishq',
    lines: [
      'No map ever led me where your voice does—',
      'straight back to the softest version of myself.',
    ],
    note: 'Heart Margins',
  },

  // ===================== ZINDAGI — HINGLISH (10) =====================
  {
    id: 'hinglish-zindagi-1',
    title: 'Waqt ka Safar',
    language: 'Hinglish',
    mood: 'Zindagi',
    lines: [
      'Har toota khwab haar nahi hota,',
      'kuch mod zindagi ko naya aasmaan dete hain.',
    ],
    translation:
      'Not every broken dream is a defeat; certain turns gift life an entirely new sky.',
    note: 'Safar Notebook',
  },
  {
    id: 'hinglish-zindagi-2',
    title: 'Aahista Chalo',
    language: 'Hinglish',
    mood: 'Zindagi',
    lines: [
      'Zindagi daud nahi, ek sukoon bhari kahaani hai,',
      'har mod par ruk kar saans lena bhi zaroori nishani hai.',
    ],
    translation:
      'Life is not a race, it is a peaceful story; pausing at each bend to breathe is just as vital.',
    note: 'Sukoon Journal',
  },
  {
    id: 'hinglish-zindagi-3',
    title: 'Chhote Sukoon',
    language: 'Hinglish',
    mood: 'Zindagi',
    lines: [
      'Badi khushiyon ke intezaar mein aaj mat khona,',
      'subah ki dhoop aur chai mein bhi poori zindagi hoti hai.',
    ],
    translation:
      'Do not lose today waiting for grand joys; morning sunlight and warm tea hold a whole life of their own.',
    note: 'Morning Light',
  },
  {
    id: 'hinglish-zindagi-4',
    title: 'Aaina aur Sach',
    language: 'Hinglish',
    mood: 'Zindagi',
    lines: [
      'Waqt sabko ek hi sabak sikhata hai,',
      'jo apna hai woh bina shart saath nibhaata hai.',
    ],
    translation:
      'Time teaches everyone the same quiet truth: whoever truly belongs with you stays without conditions.',
    note: 'Waqt ki Baat',
  },
  {
    id: 'hinglish-zindagi-5',
    title: 'Khud se Mulakaat',
    language: 'Hinglish',
    mood: 'Zindagi',
    lines: [
      'Duniya ko samajhne se pehle khud se dosti kar lena,',
      'aaina tabhi muskurayega jab dil saaf hoga.',
    ],
    translation:
      'Before trying to understand the world, befriend yourself; the mirror smiles only when the heart is at peace.',
    note: 'Dil ki Diary',
  },
  {
    id: 'hinglish-zindagi-6',
    title: 'Badalte Mausam',
    language: 'Hinglish',
    mood: 'Zindagi',
    lines: [
      'Har patjhad sirf khali karne nahi aata,',
      'kuch purane patte girte hain taaki naya rang khil sake.',
    ],
    translation:
      'Not every autumn arrives just to strip away; old leaves fall so fresh colors can bloom.',
    note: 'Seasons Folio',
  },
  {
    id: 'hinglish-zindagi-7',
    title: 'Tajurbe ki Kitab',
    language: 'Hinglish',
    mood: 'Zindagi',
    lines: [
      'Kuch log zindagi mein sabak ban kar aate hain,',
      'aur kuch log poori kitaab khoobsurat kar jaate hain.',
    ],
    translation:
      'Some people enter our lives as a lesson, while others quietly brighten the entire book.',
    note: 'BookVerse Notes',
  },
  {
    id: 'hinglish-zindagi-8',
    title: 'Saadgi ka Noor',
    language: 'Hinglish',
    mood: 'Zindagi',
    lines: [
      'Shor se door ek shaant kona bhi kaafi hai,',
      'jahan khud ki aawaz saaf sunayi de sake.',
    ],
    translation:
      'Far from the noise, even one quiet corner is enough—somewhere your own voice can finally be heard.',
    note: 'Still Margins',
  },
  {
    id: 'hinglish-zindagi-9',
    title: 'Raahon ka Rukh',
    language: 'Hinglish',
    mood: 'Zindagi',
    lines: [
      'Manzil se zyada khoobsurat woh raaste hote hain,',
      'jahan hum bina dare apni raftaar se chalte hain.',
    ],
    translation:
      'Often more beautiful than the destination are the roads where we walk unafraid at our own pace.',
    note: 'Musafir',
  },
  {
    id: 'hinglish-zindagi-10',
    title: 'Kal aur Aaj',
    language: 'Hinglish',
    mood: 'Zindagi',
    lines: [
      'Beete hue kal ka bojh aaj par mat rakhna,',
      'har din ek kora panna hai, pyaar se likhna.',
    ],
    translation:
      'Do not place yesterday’s weight upon today; every morning is a blank page meant to be written gently.',
    note: 'Morning Page',
  },

  // ===================== ZINDAGI — BANGLA (10) =====================
  {
    id: 'bangla-zindagi-1',
    title: 'Shomoyer Pata',
    language: 'Bangla',
    mood: 'Zindagi',
    lines: [
      'সময়ের স্রোতে সব কিছু বদলায় না,',
      'কিছু অনুভূতি চিরকাল নীরবে বেঁচে থাকে।',
    ],
    transliteration: [
      'Shomoyer srote shob kichu bodlay na,',
      'kichu onubhuti chirokal nirobe beche thake.',
    ],
    translation:
      'Not everything shifts with the current of time; some feelings live on quietly forever.',
    note: 'Timeless Memory',
  },
  {
    id: 'bangla-zindagi-2',
    title: 'Cholar Poth',
    language: 'Bangla',
    mood: 'Zindagi',
    lines: [
      'জীবনের সব প্রশ্ন উত্তর চায় না,',
      'কিছু দিন শুধু অনুভব করার জন্য আসে।',
    ],
    transliteration: [
      'Jiboner shob proshno uttor chay na,',
      'kichu din shudhu onubhob korar jonno ashe.',
    ],
    translation:
      'Not every question in life demands an answer; some days arrive simply to be felt.',
    note: 'Jibon Notebook',
  },
  {
    id: 'bangla-zindagi-3',
    title: 'Alpo Sukh',
    language: 'Bangla',
    mood: 'Zindagi',
    lines: [
      'ছোট ছোট মুহূর্তগুলোই আসল সম্পদ,',
      'বড় গল্প তো সেগুলো দিয়েই গড়া।',
    ],
    transliteration: [
      'Choto choto muhurtoguloi ashol shompod,',
      'boro golpo to shegulo diyei gora.',
    ],
    translation:
      'The smallest moments are the truest treasure; every great story is woven from them.',
    note: 'Shanto Mon',
  },
  {
    id: 'bangla-zindagi-4',
    title: 'Notun Bhore',
    language: 'Bangla',
    mood: 'Zindagi',
    lines: [
      'পুরোনো পাতা ঝরে গেলেই তবে,',
      'গাছে নতুন সবুজের দেখা মেলে।',
    ],
    transliteration: [
      'Purono pata jhore gelei tobe,',
      'gache notun shobujer dekha mele.',
    ],
    translation:
      'Only when the old leaves fall away do the branches reveal fresh green buds.',
    note: 'Moner Bagan',
  },
  {
    id: 'bangla-zindagi-5',
    title: 'Dhire Chola',
    language: 'Bangla',
    mood: 'Zindagi',
    lines: [
      'তাড়াহুড়োয় অনেক সুন্দর দৃশ্য চোখে পড়ে না,',
      'জীবনকে বুঝতে হলে একটু থামতে হয়।',
    ],
    transliteration: [
      'Tarahuroy onek shundor drishyo chokhe pore na,',
      'jibonke bujhte hole ektu thamte hoy.',
    ],
    translation:
      'In a rush, the loveliest scenes pass unseen; to truly understand life, one must pause a little.',
    note: 'Bikel Chaya',
  },
  {
    id: 'bangla-zindagi-6',
    title: 'Nijer Shathe',
    language: 'Bangla',
    mood: 'Zindagi',
    lines: [
      'অন্যের মন জয় করার আগে নিজের কাছে সৎ থেকো,',
      'নিজের শান্তির চেয়ে বড় কোনো জয় নেই।',
    ],
    transliteration: [
      'Onner mon joy korar age nijer kache shot theko,',
      'nijer shantir cheye boro kono joy nei.',
    ],
    translation:
      'Before winning the approval of others, stay honest with yourself; no triumph is greater than inner peace.',
    note: 'Atmo Kotha',
  },
  {
    id: 'bangla-zindagi-7',
    title: 'Shomoyer Shikkha',
    language: 'Bangla',
    mood: 'Zindagi',
    lines: [
      'সময় আমাদের ঠিকই চিনিয়ে দেয়,',
      'কে পাশে হাঁটতে চায় আর কে শুধু গল্পে থাকে।',
    ],
    transliteration: [
      'Shomoy amader thik-i chiniye dey,',
      'ke pashe hatte chay ar ke shudhu golpe thake.',
    ],
    translation:
      'Time quietly reveals who wishes to walk beside us and who only stays for a passing chapter.',
    note: 'Jibon Pata',
  },
  {
    id: 'bangla-zindagi-8',
    title: 'Shokaler Rod',
    language: 'Bangla',
    mood: 'Zindagi',
    lines: [
      'এক কাপ চা আর জানলার বাইরের সকালের রোদ,',
      'মন ভালো করার জন্য কখনো কখনো এটুকুই যথেষ্ট।',
    ],
    transliteration: [
      'Ek kap cha ar janlar bairer shokaler rod,',
      'mon bhalo korar jonno kokhono kokhono etukui jothestho.',
    ],
    translation:
      'A cup of tea and morning sunlight outside the window—sometimes that alone is enough to heal the day.',
    note: 'Shokal Bela',
  },
  {
    id: 'bangla-zindagi-9',
    title: 'Rastar Golpo',
    language: 'Bangla',
    mood: 'Zindagi',
    lines: [
      'সব পথ সোজা হয় না, কিছু বাঁক আমাদের গড়ে তোলে,',
      'প্রতিটি অভিজ্ঞতাই মনের আকাশ বড় করে দেয়।',
    ],
    transliteration: [
      'Shob poth shoja hoy na, kichu bak amader gore tole,',
      'protiti obhiggotai moner akash boro kore dey.',
    ],
    translation:
      'Not every path runs straight—certain bends shape who we become, and every lesson widens the sky within.',
    note: 'Safar Bangla',
  },
  {
    id: 'bangla-zindagi-10',
    title: 'Chiro Notun',
    language: 'Bangla',
    mood: 'Zindagi',
    lines: [
      'গতকালের ক্লান্তি ভুলে আজ আবার শুরু করো,',
      'প্রতিটি সকালই নতুন করে বাঁচার সুযোগ আনে।',
    ],
    transliteration: [
      'Gotokaler klanti bhule aj abar shuru koro,',
      'protiti shokal-i notun kore bachar shujog ane.',
    ],
    translation:
      'Set aside yesterday’s weariness and begin again today; every morning brings a fresh invitation to live.',
    note: 'Notun Din',
  },

  // ===================== ZINDAGI — ENGLISH (10) =====================
  {
    id: 'english-zindagi-1',
    title: 'Little Reminder',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'Grow gently, even on the days',
      'when the world forgets to bloom.',
    ],
    note: 'Quiet Counsel',
  },
  {
    id: 'english-zindagi-2',
    title: 'Halfway Pages',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'You are allowed to outgrow versions of yourself',
      'that only existed to help you survive.',
    ],
    note: 'Second Chapter',
  },
  {
    id: 'english-zindagi-3',
    title: 'Season of Becoming',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'Notice how rivers never apologize',
      'for carving new paths around old stones.',
    ],
    note: 'Field Notes',
  },
  {
    id: 'english-zindagi-4',
    title: 'Gentle Pace',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'Slow days are not wasted days;',
      'they are where the soul catches up with the body.',
    ],
    note: 'Stillness',
  },
  {
    id: 'english-zindagi-5',
    title: 'Small Mercies',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'Warm light on kitchen tiles, an unhurried breath—',
      'a whole life is often built out of ordinary peace.',
    ],
    note: 'Morning Journal',
  },
  {
    id: 'english-zindagi-6',
    title: 'Unfinished Drafts',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'You do not have to have every chapter figured out;',
      'trees grow leaf by leaf without seeing the whole forest.',
    ],
    note: 'Editorial Margin',
  },
  {
    id: 'english-zindagi-7',
    title: 'Changing Weather',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'Some doors close softly not as punishment,',
      'but to redirect your steps toward kinder light.',
    ],
    note: 'Quiet Paths',
  },
  {
    id: 'english-zindagi-8',
    title: 'Room to Breathe',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'Let go of the need to arrive everywhere at once;',
      'what is meant for your life will wait for your pace.',
    ],
    note: 'Slow Living',
  },
  {
    id: 'english-zindagi-9',
    title: 'Collected Wisdom',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'Kindness offered to yourself in hard seasons',
      'becomes the quiet strength you carry into bright ones.',
    ],
    note: 'Notebook IV',
  },
  {
    id: 'english-zindagi-10',
    title: 'Open Horizon',
    language: 'English',
    mood: 'Zindagi',
    lines: [
      'Time does not ask you to stay the same;',
      'it only asks you to stay honest while you change.',
    ],
    note: 'BookVerse Folio',
  },

  // ===================== DARD — HINGLISH (10) =====================
  {
    id: 'hinglish-dard-1',
    title: 'Chup si Dard',
    language: 'Hinglish',
    mood: 'Dard',
    lines: [
      'Kuch dard lafzon mein dhal kar,',
      'dil ko halka kar jaate hain.',
    ],
    translation:
      'Certain sorrows, once poured into the shape of words, leave the heart noticeably lighter.',
    note: 'Khamoshiyan',
  },
  {
    id: 'hinglish-dard-2',
    title: 'Muskaan ka Parda',
    language: 'Hinglish',
    mood: 'Dard',
    lines: [
      'Sabse gehri chot wahi hoti hai jo dikhayi nahi deti,',
      'aur log muskaan dekh kar sab theek samajh lete hain.',
    ],
    translation:
      'The deepest wounds are the invisible ones, while people mistake a gentle smile for wholeness.',
    note: 'Raat ka Aaina',
  },
  {
    id: 'hinglish-dard-3',
    title: 'Bheegi Palkein',
    language: 'Hinglish',
    mood: 'Dard',
    lines: [
      'Aansu bhi bade khuddar hote hain,',
      'har kisi ke saamne girna gawara nahi karte.',
    ],
    translation:
      'Even tears carry quiet pride; they refuse to fall in front of just anyone.',
    note: 'Tanha Shaam',
  },
  {
    id: 'hinglish-dard-4',
    title: 'Toote Alfaz',
    language: 'Hinglish',
    mood: 'Dard',
    lines: [
      'Humne toh sirf wafa ki thi lafzon se zyada,',
      'par badle mein sirf khamoshiyan hi hisse aayin.',
    ],
    translation:
      'We gave loyalty beyond what words could hold, yet in return only long silences fell to our share.',
    note: 'Dil ki Girah',
  },
  {
    id: 'hinglish-dard-5',
    title: 'Kagaz ka Bojh',
    language: 'Hinglish',
    mood: 'Dard',
    lines: [
      'Jo baatein kisi se kahi na ja sakein,',
      'wahi syahi ban kar pannon par utar aati hain.',
    ],
    translation:
      'The truths that could never be spoken to anyone turn into ink and step quietly onto paper.',
    note: 'Syahi Notebook',
  },
  {
    id: 'hinglish-dard-6',
    title: 'Khali Kamra',
    language: 'Hinglish',
    mood: 'Dard',
    lines: [
      'Kabhi kabhi sabke beech baith kar bhi dil tanha hota hai,',
      'kyunki jisse baat karni hoti hai bas wahi paas nahi hota.',
    ],
    translation:
      'Sometimes even surrounded by people the heart feels alone, because the one voice you miss is missing.',
    note: 'Evening Solitude',
  },
  {
    id: 'hinglish-dard-7',
    title: 'Adhoore Kisse',
    language: 'Hinglish',
    mood: 'Dard',
    lines: [
      'Kuch kisse adhoora chhod dena hi behtar hota hai,',
      'poora karne ki zid mein dil zyada toot jaata hai.',
    ],
    translation:
      'Some stories are gentler left unfinished; insisting on forcing an ending only breaks the heart further.',
    note: 'Unfinished Page',
  },
  {
    id: 'hinglish-dard-8',
    title: 'Raat ka Sannata',
    language: 'Hinglish',
    mood: 'Dard',
    lines: [
      'Din ke shor mein toh har gham chhup jaata hai,',
      'raat ki khamoshi mein har yaad darwaze par aati hai.',
    ],
    translation:
      'Every ache hides easily inside daytime noise, yet in the hush of night every memory knocks at the door.',
    note: 'Midnight Ink',
  },
  {
    id: 'hinglish-dard-9',
    title: 'Waqt aur Zakhm',
    language: 'Hinglish',
    mood: 'Dard',
    lines: [
      'Kehte hain waqt har zakhm bhar deta hai,',
      'par kuch nishaan humesha yaad ban kar reh jaate hain.',
    ],
    translation:
      'They say time heals every wound, yet certain scars quietly remain as lifelong memories.',
    note: 'Yaadon ka Safar',
  },
  {
    id: 'hinglish-dard-10',
    title: 'Khamosh Alvida',
    language: 'Hinglish',
    mood: 'Dard',
    lines: [
      'Sabse bhaari alvida woh hoti hai,',
      'jisme koi shikayat nahi bas ek lambi chup hoti hai.',
    ],
    translation:
      'The heaviest goodbyes carry no complaints at all—only a long, unspoken silence.',
    note: 'Nirob Alvida',
  },

  // ===================== DARD — BANGLA (10) =====================
  {
    id: 'bangla-dard-1',
    title: 'Nirobota',
    language: 'Bangla',
    mood: 'Dard',
    lines: [
      'কিছু কথা না বলাই থেকে যায়,',
      'তবু হৃদয়ের গভীরে তারা গান হয়ে বাজে।',
    ],
    transliteration: [
      'Kichu kotha na bolai theke jay,',
      'tobu hridoyer gobhire tara gaan hoye baje.',
    ],
    translation:
      'Some words remain unspoken, yet deep within the heart they resound like a quiet song.',
    note: 'Nirob Kotha',
  },
  {
    id: 'bangla-dard-2',
    title: 'Bhanga Kotha',
    language: 'Bangla',
    mood: 'Dard',
    lines: [
      'বাইরেটা শান্ত দেখালেও সবসময়,',
      'ভেতরের ঝড়টা কেউ দেখতে পায় না।',
    ],
    transliteration: [
      'Baireta shanto dekhaleo shobshomoy,',
      'bhetorer jhorta keu dekhte pay na.',
    ],
    translation:
      'Even when the surface looks calm, no one truly sees the storm moving quietly within.',
    note: 'Meghla Mon',
  },
  {
    id: 'bangla-dard-3',
    title: 'Oshru',
    language: 'Bangla',
    mood: 'Dard',
    lines: [
      'রাতের নীরবতা বড় অদ্ভুত,',
      'সব চাপা ব্যথা যেন তখনই কথা বলে।',
    ],
    transliteration: [
      'Rater nirobota boro odbhut,',
      'shob chapa byatha jeno tokhoni kotha bole.',
    ],
    translation:
      'Night silence has a strange honesty; every hidden ache waits until dark to speak.',
    note: 'Nirob Raat',
  },
  {
    id: 'bangla-dard-4',
    title: 'Akla Poth',
    language: 'Bangla',
    mood: 'Dard',
    lines: [
      'কিছু মানুষের চলে যাওয়াটা শুধু,',
      'একটা শূন্যতা রেখে যায় সারা জীবনের জন্য।',
    ],
    transliteration: [
      'Kichu manusher chole jaowata shudhu,',
      'ekta shunnota rekhe jay shara jiboner jonno.',
    ],
    translation:
      'Some departures leave behind nothing loud—only an emptiness that stays for a lifetime.',
    note: 'Smritir Pata',
  },
  {
    id: 'bangla-dard-5',
    title: 'Hashir Arale',
    language: 'Bangla',
    mood: 'Dard',
    lines: [
      'হাসির আড়ালে লুকিয়ে থাকা কষ্টগুলো,',
      'সবাই দেখতে পায় না, শুধু মনই বোঝে।',
    ],
    transliteration: [
      'Hashir arale lukiye thaka koshtogulo,',
      'shobai dekhte pay na, shudhu mon-i bojhe.',
    ],
    translation:
      'Not everyone notices the sorrows tucked behind a smile; only the heart truly knows their weight.',
    note: 'Chapa Betha',
  },
  {
    id: 'bangla-dard-6',
    title: 'Brishti O Chokh',
    language: 'Bangla',
    mood: 'Dard',
    lines: [
      'বৃষ্টি নামলে ভালোই লাগে কখনো কখনো,',
      'চোখের জল লুকিয়ে রাখার অজুহাত পাওয়া যায়।',
    ],
    transliteration: [
      'Brishti namle bhaloi lage kokhono kokhono,',
      'chokher jol lukiye rakhar ojuhat paowa jay.',
    ],
    translation:
      'Sometimes rain brings a quiet comfort—it offers a gentle excuse to hide falling tears.',
    note: 'Borshar Raat',
  },
  {
    id: 'bangla-dard-7',
    title: 'Oshomapto Golpo',
    language: 'Bangla',
    mood: 'Dard',
    lines: [
      'কিছু গল্প শেষ না হয়েই থেমে যায়,',
      'তবু তার প্রতিটি অক্ষর মনে থেকে যায়।',
    ],
    transliteration: [
      'Kichu golpo shesh na hoyei theme jay,',
      'tobu tar protiti okkhor mone theke jay.',
    ],
    translation:
      'Certain stories stop before their ending, yet every single letter remains etched in memory.',
    note: 'Purono Diary',
  },
  {
    id: 'bangla-dard-8',
    title: 'Kagajer Kanna',
    language: 'Bangla',
    mood: 'Dard',
    lines: [
      'মানুষের কাছে যা বলা যায় না কোনোদিন,',
      'কাগজের সাদা পাতা তা চুপচাপ শুনে নেয়।',
    ],
    transliteration: [
      'Manusher kache ja bola jay na konodin,',
      'kagojer shada pata ta chupchap shune ney.',
    ],
    translation:
      'Everything that can never be spoken aloud to anyone is listened to patiently by blank white paper.',
    note: 'Shada Pata',
  },
  {
    id: 'bangla-dard-9',
    title: 'Durer Manush',
    language: 'Bangla',
    mood: 'Dard',
    lines: [
      'কাছে থেকেও যখন দূরত্ব বাড়ে,',
      'সেই নীরবতার ব্যথাটাই সবচেয়ে গভীর হয়।',
    ],
    transliteration: [
      'Kache thekeo jokhon durotto bare,',
      'shei nirobotar byathatai shobcheye gobhir hoy.',
    ],
    translation:
      'When distance widens even while standing close, the ache of that quiet gap runs deepest.',
    note: 'Nirob Deya',
  },
  {
    id: 'bangla-dard-10',
    title: 'Biday Bela',
    language: 'Bangla',
    mood: 'Dard',
    lines: [
      'সব অভিমান ঝগড়ায় প্রকাশ পায় না,',
      'কিছু অভিমান শুধু নীরব বিদায়েই শেষ হয়।',
    ],
    transliteration: [
      'Shob obhiman jhogray prokash pay na,',
      'kichu obhiman shudhu nirob bidayei shesh hoy.',
    ],
    translation:
      'Not every hurt announces itself in words; some aches simply end in a quiet farewell.',
    note: 'Shesh Pata',
  },

  // ===================== DARD — ENGLISH (10) =====================
  {
    id: 'english-dard-1',
    title: 'Quiet Rain',
    language: 'English',
    mood: 'Dard',
    lines: [
      'Some silences are simply sorrow',
      'resting before it learns how to speak.',
    ],
    note: 'Evening Ink',
  },
  {
    id: 'english-dard-2',
    title: 'Heavy Paper',
    language: 'English',
    mood: 'Dard',
    lines: [
      'Grief does not always arrive in tears;',
      'sometimes it sits beside you like an unfinished cup of tea.',
    ],
    note: 'Midnight Margins',
  },
  {
    id: 'english-dard-3',
    title: 'Empty Chair',
    language: 'English',
    mood: 'Dard',
    lines: [
      'The hardest goodbyes are the ones',
      'where both people still wish things were different.',
    ],
    note: 'Unspoken',
  },
  {
    id: 'english-dard-4',
    title: 'Afterimage',
    language: 'English',
    mood: 'Dard',
    lines: [
      'You can forgive the person who broke you',
      'and still mourn the ease you used to have.',
    ],
    note: 'Soft Ache',
  },
  {
    id: 'english-dard-5',
    title: 'Behind the Smile',
    language: 'English',
    mood: 'Dard',
    lines: [
      'It takes a quiet kind of courage to look fine all day',
      'when your heart is carrying yesterday’s rain.',
    ],
    note: 'Solace Notes',
  },
  {
    id: 'english-dard-6',
    title: 'Unsent Drafts',
    language: 'English',
    mood: 'Dard',
    lines: [
      'I wrote a dozen replies in my head tonight,',
      'and erased every one to keep my peace intact.',
    ],
    note: 'Late Hours',
  },
  {
    id: 'english-dard-7',
    title: 'Crowded Solitude',
    language: 'English',
    mood: 'Dard',
    lines: [
      'Loneliness is rarely an empty room;',
      'more often it is missing one voice inside a busy crowd.',
    ],
    note: 'Quiet Rooms',
  },
  {
    id: 'english-dard-8',
    title: 'Fading Ink',
    language: 'English',
    mood: 'Dard',
    lines: [
      'What hurts most about old memories',
      'is remembering how effortless they once felt.',
    ],
    note: 'Memory Folio',
  },
  {
    id: 'english-dard-9',
    title: 'Glass Window',
    language: 'English',
    mood: 'Dard',
    lines: [
      'Some wounds never make a sound when they open;',
      'they only leave the room a little colder than before.',
    ],
    note: 'Winter Note',
  },
  {
    id: 'english-dard-10',
    title: 'Soft Departure',
    language: 'English',
    mood: 'Dard',
    lines: [
      'Even when you let go with grace,',
      'your hands still remember what they used to hold.',
    ],
    note: 'BookVerse Ink',
  },

  // ===================== HOPE — HINGLISH (10) =====================
  {
    id: 'hinglish-hope-1',
    title: 'Subah ki Roshni',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Andheron se ghabrana kyun jab dil mein roshni baaki hai,',
      'ek chhoti si umeed bhi poora safar badal deti hai.',
    ],
    translation:
      'Why fear the dark when light still lives inside the heart; even a small hope transforms the entire journey.',
    note: 'Umeed-e-Subah',
  },
  {
    id: 'hinglish-hope-2',
    title: 'Nayi Subah',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Kal jo chhoot gaya uska gham mat kar,',
      'har nayi subah ek naya mauka lekar aati hai.',
    ],
    translation:
      'Do not grieve too long for what slipped away yesterday; every new dawn arrives carrying a fresh beginning.',
    note: 'Fajr Margins',
  },
  {
    id: 'hinglish-hope-3',
    title: 'Sabr ka Phal',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Der se sahi par manzil zaroor milegi,',
      'sacha hausla kabhi khali haath nahi laut-ta.',
    ],
    translation:
      'Even if it arrives late, your destination will meet you; sincere courage never returns empty-handed.',
    note: 'Hausla',
  },
  {
    id: 'hinglish-hope-4',
    title: 'Duaon ka Asar',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Jis raaste par chalna mushkil lage wahan dua saath rakhna,',
      'rab ke ghar der zaroor hai par andher kabhi nahi.',
    ],
    translation:
      'Wherever the road feels steep, carry prayer with you; grace may take time, yet it never loses its way.',
    note: 'Noor Notebook',
  },
  {
    id: 'hinglish-hope-5',
    title: 'Umeed ke Pankh',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Gir kar sambhalne ka hunar seekh liya hai humne,',
      'ab har toofan ke baad nayi udaan likhenge.',
    ],
    translation:
      'We have mastered the art of rising after a fall; after every storm, we will write a higher flight.',
    note: 'Parwaaz',
  },
  {
    id: 'hinglish-hope-6',
    title: 'Chhota Chirag',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Andhera kitna bhi gehra ho ek diya kaafi hota hai,',
      'dil mein yakeen ho toh har mushkil aasaan lagti hai.',
    ],
    translation:
      'No matter how deep the dark, a single lamp is enough; when faith lives in the heart, every road softens.',
    note: 'Roshni Folio',
  },
  {
    id: 'hinglish-hope-7',
    title: 'Naye Phool',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Jo waqt bura tha woh guzarne hi aaya tha,',
      'ab baag mein phir se naye phool khilne wale hain.',
    ],
    translation:
      'The heavy season only arrived to pass through; soon enough, new blossoms will open in the garden again.',
    note: 'Bahaar',
  },
  {
    id: 'hinglish-hope-8',
    title: 'Khud par Yakeen',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Tumne woh din bhi jeete hain jinki umeed chhod di thi,',
      'kal bhi tumhari himmat tumhe sambhal hi legi.',
    ],
    translation:
      'You have already overcome days you once feared you could not; tomorrow, your quiet courage will hold you steady again.',
    note: 'Himmat',
  },
  {
    id: 'hinglish-hope-9',
    title: 'Baadalon ke Paar',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Sooraj chhupa zaroor hai baadalon ke peeche,',
      'par roshni ka waada kabhi jhootha nahi hota.',
    ],
    translation:
      'The sun may rest behind thick clouds for a while, yet the promise of morning light never breaks.',
    note: 'Morning Sky',
  },
  {
    id: 'hinglish-hope-10',
    title: 'Sukoon ki Dastak',
    language: 'Hinglish',
    mood: 'Hope',
    lines: [
      'Sabr rakh mere dil, behtar abhi baaki hai,',
      'jo tere haq mein hai woh khud chalkar aayega.',
    ],
    translation:
      'Be patient, dear heart—better days still lie ahead; whatever is truly meant for you will find its own way to your door.',
    note: 'BookVerse Light',
  },

  // ===================== HOPE — BANGLA (10) =====================
  {
    id: 'bangla-hope-1',
    title: 'Alor Kotha',
    language: 'Bangla',
    mood: 'Hope',
    lines: [
      'স্বপ্নগুলো যত্নে রেখো,',
      'একদিন তারাই পথ দেখাবে।',
    ],
    transliteration: [
      'Shopnogulo jotne rekho,',
      'ekdin tarai poth dekhabe.',
    ],
    translation:
      'Keep your dreams with tender care; one day, they themselves will light the path ahead.',
    note: 'Words of Light',
  },
  {
    id: 'bangla-hope-2',
    title: 'Bhorer Alo',
    language: 'Bangla',
    mood: 'Hope',
    lines: [
      'অন্ধকার যত গভীরই হোক না কেন,',
      'ভোরের আলো ঠিকই পথ খুঁজে নেয়।',
    ],
    transliteration: [
      'Ondhokar joto gobhir-i hok na keno,',
      'bhorer alo thik-i poth khuje ney.',
    ],
    translation:
      'No matter how deep the darkness grows, morning light always finds its way through.',
    note: 'Ushar Gaan',
  },
  {
    id: 'bangla-hope-3',
    title: 'Ashar Prodip',
    language: 'Bangla',
    mood: 'Hope',
    lines: [
      'মনের ভেতর ছোট্ট একটা আলো জ্বালিয়ে রেখো,',
      'সেই আলোই একদিন বড় সূর্য হবে।',
    ],
    transliteration: [
      'Moner bhetor chotto ekta alo jaliye rekho,',
      'shei aloi ekdin boro shurjo hobe.',
    ],
    translation:
      'Keep a small flame lit inside your heart; one day, that very spark will become your sunrise.',
    note: 'Alor Chithi',
  },
  {
    id: 'bangla-hope-4',
    title: 'Cholo Agiye',
    language: 'Bangla',
    mood: 'Hope',
    lines: [
      'থেমে যেও না ক্লান্ত হয়ে,',
      'সামনের বাঁকেই হয়তো তোমার সুখ অপেক্ষা করছে।',
    ],
    transliteration: [
      'Theme jeo na klanto hoye,',
      'shamner bakei hoyto tomar shukh opekkha korche.',
    ],
    translation:
      'Do not stop just because you feel weary; around the very next bend, your joy may be waiting.',
    note: 'Pother Alo',
  },
  {
    id: 'bangla-hope-5',
    title: 'Megher Opare',
    language: 'Bangla',
    mood: 'Hope',
    lines: [
      'কালো মেঘ কখনো চিরস্থায়ী হয় না,',
      'বৃষ্টি থামলেই আকাশ আবার নীল হয়ে ওঠে।',
    ],
    transliteration: [
      'Kalo megh kokhono chirosthayi hoy na,',
      'brishti thamlei akash abar nil hoye othe.',
    ],
    translation:
      'Dark clouds never linger forever; the moment rain rests, the sky turns blue again.',
    note: 'Neel Akash',
  },
  {
    id: 'bangla-hope-6',
    title: 'Shopner Dana',
    language: 'Bangla',
    mood: 'Hope',
    lines: [
      'হাল ছেড়ো না কঠিন সময়ে,',
      'ঝড়ের পরেই গাছেরা আরও শক্ত হয়ে দাঁড়ায়।',
    ],
    transliteration: [
      'Hal chero na kothin shomoye,',
      'jhorer porei gachera aro shokto hoye daray.',
    ],
    translation:
      'Do not lose heart during hard seasons; after every storm, trees stand even more deeply rooted.',
    note: 'Shokti Notebook',
  },
  {
    id: 'bangla-hope-7',
    title: 'Dhorjyer Phol',
    language: 'Bangla',
    mood: 'Hope',
    lines: [
      'কিছু ভালো জিনিস দেরি করে আসে ঠিকই,',
      'কিন্তু এলে জীবনটা পুরোপুরি বদলে দেয়।',
    ],
    transliteration: [
      'Kichu bhalo jinish deri kore ashe thik-i,',
      'kintu ele jibonta puropuri bodle dey.',
    ],
    translation:
      'Some wonderful things arrive slowly, yet when they step in, they brighten everything.',
    note: 'Shubho Bhor',
  },
  {
    id: 'bangla-hope-8',
    title: 'Nijer Bishwash',
    language: 'Bangla',
    mood: 'Hope',
    lines: [
      'নিজের ওপর বিশ্বাস রেখো প্রতিদিন,',
      'তোমার ভেতরেই লুকিয়ে আছে আগামী দিনের জয়।',
    ],
    transliteration: [
      'Nijer opor bishwash rekho protidin,',
      'tomar bhetorei lukiye ache agami diner joy.',
    ],
    translation:
      'Hold steady faith in yourself each day; tomorrow’s triumph is already growing inside you.',
    note: 'Moner Alo',
  },
  {
    id: 'bangla-hope-9',
    title: 'Boshonto',
    language: 'Bangla',
    mood: 'Hope',
    lines: [
      'শীতের শেষে বসন্ত ঠিকই আসে,',
      'নতুন ফুলে ভরে ওঠে শূন্য বাগান।',
    ],
    transliteration: [
      'Shiter sheshe boshonto thik-i ashe,',
      'notun phule bhore othe shunno bagan.',
    ],
    translation:
      'When winter closes, spring always keeps its promise, filling the quiet garden with new blooms.',
    note: 'Phuler Pata',
  },
  {
    id: 'bangla-hope-10',
    title: 'Shundor Agami',
    language: 'Bangla',
    mood: 'Hope',
    lines: [
      'যে দিনগুলো কষ্টে কেটেছে তা কেবল প্রস্তুতি ছিল,',
      'সেরা অধ্যায়টা এখনো লেখা বাকি আছে।',
    ],
    transliteration: [
      'Je dingulo koshte keteche ta kebol prostuti chilo,',
      'shera odhyayta ekhono lekha baki ache.',
    ],
    translation:
      'The heavy days you walked through were only preparation; your finest chapter is yet to be written.',
    note: 'Agamir Chithi',
  },

  // ===================== HOPE — ENGLISH (10) =====================
  {
    id: 'english-hope-1',
    title: 'After the Rain',
    language: 'English',
    mood: 'Hope',
    lines: [
      'Carry your tenderness like a lantern;',
      'even small light reshapes an entire room.',
    ],
    note: 'Evening Verse',
  },
  {
    id: 'english-hope-2',
    title: 'Unbroken Roots',
    language: 'English',
    mood: 'Hope',
    lines: [
      'Even after the harshest frost,',
      'the earth still remembers how to bring back flowers.',
    ],
    note: 'Spring Margin',
  },
  {
    id: 'english-hope-3',
    title: 'Open Window',
    language: 'English',
    mood: 'Hope',
    lines: [
      'Something good is quietly making its way toward you,',
      'even on the mornings that feel ordinary.',
    ],
    note: 'Morning Grace',
  },
  {
    id: 'english-hope-4',
    title: 'Second Wind',
    language: 'English',
    mood: 'Hope',
    lines: [
      'You have already survived days you once thought impossible;',
      'trust yourself to meet tomorrow with the same quiet strength.',
    ],
    note: 'BookVerse Folio',
  },
  {
    id: 'english-hope-5',
    title: 'Dawn Promise',
    language: 'English',
    mood: 'Hope',
    lines: [
      'No night is tall enough to block the morning;',
      'light always arrives right on time.',
    ],
    note: 'First Light',
  },
  {
    id: 'english-hope-6',
    title: 'Small Lanterns',
    language: 'English',
    mood: 'Hope',
    lines: [
      'Hope does not have to be loud to be powerful;',
      'often it is simply deciding to try again tomorrow.',
    ],
    note: 'Quiet Courage',
  },
  {
    id: 'english-hope-7',
    title: 'Golden Hour',
    language: 'English',
    mood: 'Hope',
    lines: [
      'The storms you feared would undo you',
      'have only taught your wings how to read the wind.',
    ],
    note: 'Skyward',
  },
  {
    id: 'english-hope-8',
    title: 'Patient Bloom',
    language: 'English',
    mood: 'Hope',
    lines: [
      'Nothing planted in sincerity is ever wasted;',
      'even unseen seeds are quietly reaching toward sun.',
    ],
    note: 'Garden Notes',
  },
  {
    id: 'english-hope-9',
    title: 'Kind Tomorrow',
    language: 'English',
    mood: 'Hope',
    lines: [
      'Hold space for the joy that has not met you yet;',
      'there are gentler chapters waiting ahead.',
    ],
    note: 'Next Page',
  },
  {
    id: 'english-hope-10',
    title: 'Steady Flame',
    language: 'English',
    mood: 'Hope',
    lines: [
      'Keep walking with a gentle heart—',
      'every heavy winter eventually bows to spring.',
    ],
    note: 'Light Margins',
  },
];

export const LANGUAGE_META: LanguageMeta[] = [
  {
    language: 'Hinglish',
    nativeLabel: 'Hinglish',
    subtitle: 'Conversational Shayari',
    tradition: 'Expressive everyday couplets written in familiar Latin script.',
    specimen: 'Dil ki baatein',
  },
  {
    language: 'Bangla',
    nativeLabel: 'বাংলা',
    subtitle: 'Bangla Kobita & Reflections',
    tradition: 'Intimate verses of longing, light, and unhurried stillness.',
    specimen: 'আলোর কথা',
  },
  {
    language: 'English',
    nativeLabel: 'English',
    subtitle: 'Contemporary Prose-Poetry',
    tradition: 'Spare, modern lines written for quiet mornings and margins.',
    specimen: 'Grow gently',
  },
];
