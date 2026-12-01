import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  CORE_GOALS,
  ECOSYSTEM_PARTICIPANTS,
  MULTI_TENANCY_DATA,
  PLATFORM_PARTS,
  WORKING_RULES,
} from '../data/overviewAndArchitecture';
import { ROLES_DATA } from '../data/rolesAndPermissions';
import {
  DRUG_ENCYCLOPEDIA,
  HOSPITAL_SUBMODULES,
  PHARMACY_SUBMODULES,
} from '../data/hospitalAndPharmacy';
import {
  CLINICAL_MODULES,
  PLATFORM_COMMERCIAL_AND_DISCOVERY,
} from '../data/clinicalServicesAndPlatform';
import {
  API_DESIGN,
  AUDIT_AND_SECURITY,
  BACKEND_ARCHITECTURE,
  DATABASE_ARCHITECTURE,
  FRONTEND_AND_STORAGE,
  LEGAL_AI_AND_EXPANSION,
  ROADMAP_AND_GOVERNANCE,
  STATE_MACHINE_FLOWS,
  TESTING_AND_DEVOPS,
} from '../data/engineeringGovernanceAndRoadmap';

interface SlideDeckModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SLIDES = [
  { id: 1, title: 'Yagona Raqamli Tibbiyot Ekotizimi', subtitle: 'Bo‘lim 1–2 · Strategik Vizyon va 15 Qat’iy Qoida' },
  { id: 2, title: '6 Asosiy Platforma Qismi (A–F)', subtitle: 'Bo‘lim 3 · Public, Patient, Hospital, Pharmacy, Doctor, Super Admin' },
  { id: 3, title: 'Multi-Tenancy va 17 Foydalanuvchi Roli', subtitle: 'Bo‘lim 4–5 · RBAC / ABAC va Break-glass Access' },
  { id: 4, title: 'Shifoxona Boshqaruv Moduli (6.1–6.11)', subtitle: 'Bo‘lim 6 · Filiallar, Bo‘limlar, Qabul, Navbat, Yotoq, Ombor, Moliya' },
  { id: 5, title: 'Dorixona ERP, POS va Dori Ensiklopediyasi', subtitle: 'Bo‘lim 7–8 · Partiya Modeli, 15 Status, Retsept Nazorati, Sof Foyda' },
  { id: 6, title: 'Xarita, Telemeditsina va Laboratoriya', subtitle: 'Bo‘lim 9–11 · Geolocation, Video/Audio Rozilik, Tahlil va Diagnostika' },
  { id: 7, title: 'EMK va Tez Yordam Xavfsizligi', subtitle: 'Bo‘lim 12–13 · Versiyalangan Tibbiy Karta va 103 Haqqoniyligi' },
  { id: 8, title: 'To‘lovlar, Daromad Modeli, Qidiruv va Analitika', subtitle: 'Bo‘lim 14–19 · Idempotency, 8 Daromad Manbai, Materialized Views' },
  { id: 9, title: 'Audit, Xavfsizlik va Huquqiy Policy Qatlami', subtitle: 'Bo‘lim 20–21, 29–30 · Immutable Audit, 23 Himoya, O‘zbekiston Qonunchiligi, AI' },
  { id: 10, title: '52 Entity DB, 21 Backend Moduli va State Machine', subtitle: 'Bo‘lim 22–26, 32 · PostgreSQL, Modular Monolith, API, File Storage' },
  { id: 11, title: 'Testing, DevOps, Scalability va Kengayish', subtitle: 'Bo‘lim 27–28, 31, 33 · E2E, Security Tests, Redis, Sug‘urta, Home Care' },
  { id: 12, title: '5 Fazali Yo‘l Xaritasi va Muhandislik Standartlari', subtitle: 'Bo‘lim 34–37 · Bosqichlar, Papka Tuzilmasi, Texnologiya Tanlovi' },
];

