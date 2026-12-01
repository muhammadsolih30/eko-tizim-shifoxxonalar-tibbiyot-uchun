export interface PlatformPart {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
}

export const ECOSYSTEM_PARTICIPANTS: string[] = [
  'Davlat shifoxonalari',
  'Xususiy shifoxonalar',
  'Klinikalar',
  'Poliklinikalar',
  'Diagnostika markazlari',
  'Laboratoriyalar',
  'Stomatologiya markazlari',
  'Reabilitatsiya markazlari',
  'Dorixonalar',
  'Dorixona tarmoqlari',
  'Shifokorlar',
  'Farmatsevtlar',
  'Tibbiyot xodimlari',
  'Bemorlar',
  'Tibbiy xizmat ko‘rsatuvchi boshqa tashkilotlar',
];

export const CORE_GOALS = {
  roleContext:
    '30 yillik tajribaga ega Senior Software Architect, Principal Backend Engineer, Full-Stack Developer, Product Manager, Business Analyst, Database Architect, DevOps Engineer va Healthcare Technology Consultant yondashuvi asosida loyihalashtirilgan.',
  scopeNote:
    'Bu oddiy klinika sayti, dorixona sayti yoki shifokorlar katalogi emas — O‘zbekiston va keyinchalik boshqa davlatlardagi tibbiyot tashkilotlarini yagona raqamli ekotizimga birlashtiradigan uzoq muddatli Healthcare Super Platforma.',
  patientGoal:
    'Har qanday inson o‘ziga kerakli tibbiy xizmatni bitta platformadan topishi, shifokor bilan bog‘lanishi, kasalxonani tanlashi, dorilar haqida ma’lumot olishi, dorixonadan buyurtma berishi, tibbiy xizmatga yozilishi va o‘zining tibbiy tarixini xavfsiz boshqarishi mumkin.',
  organizationGoal:
    'Har bir tashkilot esa platforma orqali o‘zining barcha ichki ishlarini — kadrlar, bo‘limlar, qabul, ombor, partiya, kassa, laboratoriya, moliya va hisobotlarini yagona tizimda boshqaradi.',
  realSystemMandate: 'Faqat chiroyli dizayn emas — haqiqiy ishlaydigan, xavfsiz va kengaytiriladigan tizim.',
};

export const WORKING_RULES: { num: string; rule: string }[] = [
  { num: '01', rule: 'Hech qanday modulni yuzaki loyihalama.' },
  { num: '02', rule: 'Har bir modulning biznes mantig‘ini tushuntir.' },
  { num: '03', rule: 'Har bir rolning huquq va cheklovlarini aniq belgilab chiq.' },
  { num: '04', rule: 'Har bir muhim operatsiya uchun workflow yarat.' },
  { num: '05', rule: 'Har bir ma’lumot qaysi tashkilotga tegishli ekanini belgilab chiq.' },
  { num: '06', rule: 'Har bir moliyaviy operatsiya uchun audit va tarix saqlansin.' },
  { num: '07', rule: 'Har bir buyurtma, to‘lov, qabul va ombor harakati statuslarga ega bo‘lsin.' },
  { num: '08', rule: 'Har bir status o‘zgarishi uchun ruxsat etilgan transitionlar belgilansin.' },
  { num: '09', rule: 'Ma’lumotlar bazasi professional va kengaytiriladigan bo‘lsin.' },
  { num: '10', rule: 'Bir xil ma’lumotni turli jadvallarda keraksiz takrorlama.' },
  { num: '11', rule: 'Xavfsizlikni faqat frontendda emas, backendda ham ta’minla.' },
  { num: '12', rule: 'Foydalanuvchi URL yoki API orqali boshqa tashkilot ma’lumotlarini ko‘ra olmasin.' },
  { num: '13', rule: 'Barcha xatoliklar tushunarli va standart formatda qaytarilsin.' },
  { num: '14', rule: 'Har bir muhim biznes jarayon uchun test yozilsin.' },
  { num: '15', rule: 'Kod production darajasiga yaqin, toza va maintainable bo‘lsin.' },
];

