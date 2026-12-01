import { useState } from 'react';
import { ShieldAlert, Check, Lock } from 'lucide-react';
import {
  PERMISSION_DIMENSIONS,
  ROLES_DATA,
  type PermissionLevel,
  type RoleDefinition,
} from '../data/rolesAndPermissions';
import { SectionHeader } from './SectionHeader';

const SCOPES: Array<'Barchasi' | RoleDefinition['scope']> = [
  'Barchasi',
  'Platforma',
  'Shifoxona',
  'Dorixona',
  'Logistika',
  'Bemor',
];

function levelStyle(level: PermissionLevel): string {
  switch (level) {
    case 'To‘liq':
      return 'text-emerald-800 bg-emerald-50 border-emerald-200';
    case 'Cheklangan':
      return 'text-amber-800 bg-amber-50 border-amber-200';
    case 'Faqat o‘zi':
      return 'text-sky-800 bg-sky-50 border-sky-200';
    case 'Yo‘q':
      return 'text-slate-500 bg-slate-100 border-slate-200';
  }
}

export function RolesAndRbacSection() {
  const [viewMode, setViewMode] = useState<'explorer' | 'matrix'>('explorer');
  const [selectedScope, setSelectedScope] = useState<'Barchasi' | RoleDefinition['scope']>('Barchasi');
  const [selectedRoleCode, setSelectedRoleCode] = useState<string>('4.1');

  const filteredRoles =
    selectedScope === 'Barchasi'
      ? ROLES_DATA
      : ROLES_DATA.filter((role) => role.scope === selectedScope);

  const selectedRole =
    ROLES_DATA.find((r) => r.code === selectedRoleCode) ?? filteredRoles[0] ?? ROLES_DATA[0];

  return (
    <section id="rollar" className="py-16 lg:py-24 border-t border-slate-200 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          index="02"
          eyebrow="Bo‘limlar 4 (4.1–4.17) va 35.5"
          title="17 ta Foydalanuvchi Roli va RBAC / ABAC Huquqlar Matritsasi"
          description="Har bir rol uchun 8 ta mustaqil huquq o‘lchovi (Ko‘rish, Yaratish, Tahrirlash, O‘chirish, Tasdiqlash, Eksport, Moliya, Xodim boshqaruvi) va tashkilot chegarasidagi qat’iy cheklovlar belgilangan."
        />

        {/* Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
            {SCOPES.map((scope) => (
              <button
                key={scope}
                type="button"
                onClick={() => {
                  setSelectedScope(scope);
                  const firstMatch =
                    scope === 'Barchasi' ? ROLES_DATA[0] : ROLES_DATA.find((r) => r.scope === scope);
                  if (firstMatch) setSelectedRoleCode(firstMatch.code);
                }}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedScope === scope
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {scope}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
            <button
              type="button"
              onClick={() => setViewMode('explorer')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'explorer'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Rollar Tafsiloti (17 ta)
            </button>
            <button
              type="button"
              onClick={() => setViewMode('matrix')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'matrix'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              RBAC Matritsa (17 × 8)
            </button>
          </div>
        </div>

        {viewMode === 'explorer' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Master Role List */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 max-h-[680px] overflow-y-auto">
              {filteredRoles.map((role) => {
                const isSelected = role.code === selectedRole.code;
                return (
                  <button
                    key={role.code}
                    type="button"
                    onClick={() => setSelectedRoleCode(role.code)}
                    className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer ${
                      isSelected ? 'bg-slate-900 text-white' : 'hover:bg-slate-50 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm">
                        <span className={`font-mono mr-2 tabular-nums ${isSelected ? 'text-teal-300' : 'text-teal-800'}`}>
                          {role.code}
                        </span>
                        {role.name}
                      </span>
                      <span className={`text-xs shrink-0 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                        {role.scope}
                      </span>
                    </div>
                    <p className={`text-xs mt-1 line-clamp-1 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {role.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Detail Inspector */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <span className="font-mono text-teal-800 font-semibold tabular-nums">Rol {selectedRole.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedRole.scope} doirasi</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedRole.rights.length} ta vakolat</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{selectedRole.name}</h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-6">{selectedRole.summary}</p>

              {/* Quick 8-permission strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                {PERMISSION_DIMENSIONS.map((dim) => {
                  const val = selectedRole.matrix[dim.key];
                  return (
                    <div
                      key={dim.key}
                      className={`px-3 py-2 rounded-lg border text-xs ${levelStyle(val)}`}
                    >
                      <div className="opacity-80 truncate">{dim.label}</div>
                      <div className="font-semibold mt-0.5">{val}</div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">Ruxsat etilgan huquqlar</h4>
                  <ul className="space-y-2">
                    {selectedRole.rights.map((right) => (
                      <li key={right} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{right}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-5">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">Qat’iy cheklovlar va ABAC</h4>
                  <div className="space-y-2.5">
                    {selectedRole.restrictions.map((rest) => (
                      <div
                        key={rest}
                        className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5"
                      >
                        <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{rest}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Full 17 x 8 Permission Matrix Table */
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-sm font-semibold text-slate-900">
                Barcha 17 ta rol bo‘yicha 8 o‘lchovli ruxsatlar matritsasi
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-teal-800" aria-hidden="true" />
                  <span>Break-glass access Super Admin uchun audit bilan ishlaydi</span>
                </span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Kod</th>
                    <th className="py-3 px-4">Rol nomi</th>
                    <th className="py-3 px-4">Doira</th>
                    {PERMISSION_DIMENSIONS.map((dim) => (
                      <th key={dim.key} className="py-3 px-3 text-center whitespace-nowrap">
                        {dim.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredRoles.map((role) => (
                    <tr
                      key={role.code}
                      onClick={() => {
                        setSelectedRoleCode(role.code);
                        setViewMode('explorer');
                      }}
                      className="hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <td className="py-2.5 px-4 font-mono text-teal-800 font-semibold tabular-nums">
                        {role.code}
                      </td>
                      <td className="py-2.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                        {role.name}
                      </td>
                      <td className="py-2.5 px-4 text-slate-500 whitespace-nowrap">{role.scope}</td>
                      {PERMISSION_DIMENSIONS.map((dim) => {
                        const val = role.matrix[dim.key];
                        return (
                          <td key={dim.key} className="py-2.5 px-2 text-center">
                            <span
                              className={`inline-block px-2 py-0.5 rounded border font-medium whitespace-nowrap ${levelStyle(
                                val
                              )}`}
                            >
                              {val}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
