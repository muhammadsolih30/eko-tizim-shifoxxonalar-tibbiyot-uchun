import { useState } from 'react';
import {
  CORE_GOALS,
  ECOSYSTEM_PARTICIPANTS,
  MULTI_TENANCY_DATA,
  PLATFORM_PARTS,
  WORKING_RULES,
} from '../data/overviewAndArchitecture';
import { SectionHeader } from './SectionHeader';

export function EcosystemArchitectureSection() {
  const [activePartId, setActivePartId] = useState<string>('public');
  const [overviewTab, setOverviewTab] = useState<'participants' | 'rules' | 'tenancy'>('participants');

  const activePart = PLATFORM_PARTS.find((p) => p.id === activePartId) ?? PLATFORM_PARTS[0];

  return (
    <section id="ekotizim" className="py-16 lg:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          index="01"
          eyebrow="Bo‘limlar 1, 2, 3, 5 va 35.2"
          title="Strategik Maqsad, 15 Qat’iy Qoida va Yagona Arxitektura"
          description={CORE_GOALS.scopeNote}
        />

        {/* Strategic Mission Dual Column */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
            <div className="text-xs font-medium text-teal-800 mb-2">Bemorlar va fuqarolar uchun</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Yagona Tibbiy Kirish Nuqtasi</h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{CORE_GOALS.patientGoal}</p>
          </div>
          <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
            <div className="text-xs font-medium text-teal-800 mb-2">Tibbiyot tashkilotlari uchun</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">To‘liq Ichki ERP va Operatsion Nazorat</h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{CORE_GOALS.organizationGoal}</p>
          </div>
        </div>

        {/* Interactive Tabs for Section 1, 2, 5 */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit mb-6">
            <button
              type="button"
              onClick={() => setOverviewTab('participants')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                overviewTab === 'participants'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1. Ekotizim Ishtirokchilari (15)
            </button>
            <button
              type="button"
              onClick={() => setOverviewTab('rules')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                overviewTab === 'rules'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2. Ishlash Qoidalari (15)
            </button>
            <button
              type="button"
              onClick={() => setOverviewTab('tenancy')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                overviewTab === 'tenancy'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              5. Multi-Tenancy Izolyatsiyasi
            </button>
          </div>

          {overviewTab === 'participants' && (
            <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-slate-200">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Platformaga birlashtiriladigan tashkilot va ishtirokchilar
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">{CORE_GOALS.roleContext}</p>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                  Jami 15 toifa
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
                {ECOSYSTEM_PARTICIPANTS.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-baseline gap-3 py-2 border-b border-slate-100 text-sm text-slate-800"
                  >
                    <span className="font-mono text-xs text-teal-800 tabular-nums w-6 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm font-medium text-slate-900">{CORE_GOALS.realSystemMandate}</p>
            </div>
          )}

          {overviewTab === 'rules' && (
            <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
              <div className="pb-5 mb-6 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">
                  Loyiha yaratishda qat’iy amal qilinadigan 15 ta muhandislik va biznes qoidasi
                </h3>
                <span className="text-xs font-mono text-slate-500 tabular-nums">15 / 15 qoida</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {WORKING_RULES.map((item) => (
                  <div key={item.num} className="p-4 rounded-lg bg-slate-50 border border-slate-200/80">
                    <div className="text-xs font-mono font-semibold text-teal-800 tabular-nums mb-1.5">
                      Qoida {item.num}
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">{item.rule}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {overviewTab === 'tenancy' && (
            <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
              <div className="pb-5 mb-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">{MULTI_TENANCY_DATA.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{MULTI_TENANCY_DATA.summary}</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">Tashkilot Turlari (Tenant)</h4>
                  <ul className="space-y-2">
                    {MULTI_TENANCY_DATA.organizationTypes.map((t) => (
                      <li key={t} className="text-sm text-slate-700 py-1.5 border-b border-slate-100 font-mono">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">Har bir Tenantda Alohida Saqlanadi</h4>
                  <ul className="space-y-2">
                    {MULTI_TENANCY_DATA.isolatedResources.map((r) => (
                      <li key={r} className="text-sm text-slate-700 py-1.5 border-b border-slate-100">
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">Qat’iy Xavfsizlik Chegaralari</h4>
                  <ul className="space-y-3">
                    {MULTI_TENANCY_DATA.enforcementRules.map((rule, i) => (
                      <li key={i} className="text-sm text-slate-700 p-3 rounded-lg bg-slate-50 border border-slate-200">
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Section 3: 6 Core Platform Parts */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 3 · Platformaning Umumiy Arxitekturasi</div>
              <h3 className="text-2xl font-bold text-slate-900">6 ta Alohida Ekotizim Qismi (A – F)</h3>
            </div>
            <span className="text-xs text-slate-500 font-mono tabular-nums">Jami 85 ta funksional modul</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              {PLATFORM_PARTS.map((part) => {
                const isActive = part.id === activePart.id;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setActivePartId(part.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold text-sm sm:text-base">
                        {part.code}. {part.title}
                      </span>
                      <span
                        className={`text-xs font-mono tabular-nums shrink-0 ${
                          isActive ? 'text-teal-300' : 'text-slate-500'
                        }`}
                      >
                        {part.features.length} ta bo‘lim
                      </span>
                    </div>
                    <p className={`text-xs mt-1 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                      {part.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="flex items-center gap-2 text-xs font-medium text-teal-800 mb-2">
                <span className="font-mono">Qism {activePart.code}</span>
                <span aria-hidden="true">·</span>
                <span>{activePart.subtitle}</span>
              </div>
              <h4 className="text-2xl font-bold text-slate-900">{activePart.title}</h4>
              <p className="text-sm text-slate-600 mt-2 mb-6 leading-relaxed">{activePart.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activePart.features.map((feat, idx) => (
                  <div
                    key={feat}
                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-800"
                  >
                    <span className="font-mono text-xs text-slate-400 tabular-nums w-5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 35.2: Visual System Architecture Diagram */}
        <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-900 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-slate-800">
            <div>
              <div className="text-xs font-medium text-teal-400 mb-1">Bo‘lim 35.2 · System Architecture Diagram</div>
              <h3 className="text-xl font-bold text-white">Ko‘p Qatlamli Tizim Arxitekturasi</h3>
            </div>
            <span className="text-xs font-mono text-slate-400">Modular Monolith + Multi-Tenant Isolation</span>
          </div>

          <div className="space-y-4">
            {/* Layer 1 */}
            <div className="p-4 rounded-lg border border-slate-700 bg-slate-800/60">
              <div className="text-xs font-mono text-teal-400 mb-2">1-QATLAM · CLIENT INTERFEYSLARI (6 TA FRONTEND)</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs font-medium text-slate-100">
                {['Public Website & Xarita', 'Patient Dashboard', 'Doctor Cabinet', 'Hospital ERP', 'Pharmacy ERP & POS', 'Platform Super Admin'].map((ui) => (
                  <div key={ui} className="px-3 py-2 rounded bg-slate-900 border border-slate-700 text-center">
                    {ui}
                  </div>
                ))}
              </div>
            </div>

            {/* Layer 2 */}
            <div className="p-4 rounded-lg border border-slate-700 bg-slate-800/60">
              <div className="text-xs font-mono text-teal-400 mb-2">2-QATLAM · API GATEWAY, XAVFSIZLIK VA TENANT GUARD</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-200">
                <div className="px-3 py-2 rounded bg-slate-900 border border-slate-700">HTTPS/TLS + WAF + Rate Limiting</div>
                <div className="px-3 py-2 rounded bg-slate-900 border border-slate-700">JWT / Session Rotation + MFA</div>
                <div className="px-3 py-2 rounded bg-slate-900 border border-slate-700">RBAC + ABAC + Tenant Scope Guard</div>
                <div className="px-3 py-2 rounded bg-slate-900 border border-slate-700">O‘zbekiston Huquqiy Policy Engine</div>
              </div>
            </div>

            {/* Layer 3 */}
            <div className="p-4 rounded-lg border border-slate-700 bg-slate-800/60">
              <div className="text-xs font-mono text-teal-400 mb-2">3-QATLAM · MODULAR MONOLITH BACKEND (21 TA BIZNES MODUL)</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-xs text-slate-300">
                {[
                  'Auth & Users',
                  'Orgs & RBAC',
                  'Hospitals & Beds',
                  'Pharmacies & POS',
                  'Inventory Batch',
                  'Appointments & Queue',
                  'EMK & Diagnosis',
                  'E-Prescription',
                  'Lab & Diagnostics',
                  'Telemedicine',
                  'Payments & Ledger',
                  'Orders & Courier',
                  'Notifications Queue',
                  'Audit & Analytics',
                ].map((mod) => (
                  <div key={mod} className="px-2.5 py-2 rounded bg-slate-900/90 border border-slate-700/80 text-center">
                    {mod}
                  </div>
                ))}
              </div>
            </div>

            {/* Layer 4 */}
            <div className="p-4 rounded-lg border border-slate-700 bg-slate-800/60">
              <div className="text-xs font-mono text-teal-400 mb-2">4-QATLAM · PERSISTENT DATA, CACHE VA XAVFSIZ FAYLLAR</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs text-slate-200">
                <div className="px-3 py-2 rounded bg-slate-900 border border-slate-700">PostgreSQL (52 Entity + Materialized Views)</div>
                <div className="px-3 py-2 rounded bg-slate-900 border border-slate-700">Redis (Cache, Locks, Slot Reservation, Queue)</div>
                <div className="px-3 py-2 rounded bg-slate-900 border border-slate-700">Private Object Storage (Signed URL + Virus Scan)</div>
                <div className="px-3 py-2 rounded bg-slate-900 border border-slate-700">Payment Gateways, SMS/Telegram, Geolocation</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
