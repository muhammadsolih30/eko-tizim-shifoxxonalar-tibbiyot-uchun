import { useState } from 'react';
import { Building2, Pill, BookOpen } from 'lucide-react';
import {
  DRUG_ENCYCLOPEDIA,
  HOSPITAL_SUBMODULES,
  PHARMACY_SUBMODULES,
} from '../data/hospitalAndPharmacy';
import { SectionHeader } from './SectionHeader';

export function HospitalAndPharmacySection() {
  const [domainTab, setDomainTab] = useState<'hospital' | 'pharmacy' | 'encyclopedia'>('hospital');
  const [activeHospitalId, setActiveHospitalId] = useState<string>('6.1');
  const [activePharmacyId, setActivePharmacyId] = useState<string>('7.1');
  const [hospitalImgErr, setHospitalImgErr] = useState(false);
  const [pharmacyImgErr, setPharmacyImgErr] = useState(false);

  const activeHospital =
    HOSPITAL_SUBMODULES.find((m) => m.id === activeHospitalId) ?? HOSPITAL_SUBMODULES[0];
  const activePharmacy =
    PHARMACY_SUBMODULES.find((m) => m.id === activePharmacyId) ?? PHARMACY_SUBMODULES[0];

  return (
    <section id="klinika-dorixona" className="py-16 lg:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          index="03"
          eyebrow="Bo‘limlar 6, 7 va 8"
          title="Shifoxona Boshqaruvi, Dorixona ERP & POS va Dori Ensiklopediyasi"
          description="Har bir shifoxona va dorixona mustaqil tashkilot sifatida o‘z filiallari, ombor partiyalari, retsept nazorati, kassa va moliyaviy hisobotlarini boshqaradi."
        />

        {/* Domain Switcher */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit mb-10">
          <button
            type="button"
            onClick={() => setDomainTab('hospital')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              domainTab === 'hospital'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            6. Shifoxona Moduli (6.1 – 6.11)
          </button>
          <button
            type="button"
            onClick={() => setDomainTab('pharmacy')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              domainTab === 'pharmacy'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            7. Dorixona ERP & POS (7.1 – 7.9)
          </button>
          <button
            type="button"
            onClick={() => setDomainTab('encyclopedia')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              domainTab === 'encyclopedia'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            8. Dori Ensiklopediyasi
          </button>
        </div>

        {/* HOSPITAL TAB */}
        {domainTab === 'hospital' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[260px]">
                {!hospitalImgErr ? (
                  <img
                    src="/src/assets/images/hospital_clinical_suite_1796117132000.jpg"
                    alt="Zamonaviy shifoxona qabul bo‘limi va shifokor kabineti"
                    referrerPolicy="no-referrer"
                    onError={() => setHospitalImgErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-slate-200">
                    <Building2 className="w-10 h-10 text-teal-800 mb-3" />
                    <div className="font-semibold text-slate-900">Shifoxona Boshqaruv Tizimi</div>
                    <div className="text-xs text-slate-600 mt-1">11 ta ichki modul · Filiallar · Statsionar</div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
                <div>
                  <div className="text-xs font-medium text-teal-800 mb-2">
                    Bo‘lim 6 · To‘liq Klinik Ekotizim
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    Shifoxona Profilidan Moliyaviy Auditgacha
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    Har bir shifoxona ko‘p filialli tuzilma, 15+ klinik bo‘lim, ikki bemorning bir vaqtga yozilishini oldini oluvchi qabul tizimi, jonli elektron navbat, 5 statusli palata-yotoq boshqaruvi, tibbiy ombor va 14 yo‘nalishdagi moliya bilan ta’minlanadi.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200">
                  <div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">15+</div>
                    <div className="text-xs text-slate-500">Bo‘lim turlari</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">9</div>
                    <div className="text-xs text-slate-500">Qabul statusi</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">5</div>
                    <div className="text-xs text-slate-500">Yotoq statusi</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">13</div>
                    <div className="text-xs text-slate-500">Moliya maydoni</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Submodules 6.1 - 6.11 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {HOSPITAL_SUBMODULES.map((sub) => {
                  const active = sub.id === activeHospital.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setActiveHospitalId(sub.id)}
                      className={`text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {sub.title}
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900">{activeHospital.title}</h4>
                    <p className="text-sm text-slate-600 mt-1">{activeHospital.summary}</p>
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                    {activeHospital.items.length} ta band
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeHospital.items.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-sm text-slate-800"
                    >
                      <span className="font-mono text-xs text-teal-800 tabular-nums mt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PHARMACY TAB */}
        {domainTab === 'pharmacy' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[260px]">
                {!pharmacyImgErr ? (
                  <img
                    src="/src/assets/images/pharmacy_inventory_modern_1796117132136.jpg"
                    alt="Zamonaviy dorixona ombori va dori vositalari peshtaxtasi"
                    referrerPolicy="no-referrer"
                    onError={() => setPharmacyImgErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-slate-200">
                    <Pill className="w-10 h-10 text-teal-800 mb-3" />
                    <div className="font-semibold text-slate-900">Dorixona ERP va POS Tizimi</div>
                    <div className="text-xs text-slate-600 mt-1">Partiyalar · Retsept nazorati · Sof foyda</div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
                <div>
                  <div className="text-xs font-medium text-teal-800 mb-2">
                    Bo‘lim 7 · Mustaqil Dorixona ERP & POS
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    Partiya Hisobi, Retsept Xavfsizligi va Real Sof Foyda
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    Oddiy qoldiq o‘rniga 6 jadvalli partiya arxitekturasi (Product, ProductVariant, Inventory, InventoryBatch, StockMovement, StockReservation) qo‘llaniladi. Retseptli dorilar farmatsevt tasdig‘isiz sotilmaydi, StockMovement tarixi o‘chirilmaydi va sotuv summasi sof foyda sifatida ko‘rsatilmaydi.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200">
                  <div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">22</div>
                    <div className="text-xs text-slate-500">Dori maydonlari</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">12</div>
                    <div className="text-xs text-slate-500">Xarid qadami</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">15</div>
                    <div className="text-xs text-slate-500">Buyurtma statusi</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">9</div>
                    <div className="text-xs text-slate-500">Foyda ko‘rsatkichi</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Submodules 7.1 - 7.9 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {PHARMACY_SUBMODULES.map((sub) => {
                  const active = sub.id === activePharmacy.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setActivePharmacyId(sub.id)}
                      className={`text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {sub.title}
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900">{activePharmacy.title}</h4>
                    <p className="text-sm text-slate-600 mt-1">{activePharmacy.summary}</p>
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                    {activePharmacy.items.length} ta band
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activePharmacy.items.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-sm text-slate-800"
                    >
                      <span className="font-mono text-xs text-teal-800 tabular-nums mt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DRUG ENCYCLOPEDIA TAB */}
        {domainTab === 'encyclopedia' && (
          <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/60">
            <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
              <div>
                <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 8</div>
                <h3 className="text-2xl font-bold text-slate-900">{DRUG_ENCYCLOPEDIA.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{DRUG_ENCYCLOPEDIA.subtitle}</p>
              </div>
              <BookOpen className="w-6 h-6 text-teal-800 shrink-0 hidden sm:block" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7">
                <h4 className="text-sm font-semibold text-slate-900 mb-3">
                  Bemor dori qidirganda ko‘rsatiladigan 15 ta ma’lumot
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DRUG_ENCYCLOPEDIA.searchResults.map((res, idx) => (
                    <div
                      key={res}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-800"
                    >
                      <span className="font-mono text-xs text-teal-800 tabular-nums w-5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="p-5 rounded-xl bg-white border border-slate-200">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Rasmiy manba va versiyalash maydonlari (6 ta)
                  </h4>
                  <ul className="space-y-2">
                    {DRUG_ENCYCLOPEDIA.provenanceFields.map((f) => (
                      <li key={f} className="text-sm text-slate-700 py-1 border-b border-slate-100 last:border-0">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-3">
                  <h4 className="text-sm font-semibold text-amber-950">Klinik xavfsizlik qoidalari</h4>
                  {DRUG_ENCYCLOPEDIA.clinicalRules.map((rule) => (
                    <p key={rule} className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                      {rule}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
