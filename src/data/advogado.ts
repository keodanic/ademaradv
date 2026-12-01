/**
 * Fonte única dos dados reais (Seção 1 do DESIGN.md).
 * Não incluir: redes sociais não verificadas, avaliações, valores ou promessas
 * de resultado/prazo (Provimento OAB 205/2021).
 */

export const advogado = {
  marca: "Ademar Canabrava",
  marcaCompleta: "Ademar Canabrava — Advocacia Imobiliária",
  nomeProfissional: "Dr. Ademar Canabrava Júnior",
  nomeCompleto: "Ademar da Silva Canabrava Júnior",
  oab: "OAB/PI 7.730",
  area: "Direito Imobiliário",
  anosExperiencia: 15,
  processos: 540,
  escritorio: "Canabrava & Fernandes Assessoria Jurídica S/S",
  anoFundacao: 2011,
  formacao: [
    {
      titulo: "Bacharel em Direito",
      detalhe:
        "2010 — Faculdade de Ciências Humanas, Saúde, Exatas e Jurídicas de Teresina",
    },
    {
      titulo: "Estudante de Ciência Política",
      detalhe: "Universidade Federal do Piauí (UFPI)",
    },
  ],
  telefone: {
    formatado: "(86) 98193-1053",
    link: "tel:+5586981931053",
    whatsapp: "5586981931053",
  },
  endereco: {
    linha: "Av. Lindolfo Monteiro, 338 — Fátima, Teresina - PI",
    bairro: "Bairro de Fátima",
    cidade: "Teresina - PI",
    cep: "CEP 64049-440",
    maps:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(
        "Av. Lindolfo Monteiro, 338 - Fátima, Teresina - PI, 64049-440",
      ),
  },
  horarios: [
    { dias: "Seg a Sex", horas: "08h30 às 18h00" },
    { dias: "Sábado", horas: "09h00 às 11h00" },
  ],
  horarioResumo: "Seg–Sex 08h30–18h | Sáb 09h–11h",
  notaEtica:
    "Conteúdo de caráter exclusivamente informativo, em conformidade com o Provimento nº 205/2021 da OAB.",
} as const;

export const fotos = {
  imprensa: {
    src: "/images/ademar/ademar-canabrava-tv.jpg",
    largura: 455,
    altura: 341,
    alt: "Dr. Ademar Canabrava Júnior em entrevista no estúdio da TV Cidade Verde",
    legenda: "Participação na imprensa • TV Cidade Verde — Teresina, PI",
  },
} as const;

/** Ficha institucional exibida na Hero */
export const credenciais = [
  {
    rotulo: "01 // Escritório",
    valor: advogado.escritorio,
    detalhe: `Sócio-administrador desde ${advogado.anoFundacao}`,
  },
  {
    rotulo: "02 // Formação",
    valor: advogado.formacao[0].titulo,
    detalhe: "Teresina - PI, 2010",
  },
  {
    rotulo: "03 // Atendimento",
    valor: `${advogado.endereco.bairro}, ${advogado.endereco.cidade}`,
    detalhe: advogado.horarioResumo,
  },
] as const;

export const navegacao = [
  { href: "/", rotulo: "Início" },
  { href: "/especialidades", rotulo: "Especialidades" },
  { href: "/como-funciona", rotulo: "Como Funciona" },
  { href: "/o-advogado", rotulo: "O Advogado" },
  { href: "/contato", rotulo: "Contato" },
] as const;

export const autoridade = [
  { valor: "15+ ANOS", rotulo: "de experiência em Direito Imobiliário" },
  { valor: "540+", rotulo: "processos com atuação registrada" },
  { valor: "OAB/PI 7.730", rotulo: "sócio-administrador desde 2011" },
  { valor: "URBANO & RURAL", rotulo: "cartório, judicial e georreferenciamento" },
] as const;

export type AreaSlug =
  | "regularizacao"
  | "usucapiao"
  | "inventario"
  | "retificacao"
  | "due-diligence"
  | "contratos";

export type Area = {
  codigo: string;
  slug: AreaSlug;
  titulo: string;
  /** Rótulo usado no configurador da página de contato */
  assunto: string;
  /** Opção exibida na Triagem Rápida */
  triagem: string;
  resumo: string;
  problema: string;
  risco: string;
  entregaveis: readonly string[];
};

