import React from 'react';
import { PACTE_INDICATORS, PactePage } from '../../data/pacteData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PACTE_DATA_L10N } from '../../i18n/pacteDataL10n';
import { PACTE_COPY } from '../../i18n/pacteTranslations';

export function formatMon(n: number, cur = 'DH', locale: 'en' | 'fr' | 'ar' = 'fr'): string {
  const numLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
  return `${Math.round(n).toLocaleString(numLocale)} ${cur || 'DH'}`;
}

export const Sparkline: React.FC<{ data: number[]; color: string; label?: string }> = ({
  data,
  color,
  label = '12-month trend',
}) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const points = data
    .map((v, i) => `${i * 10},${28 - ((v - min) / (max - min || 1)) * 24}`)
    .join(' ');

  return (
    <svg width="110" height="30" role="img" aria-label={label}>
      <polyline fill="none" stroke={color} strokeWidth="2" points={points} />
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
    <div className="space-y-2.5">
      {PACTE_INDICATORS.map((ind, idx) => {
        const col = STATUS_COLOR[ind.status];
        const l10n = data.indicators[idx] ?? ind;
        return (
          <div
            key={ind.name}
            className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-center shadow-[0_2px_10px_rgba(42,11,14,0.04)]"
          >
            <div>
              <div className="flex items-center flex-wrap gap-1.5">
                <span
                  className="inline-block w-3 h-3 rounded-[3px] shrink-0"
                  style={{ backgroundColor: col }}
                />
                <strong className="text-[1rem] text-[#2A0B0E]">{l10n.name}</strong>
                <span className="text-[#6B363B]">·</span>
                <strong className="text-[0.82rem]" style={{ color: col }}>
                  {copy.indStatus[ind.status]}
                </strong>
              </div>
              <div className="text-[0.78rem] text-[#6B363B] mt-2">
                {l10n.measure}. {copy.indObjective}{' '}
                <strong className="text-[#2A0B0E]">{l10n.objective}</strong> · {copy.indFrequency}{' '}
                {l10n.frequency} · {copy.indCommitment} {l10n.commitment} · {copy.indUpdated}{' '}
                {l10n.updatedAt} · {copy.indSource} {l10n.source}
              </div>
            </div>

            <div className="md:text-end font-bold tabular-nums">
              <div className="text-[#2A0B0E]">{l10n.result}</div>
              <small className="block text-[#6B363B] font-normal">{copy.indTrend}</small>
              <Sparkline data={ind.history} color={col} label={copy.indTrend} />
            </div>
          </div>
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
