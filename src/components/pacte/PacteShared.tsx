import React from 'react';
import { PACTE_INDICATORS, PactePage } from '../../data/pacteData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PACTE_DATA_L10N } from '../../i18n/pacteDataL10n';
import { PACTE_COPY } from '../../i18n/pacteTranslations';

export function formatMon(n: number, cur = 'DH', locale: 'en' | 'fr' | 'ar' = 'fr'): string {
  const numLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
  return `${Math.round(n).toLocaleString(numLocale)} ${cur || 'DH'}`;
}

export const Sparkline: React.FC<{
  data: number[];
  color: string;
  label?: string;
  uid?: string;
}> = ({ data, color, label = '12-month trend', uid = 'ind' }) => {
  const width = 280;
  const height = 82;
  const padX = 8;
  const padY = 10;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const coords = data.map((v, i) => {
    const x = padX + (i / Math.max(1, data.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (v - min) / range) * (height - padY * 2);
    return { x, y };
  });

  const linePoints = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const first = coords[0];
  const last = coords[coords.length - 1];
  const areaPath =
    coords.length > 0
      ? `M ${first.x.toFixed(1)} ${(height - padY + 4).toFixed(1)} ` +
        coords.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') +
        ` L ${last.x.toFixed(1)} ${(height - padY + 4).toFixed(1)} Z`
      : '';
  const gradId = `ind-area-${uid}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-[84px] overflow-visible"
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.24" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[0.25, 0.55, 0.85].map((ratio) => {
        const gy = (padY + ratio * (height - padY * 2)).toFixed(1);
        return (
          <line
            key={ratio}
            x1={padX}
            y1={gy}
            x2={width - padX}
            y2={gy}
            stroke="#2A0B0E"
            strokeOpacity="0.09"
            strokeDasharray="3 3"
          />
        );
      })}
      {areaPath && <path d={areaPath} fill={`url(#${gradId})`} />}
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={linePoints}
      />
      {last && (
        <>
          <circle cx={last.x} cy={last.y} r="5.5" fill={color} fillOpacity="0.2" />
          <circle cx={last.x} cy={last.y} r="3" fill={color} stroke="#FFF8F8" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
};

const STATUS_COLOR = {
  ok: '#18794E',
  md: '#9C5810',
  bd: '#C92A32',
} as const;

export const PacteIndicatorsList: React.FC = () => {
  const { locale } = useLanguage();
  const copy = PACTE_COPY[locale];
  const data = PACTE_DATA_L10N[locale];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {PACTE_INDICATORS.map((ind, idx) => {
        const col = STATUS_COLOR[ind.status];
        const l10n = data.indicators[idx] ?? ind;
        return (
          <article
            key={ind.name}
            className="flex flex-col gap-2.5 bg-[#F7ECEC]/65 border border-[#2A0B0E]/16 rounded-2xl p-3.5 shadow-[0_3px_14px_rgba(42,11,14,0.04)]"
          >
            {/* Top box: Visual trend chart */}
            <div className="bg-[#FFF8F8] border border-[#2A0B0E]/16 rounded-xl p-4">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-[3px] shrink-0"
                      style={{ backgroundColor: col }}
                    />
                    <h4 className="font-pacte-display text-[1rem] font-extrabold text-[#2A0B0E] leading-snug">
                      {l10n.name}
                    </h4>
                  </div>
                  <span
                    className="inline-block mt-1 text-[0.75rem] font-bold"
                    style={{ color: col }}
                  >
                    {copy.indStatus[ind.status]} · {copy.indTrend}
                  </span>
                </div>
                <div className="text-end shrink-0">
                  <div className="font-pacte-display text-[1.45rem] leading-none font-extrabold text-[#C92A32] tabular-nums">
                    {l10n.result}
                  </div>
                </div>
              </div>

              <div className="mt-1 pt-2 border-t border-[#2A0B0E]/10">
                <Sparkline
                  data={ind.history}
                  color={col}
                  label={`${l10n.name} — ${copy.indTrend}`}
                  uid={`idx-${idx}`}
                />
              </div>
            </div>

            {/* Bottom box: Structured 3-line details */}
            <div className="flex-1 bg-[#FFF8F8] border border-[#2A0B0E]/16 rounded-xl p-4 text-[0.82rem] text-[#6B363B] space-y-1.5 flex flex-col justify-between">
              <p className="text-[#2A0B0E] leading-snug">
                {l10n.measure}
              </p>
              <p className="leading-snug">
                <strong className="text-[#2A0B0E]">
                  {copy.indObjective} {l10n.objective}
                </strong>{' '}
                · {copy.indFrequency} {l10n.frequency} · {copy.indCommitment} {l10n.commitment}
              </p>
              <p className="text-[0.76rem] pt-1 border-t border-[#2A0B0E]/10 leading-snug">
                {copy.indUpdated} <strong className="text-[#2A0B0E]">{l10n.updatedAt}</strong> ·{' '}
                {copy.indSource} {l10n.source}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export const PacteOtherDoors: React.FC<{
  skip?: Exclude<PactePage, 'accueil' | 'profil'>;
  onSelectPage: (page: PactePage) => void;
}> = ({ skip, onSelectPage }) => {
  const { locale, dir } = useLanguage();
  const copy = PACTE_COPY[locale];

  const allKeys: Array<Exclude<PactePage, 'accueil' | 'profil'>> = [
    'comprendre',
    'voir',
    'participer',
    'agir',
  ];
  const keys = allKeys.filter((k) => k !== skip);

  return (
    <div className="mt-10 pt-6 border-t border-[#2A0B0E]/18">
      <b className="text-[0.9rem] text-[#6B363B] block">{copy.continueWith}</b>
      <div
        className={`grid grid-cols-1 gap-3 mt-3 ${
          keys.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'
        }`}
      >
        {keys.map((k) => {
          const [title, desc, cta] = copy.doors[k];
          const isMain = k === 'agir';
          return (
            <button
              key={k}
              type="button"
              onClick={() => onSelectPage(k)}
              className={`text-start rounded-xl p-4 border flex flex-col justify-between transition-all active:scale-[0.99] cursor-pointer ${
                isMain
                  ? 'bg-[#C92A32] text-[#FFF8F8] border-[#7D141B] hover:bg-[#B5222A] shadow-[0_6px_18px_rgba(181,34,42,0.22)]'
                  : 'bg-[#FFF8F8] text-[#2A0B0E] border-[#2A0B0E]/18 hover:border-[#C92A32]'
              }`}
            >
              <div>
                <h3 className="font-pacte-display text-[1.15rem] font-extrabold m-0">{title}</h3>
                <p
                  className={`mt-1 mb-3 text-[0.86rem] ${
                    isMain ? 'text-[#FFF0F0]' : 'text-[#6B363B]'
                  }`}
                >
                  {desc}
                </p>
              </div>
              <b
                className={`text-[0.88rem] ${
                  isMain ? 'text-[#FFF8F8]' : 'text-[#B5222A]'
                }`}
              >
                {cta} {dir === 'rtl' ? '←' : '→'}
              </b>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const PacteFigureCard: React.FC<{
  title: string;
  question: string;
  big: string;
  description: string;
  source: string;
  linkLabel?: string;
  onLinkClick?: () => void;
  smallBig?: boolean;
}> = ({
  title,
  question,
  big,
  description,
  source,
  linkLabel,
  onLinkClick,
  smallBig = false,
}) => {
  const { locale } = useLanguage();
  const copy = PACTE_COPY[locale];
  const resolvedLinkLabel = linkLabel ?? copy.accueil.seeDetail;

  return (
    <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5 flex flex-col justify-between shadow-[0_2px_10px_rgba(42,11,14,0.04)]">
      <div>
        <h3 className="font-pacte-display text-lg font-extrabold text-[#2A0B0E]">{title}</h3>
        <div className="text-[0.78rem] text-[#6B363B] mt-1">{question}</div>
        <div
          className={`font-pacte-display font-extrabold text-[#C92A32] leading-[1.1] mt-2.5 tabular-nums ${
            smallBig ? 'text-[1.65rem]' : 'text-[2.1rem]'
          }`}
        >
          {big}
        </div>
        <p className="mt-2 text-[0.92rem] text-[#2A0B0E]">{description}</p>
      </div>
      <div className="mt-4 pt-3 border-t border-[#2A0B0E]/12 flex flex-col gap-1">
        <span className="text-[0.78rem] text-[#6B363B]">
          {copy.indSource} {source}
        </span>
        {onLinkClick && (
          <button
            type="button"
            onClick={onLinkClick}
            className="text-start text-[#B5222A] font-semibold text-[0.9rem] hover:underline cursor-pointer"
          >
            {resolvedLinkLabel}
          </button>
        )}
      </div>
    </div>
  );
};
