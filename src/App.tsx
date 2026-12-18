import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CitizenProfileView } from './components/CitizenProfileView';
import { HalftoneWaveBackground } from './components/HalftoneWaveBackground';
import { LoginPage, LoginSuccessPayload } from './components/LoginPage';
import { PaymentModal } from './components/PaymentModal';
import { PacteAccueilView } from './components/pacte/PacteAccueilView';
import { PacteAgirView } from './components/pacte/PacteAgirView';
import { PacteComprendreView } from './components/pacte/PacteComprendreView';
import { PacteHeader } from './components/pacte/PacteHeader';
import { PacteParticiperView } from './components/pacte/PacteParticiperView';
import { PacteVoirView } from './components/pacte/PacteVoirView';
import { FES_MEKNES_TENDERS, PactePage } from './data/pacteData';
import { DEFAULT_CITIZEN_PROFILE } from './data/daribatiData';
import { useLanguage } from './i18n/LanguageContext';
import { PACTE_DATA_L10N } from './i18n/pacteDataL10n';
import { PACTE_COPY } from './i18n/pacteTranslations';
import {
  AllocationItem,
  CitizenProfile,
  PaymentMethod,
  TaxCategory,
  TaxReceipt,
} from './types/daribati';
import { calculateCivicRank } from './utils/civicRank';

const STORAGE_KEY = 'daribati_portal_state_v1';
const SESSION_AUTH_KEY = 'daribati_session_auth_v1';
const VALID_PAGES: PactePage[] = [
  'accueil',
  'comprendre',
  'voir',
  'participer',
  'agir',
  'profil',
];

const DEFAULT_TENDER_PRIORITY_ORDER = FES_MEKNES_TENDERS.map((t) => t.id);

interface PersistedState {
  profile: CitizenProfile;
  receipts: TaxReceipt[];
  userVotes: Record<string, string>;
  tenderPriorityOrder?: string[];
  paidPoolBySubSector: Record<string, number>;
}

function loadPersistedState(): PersistedState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
}

function readPageFromHash(): PactePage {
  const h = window.location.hash.slice(1) as PactePage;
  return VALID_PAGES.includes(h) ? h : 'accueil';
}

