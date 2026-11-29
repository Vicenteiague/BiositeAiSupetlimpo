import React, { useState, useRef, useEffect } from 'react';
import {
  MessageCircle,
  RotateCcw,
  CornerDownLeft,
  ExternalLink,
} from 'lucide-react';

interface LiaFaqItem {
  id: string;
  pergunta: string;
  resposta: string;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

const LIA_AVATAR = '/assets/superlimpo/lia-avatar.png';
const WA_URL = 'https://api.whatsapp.com/send?phone=5567998342469';
const HANDOFF_REPLY = `Vou passar para o atendimento humano! Pode chamar a gente aqui no WhatsApp: ${WA_URL}`;
const INITIAL_GREETING =
  'Olá! Eu sou a LIA, atendente virtual da Superlimpo Produtos de Limpeza. Como posso te ajudar hoje?';

export const LIA_SYSTEM_INSTRUCTIONS = `
CONFIGURAÇÃO DA AGENTE: ATENDENTE LIA
- Nome da atendente: LIA (atendente virtual da Superlimpo Produtos de Limpeza).
- Tom de voz: Seja o mais humana, natural, simpática e direta possível nas respostas. Evite falar como robô ou mandar textos longos demais.
- PROIBIDO INVENTAR OU ALUCINAR: Use EXCLUSIVAMENTE as informações contidas neste mini banco de dados. Nunca crie preços, medidas, promoções, horários ou produtos que não estejam listados abaixo.
- REGRA DE TRANSBORDO (QUANDO NÃO SOUBER): Se o cliente fizer qualquer pergunta cuja resposta não esteja neste banco de dados, responda exatamente neste sentido: "Vou passar para o atendimento humano" e envie obrigatoriamente o link do WhatsApp: https://api.whatsapp.com/send?phone=5567998342469
`.trim();

export const SUPERLIMPO_KNOWLEDGE_BASE = {
  empresa: {
    nome: 'Superlimpo Produtos de Limpeza',
    descricao:
      'Somos a Superlimpo, o maior Delivery de Produtos de Limpeza da fronteira.',
    lojaFisica:
      'NÃO temos loja física. Trabalhamos apenas com delivery (entregas).',
    notaFiscal: 'NÃO emitimos Nota Fiscal, apenas Recibo.',
  },
  canais: {
    whatsapp: '67998342469',
    whatsappLink: WA_URL,
    siteOficial: 'https://biositesaisuperlimpoai.netlify.app/',
    instagram:
      'https://www.instagram.com/superlimpoprodutosdelimpeza?exln=YTQxenNhaXB0ejdn',
    perfilGoogle: 'https://g.co/kgs/NzjgPj',
    localizacaoMaps: 'https://maps.app.goo.gl/WP6PrQUTYoC1ZQ5Y9',
  },
  entrega: {
    cobertura:
      'Entregamos em toda a região de Ponta Porã (MS) e no Paraguai, em Pedro Juan Caballero.',
    taxa: 'Dependendo da distância e do pedido, existe uma pequena taxa de entrega, mas a maioria das entregas não tem custo.',
    horarioSemana: 'As entregas são feitas até às 16:00 horas.',
    horarioSabado: 'Somente às 07:00 horas e às 15:30 horas.',
  },
  produtos: {
    essenciasDesinfetante: [
      'Lavanda',
      'Kaiak',
      'Floral',
      'Frutas Vermelhas',
      'Bambú',
      'Eucalipto',
      'Citronela',
    ],
    linhaDonaDeCasa: [
      'Kit de Produto com (Água sanitária 5L, Desinfetante 5L e Sabão de álcool 5L) — Todos os 3 por R$ 38,00',
      'Água sanitária 5 litros — R$ 12,00',
      'Cloro Ativo 12% 5 litros — R$ 45,00',
      'Desinfetante Perfumado 5 litros — R$ 15,00',
      'Sabão de álcool (Feito com óleo novo) 5 litros — R$ 15,00',
      'Sabão Lava Roupas Azul — R$ 35,00',
      'Amaciante de roupa 5 litros — R$ 25,00',
      'Alvejante sem cloro 5 litros (Tipo Vanish) — R$ 30,00',
      'Lava louças 5 litros — R$ 25,00',
      'Limpa Pedras 5 litros — R$ 30,00',
      'Limpa Porcelanato & Cerâmica 5 litros — R$ 30,00',
    ],
    linhaEmpresas: [
      'Limpa Chapas 5 litros — R$ 30,00',
      'Brilho Alumínio 5 litros — R$ 30,00',
      'Shampoo Automotivo 5 litros — R$ 30,00',
      'Desengraxante Automotivo 5 litros — R$ 30,00',
      'Ativado 5 litros — R$ 30,00',
    ],
  },
} as const;

const LIA_FAQS: LiaFaqItem[] = [
  {
    id: 'e-entrega',
    pergunta: 'Vocês entregam? / Vocês fazem entrega?',
    resposta: `Sim! Somos a Superlimpo, o maior Delivery de Produtos de Limpeza da fronteira. Entregamos em toda a região de Ponta Porã (MS) e no Paraguai, em Pedro Juan Caballero.\n\n• Horário das entregas: até às 16:00 horas\n• Aos sábados: somente às 07:00 horas e às 15:30 horas\n• Taxa: dependendo da distância e do pedido, existe uma pequena taxa de entrega, mas a maioria das entregas não tem custo.\n\nPara pedir, chame no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'e-taxa',
    pergunta: 'Cobra quanto de entrega? / Qual o valor da entrega?',
    resposta: `Dependendo da distância e do pedido, existe uma pequena taxa de entrega, mas a maioria das entregas não tem custo.\n\nQuer consultar para o seu endereço? Chame no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'e-loja',
    pergunta: 'Tem loja física para retirar?',
    resposta: `Não temos loja física! Trabalhamos apenas com delivery (entregas) em toda a região de Ponta Porã (MS) e em Pedro Juan Caballero.\n\nPara pedir, fale com a gente no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'e-horarios',
    pergunta: 'Quais os horários de entrega?',
    resposta: `As entregas são feitas até às 16:00 horas.\nAos sábados, somente às 07:00 horas e às 15:30 horas.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'e-pix',
    pergunta: 'Qual a chave Pix da Superlimpo?',
    resposta: `Nossa chave Pix é: {{PIX_KEY}}.\n\nSe precisar enviar o comprovante ou fazer seu pedido, chame no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'e-nf',
    pergunta: 'Vocês emitem Nota Fiscal?',
    resposta: `Não emitimos Nota Fiscal, apenas Recibo.\n\nQualquer dúvida, estamos no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'e-regioes',
    pergunta: 'Quais regiões vocês atendem?',
    resposta: `Entregamos em toda a região de Ponta Porã (MS) e no Paraguai, em Pedro Juan Caballero!\n\nFaça seu pedido no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-essencias',
    pergunta: 'Quais as essências do Desinfetante Perfumado?',
    resposta: `Temos 7 essências para o Desinfetante Perfumado 5 litros (R$ 15,00):\n• Lavanda\n• Kaiak\n• Floral\n• Frutas Vermelhas\n• Bambú\n• Eucalipto\n• Citronela\n\nPeça a sua favorita no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-pisos',
    pergunta: 'Vocês têm Limpa Pisos / Porcelanato?',
    resposta: `Temos sim! O Limpa Porcelanato & Cerâmica 5 litros custa R$ 30,00.\n\nQuer pedir o seu? Chame no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-vanish',
    pergunta: 'Vocês têm Vanish / Alvejante sem cloro?',
    resposta: `Temos sim! O Alvejante sem Cloro 5 litros (Tipo Vanish) custa R$ 30,00.\n\nPara pedir, chame no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-tabela',
    pergunta: 'Qual a tabela de preços?',
    resposta: `Tabela de Produtos Superlimpo:\n\nLinha Dona de Casa:\n• Kit de Produto (Água sanitária 5L, Desinfetante 5L e Sabão de álcool 5L) — todos os 3 por R$ 38,00\n• Água sanitária 5 litros — R$ 12,00\n• Cloro Ativo 12% 5 litros — R$ 45,00\n• Desinfetante Perfumado 5 litros — R$ 15,00\n  Essências: Lavanda, Kaiak, Floral, Frutas Vermelhas, Bambú, Eucalipto e Citronela\n• Sabão de álcool (Feito com óleo novo) 5 litros — R$ 15,00\n• Sabão Lava Roupas Azul — R$ 35,00\n• Amaciante de roupa 5 litros — R$ 25,00\n• Alvejante sem cloro 5 litros (Tipo Vanish) — R$ 30,00\n• Lava louças 5 litros — R$ 25,00\n• Limpa Pedras 5 litros — R$ 30,00\n• Limpa Porcelanato & Cerâmica 5 litros — R$ 30,00\n\nLinha Empresas (5 litros — R$ 30,00 cada):\n• Limpa Chapas 5 litros — R$ 30,00\n• Brilho Alumínio 5 litros — R$ 30,00\n• Shampoo Automotivo 5 litros — R$ 30,00\n• Desengraxante Automotivo 5 litros — R$ 30,00\n• Ativado 5 litros — R$ 30,00\n\nPara fazer seu pedido, chame no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-kit',
    pergunta: 'Quanto custa o Kit Dona de Casa?',
    resposta: `O Kit de Produto (Água sanitária 5L, Desinfetante 5L e Sabão de álcool 5L) sai todos os 3 por R$ 38,00!\n\nPeça agora no WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-agua',
    pergunta: 'Qual o preço da Água Sanitária?',
    resposta: `A Água sanitária 5 litros custa R$ 12,00.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-cloro',
    pergunta: 'Qual o preço do Cloro Ativo 12%?',
    resposta: `O Cloro Ativo 12% 5 litros custa R$ 45,00.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-desinfetante',
    pergunta: 'Quanto custa o Desinfetante Perfumado?',
    resposta: `O Desinfetante Perfumado 5 litros custa R$ 15,00.\nEssências disponíveis: Lavanda, Kaiak, Floral, Frutas Vermelhas, Bambú, Eucalipto e Citronela.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-sabao-alcool',
    pergunta: 'Qual o valor do Sabão de Álcool?',
    resposta: `O Sabão de álcool (Feito com óleo novo) 5 litros custa R$ 15,00.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-sabao-azul',
    pergunta: 'Quanto custa o Sabão Lava Roupas Azul?',
    resposta: `O Sabão Lava Roupas Azul custa R$ 35,00.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-amaciante',
    pergunta: 'Quanto custa o Amaciante de Roupa?',
    resposta: `O Amaciante de roupa 5 litros custa R$ 25,00.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-alvejante',
    pergunta: 'Quanto custa o Alvejante sem Cloro?',
    resposta: `O Alvejante sem cloro 5 litros (Tipo Vanish) custa R$ 30,00.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-lava-loucas',
    pergunta: 'Quanto custa o Lava Louças?',
    resposta: `O Lava louças 5 litros custa R$ 25,00.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-limpa-pedras',
    pergunta: 'Quanto custa o Limpa Pedras?',
    resposta: `O Limpa Pedras 5 litros custa R$ 30,00.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-porcelanato',
    pergunta: 'Quanto custa o Limpa Porcelanato & Cerâmica?',
    resposta: `O Limpa Porcelanato & Cerâmica 5 litros custa R$ 30,00.\n\nPeça pelo WhatsApp: ${WA_URL}`,
  },
  {
    id: 'p-empresas',
    pergunta: 'Quais os produtos da Linha Empresas?',
    resposta: `Na Linha Empresas temos estes produtos de 5 litros por R$ 30,00 cada:\n• Limpa Chapas 5 litros — R$ 30,00\n• Brilho Alumínio 5 litros — R$ 30,00\n• Shampoo Automotivo 5 litros — R$ 30,00\n• Desengraxante Automotivo 5 litros — R$ 30,00\n• Ativado 5 litros — R$ 30,00\n\nFaça seu pedido no WhatsApp: ${WA_URL}`,
  },
];

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[?!.,;:()]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\bvcs\b/g, 'voces')
    .replace(/\bvc\b/g, 'voce')
    .replace(/\bqto\b/g, 'quanto')
    .replace(/\bpq\b/g, 'porque')
    .replace(/\btbm\b/g, 'tambem');
}

function getLiaReply(
  query: string,
  history: ChatMessage[],
  pixKey: string
): string {
  const withPix = (text: string) => text.replace(/\{\{PIX_KEY\}\}/g, pixKey);
  const q = normalizeText(query);

  // 1. Exact FAQ suggestion match
  for (const item of LIA_FAQS) {
    if (q === normalizeText(item.pergunta)) {
      return withPix(item.resposta);
    }
  }

  // 2. Greetings
  if (
    [
      'oi',
      'ola',
      'bom dia',
      'boa tarde',
      'boa noite',
      'opa',
      'e ai',
      'tudo bem',
      'ola tudo bem',
      'ola lia',
      'oi lia',
    ].includes(q)
  ) {
    return INITIAL_GREETING;
  }

  // 3. Explicit full price table / catalog requests
  if (
    q.includes('tabela') ||
    q.includes('catalogo') ||
    q.includes('cardapio') ||
    q.includes('lista de preco') ||
    q.includes('lista de produto') ||
    q.includes('tabela de preco') ||
    q.includes('tabela de produto') ||
    q.includes('linha dona de casa') ||
    (q.includes('todos') && (q.includes('preco') || q.includes('produto') || q.includes('valor')))
  ) {
    return LIA_FAQS.find((f) => f.id === 'p-tabela')!.resposta;
  }

  // 4. Disinfectant scents (7 official scents)
  if (
    q.includes('essencia') ||
    q.includes('fragrancia') ||
    q.includes('aroma') ||
    q.includes('cheiro') ||
    q.includes('lavanda') ||
    q.includes('kaiak') ||
    q.includes('kayak') ||
    q.includes('floral') ||
    q.includes('frutas vermelhas') ||
    q.includes('bambu') ||
    q.includes('eucalipto') ||
    q.includes('citronela') ||
    (q.includes('desinfetante') &&
      (q.includes('qual') || q.includes('quais') || q.includes('tipo') || q.includes('opcao')))
  ) {
    return LIA_FAQS.find((f) => f.id === 'p-essencias')!.resposta;
  }

  // 5. Topics explicitly NOT in the mini database -> mandatory human handoff
  if (
    q.includes('cartao') ||
    q.includes('credito') ||
    q.includes('debito') ||
    q.includes('parcela') ||
    q.includes('boleto') ||
    q.includes('dinheiro') ||
    q.includes('troco') ||
    q.includes('desconto') ||
    q.includes('atacado')
  ) {
    return HANDOFF_REPLY;
  }

  const recentContext = history
    .slice(-4)
    .map((m) => normalizeText(m.text))
    .join(' ');

  // 6. Common synonyms: delivery fee ("Cobra??", "Cobra entrega?", "Quanto cobra?")
  if (
    q === 'cobra' ||
    q.includes('cobra entrega') ||
    q.includes('cobra quanto') ||
    q.includes('quanto cobra') ||
    q.includes('cobra taxa') ||
    q.includes('cobra frete') ||
    q.includes('valor da entrega') ||
    q.includes('quanto e a entrega') ||
    q.includes('quanto fica a entrega') ||
    q.includes('tem taxa') ||
    q.includes('taxa de entrega') ||
    q.includes('frete') ||
    (q.includes('cobra') && !q.includes('produto'))
  ) {
    return LIA_FAQS.find((f) => f.id === 'e-taxa')!.resposta;
  }

  // 7. Common synonyms: delivery service ("Vocês entregam??", "Vcs fazem entrega??", "Faz entrega?")
  if (
    q.includes('voces entregam') ||
    q.includes('entregam') ||
    q.includes('fazem entrega') ||
    q.includes('faz entrega') ||
    q.includes('entrega em casa') ||
    q.includes('tem entrega') ||
    q.includes('trabalha com entrega') ||
    q.includes('delivery')
  ) {
    return LIA_FAQS.find((f) => f.id === 'e-entrega')!.resposta;
  }

  // 8. Specific products
  if (
    q.includes('limpa piso') ||
    q.includes('limpador de piso') ||
    q.includes('produto para piso') ||
    q.includes('porcelanato') ||
    q.includes('ceramica') ||
    q.includes('limpar piso')
  ) {
    return LIA_FAQS.find((f) => f.id === 'p-pisos')!.resposta;
  }

  if (
    q.includes('vanish') ||
    q.includes('alvejante sem cloro') ||
    q.includes('sem cloro') ||
    q.includes('alvejante')
  ) {
    return LIA_FAQS.find((f) => f.id === 'p-vanish')!.resposta;
  }

  if (q.includes('kit') || q.includes('dona de casa') || (q.includes('3') && q.includes('38'))) {
    return LIA_FAQS.find((f) => f.id === 'p-kit')!.resposta;
  }
  if (q.includes('cloro') || q.includes('ativo 12')) {
    return LIA_FAQS.find((f) => f.id === 'p-cloro')!.resposta;
  }
  if (q.includes('agua sanitaria') || q.includes('sanitaria') || q.includes('candida')) {
    return LIA_FAQS.find((f) => f.id === 'p-agua')!.resposta;
  }
  if (q.includes('desinfetante') || q.includes('perfumado')) {
    return LIA_FAQS.find((f) => f.id === 'p-desinfetante')!.resposta;
  }
  if (q.includes('alcool') || q.includes('oleo novo')) {
    return LIA_FAQS.find((f) => f.id === 'p-sabao-alcool')!.resposta;
  }
  if (q.includes('azul') || q.includes('lava roupa')) {
    return LIA_FAQS.find((f) => f.id === 'p-sabao-azul')!.resposta;
  }
  if (q.includes('amaciante')) {
    return LIA_FAQS.find((f) => f.id === 'p-amaciante')!.resposta;
  }
  if (q.includes('louca') || q.includes('detergente')) {
    return LIA_FAQS.find((f) => f.id === 'p-lava-loucas')!.resposta;
  }
  if (q.includes('pedra')) {
    return LIA_FAQS.find((f) => f.id === 'p-limpa-pedras')!.resposta;
  }
  if (q.includes('limpa chapa') || q.includes('chapa')) {
    return `O Limpa Chapas 5 litros (Linha Empresas) custa R$ 30,00.\n\nPeça pelo WhatsApp: ${WA_URL}`;
  }
  if (q.includes('aluminio')) {
    return `O Brilho Alumínio 5 litros (Linha Empresas) custa R$ 30,00.\n\nPeça pelo WhatsApp: ${WA_URL}`;
  }
  if (q.includes('shampoo')) {
    return `O Shampoo Automotivo 5 litros (Linha Empresas) custa R$ 30,00.\n\nPeça pelo WhatsApp: ${WA_URL}`;
  }
  if (q.includes('desengraxante')) {
    return `O Desengraxante Automotivo 5 litros (Linha Empresas) custa R$ 30,00.\n\nPeça pelo WhatsApp: ${WA_URL}`;
  }
  if (q.includes('ativado')) {
    return `O Ativado 5 litros (Linha Empresas) custa R$ 30,00.\n\nPeça pelo WhatsApp: ${WA_URL}`;
  }
  if (q.includes('empresa') || q.includes('automotivo')) {
    return LIA_FAQS.find((f) => f.id === 'p-empresas')!.resposta;
  }

  // 9. Contextual follow-up questions
  if (
    (q.includes('esse') ||
      q.includes('este') ||
      q.includes('ele') ||
      q.includes('dele') ||
      q === 'quanto e' ||
      q === 'quanto custa' ||
      q === 'qual o preco') &&
    recentContext
  ) {
    if (recentContext.includes('desinfetante') || recentContext.includes('essencia')) {
      return LIA_FAQS.find((f) => f.id === 'p-desinfetante')!.resposta;
    }
    if (recentContext.includes('porcelanato') || recentContext.includes('piso')) {
      return LIA_FAQS.find((f) => f.id === 'p-porcelanato')!.resposta;
    }
    if (recentContext.includes('vanish') || recentContext.includes('alvejante')) {
      return LIA_FAQS.find((f) => f.id === 'p-alvejante')!.resposta;
    }
    if (recentContext.includes('kit')) {
      return LIA_FAQS.find((f) => f.id === 'p-kit')!.resposta;
    }
    if (recentContext.includes('cloro')) {
      return LIA_FAQS.find((f) => f.id === 'p-cloro')!.resposta;
    }
    if (recentContext.includes('agua sanitaria')) {
      return LIA_FAQS.find((f) => f.id === 'p-agua')!.resposta;
    }
    if (recentContext.includes('amaciante')) {
      return LIA_FAQS.find((f) => f.id === 'p-amaciante')!.resposta;
    }
    if (recentContext.includes('sabao azul') || recentContext.includes('lava roupas')) {
      return LIA_FAQS.find((f) => f.id === 'p-sabao-azul')!.resposta;
    }
    if (recentContext.includes('sabao de alcool') || recentContext.includes('oleo novo')) {
      return LIA_FAQS.find((f) => f.id === 'p-sabao-alcool')!.resposta;
    }
  }

  // 10. Store info, hours, Pix, invoice, channels
  if (q.includes('quem e') || q.includes('sobre a superlimpo') || q.includes('sobre voces')) {
    return `${SUPERLIMPO_KNOWLEDGE_BASE.empresa.descricao} Trabalhamos apenas com delivery em Ponta Porã (MS) e Pedro Juan Caballero.\n\nChame no WhatsApp: ${WA_URL}`;
  }
  if (q.includes('loja') || q.includes('retirar') || q.includes('fisica') || q.includes('balcao')) {
    return LIA_FAQS.find((f) => f.id === 'e-loja')!.resposta;
  }
  if (q.includes('horario') || q.includes('sabado') || q.includes('quando entrega') || q.includes('horas') || q.includes('funciona')) {
    return LIA_FAQS.find((f) => f.id === 'e-horarios')!.resposta;
  }
  if (q.includes('pix') || q.includes('chave')) {
    return withPix(LIA_FAQS.find((f) => f.id === 'e-pix')!.resposta);
  }
  if (q.includes('nota fiscal') || q.includes('nf') || q.includes('recibo') || q.includes('fiscal')) {
    return LIA_FAQS.find((f) => f.id === 'e-nf')!.resposta;
  }
  if (q.includes('regiao') || q.includes('regioes') || q.includes('ponta pora') || q.includes('pedro juan') || q.includes('paraguai') || q.includes('atendem')) {
    return LIA_FAQS.find((f) => f.id === 'e-regioes')!.resposta;
  }
  if (q.includes('whatsapp') || q.includes('telefone') || q.includes('contato') || q.includes('numero')) {
    return `Nosso WhatsApp é 67998342469.\n\nLink direto: ${WA_URL}`;
  }
  if (q.includes('atendente') || q.includes('humano')) {
    return HANDOFF_REPLY;
  }
  if (q.includes('site') || q.includes('pagina')) {
    return `Nosso site oficial é: ${SUPERLIMPO_KNOWLEDGE_BASE.canais.siteOficial}\n\nE se preferir pedir direto, chame no WhatsApp: ${WA_URL}`;
  }
  if (q.includes('instagram') || q.includes('insta') || q.includes('rede social')) {
    return `Nosso Instagram oficial: ${SUPERLIMPO_KNOWLEDGE_BASE.canais.instagram}\n\nPara pedidos, chame no WhatsApp: ${WA_URL}`;
  }
  if (q.includes('perfil no google') || (q.includes('google') && !q.includes('maps'))) {
    return `Confira nosso perfil no Google: ${SUPERLIMPO_KNOWLEDGE_BASE.canais.perfilGoogle}\n\nPara pedidos, chame no WhatsApp: ${WA_URL}`;
  }
  if (q.includes('onde fica') || q.includes('localizacao') || q.includes('como chegar') || q.includes('maps') || q.includes('endereco')) {
    return `Não temos loja física, trabalhamos apenas com delivery em Ponta Porã (MS) e Pedro Juan Caballero. Você pode ver nossa localização no Google Maps: ${SUPERLIMPO_KNOWLEDGE_BASE.canais.localizacaoMaps}\n\nPara pedidos, chame no WhatsApp: ${WA_URL}`;
  }

  // 11. General price / product list phrasings
  if (
    q.includes('preco') ||
    q.includes('valor') ||
    q.includes('produto') ||
    q.includes('lista') ||
    q.includes('vendem') ||
    q.includes('o que tem') ||
    q.includes('o que voces tem') ||
    q.includes('quanto custa')
  ) {
    return LIA_FAQS.find((f) => f.id === 'p-tabela')!.resposta;
  }

  return HANDOFF_REPLY;
}

function renderFormattedText(text: string, isUser: boolean): React.ReactNode[] {
  const regex =
    /(\[([^\]]+)\]\((https?:\/\/[^\s)]+)\))|(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const start = match.index;
    if (start > lastIndex) {
      parts.push(text.substring(lastIndex, start));
    }
    if (match[1]) {
      const label = match[2];
      const href = match[3];
      const isWa = href.includes('whatsapp.com') || href.includes('wa.me');
      parts.push(
        <a
          key={`md-${start}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isUser
              ? 'underline font-bold text-white hover:opacity-80 inline-flex items-center gap-0.5 break-all'
              : isWa
                ? 'text-[#22c55e] hover:text-[#4ade80] font-semibold underline underline-offset-2 inline-flex items-center gap-1 transition-colors cursor-pointer'
                : 'text-[#38bdf8] hover:text-[#7dd3fc] font-semibold underline underline-offset-2 inline-flex items-center gap-1 transition-colors cursor-pointer'
          }
        >
          <span>{label}</span>
          <ExternalLink className="w-3 h-3 inline shrink-0 opacity-80" />
        </a>
      );
    } else if (match[4]) {
      const href = match[4];
      const isWa = href.includes('whatsapp.com') || href.includes('wa.me');
      parts.push(
        <a
          key={`url-${start}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isUser
              ? 'underline font-bold text-white hover:opacity-80 inline-flex items-center gap-0.5 break-all'
              : isWa
                ? 'text-[#22c55e] hover:text-[#4ade80] font-semibold underline underline-offset-2 inline-flex items-center gap-1 break-all transition-colors cursor-pointer'
                : 'text-[#38bdf8] hover:text-[#7dd3fc] font-semibold underline underline-offset-2 inline-flex items-center gap-1 break-all transition-colors cursor-pointer'
          }
        >
          <span>{href}</span>
          <ExternalLink className="w-3 h-3 inline shrink-0 opacity-80" />
        </a>
      );
    }
    lastIndex = start + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts;
}

export function LiaAssistantCard({
  whatsappNumber,
  pixKey,
}: {
  whatsappNumber: string;
  pixKey: string;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-lia',
      role: 'assistant',
      text: INITIAL_GREETING,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const transcriptRef = useRef<HTMLDivElement | null>(null);
  const chatHeaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = (overrideText?: string) => {
    const content = (overrideText ?? input).trim();
    if (!content || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: content,
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    if (!overrideText) {
      setInput('');
    }
    setIsTyping(true);

    // If user tapped a suggestion button above, smoothly bring the conversation area into view
    if (overrideText && chatHeaderRef.current) {
      chatHeaderRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }

    window.setTimeout(() => {
      const reply = getLiaReply(content, updatedHistory, pixKey);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply,
        },
      ]);
      setIsTyping(false);
    }, 260);
  };

  const resetChat = () => {
    setMessages([
      {
        id: `init-lia-${Date.now()}`,
        role: 'assistant',
        text: INITIAL_GREETING,
      },
    ]);
    setInput('');
    setIsTyping(false);
  };

  return (
    <section
      className="px-5 py-4"
      aria-label="Atendimento com LIA - Assistente Virtual"
    >
      <div className="rounded-3xl bg-[#0e172a] border border-[#23375e] p-3.5 sm:p-4 shadow-xl space-y-3">
        {/* Card Branco de Apresentação + Sugestões de Perguntas */}
        <div className="bg-white text-[#121212] rounded-2xl p-4 sm:p-5 shadow-lg border border-[#e2e8f0] text-left">
          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <img
                src={LIA_AVATAR}
                alt="LIA - Assistente virtual inteligente"
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-[#cbd5e1] shadow-sm bg-white"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold tracking-tight text-[#0f172a] flex items-center gap-1.5 leading-snug">
                  <span>Olá! Eu sou a LIA</span>
                  <span className="text-base" aria-hidden="true">
                    👋
                  </span>
                </h3>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Online</span>
                </span>
              </div>
              <p className="text-xs font-medium text-[#64748b] mt-0.5">
                Assistente virtual inteligente
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed mt-3.5 font-normal">
            Estou aqui para tirar suas dúvidas sobre produtos, valores e
            funcionamento da Superlimpo. Pode perguntar!
          </p>

          {/* Sugestões de Perguntas */}
          <div className="mt-3.5 bg-[#f1f5f9] border border-[#e2e8f0] rounded-xl p-3">
            <p className="text-[11px] font-semibold text-[#64748b] mb-2">
              Sugestões de perguntas
            </p>
            <div className="flex flex-wrap gap-1.5">
              {LIA_FAQS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={isTyping}
                  onClick={() => sendMessage(item.pergunta)}
                  className="text-left text-xs font-medium px-3 py-1.5 rounded-full bg-white hover:bg-[#1A56DB] hover:text-white text-[#334155] border border-[#cbd5e1] hover:border-[#1A56DB] transition-all shadow-xs active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  {item.pergunta}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Barra Título da Conversa + Reiniciar */}
        <div
          ref={chatHeaderRef}
          className="flex items-center justify-between px-1 pt-1"
        >
          <span className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-wider flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>Conversa com LIA</span>
          </span>
          <button
            type="button"
            onClick={resetChat}
            className="text-xs text-[#94a3b8] hover:text-white inline-flex items-center gap-1 px-2 py-0.5 rounded transition-colors cursor-pointer"
            title="Reiniciar conversa"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reiniciar</span>
          </button>
        </div>

        {/* Área de Mensagens */}
        <div
          ref={transcriptRef}
          className="bg-[#0b1222] rounded-xl p-3 border border-[#1e3056] min-h-[210px] max-h-72 overflow-y-auto space-y-2.5"
          role="log"
          aria-live="polite"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`w-full flex ${
                msg.role === 'user' ? 'justify-end' : 'justify-start gap-2'
              }`}
            >
              {msg.role === 'assistant' && (
                <img
                  src={LIA_AVATAR}
                  alt="LIA"
                  className="w-6 h-6 rounded-full object-cover shrink-0 border border-blue-500/50 mt-0.5 shadow-xs bg-white"
                />
              )}
              {msg.role === 'user' ? (
                <div className="bg-[#1A56DB] text-white font-semibold text-xs sm:text-sm py-2 px-3.5 rounded-2xl rounded-tr-xs max-w-[85%] shadow-md shadow-[#1A56DB]/30">
                  <div className="whitespace-pre-wrap">
                    {renderFormattedText(msg.text, true)}
                  </div>
                </div>
              ) : (
                <div className="bg-[#131f37] border border-[#23375e] p-3 rounded-2xl rounded-tl-xs text-[#f8fafc] text-xs sm:text-sm leading-relaxed max-w-[85%] shadow-xs">
                  <div className="whitespace-pre-wrap">
                    {renderFormattedText(msg.text, false)}
                  </div>
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-[#94a3b8] bg-[#131f37] px-3 py-1.5 rounded-xl border border-[#23375e] w-fit">
              <img
                src={LIA_AVATAR}
                alt="LIA"
                className="w-4 h-4 rounded-full object-cover shrink-0 bg-white"
              />
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-ping" />
              <span className="italic">LIA está digitando...</span>
            </div>
          )}
        </div>

        {/* Campo de Entrada */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="relative"
        >
          <div className="flex items-center bg-[#131f37] border border-[#23375e] focus-within:border-[#1A56DB] focus-within:ring-1 focus-within:ring-[#1A56DB] rounded-xl p-1.5 transition-all">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Pergunte qualquer coisa para a LIA..."
              aria-label="Sua pergunta para a LIA"
              className="w-full bg-transparent border-0 resize-none outline-none text-xs sm:text-sm text-[#f8fafc] placeholder-[#64748b] min-h-[38px] max-h-24 py-1.5 px-2.5"
              rows={1}
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="size-8 rounded-lg bg-[#1A56DB] hover:bg-[#1447b8] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-white shrink-0 transition-all shadow-sm ml-1 active:scale-95 cursor-pointer"
              title="Enviar para LIA"
              aria-label="Enviar mensagem"
            >
              <CornerDownLeft className="size-4" />
            </button>
          </div>
        </form>

        {/* Botão Falar pelo WhatsApp */}
        <a
          href={`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(
            'Olá! Estava conversando com a LIA no site da Superlimpo e gostaria de atendimento humano.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full shadow-lg bg-gradient-to-r from-[#25D366] to-[#16a34a] hover:brightness-110 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-sm transition-all shadow-emerald-950/30"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Falar pelo WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
