import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { OFFICIAL_SIMPL_PORTALS, PactePage } from '../../data/pacteData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PACTE_DATA_L10N } from '../../i18n/pacteDataL10n';
import { PACTE_COPY } from '../../i18n/pacteTranslations';
import { HalftoneWaveBackground } from '../HalftoneWaveBackground';
import { formatMon, PacteOtherDoors } from './PacteShared';

interface PacteAgirViewProps {
  onSelectPage: (page: PactePage) => void;
  onOpenPaymentModal: () => void;
}

const STEPS_STORAGE_KEY = 'pc_steps';

function loadCompletedSteps(): number[] {
  try {
    const raw = window.localStorage.getItem(STEPS_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as number[];
  } catch {
    // ignore
  }
  return [];
}

export const PacteAgirView: React.FC<PacteAgirViewProps> = ({
  onSelectPage,
  onOpenPaymentModal,
}) => {
  const { locale, currencyUnit } = useLanguage();
  const copy = PACTE_COPY[locale];
  const data = PACTE_DATA_L10N[locale];

  const [completedSteps, setCompletedSteps] = useState<number[]>(loadCompletedSteps);
  const [openDetails, setOpenDetails] = useState<Record<number, boolean>>({});
  const [annualRevenueDH, setAnnualRevenueDH] = useState<number>(240000);
  const [activityType, setActivityType] = useState<'services' | 'commerce'>('services');

  const toggleStep = (idx: number) => {
    setCompletedSteps((prev) => {
      const next = prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx];
      try {
        window.localStorage.setItem(STEPS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const rate = activityType === 'services' ? 0.01 : 0.005;
  const threeYearTaxFull = annualRevenueDH * rate * 3;
  const creditCapacityFull = annualRevenueDH * 0.65;
  const creditCapacityPartial = annualRevenueDH * 0.1;

  return (
    <main className="py-10 pb-14">
      <div className="max-w-[1040px] mx-auto px-5">
        <div className="bg-[#FFF8F8]/96 border border-[#2A0B0E]/18 rounded-2xl p-6 sm:p-8 shadow-[0_8px_28px_rgba(42,11,14,0.06)]">
          <h2 className="font-pacte-display font-extrabold text-[clamp(1.75rem,3.8vw,2.4rem)] text-[#2A0B0E] mb-1.5">
            {copy.agir.title}
          </h2>
          <p className="text-[#6B363B] max-w-[64ch] mb-6 text-[0.95rem]">{copy.agir.subtitle}</p>

          {/* 1. Simulateur d'attractivité sur 3 ans */}
          <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5 mb-6">
            <h3 className="font-pacte-display font-extrabold text-[1.3rem] text-[#2A0B0E]">
              {copy.agir.simTitle}
            </h3>
            <p className="text-xs text-[#6B363B] mt-1 mb-4">{copy.agir.simSub}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label
                  htmlFor="sim-ca"
                  className="block font-semibold text-xs text-[#2A0B0E] mb-1"
                >
                  {copy.agir.simCaLabel}
                </label>
                <input
                  id="sim-ca"
                  type="number"
                  min={20000}
                  max={2000000}
                  step={10000}
                  value={annualRevenueDH}
                  onChange={(e) =>
                    setAnnualRevenueDH(
                      Math.max(20000, Math.min(2000000, Number(e.target.value) || 20000))
                    )
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#2A0B0E]/20 bg-[#FFF8F8] text-[#2A0B0E] text-sm font-semibold tabular-nums focus:outline-none focus:border-[#C92A32]"
                />
              </div>
              <div>
                <label
                  htmlFor="sim-type"
                  className="block font-semibold text-xs text-[#2A0B0E] mb-1"
                >
                  {copy.agir.simTypeLabel}
                </label>
                <select
                  id="sim-type"
                  value={activityType}
                  onChange={(e) => setActivityType(e.target.value as 'services' | 'commerce')}
                  className="w-full px-3 py-2 rounded-lg border border-[#2A0B0E]/20 bg-[#FFF8F8] text-[#2A0B0E] text-sm focus:outline-none focus:border-[#C92A32]"
                >
                  <option value="services">{copy.agir.simTypeServices}</option>
                  <option value="commerce">{copy.agir.simTypeCommerce}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="rounded-xl p-4 bg-[#EAF7F0] border border-[#18794E]/40">
                <div className="text-xs font-bold text-[#18794E]">{copy.agir.simFullTitle}</div>
                <div className="font-pacte-display font-extrabold text-xl text-[#2A0B0E] mt-1 tabular-nums">
                  {copy.agir.simOver3Years(formatMon(threeYearTaxFull, currencyUnit, locale))}
                </div>
                <ul className="mt-2.5 text-xs text-[#2A0B0E] space-y-1.5 list-disc ps-4">
                  {copy.agir
                    .simFullPoints(formatMon(creditCapacityFull, currencyUnit, locale))
                    .map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                </ul>
              </div>

              <div className="rounded-xl p-4 bg-[#F7ECEC] border border-[#2A0B0E]/18">
                <div className="text-xs font-bold text-[#B5222A]">{copy.agir.simPartialTitle}</div>
                <div className="font-pacte-display font-extrabold text-xl text-[#6B363B] mt-1 tabular-nums">
                  {copy.agir.simPartialHeadline}
                </div>
                <ul className="mt-2.5 text-xs text-[#6B363B] space-y-1.5 list-disc ps-4">
                  {copy.agir
                    .simPartialPoints(formatMon(creditCapacityPartial, currencyUnit, locale))
                    .map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 2. Accompagnement vers le formel */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mb-2">
            {copy.agir.journeyTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {copy.agir.journeySteps.map(([title, desc]) => (
              <div key={title} className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-4">
                <b className="text-sm text-[#B5222A]">{title}</b>
                <p className="text-xs text-[#6B363B] mt-1.5">{desc}</p>
              </div>
            ))}
          </div>

          {/* 3. Portails officiels SIMPL & Échéances */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mb-2">
            {copy.agir.portalsTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-6">
            {OFFICIAL_SIMPL_PORTALS.map((portal) => {
              const l10n = data.portals[portal.code] ?? portal;
              return (
                <div
                  key={portal.code}
                  className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-pacte-display font-bold text-base text-[#2A0B0E]">
                        {l10n.code} — {l10n.title}
                      </span>
                      <a
                        href={portal.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#B5222A] hover:underline shrink-0"
                      >
                        <span>{copy.agir.accessPortal}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <p className="text-xs text-[#6B363B] mt-1.5">{l10n.description}</p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#2A0B0E]/12 text-xs text-[#2A0B0E]">
                    <b>{copy.agir.deadlinesLabel}</b> {l10n.deadline}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick trigger to pay right away */}
          <div className="relative overflow-hidden text-[#FFF8F8] rounded-xl p-5 mb-6 flex flex-wrap items-center justify-between gap-4 border border-[#7D141B]">
            <HalftoneWaveBackground variant="crimson-card" />
            <div className="relative z-10">
              <b className="font-pacte-display text-lg text-[#FFF8F8]">{copy.agir.readyTitle}</b>
              <p className="text-xs text-[#FFF0F0]/90 mt-1">{copy.agir.readyDesc}</p>
            </div>
            <div className="relative z-10 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenPaymentModal}
                className="px-5 py-2 rounded-full bg-[#FFF8F8] text-[#2A0B0E] border border-[#FFF8F8] font-bold text-sm hover:bg-[#F7ECEC] active:scale-[0.98] transition-all cursor-pointer"
              >
                {copy.agir.payNowBtn}
              </button>
              <button
                type="button"
                onClick={() => onSelectPage('voir')}
                className="px-5 py-2 rounded-full bg-[#2A0B0E]/45 text-[#FFF8F8] border border-[#FFF8F8]/35 font-semibold text-sm hover:bg-[#2A0B0E]/65 cursor-pointer"
              >
                {copy.agir.seeTendersBtn}
              </button>
            </div>
          </div>

          {/* 4. Interactive 6-step checklist */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mb-2">
            {copy.agir.checklistTitle}
          </h3>
          <p className="text-[#6B363B] text-[0.9rem] mb-3">{copy.agir.checklistSub}</p>
          <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl overflow-hidden">
            {copy.agir.steps.map(([title, sub, detail], idx) => {
              const isDone = completedSteps.includes(idx);
              const isDetailOpen = !!openDetails[idx];
              return (
                <div
                  key={title}
                  className="flex gap-3 items-start justify-between p-4 border-b border-[#2A0B0E]/15 last:border-b-0"
                >
                  <div className="flex-1">
                    <label className="flex gap-3 items-start cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleStep(idx)}
                        className="w-5 h-5 mt-0.5 shrink-0 accent-[#C92A32]"
                      />
                      <div>
                        <b className={isDone ? 'line-through text-[#6B363B]' : 'text-[#2A0B0E]'}>
                          {title}
                        </b>
                        <br />
                        <small className="text-[#6B363B]">{sub}</small>
                      </div>
                    </label>
                    {isDetailOpen && (
                      <p className="mt-2.5 ms-8 p-3 bg-[#F7ECEC] rounded-lg text-[0.88rem] text-[#6B363B]">
                        {detail}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDetails((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="px-4 py-1.5 rounded-full bg-[#FFF8F8] text-[#B5222A] border border-[#2A0B0E]/20 text-[0.85rem] font-semibold hover:border-[#C92A32] shrink-0 cursor-pointer"
                  >
                    {isDetailOpen ? copy.agir.closeBtn : copy.agir.detailsBtn}
                  </button>
                </div>
              );
            })}
          </div>

          <p className="text-[0.78rem] text-[#6B363B] mt-3">{copy.agir.checklistFoot}</p>

          <PacteOtherDoors skip="agir" onSelectPage={onSelectPage} />
        </div>
      </div>
    </main>
  );
};