function loadSessionAuth(): { token: string; taxBillDH: number } | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { token?: unknown; taxBillDH?: unknown };
    if (typeof parsed.token === 'string' && parsed.token.length > 0) {
      return {
        token: parsed.token,
        taxBillDH:
          typeof parsed.taxBillDH === 'number' && Number.isFinite(parsed.taxBillDH)
            ? parsed.taxBillDH
            : 12000,
      };
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

export default function App() {
  const { t, dir, locale } = useLanguage();
  const pacteCopy = PACTE_COPY[locale];
  const pacteData = PACTE_DATA_L10N[locale];
  const persisted = useMemo(() => loadPersistedState(), []);
  const savedSession = useMemo(() => loadSessionAuth(), []);

  const [authToken, setAuthToken] = useState<string | null>(savedSession?.token ?? null);
  const [activePage, setActivePage] = useState<PactePage>(readPageFromHash);
  const [taxBillDH, setTaxBillDH] = useState<number>(savedSession?.taxBillDH ?? 1000);
  const [taxCategory, setTaxCategory] = useState<TaxCategory>(
    'IS — Impôt sur les Sociétés'
  );
  const [tenderPriorityOrder, setTenderPriorityOrder] = useState<string[]>(() => {
    const saved = persisted?.tenderPriorityOrder;
    if (
      saved &&
      saved.length === DEFAULT_TENDER_PRIORITY_ORDER.length &&
      DEFAULT_TENDER_PRIORITY_ORDER.every((id) => saved.includes(id))
    ) {
      return saved;
    }
    return DEFAULT_TENDER_PRIORITY_ORDER;
  });
  const [paidPoolBySubSector, setPaidPoolBySubSector] = useState<Record<string, number>>(
    persisted?.paidPoolBySubSector ?? {}
  );
  const [profile, setProfile] = useState<CitizenProfile>({
    ...(persisted?.profile ?? DEFAULT_CITIZEN_PROFILE),
    city: 'Fès-Meknès, Morocco',
  });
  const [receipts, setReceipts] = useState<TaxReceipt[]>(persisted?.receipts ?? []);
  const [userVotes, setUserVotes] = useState<Record<string, string>>(
    persisted?.userVotes ?? {}
  );
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const isPremiumUnlocked = receipts.length > 0;
  const civicRank = useMemo(() => calculateCivicRank(receipts), [receipts]);

  // Sync URL hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(readPageFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectPage = (page: PactePage) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = `#${page}`;
    }
    window.scrollTo(0, 0);
  };

  // Persist completed payments, votes, project priority order, and citizen profile locally
  useEffect(() => {
    try {
      const payload: PersistedState = {
        profile,
        receipts,
        userVotes,
        tenderPriorityOrder,
        paidPoolBySubSector,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in private preview modes
    }
  }, [profile, receipts, userVotes, tenderPriorityOrder, paidPoolBySubSector]);

  // Auto-dismiss transient toast feedback
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleMoveTenderPriority = (
    tenderId: string,
    direction: 'up' | 'down' | 'first'
  ) => {
    if (!isPremiumUnlocked) {
      setIsPaymentModalOpen(true);
      return;
    }

    setTenderPriorityOrder((prev) => {
      const idx = prev.indexOf(tenderId);
      if (idx === -1) return prev;
      const next = [...prev];
      if (direction === 'first') {
        next.splice(idx, 1);
        next.unshift(tenderId);
      } else {
        const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (targetIdx < 0 || targetIdx >= next.length) return prev;
        const [moved] = next.splice(idx, 1);
        next.splice(targetIdx, 0, moved);
      }
      const targetTender = FES_MEKNES_TENDERS.find((item) => item.id === tenderId);
      const newRank = next.indexOf(tenderId) + 1;
      if (targetTender) {
        const localizedTitle = pacteData.tenders[tenderId]?.title ?? targetTender.title;
        setToastMessage(pacteData.toastPriority(newRank, localizedTitle));
      }
      return next;
    });
  };

  // Map the tax bill across Fès-Meknès priority sectors for the official receipt
  const currentAllocationItems: AllocationItem[] = useMemo(() => {
    if (taxBillDH <= 0) return [];
    const total = Math.round(taxBillDH);
    const ed = Math.round(total * 0.4);
    const hc = Math.round(total * 0.3);
    const ut = Math.max(0, total - ed - hc);
    return [
      {
        sectorId: 'education',
        sectorTitle: 'Education and Training',
        subSectorId: 'ed-k12',
        subSectorName: 'Lycée public Fès-Meknès',
        amountDH: ed,
      },
      {
        sectorId: 'healthcare',
        sectorTitle: 'Healthcare and Public Health',
        subSectorId: 'hc-hospitals',
        subSectorName: 'Clinique rurale Taza–Taounate',
        amountDH: hc,
      },
      {
        sectorId: 'utilities',
        sectorTitle: 'Utilities and Environmental Services',
        subSectorId: 'ut-water',
        subSectorName: 'Réseau eau potable Meknès–Ifrane',
        amountDH: ut,
      },
    ].filter((item) => item.amountDH > 0);
  }, [taxBillDH]);

  const handleConfirmPayment = (
    method: PaymentMethod,
    paymentReference: string
  ): TaxReceipt => {
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const receipt: TaxReceipt = {
      id: `DAR-2026-MA-${randomSuffix}`,
      paidAt: new Date().toISOString(),
      taxCategory,
      totalAmountDH: taxBillDH,
      paymentMethod: method,
      paymentReference,
      citizenName: profile.fullName,
      citizenCIN: profile.cin,
      citizenCity: 'Fès-Meknès, Morocco',
      allocations: currentAllocationItems,
    };

    setPaidPoolBySubSector((prev) => {
      const next = { ...prev };
      currentAllocationItems.forEach((item) => {
        next[item.subSectorId] = (next[item.subSectorId] || 0) + item.amountDH;
      });
      return next;
    });

    setReceipts((prev) => [receipt, ...prev]);
    setToastMessage(pacteData.toastPaid);
    return receipt;
  };

  const handleCastVote = (tenderId: string, bidId: string) => {
    if (!isPremiumUnlocked) {
      setIsPaymentModalOpen(true);
      return;
    }
    setUserVotes((prev) => ({ ...prev, [tenderId]: bidId }));
    const tender = FES_MEKNES_TENDERS.find((tItem) => tItem.id === tenderId);
    const bid = tender?.bids.find((b) => b.id === bidId);
    if (bid) {
      setToastMessage(t.toastVoteRecorded(bid.companyName));
    }
  };

  const handleUpdateProfile = (next: CitizenProfile) => {
    setProfile(next);
    setToastMessage(t.toastProfileUpdated);
  };

  const handleLoginSuccess = ({ username, totalTaxDue, token }: LoginSuccessPayload) => {
    const resolvedBill = totalTaxDue > 0 ? totalTaxDue : 12000;
    setAuthToken(token);
    setTaxBillDH(resolvedBill);
    try {
      window.sessionStorage.setItem(
        SESSION_AUTH_KEY,
        JSON.stringify({ token, taxBillDH: resolvedBill })
      );
    } catch {
      // Ignore storage errors
    }
    if (username) {
      setProfile((prev) => ({
        ...prev,
        fullName: username,
      }));
    }
    handleSelectPage('accueil');
  };

  const handleLogout = () => {
    const token = authToken;
    setAuthToken(null);
    try {
      window.sessionStorage.removeItem(SESSION_AUTH_KEY);
    } catch {
      // Ignore storage errors
    }
    if (token && !token.startsWith('static-')) {
      void fetch('/api/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
  };

  if (!authToken) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="font-pacte-sans relative min-h-screen flex flex-col bg-[#F7ECEC] text-[#2A0B0E] pb-16 md:pb-0">
      <HalftoneWaveBackground variant="canvas" />
      <div className="relative z-10 flex-1 flex flex-col">
        <PacteHeader
          activePage={activePage}
          onSelectPage={handleSelectPage}
          isPremiumUnlocked={isPremiumUnlocked}
          receiptCount={receipts.length}
          username={profile.fullName}
          onLogout={handleLogout}
        />

        <div className="flex-1">
        {activePage === 'accueil' && (
          <PacteAccueilView
            onSelectPage={handleSelectPage}
            username={profile.fullName}
            taxBillDH={taxBillDH}
            isPremiumUnlocked={isPremiumUnlocked}
          />
        )}

        {activePage === 'comprendre' && (
          <PacteComprendreView onSelectPage={handleSelectPage} />
        )}

        {activePage === 'voir' && (
          <PacteVoirView
            taxBillDH={taxBillDH}
            onChangeTaxBill={setTaxBillDH}
            taxCategory={taxCategory}
            onChangeTaxCategory={setTaxCategory}
            onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
            isPremiumUnlocked={isPremiumUnlocked}
            tenders={FES_MEKNES_TENDERS}
            tenderPriorityOrder={tenderPriorityOrder}
            onMoveTenderPriority={handleMoveTenderPriority}
            userVotes={userVotes}
            onCastVote={handleCastVote}
            onSelectPage={handleSelectPage}
          />
        )}

        {activePage === 'participer' && (
          <PacteParticiperView
            onSelectPage={handleSelectPage}
            tenders={FES_MEKNES_TENDERS}
            tenderPriorityOrder={tenderPriorityOrder}
            userVotes={userVotes}
            isPremiumUnlocked={isPremiumUnlocked}
          />
        )}

        {activePage === 'agir' && (
          <PacteAgirView
            onSelectPage={handleSelectPage}
            onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
          />
        )}

        {activePage === 'profil' && (
          <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <CitizenProfileView
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              receipts={receipts}
              isPremiumUnlocked={isPremiumUnlocked}
              userVotes={userVotes}
              tenders={FES_MEKNES_TENDERS}
              onGoToAllocator={() => handleSelectPage('voir')}
              onGoToTenders={() => handleSelectPage('voir')}
              onReceiptPdfDownloaded={(filename) =>
                setToastMessage(t.toastPdfDownloaded(filename))
              }
            />
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="no-print border-t border-[#2A0B0E]/15 bg-[#FFF8F8]/95 py-6 pb-9 text-[#6B363B] text-[0.88rem]">
        <div className="max-w-[1040px] mx-auto px-5 flex justify-between items-center gap-3 flex-wrap">
          <b className="text-[#2A0B0E]">{pacteCopy.footerQuote}</b>
          <span>{pacteCopy.footerSource}</span>
        </div>
      </footer>
      </div>

      {/* Checkout & Official Digital Receipt Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        taxBillDH={taxBillDH}
        taxCategory={taxCategory}
        allocationItems={currentAllocationItems}
        citizenProfile={profile}
        onConfirmPayment={handleConfirmPayment}
        onGoToTenders={() => handleSelectPage('voir')}
        onReceiptPdfDownloaded={(filename) =>
          setToastMessage(t.toastPdfDownloaded(filename))
        }
        civicRank={civicRank}
      />

      {/* Transient Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`no-print fixed bottom-16 md:bottom-5 ${
            dir === 'rtl' ? 'left-5' : 'right-5'
          } z-50 max-w-sm bg-[#4A0A10] text-[#FFF8F8] px-4 py-3 rounded-xl shadow-[0_12px_32px_rgba(42,11,14,0.34)] border border-[#FFF8F8]/40 flex items-center gap-2.5 text-xs sm:text-sm font-medium`}
        >
          <CheckCircle2 className="w-4 h-4 text-[#FFF8F8] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
