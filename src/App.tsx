/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  MapPin,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Sun,
  Moon,
  Phone,
  CreditCard,
  Banknote,
  ArrowLeftRight,
  Star,
  Instagram,
  LayoutGrid,
  Search,
  ShoppingBag,
  Plus,
  X,
  Copy,
  Check,
  Mail,
  Clock,
} from 'lucide-react';
import { LiaAssistantCard } from './components/LiaAssistantCard';

type ThemeMode = 'dark' | 'light';
const THEME_STORAGE_KEY = 'superlimpo-theme';
const PROMO_END_STORAGE_KEY = 'superlimpo-promo-end-v1';
const PROMO_CLOSED_SESSION_KEY = 'superlimpo-promo-closed-session';

// Trocar pela chave Pix de cada cliente
export const PIX_KEY = 'CHAVE-PIX-DO-CLIENTE';

const BANNER_IMG = '/assets/superlimpo/banner-superlimpo.png';
const LOGO_IMG = '/assets/superlimpo/logo-superlimpo.png';
const KIT_PROMO_IMG = '/assets/superlimpo/kit-limpeza-superlimpo.webp';
const KIT_MODAL_IMG = '/assets/aistudio/Kit_38_1_beeaa696.png';
const PROD_KIT_IMG = '/assets/superlimpo/produto-kit.jpg';
const PROD_AGUA_IMG = '/assets/superlimpo/produto-agua-sanitaria.jpg';
const PROD_DESINFETANTE_IMG = '/assets/superlimpo/produto-desinfetante.jpg';
const PROD_SABAO_ALCOOL_IMG = '/assets/superlimpo/produto-sabao-alcool.jpg';
const PROD_DESINCRUST_IMG = '/assets/superlimpo/produto-desincrust.jpg';

interface QuickChannelItem {
  name: string;
  subtitle: string;
  url: string;
}

interface ServiceHighlightItem {
  badge?: string;
  name: string;
  desc: string;
  img: string;
}

interface CatalogProduct {
  id: string;
  badge?: string;
  category: string;
  name: string;
  desc: string;
  price: number;
  unitInfo: string;
  img: string;
}

const STORE_CONFIG = {
  whatsappNumber: '5567998342469',
  whatsappDisplay: '+55 (67) 99834-2469',
  pixKey: PIX_KEY,
  email: 'superlimpoprodutos@gmail.com',
  instagramUrl:
    'https://www.instagram.com/superlimpoprodutosdelimpeza?exln=YTQxenNhaXB0ejdn',
  googleMapsUrl: 'https://share.google/UCCXWFvQdBxv3jnTb',
  channels: [
    {
      name: 'Como Chegar · Região de Entrega',
      subtitle: 'Ponta Porã MS e Pedro Juan Caballero',
      url: 'https://share.google/UCCXWFvQdBxv3jnTb',
    },
    {
      name: 'Instagram @superlimpoprodutosdelimpeza',
      subtitle: 'Acompanhe promoções e novidades diárias',
      url: 'https://www.instagram.com/superlimpoprodutosdelimpeza?exln=YTQxenNhaXB0ejdn',
    },
  ] as QuickChannelItem[],
  highlights: [
    {
      badge: 'PROMOÇÃO',
      name: 'Kit Dona de Casa (3 Galões 5L)',
      desc: 'Água Sanitária 5L + Desinfetante 5L + Sabão de Álcool 5L todos os 3 por R$ 38,00.',
      img: KIT_PROMO_IMG,
    },
    {
      badge: '6 ESSÊNCIAS',
      name: 'Desinfetante Perfumado 5L',
      desc: 'Lavanda, Jasmin, Citronela, Kayak, Frutas Vermelhas e Eucalipto por R$ 15,00.',
      img: PROD_DESINFETANTE_IMG,
    },
    {
      badge: 'ÓLEO NOVO',
      name: 'Sabão de Álcool & Lava Roupas',
      desc: 'Sabão de álcool 5L (R$ 15,00) e Lava Roupas Azul 5L (R$ 35,00) concentrados.',
      img: PROD_SABAO_ALCOOL_IMG,
    },
    {
      badge: 'PROFISSIONAL',
      name: 'Linha Empresas & Pisos 5L',
      desc: 'Limpa Porcelanato, Limpa Pedras, Limpa Chapas, Shampoo e Desengraxante (R$ 30,00).',
      img: PROD_DESINCRUST_IMG,
    },
  ] as ServiceHighlightItem[],
  catalogProducts: [
    {
      id: 'kit-3',
      badge: 'PROMOÇÃO',
      category: 'Kits',
      name: 'Kit Dona de Casa (3 galões de 5L)',
      desc: 'Kit Econômico: Água Sanitária 5L + Desinfetante 5L + Sabão de Álcool 5L todos os 3 por R$ 38,00.',
      price: 38.0,
      unitInfo: 'Combo com 3 galões de 5L',
      img: PROD_KIT_IMG,
    },
    {
      id: 'agua-sanitaria-5l',
      badge: 'ESSENCIAL',
      category: 'Pisos & Cloro',
      name: 'Água Sanitária 5 Litros',
      desc: 'Água Sanitária 5L com ação bactericida potente para higienização completa.',
      price: 12.0,
      unitInfo: 'Galão de 5 Litros',
      img: PROD_AGUA_IMG,
    },
    {
      id: 'cloro-ativo',
      badge: 'CONCENTRADO',
      category: 'Pisos & Cloro',
      name: 'Cloro Ativo 12% 5 Litros',
      desc: 'Cloro concentrado 12% de uso profissional e doméstico para desinfecção profunda.',
      price: 45.0,
      unitInfo: 'Galão de 5 Litros',
      img: PROD_AGUA_IMG,
    },
    {
      id: 'desinfetante-5l',
      badge: '6 ESSÊNCIAS',
      category: 'Casa & Roupas',
      name: 'Desinfetante Perfumado 5 Litros',
      desc: 'Aromas: Lavanda, Jasmin, Citronela, Kayak, Frutas Vermelhas e Eucalipto.',
      price: 15.0,
      unitInfo: 'Galão de 5 Litros',
      img: PROD_DESINFETANTE_IMG,
    },
    {
      id: 'sabao-alcool-5l',
      badge: 'MAIS VENDIDO',
      category: 'Casa & Roupas',
      name: 'Sabão de Álcool (óleo novo) 5 Litros',
      desc: 'Feito exclusivamente com óleo novo, alto poder de limpeza e desengordurante.',
      price: 15.0,
      unitInfo: 'Galão de 5 Litros',
      img: PROD_SABAO_ALCOOL_IMG,
    },
    {
      id: 'sabao-azul',
      badge: 'CONCENTRADO',
      category: 'Casa & Roupas',
      name: 'Sabão Lava Roupas Azul 5 Litros',
      desc: 'Lava roupas líquido concentrado para roupas brancas e coloridas.',
      price: 35.0,
      unitInfo: 'Galão de 5 Litros',
      img: PROD_DESINCRUST_IMG,
    },
    {
      id: 'amaciante-5l',
      badge: 'PERFUME',
      category: 'Casa & Roupas',
      name: 'Amaciante de Roupa 5 Litros',
      desc: 'Maciez e perfume prolongado para suas roupas.',
      price: 25.0,
      unitInfo: 'Galão de 5 Litros',
      img: PROD_DESINFETANTE_IMG,
    },
    {
      id: 'alvejante-sem-cloro',
      badge: 'TIPO VANISH',
      category: 'Casa & Roupas',
      name: 'Alvejante sem Cloro 5 Litros (Tipo Vanish)',
      desc: 'Alvejante com oxigênio ativo para remoção de manchas sem agredir tecidos.',
      price: 30.0,
      unitInfo: 'Galão de 5 Litros',
      img: PROD_DESINCRUST_IMG,
    },
    {
      id: 'lava-loucas-5l',
      badge: 'RENDIMENTO',
      category: 'Casa & Roupas',
      name: 'Lava Louças 5 Litros',
      desc: 'Detergente concentrado com alto rendimento para louças e utensílios.',
      price: 25.0,
      unitInfo: 'Galão de 5 Litros',
      img: PROD_DESINFETANTE_IMG,
    },
    {
      id: 'limpa-pedras-5l',
      badge: 'AÇÃO PESADA',
      category: 'Pisos & Cloro',
      name: 'Limpa Pedras 5 Litros',
      desc: 'Desincrustante ácido para calçadas, pedras e pisos rústicos.',
      price: 30.0,
      unitInfo: 'Galão de 5 Litros',
      img: PROD_DESINCRUST_IMG,
    },
    {
      id: 'limpa-porcelanato',
      badge: 'LIMPA PISOS',
      category: 'Pisos & Cloro',
      name: 'Limpa Porcelanato & Cerâmica 5 Litros',
      desc: 'Fórmula balanceada para limpeza de porcelanatos sem tirar o brilho natural.',
      price: 30.0,
      unitInfo: 'Galão de 5 Litros',
      img: PROD_DESINCRUST_IMG,
    },
    {
      id: 'linha-empresas',
      badge: 'PROFISSIONAL',
      category: 'Linha Empresas',
      name: 'Linha Empresas 5 Litros',
      desc: 'Opções: Limpa Chapas (R$ 30), Brilho Alumínio (R$ 30), Shampoo Automotivo (R$ 30), Desengraxante Automotivo (R$ 30) e Ativado 5L (R$ 30).',
      price: 30.0,
      unitInfo: 'Galão de 5 Litros (cada)',
      img: PROD_DESINCRUST_IMG,
    },
  ] as CatalogProduct[],
};

