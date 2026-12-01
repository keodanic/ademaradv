# DESIGN SYSTEM & ARQUITETURA MULTI-PÁGINA: Ademar Canabrava — Advocacia Imobiliária

> **REGRA OBRIGATÓRIA DE OVERRIDE DINÂMICO DE CORES:**
> Se o usuário informar uma paleta customizada no prompt, substitua os tokens de cor mantendo o contraste mínimo WCAG AA. Caso contrário, aplique exatamente a paleta padrão definida neste documento.

---

## 1. Dados Reais do Profissional (Fonte da Verdade — Centralizar em `src/data/advogado.ts`)
- **Nome Profissional:** Dr. Ademar Canabrava Júnior (`Ademar Canabrava — Advocacia Imobiliária`)
- **Nome Completo:** Ademar da Silva Canabrava Júnior
- **Registro Profissional (Obrigatório no Top Bar, Hero e Rodapé — Provimento OAB 205/2021):** `OAB/PI 7.730`
- **Autoridade & Experiência Comprovada:**
  - **+15 anos de experiência** em Direito Imobiliário, regularização fundiária e segurança patrimonial em Teresina e no Piauí.
  - **540+ processos** com atuação jurídica registrada.
  - Sócio-administrador da **Canabrava & Fernandes Assessoria Jurídica S/S** (fundada em 2011).
  - **Formação:** Bacharel em Direito (2010 — Faculdade de Ciências Humanas, Saúde, Exatas e Jurídicas de Teresina) e estudante de Ciência Política na Universidade Federal do Piauí (**UFPI**).
  - **Trajetória Institucional & Pública:** Membro de Comissões da OAB-PI (Segurança Pública e Direitos de Trânsito), ex-Diretor de Habilitação do Detran-PI, ex-Superintendente Executivo da SAAD Norte em Teresina e homenageado com o diploma *Amigo do 2º BEC* (2022).
- **6 Áreas de Atuação Reais (Direito Imobiliário & Patrimonial):**
  1. **Regularização de Imóveis** (Urbanos e rurais, adequação documental, averbações e registro imobiliário completo).
  2. **Usucapião Judicial e Extrajudicial** (Regularização de posse em cartório ou na Justiça, com análise prévia de viabilidade).
  3. **Inventário e Partilha de Imóveis** (Planejamento, regularização de bens em espólio e partilha judicial ou extrajudicial).
  4. **Retificação de Área e Georreferenciamento Rural** (Correção de medidas, confrontações e regularização de imóveis rurais junto a cartórios e órgãos competentes).
  5. **Análise de Matrícula e Certidões (*Due Diligence*)** (Auditoria documental completa antes da compra, venda ou investimento imobiliário para evitar riscos ocultos).
  6. **Contratos Imobiliários** (Elaboração e revisão estratégica de contratos de compra e venda, permuta, locação, cessão de direitos e parcerias).
- **Endereço, Horário e Contato Oficial:**
  - **Endereço:** `Av. Lindolfo Monteiro, 338 — Bairro de Fátima, Teresina - PI, CEP 64049-440`
  - **WhatsApp Oficial (`wa.me`):** `https://wa.me/5586981931053` (Telefone formatado: `(86) 98193-1053`)
  - **Horário de Atendimento:** Segunda a Sexta, `08h30 às 18h00` | Sábado, `09h00 às 11h00`
  - **Google Maps:** Busca direta por `Av. Lindolfo Monteiro, 338 - Fátima, Teresina - PI, 64049-440`
- **RESTRIÇÕES CRÍTICAS DE DADOS (NUNCA INCLUIR NO SITE):**
  - **NÃO** vincular o Instagram `@ademar_dscn` (pertence a um homônimo — *Ademar Neto*). Não exibir ícone de Instagram no Header/Footer até o cliente fornecer uma conta oficial própria.
  - **NÃO** citar avaliações do Google Maps nem empresas fora do escopo jurídico.
  - **NÃO** misturar com dados do pai (*Delegado Ademar da Silva Canabrava*).
  - **Ética OAB (Provimento 205/2021):** Tom estritamente informativo e sóbrio; proibido "causa ganha", "resultado garantido", valores (`R$`), descontos ou promessas de prazo fechado.

