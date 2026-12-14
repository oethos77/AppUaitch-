import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { toast } from 'sonner';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton({ compact = false }: { compact?: boolean }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleInstall = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) {
        toast.success('Aplicativo instalado na tela inicial.');
      }
      return;
    }
    setShowIOSGuide(true);
  };

  if (!isInstallable && !isIOS) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={handleInstall}
        className={
          compact
            ? 'inline-flex items-center justify-center gap-2 min-h-[44px] px-3 rounded-xl bg-surface text-foreground text-xs font-semibold hover:bg-surface-strong active:scale-95 transition-all'
            : 'w-full min-h-[48px] px-4 rounded-2xl bg-surface text-foreground text-sm font-semibold flex items-center justify-center gap-2 hover:bg-surface-strong active:scale-[0.98] transition-all'
        }
      >
        <Download className="w-4 h-4 text-primary" />
        <span>Instalar aplicativo</span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Como instalar o aplicativo"
        >
          <div className="w-full max-w-[440px] rounded-3xl bg-card p-6 card-shadow-strong">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-lg font-bold text-foreground">
                Instalar no celular
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Fechar"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-surface text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Toque em <strong className="text-foreground inline-flex items-center gap-1"><Share className="w-3.5 h-3.5" /> Compartilhar</strong> na barra do navegador e depois escolha <strong className="text-foreground">Adicionar à Tela de Início</strong>.
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full min-h-[48px] rounded-2xl bg-primary text-primary-foreground text-sm font-bold"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </>
  );
}
