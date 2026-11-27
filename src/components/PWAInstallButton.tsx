import React, { useRef, useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useAccessibleDialog(showGuide, () => setShowGuide(false), closeRef);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`min-touch rounded-lg theme-btn-secondary inline-flex items-center gap-2 font-semibold cursor-pointer ${
          compact ? 'px-3 py-2 text-xs' : 'px-5 py-3 text-base'
        }`}
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        Install Android App
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowGuide(true)}
          className={`min-touch rounded-lg theme-btn-secondary inline-flex items-center gap-2 font-semibold cursor-pointer ${
            compact ? 'px-3 py-2 text-xs' : 'px-5 py-3 text-base'
          }`}
        >
          <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
          Add to Home Screen
        </button>

        {showGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div
              ref={dialogRef}
              tabIndex={-1}
              className="theme-surface w-full max-w-sm max-h-[90dvh] overflow-y-auto rounded-xl p-6 flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 id="ios-install-title" className="font-display text-lg font-bold">
                  Install MacFarlane&apos;s Lantern
                </h3>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Close install instructions"
                  className="min-touch px-2.5 py-2 rounded-lg theme-btn-secondary cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">
                1. Tap the <strong className="text-[var(--text-primary)]">Share</strong> button in your browser toolbar.
                <br />
                2. Scroll down and tap{' '}
                <strong className="text-[var(--text-primary)]">Add to Home Screen</strong> for full offline play.
              </p>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="min-touch w-full rounded-lg theme-btn-primary py-2.5 text-sm cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-16 lg:bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-[#0b162a] border border-[#f5b942] px-3.5 py-2 text-xs font-semibold text-[#f4f7fc] shadow-lg"
    >
      <WifiOff className="w-4 h-4 text-[#f5b942] shrink-0" aria-hidden="true" />
      <span>Offline Mode — Playing from Cached Device Storage</span>
    </div>
  );
};