export function SlideDeckModal({ isOpen, onClose }: SlideDeckModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setSlideIdx((s) => Math.min(SLIDES.length - 1, s + 1));
      if (e.key === 'ArrowLeft') setSlideIdx((s) => Math.max(0, s - 1));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const current = SLIDES[slideIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Taqdimot Slaydlari"
      className="fixed inset-0 z-50 bg-slate-950/95 text-slate-900 flex flex-col"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3.5 bg-slate-900 text-white border-b border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs text-teal-400 tabular-nums shrink-0">
            Slayd {String(slideIdx + 1).padStart(2, '0')} / {SLIDES.length}
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-sm font-medium truncate">{current.title}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSlideIdx((s) => Math.max(0, s - 1))}
            disabled={slideIdx === 0}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white cursor-pointer"
            aria-label="Oldingi slayd"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setSlideIdx((s) => Math.min(SLIDES.length - 1, s + 1))}
            disabled={slideIdx === SLIDES.length - 1}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white cursor-pointer"
            aria-label="Keyingi slayd"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="ml-2 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-600 text-xs font-medium text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Chiqish</span>
          </button>
        </div>
      </div>

      {/* Main Slide Canvas */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex items-start justify-center">
        <div className="w-full max-w-[1160px] bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-2xl">
          <div className="text-xs font-medium text-teal-800 mb-1">{current.subtitle}</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-200">
            {current.title}
          </h2>

          {slideIdx === 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed">{CORE_GOALS.scopeNote}</p>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                  <div><strong>Bemorlar:</strong> {CORE_GOALS.patientGoal}</div>
                  <div><strong>Tashkilotlar:</strong> {CORE_GOALS.organizationGoal}</div>
                </div>
                <div className="text-xs font-semibold text-slate-900">15 Ishtirokchi:</div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  {ECOSYSTEM_PARTICIPANTS.join(' · ')}
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {WORKING_RULES.map((r) => (
                  <div key={r.num} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800">
                    <span className="font-mono text-teal-800 font-semibold mr-1">{r.num}.</span>
                    {r.rule}
                  </div>
                ))}
              </div>
            </div>
          )}

          {slideIdx === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PLATFORM_PARTS.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-mono text-teal-800 font-semibold mb-1">
                    {p.code}. {p.title}
                  </div>
                  <div className="text-xs text-slate-500 mb-2">{p.subtitle}</div>
                  <div className="text-xs text-slate-700 leading-relaxed">
                    {p.features.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          )}

          {slideIdx === 2 && (
            <div className="space-y-5">
              <div className="p-4 rounded-lg bg-slate-900 text-white text-xs">
                <strong>Multi-Tenancy (Bo‘lim 5):</strong> {MULTI_TENANCY_DATA.organizationTypes.join(', ')} — alohida{' '}
                {MULTI_TENANCY_DATA.isolatedResources.join(', ')}. Backend query tenant chegarasini tekshiradi.
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ROLES_DATA.map((r) => (
                  <div key={r.code} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <div className="font-semibold text-slate-900">
                      <span className="font-mono text-teal-800 mr-1.5">{r.code}</span>
                      {r.name}
                    </div>
                    <div className="text-slate-600 mt-1">{r.summary}</div>
                    <div className="text-amber-900 mt-1.5 font-medium">Cheklov: {r.restrictions[0]}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slideIdx === 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {HOSPITAL_SUBMODULES.map((m) => (
                <div key={m.id} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                  <div className="font-semibold text-slate-900 mb-1">{m.title}</div>
                  <div className="text-slate-600 mb-1.5">{m.summary}</div>
                  <div className="text-slate-700">{m.items.slice(0, 4).join(' · ')}...</div>
                </div>
              ))}
            </div>
          )}

          {slideIdx === 4 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PHARMACY_SUBMODULES.map((m) => (
                  <div key={m.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <div className="font-semibold text-slate-900 mb-1">{m.title}</div>
                    <div className="text-slate-600">{m.summary}</div>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-4 p-4 rounded-xl bg-teal-50/70 border border-teal-200 text-xs space-y-2">
                <div className="font-bold text-slate-900">{DRUG_ENCYCLOPEDIA.title}</div>
                <p className="text-slate-700">{DRUG_ENCYCLOPEDIA.searchResults.join(' · ')}</p>
                <p className="text-amber-900 font-medium">{DRUG_ENCYCLOPEDIA.clinicalRules[0]}</p>
              </div>
            </div>
          )}

          {slideIdx === 5 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-sm font-bold text-slate-900">9. Xarita va Geolocation</div>
                <p><strong>Obyektlar:</strong> {CLINICAL_MODULES.mapAndGeo.entities.join(', ')}</p>
                <p><strong>Funksiyalar:</strong> {CLINICAL_MODULES.mapAndGeo.functions.join(', ')}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-sm font-bold text-slate-900">10. Online Konsultatsiya</div>
                <p><strong>Turlar:</strong> {CLINICAL_MODULES.telemedicine.types.join(', ')}</p>
                <p><strong>11 qadam:</strong> {CLINICAL_MODULES.telemedicine.workflow.join(' ')}</p>
                <p className="text-amber-900">{CLINICAL_MODULES.telemedicine.recordingRule}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-sm font-bold text-slate-900">11. Laboratoriya va Diagnostika</div>
                <p><strong>Diagnostika:</strong> {CLINICAL_MODULES.labAndDiagnostics.diagnosticTypes.join(', ')}</p>
                <p><strong>Lab:</strong> {CLINICAL_MODULES.labAndDiagnostics.labItems.join(', ')}</p>
                <p className="text-slate-600">{CLINICAL_MODULES.labAndDiagnostics.referenceNote}</p>
              </div>
            </div>
          )}

          {slideIdx === 6 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="text-base font-bold text-slate-900">{CLINICAL_MODULES.emr.title}</div>
                <p><strong>14 bo‘lim:</strong> {CLINICAL_MODULES.emr.sections.join(', ')}</p>
                <p><strong>Versiyalash:</strong> {CLINICAL_MODULES.emr.versioningFields.join(', ')}</p>
                <p className="text-amber-900 font-medium">{CLINICAL_MODULES.emr.rules.join(' ')}</p>
              </div>
              <div className="p-5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-3">
                <div className="text-base font-bold text-rose-950">{CLINICAL_MODULES.emergency.title}</div>
                <p className="text-rose-900">{CLINICAL_MODULES.emergency.features.join(' · ')}</p>
                <p className="text-rose-950 font-semibold">{CLINICAL_MODULES.emergency.safetyRule}</p>
              </div>
            </div>
          )}

          {slideIdx === 7 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">14. To‘lov Tizimi</div>
                <p>{PLATFORM_COMMERCIAL_AND_DISCOVERY.payments.methods.join(', ')}</p>
                <p className="font-mono">{PLATFORM_COMMERCIAL_AND_DISCOVERY.payments.statuses.join(' · ')}</p>
                <p>{PLATFORM_COMMERCIAL_AND_DISCOVERY.payments.security.join(', ')}</p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">15–18. Daromad, Bildirishnoma, Sharh, Qidiruv</div>
                <p><strong>8 Daromad manbai</strong> · <strong>11 Tarif maydoni</strong></p>
                <p><strong>5 Kanal (16 tur)</strong> + Queue & Retry</p>
                <p><strong>Global Qidiruv:</strong> O‘zbek, Rus, Ingliz + Fuzzy typo</p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">19. Analitika</div>
                <p>Platforma (14), Shifoxona (9), Dorixona (12) ko‘rsatkichlari.</p>
                <p className="text-teal-900 font-medium">{PLATFORM_COMMERCIAL_AND_DISCOVERY.analytics.performanceRule}</p>
              </div>
            </div>
          )}

          {slideIdx === 8 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">20–21. Audit (19) & Xavfsizlik (23)</div>
                <p>{AUDIT_AND_SECURITY.audit.actions.join(', ')}</p>
                <p className="font-medium text-slate-900">{AUDIT_AND_SECURITY.audit.immutabilityRule}</p>
                <p>{AUDIT_AND_SECURITY.security.controls.join(' · ')}</p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">29–30. O‘zbekiston Qonunchiligi & AI Moduli</div>
                <p>{LEGAL_AI_AND_EXPANSION.legal.areas.join(', ')}</p>
                <p className="text-teal-900 font-medium">{LEGAL_AI_AND_EXPANSION.legal.policyLayerNote}</p>
                <p className="text-rose-900"><strong>AI Taqiqlari:</strong> {LEGAL_AI_AND_EXPANSION.aiModule.prohibited.join(', ')}</p>
              </div>
            </div>
          )}

          {slideIdx === 9 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">22. 52 ta Ma’lumotlar Bazasi Entity</div>
                {DATABASE_ARCHITECTURE.groups.map((g) => (
                  <p key={g.id}><strong>{g.title}:</strong> {g.entities.map((e) => e.name).join(', ')}</p>
                ))}
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">23–26. Backend (21), API (18), UI (6), Storage</div>
                <p>{BACKEND_ARCHITECTURE.modules.join(', ')}</p>
                <p><strong>API:</strong> {API_DESIGN.architecture}</p>
                <p><strong>Storage:</strong> {FRONTEND_AND_STORAGE.fileStorage.securityControls.join(', ')}</p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">32. State Machine Qoidalari</div>
                <p className="font-mono">{STATE_MACHINE_FLOWS.appointment.happyPath.join(' → ')}</p>
                <p>{STATE_MACHINE_FLOWS.transitionRules.join(' · ')}</p>
              </div>
            </div>
          )}

          {slideIdx === 10 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">27–28. Testing & DevOps</div>
                <p><strong>Security tests:</strong> {TESTING_AND_DEVOPS.testing.securityTests.join(', ')}</p>
                <p><strong>E2E:</strong> Shifoxona (6 qadam) & Dorixona (10 qadam)</p>
                <p><strong>Infra:</strong> {TESTING_AND_DEVOPS.devops.databaseRule}</p>
                <p><strong>Redis:</strong> {TESTING_AND_DEVOPS.devops.redisUses.join(', ')}</p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">31 & 33. Kengayish Modullari & Scalability</div>
                {LEGAL_AI_AND_EXPANSION.additionalModules.modules.map((m) => (
                  <p key={m.name}><strong>{m.name}:</strong> {m.items.join(', ')}</p>
                ))}
                <p><strong>Scalability:</strong> {LEGAL_AI_AND_EXPANSION.scalability.practices.join(', ')}</p>
              </div>
            </div>
          )}

          {slideIdx === 11 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">34–35. 5 Faza va 10 ta Arxitektura Natijasi</div>
                {ROADMAP_AND_GOVERNANCE.phases.map((p) => (
                  <p key={p.phase}><strong>{p.phase}:</strong> {p.items.join(', ')}</p>
                ))}
              </div>
              <div className="p-4 rounded-lg bg-slate-900 text-white space-y-2">
                <div className="font-bold text-teal-400">36–37. Kod Talablari va Yakuniy Majburiyat</div>
                <p>{ROADMAP_AND_GOVERNANCE.codingRules.join(' · ')}</p>
                <p className="text-slate-300 pt-2 border-t border-slate-700">
                  {ROADMAP_AND_GOVERNANCE.finalCommitments.join(' · ')}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Slide Jump Dots / Numbers */}
      <div className="px-6 py-3 bg-slate-900 border-t border-slate-800 flex items-center justify-center gap-1.5 overflow-x-auto">
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSlideIdx(idx)}
            className={`px-2.5 py-1 rounded text-xs font-mono tabular-nums transition-colors cursor-pointer ${
              idx === slideIdx
                ? 'bg-teal-600 text-white font-semibold'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {String(idx + 1).padStart(2, '0')}
          </button>
        ))}
      </div>
    </div>
  );
}