---

## 2. Mapeamento Obrigatório de Fotos Reais (Zero Placeholders ou Avatares de Iniciais)
Copiar os arquivos reais de `C:\Users\Victor\ShiftTab\Shared\conteudo\` para `public/images/ademar/` e aplicar estritamente conforme a resolução de cada foto para evitar pixelização:

1. `public/images/ademar/ademar-canabrava.jpg` (`828x995` px — retrato em terno preto e gravata listrada na solenidade do diploma *Amigo do 2º BEC*, nome visível):
   - **Uso:** Foto principal da **Hero (Página 1)** (`aspect-[4/5] object-cover object-top`) e retrato principal na **Página 4 (Sobre)**.
2. `public/images/ademar/ademar-canabrava-tv.jpg` (`455x341` px — entrevista em estúdio na TV Cidade Verde, resolução compacta):
   - **Uso:** **NUNCA** expandir em tela cheia ou banner largo. Usar exclusivamente dentro de um **card editorial compacto de Imprensa & Trajetória** (`max-w-[380px] aspect-[4/3] object-cover`) na **Página 4 (Sobre)** e/ou na faixa institucional da **Página 1**, acompanhado de legenda em monospace: `PARTICIPAÇÃO NA IMPRENSA • TV CIDADE VERDE — TERESINA, PI`.
- **Elementos Visuais Complementares (Sem Fotos Falsas):** Nas seções internas sem foto adicional (ex.: Como Funciona / Especialidades), usar diagramação arquitetônica tipográfica limpa com linhas finas de `1px`, numeração cadastral (`01 //`, `02 //`), grades de planta baixa sutis em CSS e ícones técnicos finos (`lucide-react`). Nunca inserir fotos de banco de imagens de "advogados de terno" ou "chaves de casa" genéricas.

---

## 3. Filosofia Visual e Proibições Estritas (Anti-Slop)
- **Conceito:** *Architectural Limestone & Slate* ("Pedra Arquitetônica, Ardósia & Cobre Polido") — a estética de uma escritura pública impecável combinada ao rigor de uma planta arquitetônica. Transmite solidez patrimonial, domínio técnico de cartórios/matrículas e autoridade institucional em Teresina.
- **PROIBIÇÕES ABSOLUTAS:**
  - NUNCA use gradientes roxos/azuis de SaaS, sombras neon, fundo `#FFFFFF` chapado sem contraste ou fonte Inter.
  - NUNCA use `rounded-xl`, `rounded-2xl` ou `rounded-3xl`. Utilize **cantos 100% retos (`rounded-none`)** em cards, molduras de fotos e botões, evocando solidez estrutural e precisão documental.
  - NUNCA use `tracking` negativo em parágrafos (`<p>` e `<li>` devem usar SEMPRE `tracking-normal`, mínimo `16px` e `leading-relaxed`).
- **ARQUITETURA MULTI-PÁGINA OBRIGATÓRIA (5 Páginas Independentes):**
  Navegação controlada pelo Header fixo e Footer, sempre executando `window.scrollTo({ top: 0, behavior: 'smooth' })` na troca de página:
  1. `INÍCIO` (Hero Patrimonial, Faixa de Autoridade, Grid das 6 Especialidades, Destaque Due Diligence / Segurança Jurídica, Triagem Rápida Imobiliária)
  2. `ESPECIALIDADES` (6 painéis aprofundados de Direito Imobiliário + FAQ em Accordion)
  3. `COMO FUNCIONA` (Método em 4 Etapas do Diagnóstico ao Registro + Checklist de Documentos Úteis)
  4. `O ADVOGADO` (Biografia, Trajetória Institucional em Teresina, Foto de Imprensa TV Cidade Verde e Linha do Tempo)
  5. `CONTATO & CONSULTA` (Triagem Interativa de Caso Imobiliário conectada ao WhatsApp `(86) 98193-1053` + Endereço no Bairro de Fátima e Horários)

---

## 4. Paleta de Cores (Architectural Basalt & Limestone — Ritmo Alternado)
Alternar seções em pedra calcária clara (`#F3F1EC`) com seções em basalto arquitetônico (`#16181A`), usando cobre queimado (`#A8643B`) como assinatura visual de valor patrimonial:

