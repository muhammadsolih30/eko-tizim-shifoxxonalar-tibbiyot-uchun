import { useState } from 'react';
import { Microscope } from 'lucide-react';
import {
  CLINICAL_MODULES,
  PLATFORM_COMMERCIAL_AND_DISCOVERY,
} from '../data/clinicalServicesAndPlatform';
import { SectionHeader } from './SectionHeader';

type ClinicalTabKey = 'map' | 'telemedicine' | 'lab' | 'emr' | 'emergency';
type CommercialTabKey = 'payments' | 'revenue' | 'notifications' | 'reviews' | 'search' | 'analytics';

export function ClinicalAndPlatformSection() {
  const [clinicalTab, setClinicalTab] = useState<ClinicalTabKey>('map');
  const [commercialTab, setCommercialTab] = useState<CommercialTabKey>('payments');
  const [labImgErr, setLabImgErr] = useState(false);

  return (
    <section id="klinik-va-moliya" className="py-16 lg:py-24 border-t border-slate-200 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          index="04"
          eyebrow="Bo‘limlar 9 dan 19 gacha"
          title="Xarita, Telemeditsina, Laboratoriya, EMK, To‘lov va Analitika"
          description="Bemor yo‘lining barcha klinik xizmatlari (9–13) hamda platformaning moliyaviy, monetizatsiya, bildirishnoma, qidiruv va analitik dvigatellari (14–19)."
        />

        {/* Part A: Clinical Services (Sections 9 - 13) */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[240px]">
              {!labImgErr ? (
                <img
                  src="/src/assets/images/telemedicine_lab_diagnostics_1796117133182.jpg"
                  alt="Zamonaviy kliniko-diagnostika laboratoriyasi va telemeditsina ish stoli"
                  referrerPolicy="no-referrer"
                  onError={() => setLabImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-slate-200">
                  <Microscope className="w-10 h-10 text-teal-800 mb-3" />
                  <div className="font-semibold text-slate-900">Klinik Xizmatlar va EMK</div>
                  <div className="text-xs text-slate-600 mt-1">Xarita · Telemeditsina · Lab · Tez yordam</div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-slate-200 bg-white flex flex-col justify-between">
              <div>
                <div className="text-xs font-medium text-teal-800 mb-2">
                  Bo‘limlar 9–13 · Klinik va Shoshilinch Ekotizim
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  Geolokatsiyadan Versiyalangan Elektron Tibbiy Kartagacha
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Foydalanuvchi xarita orqali eng yaqin shifoxona, dorixona yoki laboratoriyani topadi, matn/audio/video konsultatsiya oladi, uyda yoki klinikada tahlil topshiradi va barcha tarixi o‘chirib bo‘lmaydigan, versiyalangan Elektron Tibbiy Kartada (EMK) saqlanadi.
                </p>
              </div>
              <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg w-fit">
                {(
                  [
                    { key: 'map', label: '9. Xarita' },
                    { key: 'telemedicine', label: '10. Online Maslahat' },
                    { key: 'lab', label: '11. Lab & Diagnostika' },
                    { key: 'emr', label: '12. EMK' },
                    { key: 'emergency', label: '13. Tez Yordam' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setClinicalTab(t.key)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      clinicalTab === t.key
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
            {clinicalTab === 'map' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    9. Xaritada ko‘rsatiladi ({CLINICAL_MODULES.mapAndGeo.entities.length})
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {CLINICAL_MODULES.mapAndGeo.entities.map((item) => (
                      <li key={item} className="py-1 border-b border-slate-100">{item}</li>
                    ))}
                  </ul>
                  <div className="mt-4 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
                    <div className="font-semibold text-slate-900">9.3. Geolocation xavfsizligi</div>
                    {CLINICAL_MODULES.mapAndGeo.privacyRules.map((r) => (
                      <p key={r}>{r}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    9.1. Xarita funksiyalari ({CLINICAL_MODULES.mapAndGeo.functions.length})
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {CLINICAL_MODULES.mapAndGeo.functions.map((item) => (
                      <li key={item} className="py-1 border-b border-slate-100">{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    9.2. Xarita kartasi maydonlari ({CLINICAL_MODULES.mapAndGeo.cardFields.length})
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {CLINICAL_MODULES.mapAndGeo.cardFields.map((item) => (
                      <li key={item} className="py-1 border-b border-slate-100">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {clinicalTab === 'telemedicine' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    10.1. Konsultatsiya Workflow (11 qadam)
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {CLINICAL_MODULES.telemedicine.workflow.map((step) => (
                      <li key={step} className="py-1 border-b border-slate-100">{step}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    10.2. Xavfsizlik va Aloqa Turlari
                  </h4>
                  <div className="text-xs font-medium text-teal-800 mb-2">
                    Turlari: {CLINICAL_MODULES.telemedicine.types.join(' · ')}
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-700 mb-4">
                    {CLINICAL_MODULES.telemedicine.security.map((sec) => (
                      <li key={sec} className="py-1 border-b border-slate-100">{sec}</li>
                    ))}
                  </ul>
                  <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-amber-950">
                    {CLINICAL_MODULES.telemedicine.recordingRule}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    10.3. Shifokor daromadlari hisobi
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {CLINICAL_MODULES.telemedicine.earnings.map((e) => (
                      <li key={e} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {clinicalTab === 'lab' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Laboratoriya moduli (12 band)
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {CLINICAL_MODULES.labAndDiagnostics.labItems.map((item) => (
                      <li key={item} className="py-1 border-b border-slate-100">{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Diagnostika turlari va xizmat tarkibi
                  </h4>
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 mb-4">
                    {CLINICAL_MODULES.labAndDiagnostics.diagnosticTypes.join(' · ')}
                  </div>
                  <h5 className="text-xs font-semibold text-slate-700 mb-2">Har bir diagnostika xizmati uchun:</h5>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {CLINICAL_MODULES.labAndDiagnostics.diagnosticFields.map((f) => (
                      <li key={f} className="py-1 border-b border-slate-100">{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Tahlil va Diagnostika Natijalari
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700 mb-4">
                    {CLINICAL_MODULES.labAndDiagnostics.resultFields.map((r) => (
                      <li key={r} className="py-1 border-b border-slate-100">{r}</li>
                    ))}
                  </ul>
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                    {CLINICAL_MODULES.labAndDiagnostics.referenceNote}
                  </div>
                </div>
              </div>
            )}

            {clinicalTab === 'emr' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    12. Elektron Tibbiy Karta tarkibi (14 bo‘lim)
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CLINICAL_MODULES.emr.sections.map((sec, idx) => (
                      <div
                        key={sec}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800"
                      >
                        <span className="font-mono text-xs text-teal-800 tabular-nums w-5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{sec}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">
                      Majburiy versiyalash va audit maydonlari
                    </h4>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      {CLINICAL_MODULES.emr.versioningFields.map((f) => (
                        <li key={f} className="py-1 border-b border-slate-200/70 last:border-0">{f}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2 text-xs sm:text-sm text-amber-950">
                    <div className="font-semibold">Qat’iy EMK qoidalari</div>
                    {CLINICAL_MODULES.emr.rules.map((r) => (
                      <p key={r}>{r}</p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {clinicalTab === 'emergency' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    13. Tez yordam va favqulodda holatlar moduli (7 komponent)
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CLINICAL_MODULES.emergency.features.map((f, idx) => (
                      <div
                        key={f}
                        className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800"
                      >
                        <span className="font-mono text-xs text-rose-700 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-5 p-6 rounded-xl bg-rose-50/70 border border-rose-200">
                  <div className="text-xs font-semibold text-rose-900 mb-2">
                    Hayotiy xavfsizlik va haqqoniylik qoidasi
                  </div>
                  <p className="text-sm text-rose-950 leading-relaxed">
                    {CLINICAL_MODULES.emergency.safetyRule}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Part B: Payments, Revenue, Notifications, Reviews, Search, Analytics (Sections 14 - 19) */}
        <div>
          <div className="mb-6">
            <div className="text-xs font-medium text-teal-800 mb-1">
              Bo‘limlar 14–19 · Moliya, Monetizatsiya va Ma’lumotlar Oqimi
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              To‘lov Tizimi, Daromad Modeli, Bildirishnomalar, Qidiruv va Analitika
            </h3>
          </div>

          <div className="flex flex-wrap gap-1 p-1 bg-slate-200/70 rounded-lg w-fit mb-6">
            {(
              [
                { key: 'payments', label: '14. To‘lov Tizimi' },
                { key: 'revenue', label: '15. Daromad Modeli' },
                { key: 'notifications', label: '16. Bildirishnomalar' },
                { key: 'reviews', label: '17. Sharhlar' },
                { key: 'search', label: '18. Global Qidiruv' },
                { key: 'analytics', label: '19. Analitika' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setCommercialTab(tab.key)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  commercialTab === tab.key
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
            {commercialTab === 'payments' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    To‘lov turlari va Statuslar (8 ta)
                  </h4>
                  <div className="text-xs font-medium text-slate-500 mb-2">To‘lov usullari:</div>
                  <ul className="space-y-1.5 text-sm text-slate-700 mb-4">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.payments.methods.map((m) => (
                      <li key={m} className="py-1 border-b border-slate-100">{m}</li>
                    ))}
                  </ul>
                  <div className="text-xs font-medium text-slate-500 mb-2">Statuslar:</div>
                  <div className="font-mono text-xs text-slate-800 p-3 rounded-lg bg-slate-50 border border-slate-200 leading-relaxed">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.payments.statuses.join(' · ')}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Har bir Payment maydonlari (13)
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.payments.fields.map((f) => (
                      <li key={f} className="py-1 border-b border-slate-100 font-mono text-xs">{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Payment Security (7 himoya)
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700 mb-4">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.payments.security.map((s) => (
                      <li key={s} className="py-1 border-b border-slate-100">{s}</li>
                    ))}
                  </ul>
                  <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-amber-950">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.payments.rule}
                  </div>
                </div>
              </div>
            )}

            {commercialTab === 'revenue' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    8 ta Daromad Olish Usuli
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-800">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.revenueModel.streams.map((s) => (
                      <li key={s} className="p-3 rounded-lg bg-slate-50 border border-slate-200">{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Har bir Tarif parametrlari (11 maydon)
                  </h4>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.revenueModel.tariffFields.map((t) => (
                      <div key={t} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800">
                        {t}
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-lg bg-teal-50/70 border border-teal-200 text-xs sm:text-sm text-teal-950">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.revenueModel.commissionRule}
                  </div>
                </div>
              </div>
            )}

            {commercialTab === 'notifications' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 space-y-4">
                  <h4 className="text-sm font-semibold text-slate-900">5 ta Aloqa Kanali</h4>
                  <ul className="space-y-2">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.notifications.channels.map((c) => (
                      <li key={c} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium text-slate-800">
                        {c}
                      </li>
                    ))}
                  </ul>
                  <div className="p-3.5 rounded-lg bg-slate-900 text-white text-xs">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.notifications.infraNote}
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    16 ta Bildirishnoma Turi
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.notifications.types.map((t, idx) => (
                      <div key={t} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800">
                        <span className="font-mono text-xs text-teal-800 tabular-nums w-5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {commercialTab === 'reviews' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Reyting va Sharh Obyektlari (4 ta)
                  </h4>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.reviews.targets.map((t) => (
                      <div key={t} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900">
                        {t}
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-lg bg-amber-50/70 border border-amber-200 text-sm text-amber-950">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.reviews.antiFraud}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Sharhlar Uchun Majburiy Qoidalar (5 ta)
                  </h4>
                  <ul className="space-y-2">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.reviews.rules.map((r) => (
                      <li key={r} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800">
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {commercialTab === 'search' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Global Qidiruv Qamrovi (9 ta obyekt)
                  </h4>
                  <div className="grid grid-cols-3 gap-2.5">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.search.entities.map((e) => (
                      <div key={e} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800">
                        {e}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Qo‘llab-quvvatlanadigan Tillar (3 ta)</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {PLATFORM_COMMERCIAL_AND_DISCOVERY.search.languages.map((lang) => (
                        <div key={lang} className="p-3 rounded-lg bg-slate-900 text-white text-sm font-medium text-center">
                          {lang}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
                    {PLATFORM_COMMERCIAL_AND_DISCOVERY.search.typoSupport}
                  </div>
                </div>
              </div>
            )}

            {commercialTab === 'analytics' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">
                      Platforma Admin Analitikasi (14)
                    </h4>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      {PLATFORM_COMMERCIAL_AND_DISCOVERY.analytics.platformMetrics.map((m) => (
                        <li key={m} className="py-1 border-b border-slate-100">{m}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">
                      Shifoxona Analitikasi (9)
                    </h4>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      {PLATFORM_COMMERCIAL_AND_DISCOVERY.analytics.hospitalMetrics.map((m) => (
                        <li key={m} className="py-1 border-b border-slate-100">{m}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">
                      Dorixona Analitikasi (12)
                    </h4>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      {PLATFORM_COMMERCIAL_AND_DISCOVERY.analytics.pharmacyMetrics.map((m) => (
                        <li key={m} className="py-1 border-b border-slate-100">{m}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-slate-900 text-slate-100 text-sm">
                  {PLATFORM_COMMERCIAL_AND_DISCOVERY.analytics.performanceRule}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