export const areas: readonly Area[] = [
  {
    codigo: "01",
    slug: "regularizacao",
    titulo: "Regularização de Imóveis",
    assunto: "Regularização de Imóvel",
    triagem: "Tenho um imóvel sem escritura ou com matrícula irregular",
    resumo:
      "Imóveis urbanos e rurais: adequação documental, averbações e registro imobiliário completo.",
    problema:
      "Imóvel sem escritura, construção não averbada, matrícula desatualizada ou cadeia de compra que nunca chegou ao cartório. O trabalho identifica o que falta entre a situação de fato e o registro e define a ordem dos atos necessários.",
    risco:
      "Enquanto o título não é registrado, o imóvel permanece em nome de quem consta na matrícula, sujeito a penhoras, dívidas e disputas alheias a quem o ocupa.",
    entregaveis: [
      "Leitura da matrícula e da cadeia dominial",
      "Diagnóstico das pendências documentais",
      "Averbação de construção, demolição ou estado civil",
      "Encaminhamento da escritura e do registro",
      "Acompanhamento de exigências no Registro de Imóveis",
    ],
  },
  {
    codigo: "02",
    slug: "usucapiao",
    titulo: "Usucapião Judicial e Extrajudicial",
    assunto: "Usucapião Judicial / Cartório",
    triagem: "Quero avaliar Usucapião em cartório ou judicial",
    resumo:
      "Regularização de posse em cartório ou na Justiça, com análise prévia de viabilidade.",
    problema:
      "Posse antiga, sem título ou com documentos incompletos. Antes de qualquer protocolo, verifica-se o tempo e a qualidade da posse, a modalidade cabível e as provas disponíveis para escolher entre o cartório e a via judicial.",
    risco:
      "Um pedido na modalidade errada ou sem prova suficiente pode ser rejeitado, gerar impugnações e expor a posse a questionamentos evitáveis.",
    entregaveis: [
      "Análise prévia de viabilidade e modalidade",
      "Organização das provas de posse",
      "Ata notarial, planta e memorial descritivo",
      "Certidões e anuência de confrontantes",
      "Requerimento em cartório ou ação judicial até o registro",
    ],
  },
  {
    codigo: "03",
    slug: "inventario",
    titulo: "Inventário e Partilha de Imóveis",
    assunto: "Inventário e Partilha",
    triagem: "Preciso fazer Inventário e partilha de imóveis",
    resumo:
      "Planejamento, regularização de bens em espólio e partilha judicial ou extrajudicial.",
    problema:
      "Imóveis que continuam em nome de quem faleceu, herdeiros com interesses distintos ou bens que precisam ser regularizados antes da partilha. A condução organiza bens, herdeiros e documentos para definir a via adequada.",
    risco:
      "Sem a partilha registrada, os herdeiros não conseguem dispor regularmente do imóvel, e o atraso pode gerar multa tributária e conflitos familiares.",
    entregaveis: [
      "Levantamento de herdeiros, bens e matrículas",
      "Definição da via: escritura pública ou ação judicial",
      "Regularização prévia de imóveis do espólio",
      "Orientação documental para o imposto de transmissão (ITCMD)",
      "Registro do formal ou da escritura de partilha",
    ],
  },
  {
    codigo: "04",
    slug: "retificacao",
    titulo: "Retificação de Área e Georreferenciamento Rural",
    assunto: "Retificação de Área / Rural",
    triagem: "Preciso de retificação de área ou georreferenciamento rural",
    resumo:
      "Correção de medidas, confrontações e regularização de imóveis rurais junto a cartórios e órgãos competentes.",
    problema:
      "A área descrita na matrícula não corresponde à área real, há divergência de limites com vizinhos ou o imóvel rural precisa de georreferenciamento para ser transferido, desmembrado ou unificado.",
    risco:
      "Descrições imprecisas podem impedir registros, dificultar a venda e a obtenção de crédito rural e alimentar disputas de divisa.",
    entregaveis: [
      "Confronto entre matrícula, cadastro e medição",
      "Interlocução com o profissional técnico habilitado",
      "Conferência de planta e memorial descritivo",
      "Anuência ou notificação de confrontantes",
      "Procedimento de retificação no Registro de Imóveis",
    ],
  },
  {
    codigo: "05",
    slug: "due-diligence",
    titulo: "Análise de Matrícula e Certidões (Due Diligence)",
    assunto: "Análise de Matrícula e Certidões",
    triagem:
      "Vou comprar ou vender um imóvel e quero análise de matrícula/certidões",
    resumo:
      "Auditoria documental completa antes da compra, venda ou investimento imobiliário para evitar riscos ocultos.",
    problema:
      "Antes de assinar ou pagar, é preciso saber quem é o proprietário registral, quais ônus recaem sobre o imóvel e se há ações ou dívidas capazes de atingir o negócio. A auditoria reúne essas informações em um parecer objetivo.",
    risco:
      "Penhoras, indisponibilidades, débitos vinculados ao imóvel ou fraude à execução podem ser descobertos somente depois do pagamento.",
    entregaveis: [
      "Exame da matrícula atualizada e dos ônus",
      "Levantamento de certidões vintenárias, quando necessário",
      "Certidões fiscais, cíveis e trabalhistas das partes",
      "Análise de cadeia dominial",
      "Parecer com riscos, pendências e recomendações",
    ],
  },
  {
    codigo: "06",
    slug: "contratos",
    titulo: "Contratos Imobiliários",
    assunto: "Contratos Imobiliários",
    triagem: "Preciso elaborar ou revisar um contrato imobiliário",
    resumo:
      "Elaboração e revisão estratégica de compra e venda, permuta, locação, cessão de direitos e parcerias.",
    problema:
      "Modelos genéricos raramente tratam da situação registral do imóvel, das condições de pagamento e das consequências do descumprimento. O contrato é redigido ou revisado a partir da documentação real do negócio.",
    risco:
      "Cláusulas omissas ou contraditórias deixam sem resposta a posse, a multa, a entrega da documentação e o registro, quando o conflito já começou.",
    entregaveis: [
      "Revisão de minutas e propostas",
      "Compra e venda, permuta e cessão de direitos",
      "Contratos de locação",
      "Contratos de parceria",
      "Cláusulas de posse, inadimplemento e registro",
    ],
  },
];

