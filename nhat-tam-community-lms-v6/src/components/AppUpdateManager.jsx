import React, { useEffect, useState, useRef } from 'react';
import { RefreshCw } from 'lucide-react';
import { APP_VERSION } from '../lib/constants';

const RELOADED_VERSION_KEY = 'nt_last_reloaded_version';

export function AppUpdateManager() {
  const [updating, setUpdating] = useState(false);
  const [targetVersion, setTargetVersion] = useState('');
  const reloadingRef = useRef(false);

  useEffect(() => {
    let mounted = true;

    const triggerSeamlessUpdate = async (newVer) => {
      if (reloadingRef.current || !mounted) return;
      if (newVer && sessionStorage.getItem(RELOADED_VERSION_KEY) === newVer) {
        return;
      }

      reloadingRef.current = true;
      setTargetVersion(newVer || '');
      setUpdating(true);

      if (newVer) {
        try {
          sessionStorage.setItem(RELOADED_VERSION_KEY, newVer);
        } catch {
          // Bỏ qua nếu trình duyệt hạn chế sessionStorage
        }
      }

      try {
        if ('caches' in window) {
          const cacheNames = await caches.keys();
          await Promise.all(cacheNames.map((name) => caches.delete(name)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(
            regs.map(async (reg) => {
              if (reg.waiting) {
                reg.waiting.postMessage({ type: 'SKIP_WAITING' });
              }
              await reg.update().catch(() => {});
            })
          );
        }
      } catch {
        // Vẫn tiếp tục tải lại để nhận bản mới
      }

      setTimeout(() => {
        window.location.reload();
      }, 1500);
    };

    const checkRemoteVersion = async () => {
      try {
        const res = await fetch(`/version.json?t=${Date.now()}`, {
          cache: 'no-store',
          headers: { 'Cache-Control': 'no-cache' }
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data?.version && data.version !== APP_VERSION) {
          triggerSeamlessUpdate(data.version);
        }
      } catch {
        // Mạng offline — bỏ qua kiểm tra
      }
    };

    // Lắng nghe Service Worker cập nhật phiên bản mới
    const handleSwMessage = (event) => {
      if (event.data?.type === 'SW_UPDATED') {
        const ver = event.data.version;
        if (ver && ver !== APP_VERSION) {
          triggerSeamlessUpdate(ver);
        }
      }
    };

    const handleControllerChange = () => {
      triggerSeamlessUpdate('');
    };

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', handleSwMessage);
      navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange);

      navigator.serviceWorker.getRegistration().then((reg) => {
        if (!reg) return;
        if (reg.waiting) {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          triggerSeamlessUpdate('');
          return;
        }
        reg.addEventListener('updatefound', () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              triggerSeamlessUpdate('');
            }
          });
        });
        reg.update().catch(() => {});
      }).catch(() => {});
    }

    // Kiểm tra ngay khi mở app, khi quay lại tab, và định kỳ mỗi 3 phút
    checkRemoteVersion();
    const intervalId = setInterval(checkRemoteVersion, 3 * 60 * 1000);
    const onFocus = () => checkRemoteVersion();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') checkRemoteVersion();
    };

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mounted = false;
      clearInterval(intervalId);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('message', handleSwMessage);
        navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);
      }
    };
  }, []);

  if (!updating) return null;

  return (
    <div
      role="status"
      aria-live="assertive"
      className="fixed inset-0 z-[100] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl border border-rose-200 space-y-3">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center">
          <RefreshCw className="w-7 h-7 text-rose-600 animate-spin" />
        </div>
        <h2 className="font-bold text-slate-900 text-base">
          Hệ thống đang cập nhật phiên bản mới
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed">
          Ứng dụng sẽ tự động áp dụng bản mới nhất ngay trong giây lát mà không cần tải lại app
          {targetVersion ? ` (v${targetVersion})` : ''}.
        </p>
      </div>
    </div>
  );
}