- **Fundo Escuro Principal (Architectural Basalt):** `#16181A`
- **Surface Escura Secundária (Blueprint Slate):** `#1F2327` com borda `1px solid rgba(168, 100, 59, 0.28)`
- **Fundo Claro Principal (Limestone Paper):** `#F3F1EC`
- **Surface Clara Secundária (Deed Vellum):** `#FAF9F5` com borda `1px solid #DDD9D0`
- **Accent Principal (Cobre Arquitetônico):** `#A8643B` (hover no claro `#8F522E` | hover no escuro `#C27B4F`)
- **Accent Técnico Secundário (Blueprint Steel):** `#3B4B59` (micro-badges de cartório, OAB e status)
- **Textos sobre Fundo Escuro:** Título `#F3F1EC`, corpo `#C6C9CC`, metadados `#878C91`.
- **Textos sobre Fundo Claro:** Título `#16181A`, corpo `#3D4145`, metadados `#6B7075`.

---

## 5. Tipografia e Regras de Estilo Editorial
Importar via `next/font/google`:
- **Títulos (`h1`, `h2`, `h3`):** `Playfair Display`, pesos `500`, `600`, `700` e `italic`.
- **Corpo e Interface:** `Source Sans 3`, pesos `400`, `500`, `600`.
- **Metadados Cadastrais (OAB, CEP, Numeração, Horários, Tags):** `Space Mono`, pesos `400`, `700`.

### Regras Obrigatórias em Todas as Seções:
1. **Destaque em Itálico Cobre:** Todo `h1` e `h2` principal DEVE destacar 1 ou 2 palavras-chave com `<span className="italic font-normal text-[#A8643B]">palavra</span>` (sobre claro) ou `text-[#C27B4F]` (sobre escuro).
2. **Assinatura de Planta Arquitetônica:** Usar réguas horizontais finas (`h-[1px] bg-[#A8643B]/60 w-10`) e prefixos cadastrais (`01 //`, `02 //`) em `Space Mono text-[11px] uppercase tracking-[0.16em]`.
3. **Ícones:** `lucide-react` exclusivamente com `strokeWidth={1.5}` (`Building2`, `Landmark`, `FileCheck2`, `Map`, `Scale`, `ShieldCheck`, `Compass`, `MapPin`, `Phone`, `Clock`, `ArrowRight`, `ChevronDown`).

---

## 6. Especificação Detalhada das 5 Páginas

### PÁGINA 1: `INÍCIO` (6 Seções com Alternância Escuro / Claro)
1. **Top Bar + Header Fixo (`#16181A/95 backdrop-blur-md border-b border-[#F3F1EC]/10`):**
   - **Top Bar (`#111315`, `Space Mono text-[11px] text-[#878C91]`):** `OAB/PI 7.730 • DIREITO IMOBILIÁRIO & PATRIMONIAL` à esquerda | `BAIRRO DE FÁTIMA, TERESINA - PI • SEG–SEX 08H30–18H | SÁB 09H–11H` à direita.
   - **Header:**
     - Esquerda: `ADEMAR CANABRAVA` em `Playfair Display text-lg tracking-wide text-[#F3F1EC]` + sub-label `ADVOCACIA IMOBILIÁRIA • OAB/PI 7.730`.
     - Centro: 5 links (`INÍCIO`, `ESPECIALIDADES`, `COMO FUNCIONA`, `O ADVOGADO`, `CONTATO`). Link ativo com indicador inferior fino `#C27B4F`.
     - Direita: Telefone `(86) 98193-1053` + Botão reto `#A8643B`: `CONSULTAR CASO`.
