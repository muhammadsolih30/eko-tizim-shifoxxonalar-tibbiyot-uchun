import { useState } from 'react';
import {
  AUDIT_AND_SECURITY,
  BACKEND_ARCHITECTURE,
  DATABASE_ARCHITECTURE,
  API_DESIGN,
  FRONTEND_AND_STORAGE,
  LEGAL_AI_AND_EXPANSION,
  STATE_MACHINE_FLOWS,
  TESTING_AND_DEVOPS,
} from '../data/engineeringGovernanceAndRoadmap';
import { SectionHeader } from './SectionHeader';

type TechTab =
  | 'database'
  | 'backend-api'
  | 'security-audit'
  | 'frontend-storage'
  | 'testing-devops'
  | 'legal-ai-extra'
  | 'state-machine';

export function TechnicalBlueprintSection() {
  const [techTab, setTechTab] = useState<TechTab>('database');
  const [dbGroupId, setDbGroupId] = useState<string>('core');
  const [flowKey, setFlowKey] = useState<'appointment' | 'order' | 'payment'>('appointment');
  const [activeTransitionIdx, setActiveTransitionIdx] = useState<number>(0);

  const activeDbGroup =
    DATABASE_ARCHITECTURE.groups.find((g) => g.id === dbGroupId) ?? DATABASE_ARCHITECTURE.groups[0];
  const activeFlow = STATE_MACHINE_FLOWS[flowKey];
  const activeTransition =
    activeFlow.transitions[activeTransitionIdx] ?? activeFlow.transitions[0];

  return (
    <section id="texnik-arxitektura" className="py-16 lg:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          index="05"
          eyebrow="Bo‘limlar 20 dan 33 gacha"
          title="Muhandislik Poydevori: Ma’lumotlar Bazasi, Xavfsizlik, Testing va State Machine"
          description="52 ta jadvalli PostgreSQL ER modeli, 21 modulli Modular Monolith backend, API dizayni, Audit & Xavfsizlik, Testing, DevOps, O‘zbekiston huquqiy qatlami, AI chegaralari va qat’iy status transition qoidalari."
        />

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg w-fit mb-8">
          {(
            [
              { key: 'database', label: '22. Ma’lumotlar Bazasi (52 Entity)' },
              { key: 'backend-api', label: '23–24. Backend (21) & API (18)' },
              { key: 'security-audit', label: '20–21. Audit & Xavfsizlik' },
              { key: 'frontend-storage', label: '25–26. Frontend & File Storage' },
              { key: 'testing-devops', label: '27–28. Testing & DevOps' },
              { key: 'legal-ai-extra', label: '29–31, 33. Huquq, AI & Kengayish' },
              { key: 'state-machine', label: '32. Status Lifecycle Simulatori' },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTechTab(t.key)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                techTab === t.key
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 22. DATABASE ER DIAGRAM EXPLORER */}
        {techTab === 'database' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-200">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{DATABASE_ARCHITECTURE.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Har bir jadval uchun: {DATABASE_ARCHITECTURE.schemaSpecs.join(' · ')}
                  </p>
                </div>
                <span className="text-xs font-mono text-teal-800 font-semibold tabular-nums shrink-0">
                  Jami 52 ta Entity · 5 Domen
                </span>
              </div>

              <div className="flex flex-wrap gap-1 p-1 bg-slate-200/70 rounded-lg w-fit mb-6">
                {DATABASE_ARCHITECTURE.groups.map((grp) => (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => setDbGroupId(grp.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      dbGroupId === grp.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {grp.title}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse min-w-[780px]">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">Entity</th>
                      <th className="py-3 px-4">Primary Key</th>
                      <th className="py-3 px-4">Foreign Keys (Bog‘lanishlar)</th>
                      <th className="py-3 px-4">Asosiy Ustunlar / Indekslar</th>
                      <th className="py-3 px-4">O‘chirish Siyosati</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {activeDbGroup.entities.map((ent) => (
                      <tr key={ent.name} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 font-mono font-semibold text-slate-900">{ent.name}</td>
                        <td className="py-2.5 px-4 font-mono text-slate-600">{ent.pk}</td>
                        <td className="py-2.5 px-4 font-mono text-teal-800">
                          {ent.fk.length > 0 ? ent.fk.join(', ') : '— (Root)'}
                        </td>
                        <td className="py-2.5 px-4 text-slate-700">{ent.keyFields}</td>
                        <td className="py-2.5 px-4 font-medium text-slate-800 whitespace-nowrap">
                          {ent.deletePolicy}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
                {DATABASE_ARCHITECTURE.policies.map((p) => (
                  <div key={p} className="p-3.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700">
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 23 & 24. BACKEND & API */}
        {techTab === 'backend-api' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 23</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{BACKEND_ARCHITECTURE.title}</h3>
              <p className="text-sm text-slate-600 mb-4">{BACKEND_ARCHITECTURE.strategy}</p>
              <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-amber-950 mb-5">
                {BACKEND_ARCHITECTURE.controllerRule}
              </div>

              <h4 className="text-sm font-semibold text-slate-900 mb-2.5">
                Har bir modulning 8 ta qatlami
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                {BACKEND_ARCHITECTURE.moduleLayers.map((layer) => (
                  <div key={layer} className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-800 text-center">
                    {layer}
                  </div>
                ))}
              </div>

              <h4 className="text-sm font-semibold text-slate-900 mb-2.5">
                21 ta Backend Moduli
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {BACKEND_ARCHITECTURE.modules.map((m, idx) => (
                  <div key={m} className="px-3 py-2 rounded bg-white border border-slate-200 text-xs text-slate-800">
                    <span className="font-mono text-teal-800 mr-1.5 tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    {m}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
              <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 24 & 35.7</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{API_DESIGN.title}</h3>
              <p className="text-sm text-slate-600 mb-4">{API_DESIGN.architecture}</p>

              <div className="grid grid-cols-3 gap-2 mb-5">
                {API_DESIGN.perEndpointSpec.map((spec) => (
                  <div key={spec} className="px-2.5 py-1.5 rounded bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800">
                    {spec}
                  </div>
                ))}
              </div>

              <ul className="space-y-1.5 text-xs text-slate-600 mb-5">
                {API_DESIGN.standards.map((st) => (
                  <li key={st}>• {st}</li>
                ))}
              </ul>

              <h4 className="text-sm font-semibold text-slate-900 mb-2.5">
                18 ta Asosiy Endpoint Guruhi
              </h4>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg max-h-[340px] overflow-y-auto">
                {API_DESIGN.endpointGroups.map((ep) => (
                  <div key={ep.group} className="px-3.5 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <span className="font-semibold text-slate-900">{ep.group}</span>
                    <span className="font-mono text-slate-600">{ep.sample}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 20 & 21. AUDIT & SECURITY */}
        {techTab === 'security-audit' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 20</div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{AUDIT_AND_SECURITY.audit.title}</h3>
              <h4 className="text-sm font-semibold text-slate-900 mb-2.5">Audit qilinadigan 19 ta amal</h4>
              <div className="grid grid-cols-2 gap-2 mb-5">
                {AUDIT_AND_SECURITY.audit.actions.map((a) => (
                  <div key={a} className="px-3 py-1.5 rounded bg-white border border-slate-200 text-xs font-mono text-slate-800">
                    {a}
                  </div>
                ))}
              </div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2.5">Har bir Audit log maydonlari (11)</h4>
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-mono text-slate-700">
                {AUDIT_AND_SECURITY.audit.fields.map((f) => (
                  <span key={f} className="px-2.5 py-1 rounded bg-white border border-slate-200">{f}</span>
                ))}
              </div>
              <div className="p-3.5 rounded-lg bg-slate-900 text-white text-xs">
                {AUDIT_AND_SECURITY.audit.immutabilityRule}
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
              <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 21</div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{AUDIT_AND_SECURITY.security.title}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                {AUDIT_AND_SECURITY.security.controls.map((c, idx) => (
                  <div key={c} className="flex items-center gap-2 px-3 py-2 rounded bg-slate-50 border border-slate-200 text-xs text-slate-800">
                    <span className="font-mono text-teal-800 tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    <span>{c}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-lg bg-rose-50/70 border border-rose-200 space-y-1.5 text-xs text-rose-950">
                {AUDIT_AND_SECURITY.security.apiRules.map((r) => (
                  <p key={r} className="font-medium">{r}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 25 & 26. FRONTEND & FILE STORAGE */}
        {techTab === 'frontend-storage' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 25</div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{FRONTEND_AND_STORAGE.frontend.title}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                {FRONTEND_AND_STORAGE.frontend.interfaces.map((iface) => (
                  <div key={iface} className="p-3 rounded-lg bg-slate-900 text-white text-sm font-medium">
                    {iface}
                  </div>
                ))}
              </div>
              <h4 className="text-sm font-semibold text-slate-900 mb-3">15 ta Design Principle</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                {FRONTEND_AND_STORAGE.frontend.designPrinciples.map((dp) => (
                  <div key={dp} className="px-3 py-2 rounded bg-white border border-slate-200 text-xs text-slate-800">
                    {dp}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-600">{FRONTEND_AND_STORAGE.frontend.consistencyRule}</p>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
              <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 26</div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{FRONTEND_AND_STORAGE.fileStorage.title}</h3>
              <h4 className="text-sm font-semibold text-slate-900 mb-2.5">Saqlanadigan 7 ta fayl turi</h4>
              <ul className="space-y-1.5 text-sm text-slate-700 mb-5">
                {FRONTEND_AND_STORAGE.fileStorage.fileTypes.map((ft) => (
                  <li key={ft} className="py-1 border-b border-slate-100">{ft}</li>
                ))}
              </ul>
              <h4 className="text-sm font-semibold text-slate-900 mb-2.5">7 ta Xavfsizlik Nazorati</h4>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {FRONTEND_AND_STORAGE.fileStorage.securityControls.map((sc) => (
                  <div key={sc} className="px-3 py-2 rounded bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800">
                    {sc}
                  </div>
                ))}
              </div>
              <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-amber-950 font-medium">
                {FRONTEND_AND_STORAGE.fileStorage.rule}
              </div>
            </div>
          </div>
        )}

        {/* 27 & 28. TESTING & DEVOPS */}
        {techTab === 'testing-devops' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
                <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 27</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{TESTING_AND_DEVOPS.testing.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-2">Unit Tests (5)</h4>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {TESTING_AND_DEVOPS.testing.unit.map((u) => (
                        <li key={u} className="py-1 border-b border-slate-200/70">{u}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-2">Integration Tests (7)</h4>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {TESTING_AND_DEVOPS.testing.integration.map((i) => (
                        <li key={i} className="py-1 border-b border-slate-200/70">{i}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-2">Security Tests (8)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {TESTING_AND_DEVOPS.testing.securityTests.map((st) => (
                    <div key={st} className="px-3 py-2 rounded bg-white border border-slate-200 text-xs text-slate-800">
                      {st}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
                <div className="text-xs font-medium text-teal-800 mb-1">E2E Real Jarayon Testlari</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Shifoxona (6) va Dorixona (10) E2E Ssenariylari</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-xs font-semibold text-slate-900 mb-2">E2E — Shifoxona qabuli</div>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {TESTING_AND_DEVOPS.testing.e2eHospital.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-xs font-semibold text-slate-900 mb-2">E2E — Dorixona buyurtmasi</div>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {TESTING_AND_DEVOPS.testing.e2ePharmacy.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-900 text-white">
              <div className="text-xs font-medium text-teal-400 mb-1">Bo‘lim 28</div>
              <h3 className="text-xl font-bold mb-4">{TESTING_AND_DEVOPS.devops.title}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 mb-5">
                {TESTING_AND_DEVOPS.devops.items.map((item) => (
                  <div key={item} className="px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs text-slate-200 text-center">
                    {item}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200">
                  <div className="font-semibold text-teal-400 mb-1">PostgreSQL Persistent Storage</div>
                  {TESTING_AND_DEVOPS.devops.databaseRule}
                </div>
                <div className="p-4 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200">
                  <div className="font-semibold text-teal-400 mb-1">Redis (5 ta asosiy vazifa)</div>
                  {TESTING_AND_DEVOPS.devops.redisUses.join(' · ')}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 29, 30, 31, 33. LEGAL, AI, ADDITIONAL MODULES, SCALABILITY */}
        {techTab === 'legal-ai-extra' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Legal 29 */}
              <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
                <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 29</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{LEGAL_AI_AND_EXPANSION.legal.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                  {LEGAL_AI_AND_EXPANSION.legal.areas.map((area) => (
                    <div key={area} className="px-3 py-2 rounded bg-white border border-slate-200 text-xs text-slate-800">
                      {area}
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 leading-relaxed">
                  {LEGAL_AI_AND_EXPANSION.legal.policyLayerNote}
                </div>
              </div>

              {/* AI 30 */}
              <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
                <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 30</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{LEGAL_AI_AND_EXPANSION.aiModule.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="text-xs font-semibold text-emerald-800 mb-2">AI bajaradi (8 vazifa)</h4>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {LEGAL_AI_AND_EXPANSION.aiModule.allowed.map((a) => (
                        <li key={a} className="p-2 rounded bg-emerald-50/60 border border-emerald-200">{a}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-rose-800 mb-2">Mustaqil bajarmaydi (5 taqiq)</h4>
                    <ul className="space-y-1.5 text-xs text-rose-950">
                      {LEGAL_AI_AND_EXPANSION.aiModule.prohibited.map((p) => (
                        <li key={p} className="p-2 rounded bg-rose-50/70 border border-rose-200">{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900 text-white text-xs">
                  {LEGAL_AI_AND_EXPANSION.aiModule.citationRule}
                </div>
              </div>
            </div>

            {/* Additional Modules 31 */}
            <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
              <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 31</div>
              <h3 className="text-xl font-bold text-slate-900 mb-5">{LEGAL_AI_AND_EXPANSION.additionalModules.title}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {LEGAL_AI_AND_EXPANSION.additionalModules.modules.map((mod) => (
                  <div key={mod.name} className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-900 mb-2.5">{mod.name}</h4>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {mod.items.map((item) => (
                        <li key={item} className="py-1 border-b border-slate-200/70 last:border-0">{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Scalability 33 */}
            <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 33</div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{LEGAL_AI_AND_EXPANSION.scalability.title}</h3>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-5">
                  <div className="text-xs font-semibold text-slate-700 mb-2">Kelajakdagi yuklama ko‘lami:</div>
                  <ul className="space-y-2 text-sm font-medium text-slate-900">
                    {LEGAL_AI_AND_EXPANSION.scalability.targets.map((t) => (
                      <li key={t} className="px-3.5 py-2 rounded-lg bg-white border border-slate-200">{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-7">
                  <div className="text-xs font-semibold text-slate-700 mb-2">11 ta Performance Yechimi:</div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {LEGAL_AI_AND_EXPANSION.scalability.practices.map((p) => (
                      <div key={p} className="px-3 py-2.5 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-800">
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 32. INTERACTIVE STATE MACHINE SIMULATOR */}
        {techTab === 'state-machine' && (
          <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
              <div>
                <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 32 · Qat’iy Status Transitionlar</div>
                <h3 className="text-xl font-bold text-slate-900">{activeFlow.name}</h3>
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
                {(
                  [
                    { key: 'appointment', label: 'Qabul (9)' },
                    { key: 'order', label: 'Dorixona Buyurtmasi (15)' },
                    { key: 'payment', label: 'To‘lov (8)' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => {
                      setFlowKey(f.key);
                      setActiveTransitionIdx(0);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      flowKey === f.key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <div className="text-xs font-semibold text-slate-600 mb-2">Barcha ruxsat etilgan holatlar:</div>
              <div className="flex flex-wrap gap-2">
                {activeFlow.states.map((st) => (
                  <span
                    key={st}
                    className={`px-2.5 py-1 rounded text-xs font-mono border ${
                      st === activeTransition.from || st === activeTransition.to
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {st}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-2">
                <div className="text-xs font-semibold text-slate-700 mb-2">
                  Transition bosqichini tanlang:
                </div>
                {activeFlow.transitions.map((tr, idx) => (
                  <button
                    key={`${tr.from}-${tr.to}`}
                    type="button"
                    onClick={() => setActiveTransitionIdx(idx)}
                    className={`w-full text-left px-4 py-3 rounded-lg border font-mono text-xs transition-colors cursor-pointer ${
                      activeTransitionIdx === idx
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {tr.from} → {tr.to}
                  </button>
                ))}
              </div>

              <div className="lg:col-span-7 p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                <div className="font-mono text-base font-bold text-teal-800">
                  {activeTransition.from} → {activeTransition.to}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-slate-500 mb-1">Kim o‘zgartirishi mumkin:</div>
                    <div className="font-semibold text-slate-900">{activeTransition.actor}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-slate-500 mb-1">Qaysi shartlar bajarilishi kerak:</div>
                    <div className="font-semibold text-slate-900">{activeTransition.condition}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-slate-500 mb-1">Talab qilinadigan ma’lumotlar:</div>
                    <div className="font-mono font-semibold text-slate-900">{activeTransition.required}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-slate-500 mb-1">Yuboriladigan Notification:</div>
                    <div className="font-semibold text-slate-900">{activeTransition.notify}</div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900 text-teal-300 font-mono text-xs">
                  Audit log yozuvi: {activeTransition.audit} (before/after + actor + IP + timestamp)
                </div>
                <div className="text-xs text-slate-600">
                  Qoida: Noto‘g‘ri status transitionlar (masalan, pending → completed to‘lovsiz) backend tomonidan rad etiladi.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
