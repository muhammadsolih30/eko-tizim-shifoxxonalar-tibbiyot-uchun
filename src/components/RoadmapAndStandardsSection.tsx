import { useState } from 'react';
import { ROADMAP_AND_GOVERNANCE } from '../data/engineeringGovernanceAndRoadmap';
import { SectionHeader } from './SectionHeader';

export function RoadmapAndStandardsSection() {
  const [activePhaseIdx, setActivePhaseIdx] = useState<number>(0);

  return (
    <section id="yol-xaritasi" className="py-16 lg:py-24 border-t border-slate-200 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          index="06"
          eyebrow="Bo‘limlar 34, 35, 36 va 37"
          title="Ishlab Chiqish Bosqichlari, Papka Tuzilmasi, Kod Talablari va Yakuniy Majburiyat"
          description="Loyihani bir vaqtning o‘zida tartibsiz yozish o‘rniga 5 ta aniq fazaga, 7 ta muhandislik bosqichiga va qat’iy TypeScript + arxitektura standartlariga bo‘lingan yo‘l xaritasi."
        />

        {/* Section 34: 5 Phases Roadmap */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h3 className="text-xl font-bold text-slate-900">
              34. Ishlab Chiqish Bosqichlari (Phase 1 – Phase 5)
            </h3>
            <span className="text-xs text-slate-600">{ROADMAP_AND_GOVERNANCE.phaseEndRule}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
            {ROADMAP_AND_GOVERNANCE.phases.map((p, idx) => {
              const active = idx === activePhaseIdx;
              return (
                <button
                  key={p.phase}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-900 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className={`text-xs font-mono mb-1 tabular-nums ${active ? 'text-teal-300' : 'text-teal-800'}`}>
                    Faza 0{idx + 1}
                  </div>
                  <div className="font-semibold text-sm">{p.phase.split(' — ')[1]}</div>
                  <div className={`text-xs mt-1 tabular-nums ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                    {p.items.length} ta modul
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-6 rounded-xl border border-slate-200 bg-white">
            <div className="text-sm font-bold text-slate-900 mb-3">
              {ROADMAP_AND_GOVERNANCE.phases[activePhaseIdx].phase} tarkibi:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {ROADMAP_AND_GOVERNANCE.phases[activePhaseIdx].items.map((item, i) => (
                <div
                  key={item}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800"
                >
                  <span className="font-mono text-xs text-teal-800 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 35: Stage 1 (10 Deliverables) + 7-Step AI Execution + Folder Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
            <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 35</div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Birinchi Bosqich (10 ta Arxitektura Hujjati) va 7 Qadamli Tartib
            </h3>

            <div className="mb-6">
              <div className="text-xs font-semibold text-slate-600 mb-2.5">
                Birinchi bosqich natijalari (10/10):
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ROADMAP_AND_GOVERNANCE.aiWorkflow.stage1Deliverables.map((d) => (
                  <div key={d} className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800">
                    {d}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-600 mb-2.5">
                7 Bosqichli Amaliy Rivojlantirish Tartibi:
              </div>
              <ul className="space-y-2">
                {ROADMAP_AND_GOVERNANCE.aiWorkflow.executionSteps.map((step) => (
                  <li key={step} className="text-xs sm:text-sm text-slate-700 py-1.5 border-b border-slate-100 last:border-0">
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 35.8 Folder Structure */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-900 text-slate-100">
            <div className="text-xs font-medium text-teal-400 mb-1">Bo‘lim 35.8 · Folder Structure</div>
            <h3 className="text-xl font-bold text-white mb-4">Monorepo va Modular Monolith Tuzilmasi</h3>
            <pre className="text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed bg-slate-950/60 p-4 rounded-lg border border-slate-800">
              {ROADMAP_AND_GOVERNANCE.folderStructure}
            </pre>
          </div>
        </div>

        {/* Section 36: Coding Rules & Tech Stack Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
            <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 36</div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">15 ta Kod Yozish Talabi</h3>
            <ul className="space-y-2">
              {ROADMAP_AND_GOVERNANCE.codingRules.map((rule, idx) => (
                <li key={rule} className="flex items-center gap-3 text-sm text-slate-800 py-1 border-b border-slate-100 last:border-0">
                  <span className="font-mono text-xs text-teal-800 tabular-nums w-5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
            <div className="text-xs font-medium text-teal-800 mb-1">Bo‘lim 36 · Texnologik Qarorlar</div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Variantlar Solishtiruvi va Tanlov Sabablari</h3>
            <div className="space-y-4">
              {ROADMAP_AND_GOVERNANCE.techComparison.map((tc) => (
                <div key={tc.layer} className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                    <span className="font-semibold text-sm text-slate-900">{tc.layer}</span>
                    <span className="text-xs font-mono text-teal-800 font-semibold">{tc.chosen}</span>
                  </div>
                  <div className="text-xs text-slate-500 mb-2">Solishtirilgan: {tc.options}</div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{tc.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 37: Final Commitment */}
        <div className="p-6 sm:p-10 rounded-xl border border-slate-200 bg-slate-900 text-white">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-medium text-teal-400 mb-1">Bo‘lim 37 · Yakuniy Talab</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white text-balance">
              Professional, Xavfsiz va Kengaytiriladigan Healthcare Super Platforma Standarti
            </h3>
            <p className="text-sm text-slate-300 mt-2">
              Har bir bosqichda nima yaratilgani, nima ishlayotgani, qanday test qilingani va keyingi bosqich rejasi shaffof hisobot bilan taqdim etiladi.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {ROADMAP_AND_GOVERNANCE.finalCommitments.map((c, idx) => (
              <div key={c} className="p-3.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-200 leading-relaxed">
                <div className="font-mono text-teal-400 mb-1 tabular-nums">{String(idx + 1).padStart(2, '0')}</div>
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