2. **Hero Section (`#16181A` — Forte, Patrimonial e Direta):**
   - Grid 12 colunas (`lg:grid-cols-12 gap-12 items-center py-16 lg:py-24`).
   - **Esquerda (7 cols):**
     - Eyebrow (`Space Mono text-xs text-[#C27B4F]`): `TERESINA - PI • MAIS DE 15 ANOS EM DIREITO IMOBILIÁRIO`
     - H1 (`Playfair Display text-4xl lg:text-6xl leading-[1.08] text-[#F3F1EC]`): `"Segurança jurídica para o seu <span class='italic font-normal text-[#C27B4F]'>patrimônio</span> imobiliário"`
     - Subtítulo (`Source Sans 3 text-lg text-[#C6C9CC] leading-relaxed tracking-normal max-w-xl`): Regularização de imóveis urbanos e rurais, usucapião judicial e em cartório, inventário, retificação de área, análise de matrículas e contratos imobiliários com rigor técnico.
     - 2 Botões Retos (`rounded-none`):
       - Primário (`bg-[#A8643B] hover:bg-[#C27B4F] text-[#FAF9F5]`): `SOLICITAR ANÁLISE PELO WHATSAPP →`
       - Secundário (`border border-[#F3F1EC]/25 text-[#F3F1EC] hover:border-[#C27B4F]`): `CONHECER ESPECIALIDADES` (abre Página 2).
   - **Direita (5 cols):**
     - Foto real `ademar-canabrava.jpg` (`aspect-[4/5] object-cover object-top`) em moldura arquitetônica deslocada (`border border-[#A8643B]/45 p-2 bg-[#1F2327]`).
     - Placa de credencial no rodapé da moldura (`bg-[#16181A] border-t border-[#A8643B]/50 p-4`): `Dr. Ademar Canabrava Júnior` + `OAB/PI 7.730 • Direito Imobiliário`.
3. **Faixa de Autoridade Numérica (`#F3F1EC`):**
   - 4 colunas separadas por linhas verticais (`divide-y md:divide-y-0 md:divide-x divide-[#16181A]/12`):
     - `15+ ANOS` (`DE EXPERIÊNCIA EM DIREITO IMOBILIÁRIO`)
     - `540+` (`PROCESSOS COM ATUAÇÃO REGISTRADA`)
     - `OAB/PI 7.730` (`SÓCIO-ADMINISTRADOR DESDE 2011`)
     - `URBANO & RURAL` (`CARTÓRIO, JUDICIAL E GEORREFERENCIAMENTO`)
4. **Grid das 6 Especialidades (`#F3F1EC`):**
   - Cabeçalho centralizado: Linha fina `#A8643B` + Eyebrow `ÁREAS DE ATUAÇÃO` + H2 `"Soluções completas em <span class='italic font-normal text-[#A8643B]'>Direito Imobiliário</span>"`.
   - Grid `md:grid-cols-3 gap-6` com cards `rounded-none`:
     - **Card 01 (Destaque em `#16181A` com texto claro e acento `#C27B4F`):** *Regularização de Imóveis*.
     - **Card 02 (`#FAF9F5` com borda superior `2px solid #A8643B`):** *Usucapião Judicial e Extrajudicial*.
     - **Cards 03 a 06 (`#FAF9F5` com borda `1px solid #DDD9D0`):** *Inventário e Partilha de Imóveis*, *Retificação de Área e Georreferenciamento Rural*, *Análise de Matrícula e Certidões*, *Contratos Imobiliários*.
   - Cada card traz código cadastral (`01 //` a `06 //`), descrição clara (`tracking-normal`) e ação `VER DETALHES →` (Página 2).
5. **Bloco Institucional: Experiência Jurídica & Trânsito Público (`#16181A`):**
   - Grid 12 colunas (`items-center gap-12`):
   - **Esquerda (7 cols):** Eyebrow `SOLIDEZ E EXPERIÊNCIA` + H2 `"Mais de uma década protegendo <span class='italic font-normal text-[#C27B4F]'>bens, escrituras</span> e contratos"` + texto destacando a atuação desde 2011 na Canabrava & Fernandes Assessoria Jurídica, o domínio tanto da via extrajudicial (cartórios) quanto judicial, e a vivência em gestão pública e comissões da OAB-PI + botão `CONHECER TRAJETÓRIA →` (Página 4).
   - **Direita (5 cols):** Card editorial compacto exibindo a foto `ademar-canabrava-tv.jpg` (`max-w-[380px] aspect-[4/3] object-cover border border-[#A8643B]/35`) com ficha técnica abaixo: `TRAJETÓRIA PÚBLICA E INSTITUCIONAL • TERESINA - PI` + 3 marcos objetivos (OAB-PI, Gestão Pública Municipal/Estadual, Homenagem *Amigo do 2º BEC*).