export const tiposImovel = [
  "Imóvel Urbano",
  "Imóvel Rural",
  "Lote / Terreno",
  "Imóvel de Herança",
] as const;

export const marcosInstitucionais = [
  {
    titulo: "OAB-PI",
    detalhe: "Membro das Comissões de Segurança Pública e de Direitos de Trânsito.",
  },
  {
    titulo: "Gestão pública estadual e municipal",
    detalhe:
      "Ex-Diretor de Habilitação do Detran-PI e ex-Superintendente Executivo da SAAD Norte.",
  },
  {
    titulo: "Amigo do 2º BEC",
    detalhe: "Homenageado com o diploma em 2022.",
  },
] as const;

export const linhaDoTempo = [
  {
    periodo: "2010",
    titulo: "Graduação em Direito",
    detalhe: "Conclusão do bacharelado em Teresina - PI.",
  },
  {
    periodo: "2011",
    titulo: "Canabrava & Fernandes Assessoria Jurídica S/S",
    detalhe: "Fundação e sócio-administração do escritório.",
  },
  {
    periodo: "2013",
    titulo: "Comissões da OAB-PI e imprensa",
    detalhe:
      "Atuação nas Comissões de Segurança Pública e Direitos de Trânsito e participação na imprensa local.",
  },
  {
    periodo: "2019–2022",
    titulo: "Detran-PI e homenagem Amigo do 2º BEC",
    detalhe: "Diretor de Habilitação do Detran-PI e diploma recebido em 2022.",
  },
  {
    periodo: "2022–Atual",
    titulo: "SAAD Norte e advocacia imobiliária",
    detalhe:
      "Experiência como Superintendente Executivo da SAAD Norte e atuação consolidada em Direito Imobiliário no Bairro de Fátima, Teresina - PI.",
  },
] as const;

export const etapas = [
  {
    codigo: "01",
    titulo: "Triagem & Escuta",
    detalhe:
      "Entendimento do histórico do imóvel, posse, compra ou herança, e do objetivo de quem procura orientação.",
  },
  {
    codigo: "02",
    titulo: "Auditoria Documental",
    detalhe:
      "Levantamento de matrícula atualizada, certidões negativas e eventuais ônus.",
  },
  {
    codigo: "03",
    titulo: "Estratégia Cartorária ou Judicial",
    detalhe:
      "Definição do caminho mais seguro: extrajudicial, em cartório, sempre que cabível, ou judicial.",
  },
  {
    codigo: "04",
    titulo: "Protocolo & Acompanhamento",
    detalhe:
      "Condução técnica dos atos e das exigências até o registro definitivo, com foco na segurança da propriedade.",
  },
] as const;

