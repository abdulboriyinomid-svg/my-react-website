export const categoriesData = [
  {
    id: 'transport',
    slug: 'transport',
    title: 'Transport va yo‘l harakati qoidalari',
    titleRu: 'Транспорт и правила дорожного движения',
    titleEn: 'Transport & Traffic Rules',
    icon: 'Car',
    color: '#0066cc',
    shortDesc:
      'Yo‘l harakati qoidalari (YHQ), tezlik cheklovlari, haydovchilik guvohnomasi, jamoat transporti va jarimalar haqida ma’lumotlar.',
    highlights: [
      'Aholi punktlarida ruxsat etilgan maksimal tezlik — 60 km/soat (VMQ-172 asosida belgilangan ayrim hududlarda 70 km/soat yoki maktab oldida 30 km/soat).',
      'Haydovchilik guvohnomasini almashtirish va texnik ko‘rik muddatlari My.gov.uz orqali tekshiriladi.',
      'Toshkent metrosi va avtobuslarida ATTO yagona transport kartasi hamda QR-chiptalar amal qiladi.',
      'Ma’muriy jarimalarni 15 kun ichida to‘laganda 50% (yoki 30 kun ichida 30%) chegirma tartibi qonunchilikda nazarda tutilgan.',
    ],
    officialLinks: [
      { label: 'Yo‘l harakati qoidalari (Lex.uz)', url: 'https://lex.uz/docs/-5960012' },
      { label: 'Transport vazirligi (mintrans.uz)', url: 'https://mintrans.uz' },
    ],
    tips: [
      'Safar oldidan DYHXX jarimalarini My.gov.uz orqali tekshiring.',
      'Majburiy avtosug‘urta (OSAGO) polisini elektron shaklda olib yurish kifoya.',
    ],
    isDemoGuide: true,
  },
  {
    id: 'education',
    slug: 'education',
    title: 'Ta’lim va universitetlar',
    titleRu: 'Образование и университеты',
    titleEn: 'Education & Universities',
    icon: 'GraduationCap',
    color: '#0284c7',
    shortDesc:
      'Maktab, kollej, oliy ta’lim muassasalariga qabul, davlat grantlari, stipendiyalar va xalqaro sertifikatlar haqida qo‘llanma.',
    highlights: [
      '“Ta’lim to‘g‘risida”gi O‘RQ-637-son Qonun maktabgacha, umumiy o‘rta, professional va oliy ta’lim tizimini tartibga soladi.',
      'OTMlarga hujjat topshirish har yili my.uzbmb.uz (Bilim va malakalarni baholash agentligi) portali orqali onlayn amalga oshiriladi.',
      'Xalqaro til sertifikatlari (IELTS, TOEFL, CEFR) bo‘yicha imtihon xarajatlarini qoplash uchun davlat kompensatsiya dasturlari mavjud.',
      'Talabalar uchun ta’lim krediti imtiyozli shartlarda tijorat banklari orqali ajratiladi.',
    ],
    officialLinks: [
      { label: 'Ta’lim to‘g‘risidagi Qonun (Lex.uz)', url: 'https://lex.uz/docs/-5013007' },
      { label: 'Oliy ta’lim vazirligi (edu.uz)', url: 'https://edu.uz' },
    ],
    tips: [
      'Diplom nostrifikatsiyasi va dublikat olish xizmatlari My.gov.uz da mavjud.',
      'Maktabga 1-sinfga qabul my.maktab.uz platformasi orqali elektron olib boriladi.',
    ],
    isDemoGuide: true,
  },
  {
    id: 'healthcare',
    slug: 'healthcare',
    title: 'Sog‘liqni saqlash va shifoxonalar',
    titleRu: 'Здравоохранение и больницы',
    titleEn: 'Healthcare & Hospitals',
    icon: 'HeartPulse',
    color: '#0ea5e9',
    shortDesc:
      'Oilaviy poliklinikalar, tez tibbiy yordam (103), davlat tibbiy sug‘urtasi, elektron retsept va order tizimi haqida.',
    highlights: [
      'Shoshilinch tibbiy yordam xizmati — 103 (butun O‘zbekiston bo‘ylab bepul va 24/7).',
      'Har bir fuqaro yashash manzili bo‘yicha oilaviy poliklinikada bepul birlamchi tibbiy ko‘rikdan o‘tish huquqiga ega.',
      'Imtiyozli toifadagi bemorlarga davlat hisobidan davolanish uchun elektron order (yo‘llanma) beriladi.',
      'Dori vositalarining maksimal chakana narxlarini tekshirish tizimlari joriy etilgan.',
    ],
    officialLinks: [
      { label: 'Sog‘liqni saqlash vazirligi (ssv.uz)', url: 'https://ssv.uz' },
      { label: 'Konstitutsiya: Tibbiy xizmat huquqi', url: 'https://lex.uz/docs/-6445145' },
    ],
    tips: [
      'Tibbiyot muassasasiga biriktirilganlikni My.gov.uz orqali tekshirish mumkin.',
      'Shoshilinch holatlarda 103 raqamiga qo‘ng‘iroq qiling.',
    ],
    isDemoGuide: true,
  },
  {
    id: 'jobs',
    slug: 'jobs',
    title: 'Ish va vakansiyalar',
    titleRu: 'Работа и вакансии',
    titleEn: 'Jobs & Vacancies',
    icon: 'Briefcase',
    color: '#0077b6',
    shortDesc:
      'Mehnat kodeksi kafolatlari, rasmiy vakansiyalar portali (ish.mehnat.uz), elektron mehnat daftarchasi va ishsizlik nafaqasi.',
    highlights: [
      'Yangi tahrirdagi Mehnat kodeksi (O‘RQ-798) ish vaqti, ta’til, mehnat shartnomasi va xodim huquqlarini himoya qiladi.',
      'Davlat va xususiy sektor vakansiyalari ish.mehnat.uz hamda vacancy.argos.uz portallarida e’lon qilinadi.',
      'Yagona milliy mehnat tizimi (my.mehnat.uz) orqali elektron mehnat daftarchasidan ko‘chirma olish mumkin.',
      'Aholi bandligiga ko‘maklashish markazlari kasb-hunarga bepul o‘qitish va subsidiya dasturlarini taklif etadi.',
    ],
    officialLinks: [
      { label: 'Mehnat kodeksi (Lex.uz)', url: 'https://lex.uz/docs/-6257288' },
      { label: 'Bandlik vazirligi (mehnat.uz)', url: 'https://mehnat.uz' },
    ],
    tips: [
      'Ishga kirishda albatta yozma mehnat shartnomasi tuzilishini talab qiling.',
      'Mehnat huquqlaringiz buzilganda 1176 ishonch raqamiga murojaat qiling.',
    ],
    isDemoGuide: true,
  },
  {
    id: 'business',
    slug: 'business',
    title: 'Biznes va tadbirkorlik',
    titleRu: 'Бизнес и предпринимательство',
    titleEn: 'Business & Entrepreneurship',
    icon: 'Store',
    color: '#0369a1',
    shortDesc:
      'YaTT va MChJ ochish, o‘zini o‘zi band qilish, litsenziyalar, elektron hisob-fakturalar va tadbirkorlar huquqlarini himoya qilish.',
    highlights: [
      'Tadbirkorlik subyektini (YaTT, MChJ) ro‘yxatdan o‘tkazish fo.birdarcha.uz orqali 30 daqiqada amalga oshiriladi.',
      'O‘zini o‘zi band qilgan shaxslar Soliq ilovasi orqali bepul ro‘yxatdan o‘tib, mehnat stajiga ega bo‘lishlari mumkin.',
      'Litsenziya va ruxsatnomalar "Litsenziya" axborot tizimi (license.gov.uz) orqali rasmiylashtiriladi.',
      'Biznes-ombudsman (1100) tadbirkorlarning qonuniy manfaatlarini himoya qiladi.',
    ],
    officialLinks: [
      { label: 'Tadbirkorlikni ro‘yxatdan o‘tkazish (fo.birdarcha.uz)', url: 'https://fo.birdarcha.uz' },
      { label: 'Soliq qo‘mitasi (soliq.uz)', url: 'https://soliq.uz' },
    ],
    tips: [
      'Kichik biznes uchun soddalashtirilgan aylanma soliq rejimini o‘rganib chiqing.',
      'Shartnomalarni ERI (elektron raqamli imzo) bilan tasdiqlang.',
    ],
    isDemoGuide: true,
  },
  {
    id: 'taxes',
    slug: 'taxes',
    title: 'Soliqlar va to‘lovlar',
    titleRu: 'Налоги и платежи',
    titleEn: 'Taxes & Payments',
    icon: 'Receipt',
    color: '#1d4ed8',
    shortDesc:
      'Soliq kodeksi, JShODS, mol-mulk va yer solig‘i, keshbek (Soliq ilovasi), STIR va shaxsiy soliq qarzdorligini tekshirish.',
    highlights: [
      'O‘zbekiston Respublikasi Soliq kodeksi (O‘RQ-599) barcha soliq turlari, stavkalar va imtiyozlarni belgilaydi.',
      'Jismoniy shaxslar my3.soliq.uz yoki Soliq mobil ilovasi orqali mol-mulk va yer solig‘ini to‘lashlari mumkin.',
      'Xarid cheklarini skanerlash orqali 1% keshbek qaytarish tizimi amal qiladi.',
      'Ipoteka va ta’lim kontrakt to‘lovlari bo‘yicha daromad solig‘i imtiyozlari (qaytarish) mavjud.',
    ],
    officialLinks: [
      { label: 'Soliq kodeksi (Lex.uz)', url: 'https://lex.uz/docs/-4674902' },
      { label: 'Soliq portali (my.soliq.uz)', url: 'https://my.soliq.uz' },
    ],
    tips: [
      'Soliq qarzdorligini oyiga bir marta Soliq ilovasidan tekshirib turing.',
      'Ta’lim kontrakti uchun to‘langan mablag‘dan 12% soliq keshbeki olish imkoniyatini tekshiring.',
    ],
    isDemoGuide: true,
  },
  {
    id: 'housing',
    slug: 'housing',
    title: 'Uy-joy va ko‘chmas mulk',
    titleRu: 'Жильё и недвижимость',
    titleEn: 'Housing & Real Estate',
    icon: 'Home',
    color: '#0055a5',
    shortDesc:
      'Uy-joy kodeksi, ipoteka kreditlari va subsidiyalar, ijara shartnomalarini ro‘yxatga olish (ijara.soliq.uz) hamda kommunal xizmatlar.',
    highlights: [
      'Uy-joy kodeksi turar joy mulkdorlari va ijarachilarning huquq hamda majburiyatlarini tartibga soladi.',
      'Uy-joy ijarasi shartnomalari majburiy ravishda ijara.soliq.uz tizimida elektron hisobga qo‘yiladi.',
      'Subsidiyaga ariza topshirish My.gov.uz orqali belgilangan ijtimoiy mezonlar asosida amalga oshiriladi.',
      'Elektr, gaz, issiq va sovuq suv hisoblagichlari ko‘rsatkichlari shaxsiy kabinetlarda aks etadi.',
    ],
    officialLinks: [
      { label: 'Uy-joy kodeksi (Lex.uz)', url: 'https://lex.uz/docs/106323' },
      { label: 'Ijara hisobi (ijara.soliq.uz)', url: 'https://ijara.soliq.uz' },
    ],
    tips: [
      'Uy sotib olishdan oldin kadastr raqami orqali taqiq (arest) yo‘qligini tekshiring.',
      'Talabalar ijara to‘lovining bir qismini davlat tomonidan qoplab berish dasturidan foydalanishi mumkin.',
    ],
    isDemoGuide: true,
  },
  {
    id: 'ecology',
    slug: 'ecology',
    title: 'Ekologiya va atrof-muhit',
    titleRu: 'Экология и окружающая среда',
    titleEn: 'Ecology & Environment',
    icon: 'Leaf',
    color: '#1eb53a',
    shortDesc:
      '“Yashil makon” tashabbusi, chiqindilarni saralash, daraxtlarni muhofaza qilish va ekologik nazorat murojaatlari.',
    highlights: [
      'Konstitutsiyaga ko‘ra har kim qulay atrof-muhitga, uning holati to‘g‘risidagi ishonchli axborotga ega bo‘lish huquqiga ega.',
      'Davlat o‘rmon fondiga kirmaydigan daraxt va butalarni kesishga moratoriy amal qiladi.',
      'Ekologik huquqbuzarliklar haqida 1157 ishonch telefoni yoki maxsus botlar orqali xabar berish mumkin.',
      'Shaharlarda havo sifati indeksi (AQI) va yashil hududlar monitoringi olib boriladi.',
    ],
    officialLinks: [
      { label: 'Ekologiya vazirligi (eco.gov.uz)', url: 'https://eco.gov.uz' },
      { label: 'Konstitutsiya — Ekologik huquqlar', url: 'https://lex.uz/docs/-6445145' },
    ],
    tips: [
      'Chiqindilarni alohida yig‘ish va plastikni qayta ishlash punktlariga topshirishga odatlaning.',
      'Noqonuniy daraxt kesilishiga guvoh bo‘lsangiz darhol Ekologiya inspeksiyasiga xabar bering.',
    ],
    isDemoGuide: true,
  },
  {
    id: 'tourism',
    slug: 'tourism',
    title: 'O‘zbekistonda turizm',
    titleRu: 'Туризм в Узбекистане',
    titleEn: 'Tourism in Uzbekistan',
    icon: 'Compass',
    color: '#0891b2',
    shortDesc:
      'Samarqand, Buxoro, Xiva va Toshkentning tarixiy obidalari, E-Visa, mehmonxonalar va sayyohlar xavfsizligi.',
    highlights: [
      'Samarqand (Registon), Buxoro, Xiva (Ichan-Qal’a) va Shahrisabz YUNESKO Jahon merosi ro‘yxatiga kiritilgan.',
      '90 dan ortiq davlat fuqarolari uchun vizasiz rejim va e-visa.gov.uz orqali elektron viza tizimi mavjud.',
      '“Afrosiyob” tezyurar poyezdlari Toshkent — Samarqand — Buxoro — Qarshi yo‘nalishlarida qatnaydi.',
      'Sayyohlar uchun xavfsiz turizm politsiyasi (1173) faoliyat yuritadi.',
    ],
    image: '/images/samarkand-registan.jpg',
    officialLinks: [
      { label: 'Uzbekistan Travel (uzbekistan.travel)', url: 'https://uzbekistan.travel' },
      { label: 'Elektron viza portali (e-visa.gov.uz)', url: 'https://e-visa.gov.uz' },
    ],
    tips: [
      'Afrosiyob poyezd chiptalarini eticket.railway.uz saytidan 45 kun oldin band qiling.',
      'Sayyohlar ro‘yxatdan o‘tish (registratsiya) talonini mehmonxonadan olib qo‘yishlari lozim.',
    ],
    isDemoGuide: true,
  },
  {
    id: 'family',
    slug: 'family',
    title: 'Oila va bolalar',
    titleRu: 'Семья и дети',
    titleEn: 'Family & Children',
    icon: 'Users',
    color: '#2563eb',
    shortDesc:
      'Oila kodeksi, bolalar bog‘chasiga navbat, aliment masalalari, onalik va bolalikni muhofaza qilish hamda yoshlar dasturlari.',
    highlights: [
      'Oila kodeksi nikoh, er-xotinning mulkiy huquqlari, ota-ona va farzandlar majburiyatlarini belgilaydi.',
      'Davlat maktabgacha ta’lim tashkilotlariga (bog‘chalarga) navbatga qo‘yish My.gov.uz orqali bepul amalga oshiriladi.',
      'Bola huquqlarini himoya qilish va ijtimoiy qo‘llab-quvvatlash davlat kafolati ostida.',
      'Xotin-qizlarni qo‘llab-quvvatlash va tazyiqdan himoya qilish bo‘yicha 1146 ishonch telefoni ishlaydi.',
    ],
    officialLinks: [
      { label: 'Oila kodeksi (Lex.uz)', url: 'https://lex.uz/docs/105670' },
      { label: 'Bolalar bog‘chasiga navbat (My.gov.uz)', url: 'https://my.gov.uz' },
    ],
    tips: [
      'Yangi tug‘ilgan chaqaloq uchun barcha xizmatlarni bir martalik kompozit ariza bilan rasmiylashtiring.',
      'Oilaviy nizolarda bepul huquqiy maslahat uchun "Madad" NNTga murojaat qilish mumkin.',
    ],
    isDemoGuide: true,
  },
  {
    id: 'citizens-rights',
    slug: 'citizens-rights',
    title: 'Fuqarolar huquqlari',
    titleRu: 'Права граждан',
    titleEn: 'Citizens’ Rights',
    icon: 'Scale',
    color: '#023e8a',
    shortDesc:
      'Konstitutsiyaviy huquq va erkinliklar, shaxsiy daxlsizlik, murojaat qilish huquqi, iste’molchilar huquqlari va bepul yuridik yordam.',
    highlights: [
      '2023-yilgi yangi tahrirdagi Konstitutsiya inson sha’ni va qadr-qimmatini oliy qadriyat sifatida mustahkamlaydi.',
      'Har bir shaxs davlat organlarining noqonuniy qarorlari ustidan sudga shikoyat qilish huquqiga ega.',
      'Aybsizlik prezumpsiyasi va "Miranda qoidasi" (ushlangan shaxsga huquqlarini tushuntirish) konstitutsiyaviy darajada kafolatlangan.',
      'Iste’molchilar huquqlari buzilganda 1159 yoki Raqobat qo‘mitasiga murojaat qilish mumkin.',
    ],
    officialLinks: [
      { label: 'O‘zbekiston Konstitutsiyasi (Lex.uz)', url: 'https://lex.uz/docs/-6445145' },
      { label: 'Ombudsman (ombudsman.uz)', url: 'https://ombudsman.uz' },
    ],
    tips: [
      'Bepul birlamchi huquqiy maslahat uchun advice.uz portalidan foydalaning.',
      'Murojaatlaringizni yozma yoki elektron shaklda ro‘yxatdan o‘tkazib saqlab qo‘ying.',
    ],
    isDemoGuide: true,
  },
];
