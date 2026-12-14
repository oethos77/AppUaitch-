import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { BRAND } from '../data/brand';
import type { UserProfile } from '../types/app';

interface LoginScreenProps {
  onAuthenticate: (user: UserProfile) => void;
}

export function LoginScreen({ onAuthenticate }: LoginScreenProps) {
  const [mode, setMode] = useState<'entrar' | 'cadastro'>('entrar');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (mode === 'cadastro' && name.trim().length < 2) {
      toast.error('Informe seu nome para continuar.');
      return;
    }
    if (cleanPhone.length < 10) {
      toast.error('Informe um número de WhatsApp válido.');
      return;
    }

    const profile: UserProfile = {
      name: mode === 'cadastro' ? name.trim() : name.trim() || 'Cliente',
      phone: phone.trim(),
      isGuest: false,
    };
    toast.success(
      mode === 'cadastro'
        ? `Bem-vindo ao Uai Tchê Park, ${profile.name}.`
        : 'Acesso realizado com sucesso.'
    );
    onAuthenticate(profile);
  };

  const handleGuest = () => {
    toast.success('Você entrou como visitante.');
    onAuthenticate({
      name: 'Visitante',
      phone: '',
      isGuest: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-[100dvh] flex flex-col bg-background"
    >
      {/* Hero Image Composition */}
      <div className="relative h-[42dvh] min-h-[270px] max-h-[380px] w-full overflow-hidden rounded-b-[32px] bg-[#0F172A]">
        <img
          src={BRAND.images.heroOven}
          alt="Pizza artesanal saindo do forno a lenha do Uai Tchê Park"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/40 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="text-xs font-medium text-[#F8FAFC]/85 mb-2 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span>Guarujá · Montes Claros</span>
          </p>
          <h1 className="font-display text-[36px] leading-[1.06] font-extrabold text-[#F8FAFC] tracking-tight">
            {BRAND.name}
          </h1>
          <p className="text-sm text-[#F8FAFC]/90 mt-2 font-medium max-w-[280px]">
            {BRAND.slogan}
          </p>
        </div>
      </div>

      {/* Form Area */}
      <div className="flex-1 flex flex-col px-5 pt-6 pb-8">
        <div
          className="grid grid-cols-2 p-1 rounded-2xl bg-surface mb-5"
          role="tablist"
          aria-label="Modo de acesso"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'entrar'}
            onClick={() => setMode('entrar')}
            className={`min-h-[44px] rounded-xl text-sm font-semibold transition-all ${
              mode === 'entrar'
                ? 'bg-card text-foreground card-shadow'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'cadastro'}
            onClick={() => setMode('cadastro')}
            className={`min-h-[44px] rounded-xl text-sm font-semibold transition-all ${
              mode === 'cadastro'
                ? 'bg-card text-foreground card-shadow'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Criar conta
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'cadastro' && (
            <div>
              <label
                htmlFor="login-name"
                className="block text-xs font-semibold text-foreground mb-1.5"
              >
                Seu nome
              </label>
              <input
                id="login-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Mariana Souza"
                autoComplete="name"
                className="w-full min-h-[50px] rounded-2xl bg-card border border-border px-4 text-[15px] text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="login-phone"
              className="block text-xs font-semibold text-foreground mb-1.5"
            >
              WhatsApp
            </label>
            <input
              id="login-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(38) 99999-0000"
              autoComplete="tel"
              className="w-full min-h-[50px] rounded-2xl bg-card border border-border px-4 text-[15px] text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 tabular-nums"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[52px] rounded-2xl bg-primary text-primary-foreground text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-primary-hover active:scale-[0.98] transition-all mt-2"
          >
            <span>{mode === 'cadastro' ? 'Cadastrar e entrar' : 'Entrar no app'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-border">
          <button
            type="button"
            onClick={handleGuest}
            className="w-full min-h-[50px] rounded-2xl bg-surface text-foreground text-sm font-semibold hover:bg-surface-strong active:scale-[0.98] transition-all"
          >
            Entrar como visitante
          </button>
        </div>

        <p className="mt-auto pt-6 text-center text-xs text-muted-foreground">
          {BRAND.address}
        </p>
      </div>
    </motion.div>
  );
}