6. **Triagem Rápida "Qual é a situação do seu imóvel hoje?" (`#1F2327`):**
   - 6 botões retangulares (`rounded-none border border-[#F3F1EC]/15 hover:border-[#C27B4F] bg-[#16181A]`):
     - *"Tenho um imóvel sem escritura ou com matrícula irregular"*
     - *"Quero avaliar Usucapião em cartório ou judicial"*
     - *"Preciso fazer Inventário e partilha de imóveis"*
     - *"Preciso de retificação de área ou georreferenciamento rural"*
     - *"Vou comprar ou vender um imóvel e quero análise de matrícula/certidões"*
     - *"Preciso elaborar ou revisar um contrato imobiliário"*
   - Clicar leva à Página 5 já com o assunto pré-selecionado para envio ao WhatsApp `(86) 98193-1053`.

---

### PÁGINA 2: `ESPECIALIDADES` (Detalhamento Técnico + FAQ)
1. **Inner Hero (`#16181A`):** Breadcrumb `INÍCIO / ESPECIALIDADES` + H1 `"Atuação especializada em <span class='italic font-normal text-[#C27B4F]'>Direito Imobiliário</span>"`.
2. **6 Painéis Detalhados em Alternância Claro (`#FAF9F5`) / Escuro (`#16181A`):**
   - Cada painel em 2 colunas: à esquerda, explicação objetiva do problema que resolve e do risco evitado + botão `CONSULTAR SOBRE ESTA ÁREA →`; à direita, lista de 4 a 5 entregáveis técnicos (ex.: *Levantamento de certidões vintenárias*, *Ata notarial e planta memorial*, *Análise de cadeia dominial*, *Averbação em Registro de Imóveis*).
3. **Perguntas Frequentes em Accordion (`#16181A`):**
   - Acordeão interativo respondendo dúvidas práticas:
     - *Qual a diferença entre Usucapião Judicial e Extrajudicial (em cartório)?*
     - *Comprei um imóvel apenas com "contrato de gaveta". É possível regularizar?*
     - *Por que fazer análise de matrícula e certidões antes de assinar a compra?*
     - *Como funciona a retificação de área e o georreferenciamento de imóvel rural?*
     - *É possível resolver inventário de imóveis sem ação judicial demorada?*

---

### PÁGINA 3: `COMO FUNCIONA` (Do Diagnóstico ao Registro)
1. **Inner Hero (`#16181A`):** Breadcrumb `INÍCIO / COMO FUNCIONA` + H1 `"Método claro do <span class='italic font-normal text-[#C27B4F]'>diagnóstico</span> ao registro"`
2. **Jornada Jurídica em 4 Etapas (`#F3F1EC`):**
   - Grid 4 colunas com numeração `01 //` a `04 //` e borda superior `2px solid #A8643B`:
     - `01 // Triagem & Escuta`: Entendimento do histórico do imóvel, posse, compra ou herança.
     - `02 // Auditoria Documental`: Levantamento de matrícula atualizada, certidões negativas e eventuais ônus.
     - `03 // Estratégia Cartorária ou Judicial`: Definição do caminho mais seguro (extrajudicial em cartório sempre que cabível, ou judicial).
     - `04 // Protocolo & Acompanhamento`: Condução técnica até o registro definitivo e segurança da propriedade.
3. **Guia Prático: O que separa uma negociação segura de um prejuízo (`#16181A`):**
   - Comparativo em 2 colunas (`Sem Assessoria Preventiva` vs. `Com Due Diligence Imobiliária`) em cards estruturais de bordas finas, reforçando o valor da análise prévia de matrículas, certidões e contratos.

---

