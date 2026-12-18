import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  FES_MEKNES_CITIES,
  PactePage,
  PacteProposal,
  SEED_PROPOSALS,
} from '../../data/pacteData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PACTE_DATA_L10N } from '../../i18n/pacteDataL10n';
import { PACTE_COPY } from '../../i18n/pacteTranslations';
import { PublicTender } from '../../types/daribati';
import { PacteOtherDoors } from './PacteShared';

interface PacteParticiperViewProps {
  onSelectPage: (page: PactePage) => void;
  tenders: PublicTender[];
  tenderPriorityOrder: string[];
  userVotes: Record<string, string>;
  isPremiumUnlocked: boolean;
}

const PROPOSALS_KEY = 'pc_proposals_v2';
const RATINGS_KEY = 'pc_ratings_v1';

function loadProposals(): PacteProposal[] {
  try {
    const raw = window.localStorage.getItem(PROPOSALS_KEY);
    if (raw) return JSON.parse(raw) as PacteProposal[];
  } catch {
    // ignore
  }
  return SEED_PROPOSALS;
}

export const PacteParticiperView: React.FC<PacteParticiperViewProps> = ({
  onSelectPage,
  tenders,
  tenderPriorityOrder,
  userVotes,
  isPremiumUnlocked,
}) => {
  const { locale } = useLanguage();
  const copy = PACTE_COPY[locale];
  const data = PACTE_DATA_L10N[locale];

  const [proposals, setProposals] = useState<PacteProposal[]>(loadProposals);
  const [rating, setRating] = useState(0);
  const [ratingComment, setRatingComment] = useState('');
  const [ratingMsg, setRatingMsg] = useState<{ text: string; err?: boolean } | null>(null);

  const [themeIdx, setThemeIdx] = useState(0);
  const [regionFilter, setRegionFilter] = useState(FES_MEKNES_CITIES[0]);
  const [ideaText, setIdeaText] = useState('');
  const [ideaMsg, setIdeaMsg] = useState<{ text: string; err?: boolean } | null>(null);

  const examinedCount = proposals.filter((p) => p.status !== 'Reçue').length;
  const retainedCount = proposals.filter((p) => p.status === 'Retenue').length;

  const orderedTenders = tenderPriorityOrder
    .map((id) => tenders.find((t) => t.id === id))
    .filter((t): t is PublicTender => Boolean(t));

  const handleRatingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) {
      setRatingMsg({ text: copy.participer.surveyErr, err: true });
      return;
    }
    try {
      const existing = JSON.parse(window.localStorage.getItem(RATINGS_KEY) || '[]') as unknown[];
      existing.unshift({ n: rating, x: ratingComment.trim(), ts: Date.now() });
      window.localStorage.setItem(RATINGS_KEY, JSON.stringify(existing));
    } catch {
      // ignore
    }
    setRating(0);
    setRatingComment('');
    setRatingMsg({ text: copy.participer.surveyOk });
  };

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = ideaText.trim();
    if (trimmed.length < 5) {
      setIdeaMsg({ text: copy.participer.ideaErr, err: true });
      return;
    }
    const chosenTheme = copy.participer.themes[themeIdx] ?? copy.participer.themes[0];
    const chosenCity = data.cities[regionFilter] ?? regionFilter;
    const next: PacteProposal[] = [
      {
        id: `prop-${Date.now()}`,
        theme: chosenTheme,
        region: `${data.regionName} (${chosenCity})`,
        status: 'Reçue',
        text: trimmed,
        ts: Date.now(),
      },
      ...proposals,
    ];
    setProposals(next);
    try {
      window.localStorage.setItem(PROPOSALS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setIdeaText('');
    setIdeaMsg({ text: copy.participer.ideaOk });
  };

  return (
    <main className="py-10 pb-14">
      <div className="max-w-[1040px] mx-auto px-5">
        <div className="bg-[#FFF8F8]/96 border border-[#2A0B0E]/18 rounded-2xl p-6 sm:p-8 shadow-[0_8px_28px_rgba(42,11,14,0.06)]">
          <h2 className="font-pacte-display font-extrabold text-[clamp(1.75rem,3.8vw,2.4rem)] text-[#2A0B0E] mb-1.5">
            {copy.participer.title}
          </h2>
          <p className="text-[#6B363B] max-w-[64ch] mb-6 text-[0.95rem]">
            {copy.participer.subtitle}
          </p>

          {/* Counters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-5">
            <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5">
              <div className="font-pacte-display font-extrabold text-[2.1rem] text-[#C92A32] leading-none tabular-nums">
                {proposals.length}
              </div>
              <span className="text-[#6B363B] text-[0.9rem] mt-1 block">
                {copy.participer.receivedLabel}
              </span>
            </div>
            <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5">
              <div className="font-pacte-display font-extrabold text-[2.1rem] text-[#B5222A] leading-none tabular-nums">
                {examinedCount}
              </div>
              <span className="text-[#6B363B] text-[0.9rem] mt-1 block">
                {copy.participer.examinedLabel}
              </span>
            </div>
            <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5">
              <div className="font-pacte-display font-extrabold text-[2.1rem] text-[#18794E] leading-none tabular-nums">
                {retainedCount}
              </div>
              <span className="text-[#6B363B] text-[0.9rem] mt-1 block">
                {copy.participer.retainedLabel}
              </span>
            </div>
          </div>

          {/* Retention panel */}
          <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5 mb-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#2A0B0E]/15">
              <div>
                <h3 className="font-pacte-display font-bold text-[1.15rem] text-[#2A0B0E]">
                  {copy.participer.retentionTitle}
                </h3>
                <p className="text-xs text-[#6B363B] mt-0.5">{copy.participer.retentionSub}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectPage('voir')}
                className="px-4 py-2 rounded-full bg-[#C92A32] text-[#FFF8F8] border border-[#7D141B] text-xs font-bold hover:bg-[#B5222A] active:scale-[0.98] transition-all cursor-pointer"
              >
                {copy.participer.goToVoirBtn}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <div className="text-xs font-bold text-[#6B363B] mb-2">
                  {copy.participer.priorityOrderLabel}
                </div>
                <div className="space-y-1.5">
                  {orderedTenders.map((tender, idx) => (
                    <div
                      key={tender.id}
                      className="flex items-center justify-between gap-2 text-xs py-2 px-3 rounded-lg bg-[#F7ECEC]"
                    >
                      <span className="truncate text-[#2A0B0E]">
                        <b className="text-[#B5222A] tabular-nums">#{idx + 1}</b>{' '}
                        {data.tenders[tender.id]?.title ?? tender.title}
                      </span>
                      <span className="text-[#6B363B] shrink-0">
                        {idx === 0 ? copy.participer.firstTag : `#${idx + 1}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-[#6B363B] mb-2">
                  {copy.participer.tendersVotesLabel(isPremiumUnlocked)}
                </div>
                <div className="space-y-1.5">
                  {tenders.map((tender) => {
                    const votedBidId = userVotes[tender.id];
                    const votedBid = tender.bids.find((b) => b.id === votedBidId);
                    return (
                      <div
                        key={tender.id}
                        className="flex items-center justify-between gap-2 text-xs py-2 px-3 rounded-lg bg-[#F7ECEC]"
                      >
                        <span className="font-semibold text-[#2A0B0E] truncate">
                          {data.tenders[tender.id]?.title ?? tender.title}
                        </span>
                        {votedBid ? (
                          <span className="inline-flex items-center gap-1 text-[#18794E] font-bold shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {votedBid.companyName}
                          </span>
                        ) : (
                          <span className="text-[#6B363B] shrink-0">{copy.participer.notVoted}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Forms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <form
              onSubmit={handleRatingSubmit}
              className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-pacte-display font-bold text-lg text-[#2A0B0E]">
                  {copy.participer.surveyTitle}
                </h3>
                <div className="text-[0.78rem] text-[#6B363B] mt-1">
                  {copy.participer.surveySub}
                </div>
                <label className="block font-semibold mt-3 mb-1 text-[0.9rem] text-[#2A0B0E]">
                  {copy.participer.surveyPrompt}
                </label>
                <div className="flex gap-1" role="group" aria-label={copy.participer.surveyTitle}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-label={`${n} / 5`}
                      onClick={() => setRating(n)}
                      className={`text-3xl leading-none cursor-pointer px-0.5 ${
                        n <= rating ? 'text-[#C92A32]' : 'text-[#DEC2C4]'
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <label
                  htmlFor="pacte-qc"
                  className="block font-semibold mt-3 mb-1 text-[0.9rem] text-[#2A0B0E]"
                >
                  {copy.participer.surveyCommentLabel}
                </label>
                <textarea
                  id="pacte-qc"
                  rows={2}
                  maxLength={300}
                  value={ratingComment}
                  onChange={(e) => setRatingComment(e.target.value)}
                  placeholder={copy.participer.surveyPlaceholder}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#2A0B0E]/20 bg-[#FFF8F8] text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="mt-3 px-5 py-2.5 rounded-full bg-[#C92A32] text-[#FFF8F8] border border-[#7D141B] font-semibold text-[0.95rem] hover:bg-[#B5222A] active:scale-[0.98] transition-all cursor-pointer"
                >
                  {copy.participer.surveySubmit}
                </button>
                <div
                  role="status"
                  className={`min-h-[1.4em] font-semibold mt-2 text-[0.9rem] ${
                    ratingMsg?.err ? 'text-[#C92A32]' : 'text-[#18794E]'
                  }`}
                >
                  {ratingMsg?.text}
                </div>
              </div>
            </form>

            <form
              onSubmit={handleProposalSubmit}
              className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-pacte-display font-bold text-lg text-[#2A0B0E]">
                  {copy.participer.ideaBoxTitle}
                </h3>
                <div className="text-[0.78rem] text-[#6B363B] mt-1">
                  {copy.participer.ideaBoxSub}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                  <div>
                    <label htmlFor="pacte-th" className="block font-semibold mb-1 text-[0.9rem] text-[#2A0B0E]">
                      {copy.participer.themeLabel}
                    </label>
                    <select
                      id="pacte-th"
                      value={themeIdx}
                      onChange={(e) => setThemeIdx(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-lg border border-[#2A0B0E]/20 bg-[#FFF8F8] text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                    >
                      {copy.participer.themes.map((tLabel, idx) => (
                        <option key={tLabel} value={idx}>
                          {tLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="pacte-tr" className="block font-semibold mb-1 text-[0.9rem] text-[#2A0B0E]">
                      {copy.participer.cityLabel}
                    </label>
                    <select
                      id="pacte-tr"
                      value={regionFilter}
                      onChange={(e) => setRegionFilter(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-[#2A0B0E]/20 bg-[#FFF8F8] text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                    >
                      {FES_MEKNES_CITIES.map((city) => (
                        <option key={city} value={city}>
                          {data.cities[city] ?? city}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <label htmlFor="pacte-tx" className="block font-semibold mt-3 mb-1 text-[0.9rem] text-[#2A0B0E]">
                  {copy.participer.ideaLabel}
                </label>
                <textarea
                  id="pacte-tx"
                  rows={3}
                  maxLength={600}
                  required
                  value={ideaText}
                  onChange={(e) => setIdeaText(e.target.value)}
                  placeholder={copy.participer.ideaPlaceholder}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#2A0B0E]/20 bg-[#FFF8F8] text-[#2A0B0E] focus:outline-none focus:border-[#C92A32]"
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="mt-3 px-5 py-2.5 rounded-full bg-[#C92A32] text-[#FFF8F8] border border-[#7D141B] font-semibold text-[0.95rem] hover:bg-[#B5222A] active:scale-[0.98] transition-all cursor-pointer"
                >
                  {copy.participer.ideaSubmit}
                </button>
                <div
                  role="status"
                  className={`min-h-[1.4em] font-semibold mt-2 text-[0.9rem] ${
                    ideaMsg?.err ? 'text-[#C92A32]' : 'text-[#18794E]'
                  }`}
                >
                  {ideaMsg?.text}
                </div>
              </div>
            </form>
          </div>

          {/* Consultations ouvertes */}
          <h3 className="font-pacte-display font-extrabold text-[1.5rem] text-[#2A0B0E] mt-10 mb-2">
            {copy.participer.consultationsTitle}
          </h3>
          <div className="bg-[#FFF8F8] border border-[#2A0B0E]/18 rounded-xl overflow-hidden">
            {proposals.slice(0, 10).map((p) => {
              const col =
                p.status === 'Retenue'
                  ? '#18794E'
                  : p.status === 'Examinée'
                  ? '#B5222A'
                  : '#6B363B';
              const seedCopy = data.seedProposals[p.id];
              const themeLabel = seedCopy?.theme ?? p.theme;
              const regionLabel = seedCopy?.region ?? p.region;
              const statusLabel = seedCopy?.statusLabel ?? data.proposalStatuses[p.status];
              const textLabel = seedCopy?.text ?? p.text;

              return (
                <div key={p.id} className="p-4 border-b border-[#2A0B0E]/15 last:border-b-0">
                  <div className="text-[0.8rem]">
                    <b className="text-[#2A0B0E]">{themeLabel}</b> ·{' '}
                    <span className="text-[#6B363B]">{regionLabel}</span> ·{' '}
                    <b style={{ color: col }}>{statusLabel}</b>
                  </div>
                  <div className="mt-1 text-[0.94rem] text-[#2A0B0E]">{textLabel}</div>
                </div>
              );
            })}
          </div>

          <PacteOtherDoors skip="participer" onSelectPage={onSelectPage} />
        </div>
      </div>
    </main>
  );
};