export const PLATFORM_PARTS: PlatformPart[] = [
  {
    id: 'public',
    code: 'A',
    title: 'Public Platform',
    subtitle: 'Oddiy foydalanuvchilar foydalanadigan asosiy sayt',
    description:
      'Bemorlar va fuqarolar uchun barcha tibbiy muassasalar, dorixonalar, shifokorlar, xizmatlar va dorilarning yagona ochiq portali.',
    features: [
      'Bosh sahifa',
      'Shifoxonalar katalogi',
      'Dorixonalar katalogi',
      'Shifokorlar katalogi',
      'Tibbiy xizmatlar katalogi',
      'Dori vositalari katalogi',
      'Xarita',
      'Qidiruv',
      'Online maslahat',
      'Qabulga yozilish',
      'Dori buyurtma qilish',
      'Foydalanuvchi kabineti',
    ],
  },
  {
    id: 'patient',
    code: 'B',
    title: 'Patient Dashboard',
    subtitle: 'Bemorning shaxsiy kabineti',
    description:
      'Bemor va uning oila a’zolarining barcha tibbiy tarixi, tahlillari, hujjatlari, to‘lovlari va buyurtmalarini xavfsiz boshqarish markazi.',
    features: [
      'Profil',
      'Tibbiy tarix',
      'Qabulga yozilishlar',
      'Dori buyurtmalari',
      'To‘lovlar',
      'Tahlillar',
      'Tibbiy hujjatlar',
      'Shifokorlar bilan suhbatlar',
      'Bildirishnomalar',
      'Oila a’zolari profillari',
      'Favqulodda kontaktlar',
    ],
  },
  {
    id: 'hospital',
    code: 'C',
    title: 'Hospital Management System',
    subtitle: 'Har bir shifoxona uchun alohida boshqaruv paneli',
    description:
      'Kasalxona va klinikalar ichki faoliyatini — filiallardan tortib yotoq joylari, operatsiyalar, laboratoriya va moliyagacha boshqaruvchi ERP.',
    features: [
      'Shifoxona profili',
      'Filiallar',
      'Bo‘limlar',
      'Shifokorlar',
      'Xodimlar',
      'Qabul jadvali',
      'Bemorlar',
      'Elektron tibbiy kartalar',
      'Laboratoriya',
      'Diagnostika',
      'Yotoq joylari',
      'Operatsiyalar',
      'Ombor',
      'Moliya',
      'Kassa',
      'Hisobotlar',
      'Analitika',
    ],
  },
  {
    id: 'pharmacy',
    code: 'D',
    title: 'Pharmacy Management System',
    subtitle: 'Har bir dorixona uchun alohida boshqaruv paneli',
    description:
      'Dorixonalar va tarmoqlar uchun partiya-yaroqlilik nazorati, retsept verifikatsiyasi, POS kassa, xaridlar va sof foyda hisobini yurituvchi ERP.',
    features: [
      'Dorixona profili',
      'Filiallar',
      'Dorilar katalogi',
      'Ombor',
      'Partiyalar',
      'Yaroqlilik muddati',
      'Narxlar',
      'Buyurtmalar',
      'Retseptlar',
      'Kassalar',
      'Kirim',
      'Chiqim',
      'Yetkazib beruvchilar',
      'Xaridlar',
      'Sotuvlar',
      'Qaytarishlar',
      'Moliyaviy hisobotlar',
    ],
  },
  {
    id: 'doctor',
    code: 'E',
    title: 'Doctor Dashboard',
    subtitle: 'Shifokorlar uchun alohida kabinet',
    description:
      'Bir nechta tashkilotda ishlovchi shifokorlar uchun qabul jadvali, konsultatsiya, EMK, tashxis, retsept va daromadlar boshqaruv kabineti.',
    features: [
      'Profil',
      'Mutaxassislik',
      'Ish joylari',
      'Ish jadvali',
      'Qabulga yozilgan bemorlar',
      'Bemorlarning tibbiy tarixi',
      'Konsultatsiyalar',
      'Tashxislar',
      'Davolash rejalari',
      'Retseptlar',
      'Tahlil natijalari',
      'Tibbiy hujjatlar',
      'Online konsultatsiya',
      'Daromadlar',
    ],
  },
  {
    id: 'superadmin',
    code: 'F',
    title: 'Platform Super Admin',
    subtitle: 'Platformaning barcha tizimini boshqaradigan markaziy admin panel',
    description:
      'Tashkilotlarni litsenziya asosida tasdiqlash, tarif va komissiyalar, shikoyatlar, break-glass audit va global xavfsizlik nazorati.',
    features: [
      'Tashkilotlarni boshqarish',
      'Shifoxonalarni tasdiqlash',
      'Dorixonalarni tasdiqlash',
      'Shifokorlarni tekshirish',
      'Foydalanuvchilarni boshqarish',
      'Tariflar',
      'Komissiyalar',
      'Platforma daromadi',
      'To‘lovlar',
      'Shikoyatlar',
      'Audit',
      'Tizim sozlamalari',
      'Xavfsizlik',
      'Analitika',
    ],
  },
];

export const MULTI_TENANCY_DATA = {
  title: 'Organization Multi-Tenancy Arxitekturasi',
  summary:
    'Platformada ko‘plab mustaqil shifoxonalar va dorixonalar ishlaydi. Har bir tashkilot alohida tenant sifatida boshqariladi va qat’iy ma’lumot izolyatsiyasiga ega.',
  organizationTypes: ['Organization', 'Hospital', 'Clinic', 'Pharmacy', 'Laboratory', 'Diagnostic Center'],
  isolatedResources: [
    'organization_id',
    'filiallar',
    'xodimlar',
    'rollar',
    'xizmatlar',
    'moliyaviy hisoblar',
    'omborlar',
    'buyurtmalar',
    'audit loglar',
  ],
  enforcementRules: [
    'Har bir backend query majburiy ravishda organization_id / tenant chegarasini tekshiradi.',
    'Frontendda tashkilot ID ni almashtirish orqali boshqa tashkilot ma’lumotlariga kirish mutlaqo mumkin emas (API darajasida rad etiladi).',
    'Tashkilotlar o‘rtasidagi ma’lumot almashinuvi (masalan, bemor roziligi bilan EMK yoki elektron retsept) faqat ruxsat berilgan API va qat’iy workflow orqali amalga oshadi.',
  ],
};