export const comparativo = {
  sem: {
    titulo: "Sem Assessoria Preventiva",
    itens: [
      "Matrícula antiga ou não consultada antes da assinatura.",
      "Ônus, penhoras e ações conhecidos apenas depois do pagamento.",
      "Contrato genérico, sem previsão de posse, multa ou registro.",
      "Área e confrontações aceitas sem conferência.",
      "Compra sem registro: o imóvel continua em nome do vendedor.",
    ],
  },
  com: {
    titulo: "Com Due Diligence Imobiliária",
    itens: [
      "Matrícula atualizada e cadeia dominial examinadas.",
      "Certidões do imóvel e das partes analisadas antes da decisão.",
      "Contrato redigido conforme a situação documental real.",
      "Medidas, limites e cadastros confrontados com o registro.",
      "Roteiro definido até a escritura e o registro do título.",
    ],
  },
} as const;

export const checklist = [
  {
    titulo: "Do imóvel",
    itens: [
      "Matrícula ou certidão do Registro de Imóveis",
      "Escritura, contrato ou recibos de compra",
      "Carnê de IPTU ou, se rural, CCIR e ITR",
      "Planta, memorial ou medição, se houver",
    ],
  },
  {
    titulo: "Das pessoas",
    itens: [
      "Documento de identidade e CPF",
      "Comprovante de endereço",
      "Certidão de nascimento ou casamento",
      "Procuração, quando houver representante",
    ],
  },
  {
    titulo: "Da posse ou herança",
    itens: [
      "Contas e tributos antigos ligados ao imóvel",
      "Fotos, declarações e contatos de testemunhas",
      "Certidão de óbito e documentos dos herdeiros",
      "Testamento ou processo já existente",
    ],
  },
] as const;

export const faq = [
  {
    pergunta:
      "Qual a diferença entre Usucapião Judicial e Extrajudicial (em cartório)?",
    resposta:
      "A usucapião extrajudicial é requerida no Registro de Imóveis, com advogado, ata notarial, planta, memorial descritivo e demais documentos. Depende de prova adequada e da ausência de conflito que não possa ser resolvido no procedimento. Havendo impugnação fundamentada, disputa ou necessidade de produzir provas mais amplas, o caminho é a ação judicial.",
  },
  {
    pergunta:
      "Comprei um imóvel apenas com “contrato de gaveta”. É possível regularizar?",
    resposta:
      "Em muitos casos há caminhos, mas a resposta depende dos documentos. Conforme a situação, pode-se buscar a escritura com o vendedor ou seus herdeiros, a adjudicação compulsória (inclusive em cartório) ou a usucapião. Se houver financiamento, é preciso examinar também a posição da instituição credora.",
  },
  {
    pergunta:
      "Por que fazer análise de matrícula e certidões antes de assinar a compra?",
    resposta:
      "A matrícula mostra quem é o proprietário registral e quais ônus foram levados a registro. As certidões complementam essa leitura com débitos, ações e situações que podem atingir o negócio. A análise prévia permite ajustar o contrato, exigir a solução de pendências ou desistir antes de assumir a obrigação.",
  },
  {
    pergunta:
      "Como funciona a retificação de área e o georreferenciamento de imóvel rural?",
    resposta:
      "Na retificação, um profissional habilitado mede o imóvel e elabora planta e memorial; os confrontantes manifestam concordância ou são notificados, e o pedido é analisado pelo Registro de Imóveis. O georreferenciamento identifica os limites do imóvel rural por coordenadas, com certificação junto ao INCRA nas hipóteses exigidas em lei. Havendo disputa de divisas, pode ser necessária a via judicial.",
  },
  {
    pergunta:
      "É possível resolver inventário de imóveis sem ação judicial demorada?",
    resposta:
      "Sim, quando o caso permite o inventário por escritura pública: em regra, com herdeiros de acordo e assistência de advogado. Situações com testamento, menores ou incapazes exigem requisitos próprios e análise específica. Sem consenso, o inventário segue na Justiça. O tempo de cada procedimento varia conforme documentos, tributos e exigências.",
  },
] as const;