### PÁGINA 4: `O ADVOGADO` (Biografia, Credenciais e Linha do Tempo)
1. **Inner Hero (`#16181A`):** Breadcrumb `INÍCIO / O ADVOGADO` + H1 `"Dr. Ademar <span class='italic font-normal text-[#C27B4F]'>Canabrava Júnior</span>"` + `OAB/PI 7.730`.
2. **Biografia e Sólida Formação (`#F3F1EC`):**
   - Grid 12 colunas (`gap-12 items-start`):
   - **Esquerda (5 cols):** Retrato `ademar-canabrava.jpg` em moldura arquitetônica + abaixo, card de imprensa compacto com `ademar-canabrava-tv.jpg` (`max-w-[380px]`).
   - **Direita (7 cols):** Trajetória detalhada — mais de 15 anos de advocacia em Teresina, graduação em Direito (2010), fundação da Canabrava & Fernandes Assessoria Jurídica (2011), atuação em mais de 540 processos, formação complementar em Ciência Política (UFPI) e experiência de gestão na administração pública (Detran-PI e SAAD Norte), que amplia sua visão prática sobre questões urbanas, fundiárias e regulatórias.
3. **Linha do Tempo Institucional (`#16181A`):**
   - Eixo vertical em `#A8643B` com 5 marcos verificados:
     - `2010` — Graduação em Direito em Teresina - PI.
     - `2011` — Fundação e sócio-administração da Canabrava & Fernandes Assessoria Jurídica S/S.
     - `2013` — Atuação em Comissões da OAB-PI (Segurança Pública e Direitos de Trânsito) e participação na imprensa local.
     - `2019–2022` — Diretor de Habilitação do Detran-PI e homenagem *Amigo do 2º BEC* (2022).
     - `2022–Atual` — Experiência como Superintendente Executivo da SAAD Norte e atuação consolidada em Direito Imobiliário no Bairro de Fátima, Teresina - PI.

---

### PÁGINA 5: `CONTATO & CONSULTA` (Triagem WhatsApp + Escritório em Fátima)
1. **Inner Hero (`#16181A`):** Breadcrumb `INÍCIO / CONTATO` + H1 `"Agende uma análise do seu <span class='italic font-normal text-[#C27B4F]'>caso imobiliário</span>"`
2. **Triagem Interativa + Ficha do Escritório (`#F3F1EC`):**
   - Grid 12 colunas (`lg:grid-cols-12 gap-12`):
   - **Esquerda (7 cols — Configurador para WhatsApp):**
     - Seleção do Assunto (`Regularização de Imóvel`, `Usucapião Judicial / Cartório`, `Inventário e Partilha`, `Retificação de Área / Rural`, `Análise de Matrícula e Certidões`, `Contratos Imobiliários`).
     - Seleção do Tipo de Imóvel (`Imóvel Urbano`, `Imóvel Rural`, `Lote / Terreno`, `Imóvel de Herança`).
     - Campos: `Seu Nome *`, `Cidade / Bairro do Imóvel`, `Situação Atual (ex: possui matrícula, contrato de gaveta, posse antiga...)`.
     - Botão reto `#A8643B`: `ENVIAR RESUMO PELO WHATSAPP →` (monta mensagem estruturada e abre `https://wa.me/5586981931053?text=...`).
   - **Direita (5 cols — Cards de Contato Direto):**
     - Card Escritório: `Av. Lindolfo Monteiro, 338 — Fátima, Teresina - PI, CEP 64049-440` + botão `ABRIR NO GOOGLE MAPS`.
     - Card Telefone / WhatsApp: `(86) 98193-1053`.
     - Card Horários: `Seg a Sex: 08h30 às 18h00` | `Sábado: 09h00 às 11h00`.
     - Card Registro: `Ademar da Silva Canabrava Júnior • OAB/PI 7.730`.

---

## 7. Rodapé Global (`#111315` — Presente nas 5 Páginas)
- Grid 4 colunas (`border-t border-[#F3F1EC]/10`):
  1. **Identidade:** `Ademar Canabrava — Advocacia Imobiliária`, resumo de atuação e `OAB/PI 7.730`.
  2. **Navegação:** Links para as 5 páginas do portal.
  3. **Especialidades:** Links para as 6 áreas de Direito Imobiliário.
  4. **Localização & Contato:** `Av. Lindolfo Monteiro, 338 — Fátima, Teresina - PI`, `(86) 98193-1053` e horários (sem links de redes sociais não verificadas).
- Barra inferior de copyright + nota ética OAB (`Conteúdo de caráter exclusivamente informativo, em conformidade com o Provimento nº 205/2021 da OAB.`).