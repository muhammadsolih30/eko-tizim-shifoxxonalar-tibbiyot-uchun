import { useMemo, useState } from 'react';
import { Search, ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';

interface SectionIndexEntry {
  num: string;
  title: string;
  targetId: string;
  keywords: string;
}

const ALL_37_SECTIONS: SectionIndexEntry[] = [
  { num: '01', title: 'Sening Vazifang va 15 ta Ekotizim Ishtirokchisi', targetId: '#ekotizim', keywords: 'davlat xususiy shifoxona klinika poliklinika diagnostika laboratoriya stomatologiya reabilitatsiya dorixona shifokor farmatsevt bemor' },
  { num: '02', title: '15 ta Qat’iy Ishlash Qoidasi', targetId: '#ekotizim', keywords: 'biznes mantiq rol workflow tashkilot audit status transition test xavfsizlik production' },
  { num: '03', title: 'Platformaning Umumiy Arxitekturasi (A–F)', targetId: '#ekotizim', keywords: 'public platform patient dashboard hospital management pharmacy doctor super admin' },
  { num: '04', title: '17 ta Foydalanuvchi Roli va RBAC/ABAC Huquqlari', targetId: '#rollar', keywords: 'super admin break-glass moderator owner branch manager receptionist doctor nurse laboratory accountant pharmacist cashier warehouse courier patient' },
  { num: '05', title: 'Organization Multi-Tenancy Izolyatsiyasi', targetId: '#ekotizim', keywords: 'tenant organization_id hospital clinic pharmacy laboratory diagnostic center query izolyatsiya' },
  { num: '06', title: 'Shifoxona Moduli (6.1–6.11)', targetId: '#klinika-dorixona', keywords: 'filiallar bolimlar kardiologiya xizmatlar shifokorlar qabulga yozilish navbat yotoq joylari available occupied yotqizish ombor moliya kassa' },
  { num: '07', title: 'Dorixona Moduli: ERP, POS, Partiya va Sof Foyda (7.1–7.9)', targetId: '#klinika-dorixona', keywords: 'dorixona katalog ombor partiya yaroqlilik InventoryBatch StockMovement StockReservation xarid sotuv pos buyurtmalar retseptli dori kirim chiqim gross net profit' },
  { num: '08', title: 'Dori Ma’lumotlari va Tibbiy Ensiklopediya', targetId: '#klinika-dorixona', keywords: 'faol modda dori shakli doza qarshi korsatma nojoya tasir analoglar manba url versiya ai cheklov' },
  { num: '09', title: 'Xarita va Geolocation', targetId: '#klinik-va-moliya', keywords: 'xarita koordinata eng yaqin masofa narx reyting filiallar maxfiylik' },
  { num: '10', title: 'Online Shifokor Maslahati (Telemeditsina)', targetId: '#klinik-va-moliya', keywords: 'matnli chat audio video qongiroq konsultatsiya rozilik yozib olish daromad payout' },
  { num: '11', title: 'Laboratoriya va Diagnostika', targetId: '#klinik-va-moliya', keywords: 'tahlil namuna uyga borib namuna olish uzi mrt kt rentgen ekg reference range' },
  { num: '12', title: 'Elektron Tibbiy Karta (EMK)', targetId: '#klinik-va-moliya', keywords: 'allergiya surunkali kasallik tashxis retsept davolash rejasi operatsiya hayotiy korsatkich versiyalash' },
  { num: '13', title: 'Tez Yordam va Favqulodda Holatlar', targetId: '#klinik-va-moliya', keywords: 'tez yordam 103 favqulodda kontakt allergiya ogohlantirish yolgon chaqiruv' },
  { num: '14', title: 'To‘lov va Moliyaviy Tizim', targetId: '#klinik-va-moliya', keywords: 'naqd karta online sugurta idempotency webhook reconciliation refund pending paid' },
  { num: '15', title: 'Platformaning Daromad Modeli (8 ta Manba)', targetId: '#klinik-va-moliya', keywords: 'obuna komissiya premium korporativ tarif limitlar trial' },
  { num: '16', title: 'Bildirishnomalar Tizimi (5 Kanal, 16 Tur)', targetId: '#klinik-va-moliya', keywords: 'in-app email sms telegram push notification queue retry litsenziya muddati' },
  { num: '17', title: 'Sharhlar va Reyting', targetId: '#klinik-va-moliya', keywords: 'sharh reyting moderatsiya soxta sharh shikoyat' },
  { num: '18', title: 'Global Qidiruv Tizimi', targetId: '#klinik-va-moliya', keywords: 'ozbekcha ruscha inglizcha imlo xatolari fuzzy search' },
  { num: '19', title: 'Analitika va Dashboard (Materialized Views)', targetId: '#klinik-va-moliya', keywords: 'platforma shifoxona dorixona analitika no-show materialized views aggregation' },
  { num: '20', title: 'Audit va Logging (19 ta Amal, 11 ta Maydon)', targetId: '#texnik-arxitektura', keywords: 'audit log actor action ip device before after reason immutable' },
  { num: '21', title: 'Xavfsizlik (23 ta Himoya Mexanizmi)', targetId: '#texnik-arxitektura', keywords: 'jwt refresh token rotation mfa rate limiting brute-force sql injection xss csrf malware encryption' },
  { num: '22', title: 'Ma’lumotlar Bazasi (52 ta Asosiy Entity)', targetId: '#texnik-arxitektura', keywords: 'user organization hospital pharmacy inventorybatch stockmovement payment auditlog migration soft hard delete' },
  { num: '23', title: 'Backend Arxitekturasi (Modular Monolith, 21 Modul)', targetId: '#texnik-arxitektura', keywords: 'modular monolith mikroservis controller service repository dto validation' },
  { num: '24', title: 'API Design (REST /api/v1 & OpenAPI/Swagger)', targetId: '#texnik-arxitektura', keywords: 'rest api versioning pagination filtering sorting swagger openapi 18 endpoint' },
  { num: '25', title: 'Frontend (6 Interfeys va 15 Design Principle)', targetId: '#texnik-arxitektura', keywords: 'public patient doctor hospital pharmacy admin skeleton empty error toast' },
  { num: '26', title: 'File Storage (Private Storage & Signed URL)', targetId: '#texnik-arxitektura', keywords: 'object storage signed url virus scanning sertifikat litsenziya tibbiy hujjat' },
  { num: '27', title: 'Testing (Unit, Integration, E2E, Security)', targetId: '#texnik-arxitektura', keywords: 'unit integration e2e shifoxona dorixona security test race condition idor' },
  { num: '28', title: 'DevOps va Deployment (PostgreSQL + Redis)', targetId: '#texnik-arxitektura', keywords: 'docker ci cd postgresql sqlite taqiq redis cache queue locks ssl backup' },
  { num: '29', title: 'O‘zbekiston Huquqiy va Tibbiy Talablari', targetId: '#texnik-arxitektura', keywords: 'tibbiy sir shaxsiy malumot lokalizatsiya policy layer qonunchilik' },
  { num: '30', title: 'AI Moduli va Klinik Chegaralar', targetId: '#texnik-arxitektura', keywords: 'ai yordamchi manba ishonchlilik tashxis qoymaslik retsept tasdiqlamaslik' },
  { num: '31', title: 'Qo‘shimcha Modullar (5 ta Yo‘nalish)', targetId: '#texnik-arxitektura', keywords: 'sugurta claim corporate healthcare home healthcare tibbiy uskunalar support center sla' },
  { num: '32', title: 'Ma’lumotlar va Statuslar Uchun Qat’iy Qoidalar', targetId: '#texnik-arxitektura', keywords: 'lifecycle state machine transition backend rad etish' },
  { num: '33', title: 'Performance va Scalability', targetId: '#texnik-arxitektura', keywords: 'indexing query optimization cdn horizontal scaling millionlab' },
  { num: '34', title: 'Ishlab Chiqish Bosqichlari (Phase 1–5)', targetId: '#yol-xaritasi', keywords: 'phase 1 foundation phase 2 hospital mvp phase 3 pharmacy mvp phase 4 medical phase 5 advanced' },
  { num: '35', title: 'AI Dasturchi Ish Tartibi va 10 ta Arxitektura Natijasi', targetId: '#yol-xaritasi', keywords: 'er diagram permission matrix api structure folder structure roadmap mvp scope' },
  { num: '36', title: 'Kod Yozish Talablari va Texnologiya Solishtiruvi', targetId: '#yol-xaritasi', keywords: 'typescript strict typing dto migration readme solishtirish' },
  { num: '37', title: 'Yakuniy Talab va Sifat Majburiyati', targetId: '#yol-xaritasi', keywords: 'kengaytiriladigan xavfsiz real biznes jarayon test tushuntirish' },
];

export function BlueprintSearchBar() {
  const [query, setQuery] = useState('');
  const [showIndex, setShowIndex] = useState(false);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_37_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.keywords.toLowerCase().includes(q) ||
        s.num.includes(q)
    );
  }, [query]);

  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="37 bo‘lim bo‘yicha qidirish (masalan: break-glass, InventoryBatch, 103, retsept...)"
              aria-label="37 bo‘lim bo‘yicha qidirish"
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowIndex((v) => !v)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Barcha 37 Bo‘lim Mundarijasi</span>
            {showIndex ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Search Results */}
        {query.trim().length > 0 && (
          <div className="mt-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-2 text-xs text-slate-500">
              <span>Qidiruv natijalari: {matches.length} ta bo‘lim topildi</span>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-teal-800 hover:underline cursor-pointer"
              >
                Tozalash
              </button>
            </div>
            {matches.length === 0 ? (
              <p className="text-sm text-slate-600">
                Mos bo‘lim topilmadi. Boshqa kalit so‘z kiriting (masalan: shifoxona, ombor, moliya, postgresql).
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {matches.map((m) => (
                  <a
                    key={m.num}
                    href={m.targetId}
                    onClick={() => setQuery('')}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200 hover:border-teal-700 text-xs text-slate-800 transition-colors"
                  >
                    <span className="truncate">
                      <span className="font-mono text-teal-800 font-semibold mr-2">{m.num}.</span>
                      {m.title}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Collapsible 37-Section Full Index */}
        {showIndex && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {ALL_37_SECTIONS.map((s) => (
                <a
                  key={s.num}
                  href={s.targetId}
                  onClick={() => setShowIndex(false)}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs text-slate-800 transition-colors"
                >
                  <span className="truncate">
                    <span className="font-mono text-teal-800 font-semibold mr-2 tabular-nums">
                      {s.num}.
                    </span>
                    {s.title}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