function WhatsAppSvg({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.359 5.016L2 22l5.156-1.359c1.484.813 3.172 1.25 4.875 1.25 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.953-.125-.453-.141-1.047-.344-1.797-.672-3.156-1.359-5.219-4.547-5.375-4.766-.156-.203-1.281-1.703-1.281-3.25s.813-2.313 1.094-2.625c.297-.313.641-.391.859-.391.219 0 .422.016.609.016.203.016.469-.078.734.563.281.672.953 2.313 1.031 2.484.094.172.141.375.031.578-.109.219-.172.344-.328.531-.172.188-.359.422-.516.563-.172.172-.344.359-.156.688.188.328.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.625 1.625.328.156.516.141.703-.078.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.172.547.25.625.391.078.141.078.813-.172 1.516z" />
    </svg>
  );
}

function SuperlimpoLogo({ size = 'lg' }: { size?: 'lg' | 'md' }) {
  const [imgError, setImgError] = useState(false);
  const dimensions = size === 'lg' ? 'w-28 h-28' : 'w-20 h-20';
  const titleSize = size === 'lg' ? 'text-xs' : 'text-[10px]';
  const subSize = size === 'lg' ? 'text-[8px]' : 'text-[7px]';

  return (
    <div
      className={`${dimensions} mx-auto rounded-full border-[3px] border-[#38bdf8]/80 bg-[#0f1a33] shadow-2xl shadow-[#1A56DB]/40 flex flex-col items-center justify-center select-none relative overflow-hidden p-1.5`}
    >
      {!imgError ? (
        <img
          src={LOGO_IMG}
          alt="Logo Superlimpo"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain rounded-full"
        />
      ) : (
        <>
          <Sparkles className="w-8 h-8 text-[#38bdf8] mb-1" />
          <span
            className={`${titleSize} font-black tracking-[0.14em] text-white leading-none`}
          >
            SUPERLIMPO
          </span>
          <span
            className={`${subSize} font-semibold tracking-[0.2em] text-[#38bdf8] mt-0.5 leading-none`}
          >
            LIMPEZA
          </span>
        </>
      )}
    </div>
  );
}

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="space-y-1.5">
      <h2 className="text-lg font-extrabold uppercase tracking-wider text-slate-900 dark:text-[#f8fafc]">
        {title}
      </h2>
      <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#1A56DB] to-[#38bdf8]" />
      {subtitle && (
        <p className="text-xs text-slate-600 dark:text-[#94a3b8] pt-1">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function HighlightCard({
  item,
  whatsappNumber,
}: {
  item: ServiceHighlightItem;
  whatsappNumber: string;
}) {
  const [imgError, setImgError] = useState(false);
  const msg = encodeURIComponent(
    `Olá! Vim pelo site da Superlimpo e quero fazer pedido / saber mais sobre: ${item.name}`
  );

  return (
    <article className="rounded-3xl bg-white dark:bg-[#131f37] border border-slate-200 dark:border-[#23375e] shadow-sm dark:shadow-lg overflow-hidden flex flex-col justify-between transition-colors">
      <div>
        <div className="relative bg-slate-100 dark:bg-[#0f1a33]">
          {item.badge && (
            <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#1A56DB] to-[#0284c7] text-white font-extrabold text-[9px] uppercase tracking-wider shadow">
              {item.badge}
            </span>
          )}
          {!imgError ? (
            <img
              src={item.img}
              alt={item.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-40 object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-40 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-[#131f37] dark:to-[#0b1120] flex flex-col items-center justify-center p-3 text-center">
              <Sparkles className="w-7 h-7 text-[#38bdf8] mb-1.5" />
              <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {item.name}
              </span>
            </div>
          )}
        </div>
        <div className="p-3.5 space-y-1">
          <b className="text-sm font-bold text-slate-900 dark:text-[#f8fafc] line-clamp-1 block">
            {item.name}
          </b>
          <small className="text-[11px] text-slate-600 dark:text-[#94a3b8] line-clamp-2 block">
            {item.desc}
          </small>
        </div>
      </div>
      <div className="p-3.5 pt-1">
        <a
          href={`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${msg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-2.5 px-3 text-center rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#1A56DB] to-[#0284c7] hover:from-[#2563eb] hover:to-[#0369a1] text-white shadow-md shadow-[#1A56DB]/30 transition"
        >
          Pedir no WhatsApp
        </a>
      </div>
    </article>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Fallback to dark mode
    }
    return 'dark';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tudo');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [pixCopied, setPixCopied] = useState(false);

  // Modal de Promoção do Kit ao rolar a tela + Cronômetro persistente (não reinicia)
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [hasTriggeredPromoModal, setHasTriggeredPromoModal] = useState<boolean>(
    () => {
      try {
        return sessionStorage.getItem(PROMO_CLOSED_SESSION_KEY) === '1';
      } catch {
        return false;
      }
    }
  );
  const [promoEndTime] = useState<number>(() => {
    try {
      const savedEnd = localStorage.getItem(PROMO_END_STORAGE_KEY);
      if (savedEnd) {
        const parsed = Number(savedEnd);
        if (Number.isFinite(parsed) && parsed > 0) {
          return parsed;
        }
      }
      const newEnd = Date.now() + 15 * 60 * 1000;
      localStorage.setItem(PROMO_END_STORAGE_KEY, String(newEnd));
      return newEnd;
    } catch {
      return Date.now() + 15 * 60 * 1000;
    }
  });
  const [promoSecondsLeft, setPromoSecondsLeft] = useState<number>(() =>
    Math.max(0, Math.floor((promoEndTime - Date.now()) / 1000))
  );

  const closePromoModal = () => {
    setIsPromoModalOpen(false);
    setHasTriggeredPromoModal(true);
    try {
      sessionStorage.setItem(PROMO_CLOSED_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (promoSecondsLeft <= 0) {
      setIsPromoModalOpen(false);
      return;
    }

    const timer = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.floor((promoEndTime - Date.now()) / 1000)
      );
      setPromoSecondsLeft(remaining);
      if (remaining <= 0) {
        setIsPromoModalOpen(false);
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [promoEndTime, promoSecondsLeft]);

  useEffect(() => {
    if (hasTriggeredPromoModal || promoSecondsLeft <= 0) return;

    const handleScroll = () => {
      try {
        if (sessionStorage.getItem(PROMO_CLOSED_SESSION_KEY) === '1') {
          setHasTriggeredPromoModal(true);
          return;
        }
      } catch {
        // Ignore storage errors
      }
      const remaining = Math.max(
        0,
        Math.floor((promoEndTime - Date.now()) / 1000)
      );
      if (remaining <= 0) {
        setPromoSecondsLeft(0);
        setHasTriggeredPromoModal(true);
        return;
      }
      if (window.scrollY >= 320) {
        setHasTriggeredPromoModal(true);
        setIsPromoModalOpen(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasTriggeredPromoModal, promoEndTime, promoSecondsLeft]);

  useEffect(() => {
    if (!isPromoModalOpen && !isTermsModalOpen && !isCartModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isPromoModalOpen) closePromoModal();
        if (isTermsModalOpen) setIsTermsModalOpen(false);
        if (isCartModalOpen) setIsCartModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPromoModalOpen, isTermsModalOpen, isCartModalOpen]);

  const promoTimeParts = useMemo(() => {
    const hours = Math.floor(promoSecondsLeft / 3600);
    const minutes = Math.floor((promoSecondsLeft % 3600) / 60);
    const seconds = promoSecondsLeft % 60;
    return {
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  }, [promoSecondsLeft]);

  const promoKitWhatsAppUrl = useMemo(() => {
    const msg =
      'Olá! Vi a Promoção do Kit Superlimpo (3 Galões de 5L: Água Sanitária + Sabão de Álcool + Desinfetante por R$ 38,00) e quero garantir o meu agora!';
    return `https://api.whatsapp.com/send?phone=${STORE_CONFIG.whatsappNumber}&text=${encodeURIComponent(msg)}`;
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCopyPix = () => {
    try {
      navigator.clipboard.writeText(STORE_CONFIG.pixKey);
    } catch {
      // Ignore clipboard fallback
    }
    setPixCopied(true);
    setTimeout(() => setPixCopied(false), 3000);
  };

  const categories = [
    { name: 'Tudo', img: null },
    { name: 'Kits', img: PROD_KIT_IMG },
    { name: 'Casa & Roupas', img: PROD_DESINFETANTE_IMG },
    { name: 'Pisos & Cloro', img: PROD_AGUA_IMG },
    { name: 'Linha Empresas', img: PROD_DESINCRUST_IMG },
  ];

  const filteredCatalog = useMemo(() => {
    return STORE_CONFIG.catalogProducts.filter((prod) => {
      const matchesCat =
        selectedCategory === 'Tudo' || prod.category === selectedCategory;
      const matchesQuery =
        !searchQuery.trim() ||
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      if (next[id] > 1) {
        next[id] -= 1;
      } else {
        delete next[id];
      }
      return next;
    });
  };

  const totalCartItems = Object.values(cart).reduce((a, b) => a + b, 0);

  const totalCartPrice = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const prod = STORE_CONFIG.catalogProducts.find((p) => p.id === id);
      return sum + (prod ? prod.price * qty : 0);
    }, 0);
  }, [cart]);

  const cartWhatsAppUrl = useMemo(() => {
    const lines = Object.entries(cart)
      .map(([id, qty]) => {
        const prod = STORE_CONFIG.catalogProducts.find((p) => p.id === id);
        if (!prod) return null;
        return `• ${qty}x ${prod.name} (R$ ${(prod.price * qty).toLocaleString('pt-BR', { minimumFractionDigits: 2 })})`;
      })
      .filter(Boolean);

    const text =
      lines.length > 0
        ? `Olá! Vim pelo catálogo da Superlimpo e gostaria de fazer o pedido:\n\n${lines.join('\n')}\n\nTotal: R$ ${totalCartPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
        : 'Olá! Vim pelo site da Superlimpo e quero fazer um pedido.';

    return `https://api.whatsapp.com/send?phone=${STORE_CONFIG.whatsappNumber}&text=${encodeURIComponent(text)}`;
  }, [cart, totalCartPrice]);

  return (
    <div className="bg-slate-100 dark:bg-[#070b14] text-slate-900 dark:text-[#f8fafc] min-h-screen selection:bg-[#1A56DB] selection:text-white transition-colors duration-200">
      {/* Container Principal Mobile-First */}
      <main className="max-w-md mx-auto bg-white dark:bg-[#0b1120] min-h-screen border-x border-slate-200 dark:border-[#23375e] shadow-2xl overflow-hidden transition-colors duration-200">
        {/* 1. HERO / CABEÇALHO COM IMAGEM DE FUNDO */}
        <header className="relative pt-10 pb-8 px-6 text-center overflow-hidden">
          {/* Imagem de Fundo com Scrim Azul Escuro */}
          <div className="absolute inset-0 z-0">
            <img
              src={BANNER_IMG}
              alt="Superlimpo - Soluções em produtos de limpeza"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-105 filter brightness-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b1120]/60 via-[#0b1120]/75 to-[#0b1120]" />
          </div>

          {/* Seletor de Tema (Dark / Light) */}
          <div className="absolute top-4 right-4 z-20">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Mudar para o modo claro'
                  : 'Mudar para o modo escuro'
              }
              title={
                theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-full bg-[#0b1120]/70 hover:bg-[#0b1120]/90 backdrop-blur-md border border-[#38bdf8]/30 text-xs font-semibold text-white shadow-sm transition cursor-pointer whitespace-nowrap"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-[#38bdf8]" />
                  <span>Claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#38bdf8]" />
                  <span>Escuro</span>
                </>
              )}
            </button>
          </div>

          {/* Conteúdo do Hero */}
          <div className="relative z-10">
            <div className="mb-4">
              <SuperlimpoLogo size="lg" />
            </div>

            <h1
              id="store-name"
              className="text-2xl font-extrabold tracking-wide uppercase text-white"
            >
              SUPERLIMPO
            </h1>
            <p
              id="store-slogan"
              className="text-xs uppercase tracking-[0.12em] text-slate-200 mt-2 leading-relaxed max-w-xs mx-auto"
            >
              Somos a Superlimpo, vendemos produtos de limpeza direto de
              fábrica. Entregas em toda região de Ponta Porã e Pedro Juan
              Caballero.
            </p>

            {/* Especialidades */}
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] uppercase tracking-[0.12em] text-[#38bdf8] mt-4 font-semibold">
              <span>Kits Econômicos</span>
              <span className="text-slate-400">•</span>
              <span>Linha Dona de Casa</span>
              <span className="text-slate-400">•</span>
              <span>Linha Empresas</span>
            </div>

            {/* Cidade / Região */}
            <div className="mt-5 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0f1a33]/80 backdrop-blur-md border border-[#38bdf8]/35 text-xs font-medium text-white">
              <MapPin className="w-4 h-4 text-[#38bdf8] shrink-0" />
              <span>Ponta Porã MS e Pedro Juan Caballero</span>
            </div>
          </div>
        </header>

        {/* 2. LETREIRO ANIMADO (MARQUEE AZUL SUPERLIMPO) */}
        <div className="bg-gradient-to-r from-[#1A56DB] via-[#0284c7] to-[#1A56DB] text-white py-2.5 overflow-hidden border-y border-[#38bdf8]/30 font-extrabold text-xs tracking-[0.15em] uppercase">
          <div className="animate-marquee flex items-center gap-5">
            <span>PRODUTOS DE LIMPEZA DIRETO DE FÁBRICA</span>
            <span>★</span>
            <span>KIT DONA DE CASA 3 GALÕES DE 5L POR R$ 38,00</span>
            <span>★</span>
            <span>ENTREGA RÁPIDA EM PONTA PORÃ E PEDRO JUAN CABALLERO</span>
            <span>★</span>
            <span>PRODUTOS DE LIMPEZA DIRETO DE FÁBRICA</span>
            <span>★</span>
            <span>KIT DONA DE CASA 3 GALÕES DE 5L POR R$ 38,00</span>
            <span>★</span>
            <span>ENTREGA RÁPIDA EM PONTA PORÃ E PEDRO JUAN CABALLERO</span>
            <span>★</span>
          </div>
        </div>

        {/* 3. LINKS DE NAVEGAÇÃO RÁPIDA & CANAIS SUPERLIMPO */}
        <section className="p-5 space-y-3.5" aria-label="Links">
          {/* CTA 1: Pedir pelo WhatsApp */}
          <a
            href={`https://api.whatsapp.com/send?phone=${STORE_CONFIG.whatsappNumber}&text=${encodeURIComponent('Olá! Vim pelo BioSite da Superlimpo e quero fazer um pedido.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden flex items-center justify-between p-4 rounded-3xl bg-gradient-to-r from-[#1A56DB] via-[#2563eb] to-[#0284c7] text-white shadow-xl shadow-[#1A56DB]/35 hover:scale-[1.01] transition"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <WhatsAppSvg className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/20 backdrop-blur-sm px-2.5 py-0.5 rounded-full mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Delivery Direto de Fábrica
                </span>
                <b className="block text-base font-bold leading-tight">
                  WhatsApp Superlimpo
                </b>
                <small className="text-sky-100 text-xs block mt-0.5">
                  (67) 99834-2469 · Pedidos e entregas rápidas
                </small>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-white/90 shrink-0" />
          </a>

          {/* CTA 2: Promoção Kit Dona de Casa */}
          <a
            href={`https://api.whatsapp.com/send?phone=${STORE_CONFIG.whatsappNumber}&text=${encodeURIComponent('Olá! Vim pelo site da Superlimpo e quero pedir a Promoção Kit Dona de Casa (3 Galões de 5L por R$ 38,00)!')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-3xl bg-slate-50 dark:bg-[#131f37] hover:bg-slate-100 dark:hover:bg-[#1a2948] border border-slate-200 dark:border-[#23375e] transition"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1A56DB] to-[#0284c7] text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md shadow-[#1A56DB]/30">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <b className="block text-sm font-bold text-slate-900 dark:text-[#f8fafc]">
                  Promoção Kit Dona de Casa (R$ 38,00)
                </b>
                <small className="text-slate-600 dark:text-[#94a3b8] text-xs">
                  Água Sanitária 5L + Desinfetante 5L + Sabão de Álcool 5L
                </small>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </a>

          {/* Links Oficiais Superlimpo */}
          <div id="stores-links" className="space-y-3.5">
            {STORE_CONFIG.channels.map((ch) => (
              <a
                key={ch.name}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-3xl bg-slate-50 dark:bg-[#131f37] hover:bg-slate-100 dark:hover:bg-[#1a2948] border border-slate-200 dark:border-[#23375e] transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1A56DB] to-[#0284c7] text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md shadow-[#1A56DB]/30">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                  <div>
                    <b className="block text-sm font-bold text-slate-900 dark:text-[#f8fafc]">
                      {ch.name}
                    </b>
                    <small className="text-slate-600 dark:text-[#94a3b8] text-xs">
                      {ch.subtitle}
                    </small>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
              </a>
            ))}
          </div>

          {/* Botão Interativo Chave Pix */}
          <button
            type="button"
            onClick={handleCopyPix}
            className="w-full text-left flex items-center justify-between p-4 rounded-3xl bg-slate-50 dark:bg-[#131f37] hover:bg-slate-100 dark:hover:bg-[#1a2948] border border-slate-200 dark:border-[#23375e] transition cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1A56DB] to-[#0284c7] text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md shadow-[#1A56DB]/30">
                {pixCopied ? (
                  <Check className="w-5 h-5 text-emerald-300" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </div>
              <div>
                <b className="block text-sm font-bold text-slate-900 dark:text-[#f8fafc]">
                  {pixCopied
                    ? 'Chave Pix Copiada!'
                    : `Chave Pix: ${STORE_CONFIG.pixKey}`}
                </b>
                <small className="text-slate-600 dark:text-[#94a3b8] text-xs">
                  {pixCopied
                    ? 'Cole no aplicativo do seu banco para transferir'
                    : 'Toque para copiar a chave Pix'}
                </small>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#1A56DB]/15 text-[#1A56DB] dark:text-[#38bdf8] text-[10px] font-bold uppercase tracking-wider shrink-0">
              {pixCopied ? 'Copiado!' : 'Copiar Pix'}
            </span>
          </button>

          {/* CTA 3: Linha Empresas & Atacado */}
          <a
            href={`https://api.whatsapp.com/send?phone=${STORE_CONFIG.whatsappNumber}&text=${encodeURIComponent('Olá! Vim pelo site da Superlimpo e quero conhecer os produtos da Linha Empresas (galões de 5L).')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-3xl bg-slate-50 dark:bg-[#131f37] hover:bg-slate-100 dark:hover:bg-[#1a2948] border border-slate-200 dark:border-[#23375e] transition"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1A56DB] to-[#0284c7] text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md shadow-[#1A56DB]/30">
                <WhatsAppSvg className="w-6 h-6" />
              </div>
              <div>
                <b className="block text-sm font-bold text-slate-900 dark:text-[#f8fafc]">
                  Linha Dona de Casa & Linha Empresas
                </b>
                <small className="text-slate-600 dark:text-[#94a3b8] text-xs">
                  Galões de 5L direto de fábrica para sua casa ou comércio
                </small>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </a>
        </section>

        {/* 4. SEÇÃO DE VÍDEO ("VEJA NA PRÁTICA") */}
        <section className="px-5 py-5 space-y-4">
          <SectionHeading
            title="Veja na prática"
            subtitle="Superlimpo: entrega rápida em Ponta Porã"
          />

          <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-[#23375e] bg-black shadow-xl aspect-[9/16] max-h-[540px] mx-auto">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/NA0t9I4CSls"
              title="Superlimpo: entrega rápida em Ponta Porã"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="text-center">
            <a
              href="https://youtube.com/shorts/NA0t9I4CSls?is=2Lm50yj3M3qJsIL3"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Superlimpo: entrega rápida em Ponta Porã - Assistir no YouTube"
              className="inline-block text-xs text-slate-500 dark:text-[#94a3b8] hover:text-[#1A56DB] dark:hover:text-[#38bdf8] transition"
            >
              Superlimpo: entrega rápida em Ponta Porã · Assistir no YouTube
            </a>
          </div>
        </section>

        {/* 4.5 CARD DA LIA - ATENDENTE VIRTUAL INTELIGENTE */}
        <LiaAssistantCard
          whatsappNumber={STORE_CONFIG.whatsappNumber}
          pixKey={PIX_KEY}
        />

        {/* 5. VITRINE DE PRODUTOS E PROMOÇÕES (COTAÇÃO DIRETA) */}
        <section className="px-5 py-4 space-y-4">
          <SectionHeading
            title="Destaques e Promoções"
            subtitle="Toque em Pedir no WhatsApp e receba direto na sua porta."
          />

          <div id="products-grid" className="grid grid-cols-2 gap-3.5">
            {STORE_CONFIG.highlights.map((item) => (
              <HighlightCard
                key={item.name}
                item={item}
                whatsappNumber={STORE_CONFIG.whatsappNumber}
              />
            ))}
          </div>
        </section>

        {/* 6. CATÁLOGO INTERATIVO ("TABELA DE PRODUTOS SUPERLIMPO") */}
        <section id="catalogo" className="px-5 py-6 space-y-4">
          <SectionHeading
            title="Tabela de Produtos Superlimpo"
            subtitle="Escolha os galões de 5L, toque em Adicionar e envie seu pedido pelo WhatsApp."
          />

          {/* Busca no catálogo */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar produto (ex: Kit, Desinfetante, Cloro, Vanish...)"
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-100 dark:bg-[#131f37] border border-slate-200 dark:border-[#23375e] text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-[#94a3b8] focus:outline-none focus:border-[#38bdf8] transition"
            />
          </div>

          {/* Categorias em Círculos */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
                >
                  <div
                    className={`w-16 h-16 rounded-full p-0.5 transition ${
                      active
                        ? 'bg-gradient-to-tr from-[#1A56DB] to-[#38bdf8] shadow-md shadow-[#1A56DB]/35'
                        : 'bg-slate-200 dark:bg-[#23375e]'
                    }`}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-[#131f37] flex items-center justify-center">
                      {cat.img ? (
                        <img
                          src={cat.img}
                          alt={cat.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <LayoutGrid
                          className={`w-6 h-6 ${
                            active
                              ? 'text-[#38bdf8]'
                              : 'text-slate-500 dark:text-[#94a3b8]'
                          }`}
                        />
                      )}
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-medium whitespace-nowrap ${
                      active
                        ? 'text-[#1A56DB] dark:text-[#38bdf8] font-bold'
                        : 'text-slate-600 dark:text-[#94a3b8]'
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs text-slate-500 dark:text-[#94a3b8]">
            Exibindo {filteredCatalog.length} produtos
          </div>

          {/* Grid de Produtos do Catálogo */}
          <div className="grid grid-cols-2 gap-3.5">
            {filteredCatalog.map((prod) => {
              const qtyInCart = cart[prod.id] || 0;
              return (
                <article
                  key={prod.id}
                  className="rounded-3xl bg-white dark:bg-[#131f37] border border-slate-200 dark:border-[#23375e] shadow-sm dark:shadow-lg overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative bg-[#0f1a33]">
                      {prod.badge && (
                        <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full bg-[#1A56DB] text-white font-extrabold text-[9px] uppercase tracking-wider shadow">
                          {prod.badge}
                        </span>
                      )}
                      <img
                        src={prod.img}
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-40 object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-3.5 space-y-1.5">
                      <h3 className="text-xs font-bold text-slate-900 dark:text-[#f8fafc] line-clamp-2 leading-snug">
                        {prod.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-[#94a3b8] line-clamp-2">
                        {prod.desc}
                      </p>
                      {prod.badge && (
                        <span className="inline-block px-2 py-0.5 rounded-full bg-[#1A56DB]/15 text-[#1A56DB] dark:text-[#38bdf8] text-[9px] font-bold uppercase tracking-wider">
                          {prod.badge}
                        </span>
                      )}
                      <div className="pt-1">
                        <div className="text-sm font-extrabold text-slate-900 dark:text-[#f8fafc] tabular-nums">
                          R${' '}
                          {prod.price.toLocaleString('pt-BR', {
                            minimumFractionDigits: 2,
                          })}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-[#94a3b8] tabular-nums">
                          {prod.unitInfo}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-3.5 pt-0">
                    <button
                      type="button"
                      onClick={() => addToCart(prod.id)}
                      className="w-full py-2.5 px-3 text-center rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#1A56DB] to-[#0284c7] hover:from-[#2563eb] hover:to-[#0369a1] text-white shadow-md shadow-[#1A56DB]/30 transition cursor-pointer whitespace-nowrap"
                    >
                      {qtyInCart > 0
                        ? `Adicionado (${qtyInCart})`
                        : 'Adicionar'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 7. SOBRE + PERGUNTAS FREQUENTES (FAQ OFICIAL SUPERLIMPO) */}
        <section className="px-5 py-5 space-y-4">
          <SectionHeading title="Sobre a Superlimpo" />
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Somos a <b>Superlimpo Produtos de Limpeza</b>, o maior delivery de
            produtos de limpeza direto de fábrica da fronteira. Trabalhamos com
            entregas rápidas em toda a região de <b>Ponta Porã/MS</b> e{' '}
            <b>Pedro Juan Caballero</b>, oferecendo Kits Econômicos, Linha Dona
            de Casa e Linha Empresas em galões de 5 litros de altíssimo
            rendimento.
          </p>

          <h3 className="text-sm font-bold text-slate-900 dark:text-[#f8fafc] pt-2">
            Perguntas frequentes
          </h3>
          <div className="space-y-2 text-xs">
            <details className="bg-slate-50 dark:bg-[#131f37] border border-slate-200 dark:border-[#23375e] rounded-2xl p-3.5">
              <summary className="font-semibold text-slate-900 dark:text-[#f8fafc] cursor-pointer">
                Vocês entregam? Quais são os horários de entrega?
              </summary>
              <p className="text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Sim! Trabalhamos exclusivamente com entregas em toda Ponta Porã
                e Pedro Juan Caballero. Segunda a Sexta: entregas até às 16:00h.
                Sábados: entregas às 07:00h e às 15:30h.
              </p>
            </details>
            <details className="bg-slate-50 dark:bg-[#131f37] border border-slate-200 dark:border-[#23375e] rounded-2xl p-3.5">
              <summary className="font-semibold text-slate-900 dark:text-[#f8fafc] cursor-pointer">
                Cobra quanto de entrega? Tem loja física para retirar?
              </summary>
              <p className="text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                A grande maioria das nossas entregas é grátis! Dependendo apenas
                da distância e do tamanho do pedido, cobramos uma pequena taxa.
                Não temos loja física, entregamos direto na sua porta.
              </p>
            </details>
            <details className="bg-slate-50 dark:bg-[#131f37] border border-slate-200 dark:border-[#23375e] rounded-2xl p-3.5">
              <summary className="font-semibold text-slate-900 dark:text-[#f8fafc] cursor-pointer">
                Quais as essências do Desinfetante Perfumado 5L (R$ 15,00)?
              </summary>
              <p className="text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Temos 6 essências maravilhosas com alto rendimento e fixação
                duradoura: Lavanda, Jasmin, Citronela, Kayak, Frutas Vermelhas e
                Eucalipto.
              </p>
            </details>
            <details className="bg-slate-50 dark:bg-[#131f37] border border-slate-200 dark:border-[#23375e] rounded-2xl p-3.5">
              <summary className="font-semibold text-slate-900 dark:text-[#f8fafc] cursor-pointer">
                Quais os produtos da Linha Empresas (R$ 30,00 cada)?
              </summary>
              <p className="text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Em galões de 5 litros por R$ 30,00 cada: Limpa Chapas (5L),
                Brilho Alumínio (5L), Shampoo Automotivo (5L), Desengraxante
                Automotivo (5L) e Ativado (5L).
              </p>
            </details>
            <details className="bg-slate-50 dark:bg-[#131f37] border border-slate-200 dark:border-[#23375e] rounded-2xl p-3.5">
              <summary className="font-semibold text-slate-900 dark:text-[#f8fafc] cursor-pointer">
                Qual a chave Pix da Superlimpo e emitem Nota Fiscal?
              </summary>
              <p className="text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Nossa chave Pix é <b>{PIX_KEY}</b>. Não emitimos Nota Fiscal,
                trabalhamos apenas com Recibo.
              </p>
            </details>
          </div>
        </section>

        {/* 8. RODAPÉ COMPLETO */}
        <footer className="relative mt-6 px-5 pt-10 pb-36 sm:pb-32 text-center bg-[#080d1a] dark:bg-[#070b14] text-white border-t border-[#23375e] overflow-hidden">
          {/* Brilho radial sutil no topo direito */}
          <div className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#1A56DB]/25 blur-3xl" />

          <div className="relative z-10 space-y-5">
            {/* Logo Circular */}
            <SuperlimpoLogo size="md" />

            {/* Nome e Slogan */}
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-white">
                Superlimpo Produtos de Limpeza
              </h2>
              <p className="text-xs text-[#94a3b8] max-w-xs mx-auto leading-relaxed">
                Produtos de limpeza direto de fábrica. Entregas em toda Ponta
                Porã e Pedro Juan Caballero.
              </p>
            </div>

            {/* Cards de Região, Telefone e E-mail */}
            <div className="space-y-3 text-left">
              <a
                href={STORE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#131f37]/90 hover:bg-[#1a2948] border border-[#23375e] transition"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1A56DB]/20 flex items-center justify-center text-[#38bdf8] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-xs text-slate-100 leading-relaxed">
                  Atendimento e Entregas: Ponta Porã - MS e Pedro Juan Caballero
                  (Delivery Direto de Fábrica)
                </span>
              </a>

              {/* Card de Telefone / WhatsApp */}
              <a
                href="tel:+5567998342469"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#131f37]/90 hover:bg-[#1a2948] border border-[#23375e] transition"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1A56DB]/20 flex items-center justify-center text-[#38bdf8] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-white tabular-nums block">
                    {STORE_CONFIG.whatsappDisplay}
                  </span>
                  <span className="text-[11px] text-[#94a3b8]">
                    Chave Pix: {STORE_CONFIG.pixKey}
                  </span>
                </div>
              </a>

              {/* Card de E-mail */}
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#131f37]/90 hover:bg-[#1a2948] border border-[#23375e] transition"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1A56DB]/20 flex items-center justify-center text-[#38bdf8] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-slate-200 break-all">
                  {STORE_CONFIG.email}
                </span>
              </a>
            </div>

            {/* Formas de Pagamento com Ícones */}
            <div className="pt-2 space-y-3">
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-slate-200 font-medium">
                <span className="inline-flex items-center gap-1">
                  <span className="text-[#38bdf8]">❖</span> Pix ({PIX_KEY})
                </span>
                <span className="text-slate-600">•</span>
                <span className="inline-flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5 text-[#38bdf8]" /> Cartão
                </span>
                <span className="text-slate-600">•</span>
                <span className="inline-flex items-center gap-1">
                  <Banknote className="w-3.5 h-3.5 text-[#38bdf8]" /> Dinheiro
                </span>
                <span className="text-slate-600">•</span>
                <span className="inline-flex items-center gap-1">
                  <ArrowLeftRight className="w-3.5 h-3.5 text-[#38bdf8]" />{' '}
                  Transf.
                </span>
              </div>

              {/* Faixa Delivery com linhas laterais */}
              <div className="flex items-center justify-center gap-3">
                <span className="h-px flex-1 bg-[#23375e]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#38bdf8] whitespace-nowrap">
                  Entrega rápida em Ponta Porã e PJC
                </span>
                <span className="h-px flex-1 bg-[#23375e]" />
              </div>
            </div>

            {/* Botões Instagram & Localização no Google */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-full bg-[#131f37] hover:bg-[#1a2948] border border-[#23375e] text-xs font-semibold text-white transition"
              >
                <span className="w-5 h-5 rounded-md bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 flex items-center justify-center">
                  <Instagram className="w-3.5 h-3.5 text-white" />
                </span>
                <span>Instagram</span>
              </a>

              <a
                href={STORE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#131f37] hover:bg-[#1a2948] border border-[#23375e] text-xs font-semibold text-white transition"
              >
                <Star className="w-4 h-4 text-[#38bdf8]" />
                <span>Ver no Google</span>
              </a>
            </div>

            {/* Linha Divisória */}
            <div className="border-t border-[#23375e] pt-5 space-y-4">
              {/* Ícones Sociais Circulares */}
              <div className="flex items-center justify-center gap-3">
                <a
                  href={`https://api.whatsapp.com/send?phone=${STORE_CONFIG.whatsappNumber}&text=${encodeURIComponent('Olá! Vim pelo site da Superlimpo e quero atendimento.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-full bg-[#131f37] hover:bg-[#1a2948] border border-[#23375e] flex items-center justify-center text-slate-200 transition"
                >
                  <WhatsAppSvg className="w-4 h-4" />
                </a>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-[#131f37] hover:bg-[#1a2948] border border-[#23375e] flex items-center justify-center text-slate-200 transition"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>

              {/* Créditos Rodapé */}
              <div className="space-y-1.5 text-xs text-[#94a3b8]">
                <div className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#1A56DB] to-[#38bdf8] text-white font-extrabold text-[10px] flex items-center justify-center">
                    S
                  </span>
                  <span>
                    <b className="text-slate-200">
                      Superlimpo Produtos de Limpeza
                    </b>
                  </span>
                </div>
                <p className="pt-0.5">
                  <button
                    type="button"
                    onClick={() => setIsTermsModalOpen(true)}
                    className="text-[11px] text-[#94a3b8] hover:text-white underline underline-offset-2 transition cursor-pointer"
                  >
                    Termos de uso e privacidade
                  </button>
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* MODAL DA PROMOÇÃO DO KIT (CARD GRANDE AO ROLAR A TELA) */}
      {isPromoModalOpen && promoSecondsLeft > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="promo-kit-modal-title"
          onClick={closePromoModal}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[430px] my-auto rounded-3xl bg-[#0b1120] border border-[#38bdf8]/40 shadow-2xl shadow-[#1A56DB]/45 overflow-hidden text-white"
          >
            {/* Botão Fechar Grande */}
            <button
              type="button"
              onClick={closePromoModal}
              aria-label="Fechar promoção"
              className="absolute top-3 right-3 z-20 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-black/80 hover:bg-black border-2 border-white/40 text-white flex items-center justify-center backdrop-blur-sm shadow-lg transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Imagem em Destaque do Kit Promoção */}
            <div className="relative bg-[#061439] w-full">
              <img
                src={KIT_MODAL_IMG}
                alt="Promoção Produtos de Limpeza Superlimpo - Os 3 Galões de 5L por apenas R$ 38,00"
                className="w-full h-auto max-h-[54vh] object-contain mx-auto block"
              />
            </div>

            {/* Bloco do Cronômetro + CTA WhatsApp */}
            <div className="p-4 sm:p-5 space-y-3.5 bg-gradient-to-b from-[#0f1a33] to-[#0b1120] border-t border-[#23375e]">
              <div className="text-center space-y-1">
                <h3
                  id="promo-kit-modal-title"
                  className="text-base sm:text-lg font-extrabold uppercase tracking-wide text-white leading-tight"
                >
                  Kit Completo 3 Galões (15L) por{' '}
                  <span className="text-amber-400">R$ 38,00</span>
                </h3>
                <p className="text-[11px] text-slate-300">
                  Água Sanitária 5L + Sabão de Álcool 5L + Desinfetante 5L ·
                  Entrega rápida
                </p>
              </div>

              {/* Cronômetro Regressivo */}
              <div className="rounded-2xl bg-[#131f37] border border-[#23375e] p-3">
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-400 mb-2">
                  <Clock className="w-3.5 h-3.5 animate-pulse" />
                  <span>Oferta por tempo limitado · Termina em:</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-[#0b1120] border border-[#23375e] py-2 px-1">
                    <span className="block text-xl font-black text-white tabular-nums leading-none">
                      {promoTimeParts.hours}
                    </span>
                    <span className="block text-[9px] font-semibold uppercase tracking-wider text-[#94a3b8] mt-1">
                      Horas
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#0b1120] border border-[#23375e] py-2 px-1">
                    <span className="block text-xl font-black text-amber-400 tabular-nums leading-none">
                      {promoTimeParts.minutes}
                    </span>
                    <span className="block text-[9px] font-semibold uppercase tracking-wider text-[#94a3b8] mt-1">
                      Minutos
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#0b1120] border border-[#23375e] py-2 px-1">
                    <span className="block text-xl font-black text-[#38bdf8] tabular-nums leading-none">
                      {promoTimeParts.seconds}
                    </span>
                    <span className="block text-[9px] font-semibold uppercase tracking-wider text-[#94a3b8] mt-1">
                      Segundos
                    </span>
                  </div>
                </div>
              </div>

              {/* Botão Principal WhatsApp */}
              <a
                href={promoKitWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full py-3.5 px-4 rounded-full bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-emerald-950/50 transition hover:scale-[1.01]"
              >
                <WhatsAppSvg className="w-5 h-5 shrink-0" />
                <span>Garantir Kit no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={closePromoModal}
                className="block w-full text-center text-[11px] font-medium text-[#94a3b8] hover:text-white transition cursor-pointer pt-0.5"
              >
                Agora não, continuar vendo o catálogo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL TERMOS DE USO E PRIVACIDADE */}
      {isTermsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
          onClick={() => setIsTermsModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#131f37] border border-slate-200 dark:border-[#23375e] p-5 pb-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3">
              <h3
                id="terms-modal-title"
                className="text-base font-bold text-slate-900 dark:text-white"
              >
                Termos de uso e privacidade
              </h3>
              <button
                type="button"
                onClick={() => setIsTermsModalOpen(false)}
                aria-label="Fechar termos de uso e privacidade"
                className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-left">
              <p>
                <b>Uso dos dados:</b> Este catálogo online não armazena dados
                pessoais em servidores externos. As informações que você envia
                ao montar um pedido ou clicar nos botões de contato são usadas
                exclusivamente para atendimento, orçamento e entrega via
                WhatsApp pela equipe da <b>Superlimpo Produtos de Limpeza</b>.
              </p>
              <p>
                <b>Armazenamento local:</b> Utilizamos apenas recursos locais do
                seu navegador (como preferência de tema claro/escuro e controle
                de exibição de ofertas) para melhorar sua experiência de
                navegação.
              </p>
              <p>
                <b>Preços e entregas:</b> Os valores, disponibilidade de
                produtos e condições de entrega em Ponta Porã/MS e Pedro Juan
                Caballero são confirmados diretamente no atendimento pelo
                WhatsApp.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsTermsModalOpen(false)}
              className="block w-full py-3 text-center rounded-full bg-gradient-to-r from-[#1A56DB] to-[#0284c7] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#1A56DB]/30 cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      )}

      {/* MODAL DO PEDIDO / CARRINHO */}
      {isCartModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Seu pedido"
          onClick={() => setIsCartModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 pb-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[88vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#131f37] border border-slate-200 dark:border-[#23375e] p-5 pb-8 sm:pb-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#38bdf8]" />
                Seu Pedido ({totalCartItems})
              </h3>
              <button
                type="button"
                onClick={() => setIsCartModalOpen(false)}
                aria-label="Fechar pedido"
                className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {totalCartItems === 0 ? (
              <p className="text-xs text-slate-500 dark:text-[#94a3b8] py-4 text-center">
                Toque em &quot;Adicionar&quot; nos produtos do catálogo para
                montar seu pedido.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {Object.entries(cart).map(([id, qty]) => {
                  const prod = STORE_CONFIG.catalogProducts.find(
                    (p) => p.id === id
                  );
                  if (!prod) return null;
                  return (
                    <div
                      key={id}
                      className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-[#0b1120]/70 border border-slate-200 dark:border-[#23375e]"
                    >
                      <div className="pr-2">
                        <b className="text-xs text-slate-900 dark:text-white block">
                          {prod.name}
                        </b>
                        <span className="text-[11px] text-[#1A56DB] dark:text-[#38bdf8] font-semibold tabular-nums">
                          R${' '}
                          {(prod.price * qty).toLocaleString('pt-BR', {
                            minimumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => removeFromCart(id)}
                          className="w-7 h-7 rounded-full bg-slate-200 dark:bg-white/10 text-xs font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold tabular-nums w-4 text-center">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(id)}
                          className="w-7 h-7 rounded-full bg-[#1A56DB] text-white text-xs font-bold flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
                <div className="flex items-center justify-between pt-2 px-1 text-xs font-bold text-slate-900 dark:text-white">
                  <span>Total estimado:</span>
                  <span className="text-sm text-[#1A56DB] dark:text-[#38bdf8] tabular-nums">
                    R${' '}
                    {totalCartPrice.toLocaleString('pt-BR', {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>
            )}

            <a
              href={cartWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3 text-center rounded-full bg-gradient-to-r from-[#1A56DB] to-[#0284c7] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#1A56DB]/30"
            >
              Enviar pedido pelo WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* 10. BOTÕES FLUTUANTES (CATÁLOGO + WHATSAPP) */}
      {!isCartModalOpen && !isPromoModalOpen && !isTermsModalOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center bg-white/95 dark:bg-[#131f37]/95 p-1 rounded-full shadow-2xl border border-slate-200 dark:border-[#23375e]">
          <button
            type="button"
            onClick={() => {
              if (totalCartItems > 0) {
                setIsCartModalOpen(true);
              } else {
                document
                  .getElementById('catalogo')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            aria-label="Ir para o catálogo"
            className="relative w-11 h-11 rounded-full bg-gradient-to-br from-[#1A56DB] to-[#0284c7] text-white flex items-center justify-center transition hover:scale-105 cursor-pointer"
          >
            <LayoutGrid className="w-5 h-5" />
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                {totalCartItems}
              </span>
            )}
          </button>

          <a
            href={`https://api.whatsapp.com/send?phone=${STORE_CONFIG.whatsappNumber}&text=${encodeURIComponent('Olá! Vim pelo site da Superlimpo e quero atendimento.')}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chamar no WhatsApp"
            className="ml-1 w-12 h-12 rounded-full bg-[#22c55e] hover:bg-[#16a34a] text-white flex items-center justify-center shadow-lg transition hover:scale-105"
          >
            <WhatsAppSvg className="w-6 h-6" />
          </a>
        </div>
      )}
    </div>
  );
}
