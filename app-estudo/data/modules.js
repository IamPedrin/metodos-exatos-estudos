// Base de conhecimento pedagógica + Resumos Relâmpago (baseados nos 20 slides do Prof. Sávio S. Dias — UNIFEI)
window.STUDY_SKILLS = [
  {
    id: "pareto",
    icon: "🎯",
    name: "Regra 80/20 (Triagem de Pareto)",
    badge: "Anti-sobrecarga",
    why: "Fazer 77 questões na ordem de 1 a 77 até amanhã causa exaustão e deixa os últimos módulos (PLI, B&B, Cortes, Lagrangiana) sem revisão. Muitas das 77 questões cobram variações do mesmo conceito.",
    how: "Use o filtro <strong>Rota Crítica (33 questões)</strong>: elas cobrem 100% dos conceitos da prova. Só depois faça as objetivas rápidas (V/F e múltipla escolha) para fixar pegadinhas."
  },
  {
    id: "clt",
    icon: "🧠",
    name: "Dual Coding + Chunking (Teoria da Carga Cognitiva)",
    badge: "Entender rápido",
    why: "Ler 20 PDFs de slides seguidos sobrecarrega a memória de trabalho e cria a 'ilusão de competência' (você reconhece a frase, mas trava na prova em branco).",
    how: "Antes de praticar cada módulo, passe <strong>5 minutos no Resumo Relâmpago + Diagrama Visual</strong>. Agrupe regras em esquemas curtos (ex: '3 Podas do B&B = Infactível / Limite / Inteiro')."
  },
  {
    id: "worked",
    icon: "🪜",
    name: "Worked Examples + Fading (Desvanecimento)",
    badge: "Destravar",
    why: "Quando você sente que não aprende bem, travar numa questão em branco gera frustração. Estudar um esquema guiado reduz a carga cognitiva e ensina a estrutura da resposta.",
    how: "Em cada questão, use as <strong>Dicas Progressivas</strong>: tente sem dica; se travar, abra o Nível 1 (estrutura), depois Nível 2 (palavras-chave), e só por último o Gabarito."
  },
  {
    id: "feynman",
    icon: "🗣️",
    name: "Técnica Feynman + Validação por Rubrica",
    badge: "Compreensão real",
    why: "Se você não consegue explicar um método com palavras simples (sem copiar fórmula), ainda não entendeu a mecânica dele. Como a prova é conceitual, isso é o fator decisivo.",
    how: "Nas questões dissertativas, escreva sua explicação como se ensinasse um colega e clique em <strong>Validar Resposta</strong>: o detector de lacunas mostra exatamente qual conceito faltou!"
  },
  {
    id: "active-recall",
    icon: "⚡",
    name: "Active Recall + Leitner (Recuperação Ativa)",
    badge: "Memória de prova",
    why: "Reler anotações fortalece quase nada a memória. Forçar o cérebro a puxar a resposta sem olhar (output > input) cria conexões neurais 3× mais fortes em pouco tempo.",
    how: "Use a aba <strong>Flashcards Leitner</strong> em sprints de 5–10 min. O que você errar volta automaticamente em 2 cartões até você dominar."
  },
  {
    id: "interleaving",
    icon: "🎲",
    name: "Interleaving + Caderno de Erros",
    badge: "Modo prova real",
    why: "Estudar um módulo por vez deixa o cérebro no 'piloto automático'. Na prova, as questões vêm misturadas e você precisa identificar QUAL método/teorema se aplica.",
    how: "Faça um <strong>Simulado Intercalado</strong> no final da noite e, amanhã antes da prova, revise <strong>exclusivamente o Caderno de Erros</strong> (que registra automaticamente o que você errou)."
  }
];

window.WAR_PLAN_STEPS = [
  {
    id: "wp1",
    time: "Bloco 1 (20:00 – 20:45)",
    title: "Módulos 1 & 2 — Fundamentos + Otimização Irrestrita",
    desc: "Ler Resumos Relâmpago M1+M2 (10 min) → Fazer 4 questões da Rota Crítica (Q1, Q3, Q7, Q8) + Objetivas rápidas (25 min) → 5 min de pausa.",
    actionTab: "summaries",
    actionModule: "M1"
  },
  {
    id: "wp2",
    time: "Bloco 2 (20:45 – 21:45)",
    title: "Módulo 3 — KKT, PL, Simplex & Dualidade (Maior peso!)",
    desc: "Ler Resumo M3 (12 min) → Rota Crítica M3 (Q9, Q10, Q12, Q14, Q18, Q21, Q23, Q28, Q29, Q30, Q31, Q34) com o validador Feynman (43 min) → 5 min de pausa.",
    actionTab: "practice",
    actionModule: "M3"
  },
  {
    id: "wp3",
    time: "Bloco 3 (21:45 – 22:40)",
    title: "Módulo 4 — Programação Inteira, B&B, Cortes & B&C",
    desc: "Ler Resumo M4 + Diagrama B&B/Gomory (10 min) → Rota Crítica M4 (Q36, Q37, Q38, Q41, Q44, Q46, Q47, Q48) (40 min) → 5 min de pausa.",
    actionTab: "practice",
    actionModule: "M4"
  },
  {
    id: "wp4",
    time: "Bloco 4 (22:40 – 23:15)",
    title: "Módulo 5 + Conexões — Relaxação Lagrangiana & Escolha de Método",
    desc: "Ler Resumo M5 (8 min) → Fazer Q52, Q53, Q54, Q55, Q57, Q66 (22 min) → Flashcards Leitner dos erros (5 min).",
    actionTab: "practice",
    actionModule: "M5"
  },
  {
    id: "wp5",
    time: "Bloco 5 (23:15 – 23:45)",
    title: "Simulado Intercalado (15 questões misturadas)",
    desc: "Simular condições reais da prova misturando todos os 5 módulos sem olhar dicas. Dormir bem consolida a memória!",
    actionTab: "exam",
    actionModule: "ALL"
  },
  {
    id: "wp6",
    time: "Amanhã (30–45 min antes da prova)",
    title: "Revisão Cirúrgica: Só Caderno de Erros + Pegadinhas",
    desc: "Não abra slides novos! Revise apenas o Caderno de Erros, os Flashcards vermelhos e as tabelas comparativas.",
    actionTab: "errors",
    actionModule: "ALL"
  }
];

window.MODULES = [
  {
    id: "M1",
    short: "Módulo 1",
    title: "Fundamentos Matemáticos",
    slides: ["aula1.pdf", "aula2.pdf", "aula3_modificada.pdf"],
    bigPicture: "Álgebra linear descreve o espaço geométrico da otimização (poliedros, cones, hiperplanos) e o cálculo multivariável (gradiente e Hessiana) diz para onde andar e qual é a curvatura da função.",
    svgType: "m1_geometry",
    keyIdeas: [
      {
        title: "4 Tipos de Combinação (Aula 1)",
        body: "Linear (λ ∈ ℝ → subespaço) | Afim (Σλ = 1 → reta/plano) | <strong>Cônica (λ ≥ 0, sem soma=1 → cone)</strong> | <strong>Convexa (λ ≥ 0 e Σλ = 1 → segmento/envoltória)</strong>."
      },
      {
        title: "Posto, Base, Determinante & Inversa (Aulas 1–2)",
        body: "LI = nenhum vetor é comb. linear dos outros. Base = LI + gera ℝⁿ (no Simplex, cada base invertível B é um vértice). rank(A) ≤ min(m,n). A inversível ⇔ det(A) ≠ 0."
      },
      {
        title: "Convexidade & Poliedros (Aula 2)",
        body: "Conjunto convexo contém todo segmento entre quaisquer 2 pontos seus. Hiperplano (aᵀx = b) e semiespaço (aᵀx ≤ b) são convexos. <strong>Interseção de convexos é convexa</strong> ⇒ região factível de PL (poliedro) é sempre convexa."
      },
      {
        title: "Gradiente, Hessiana & Curvatura (Aulas 2–3)",
        body: "∇f(x) aponta para <strong>máximo crescimento</strong> e é <strong>ortogonal às curvas de nível</strong>. Direção de máxima descida = −∇f(x). A Hessiana H = ∇²f(x) mede curvatura via dᵀHd (Rayleigh-Ritz: λ_min ≤ dᵀHd/‖d‖² ≤ λ_max). f convexa ⇔ H ≽ 0 ∀x."
      }
    ],
    table: {
      headers: ["Propriedade da Hessiana H (simétrica)", "Autovalores λᵢ", "Curvatura / Otimização (com ∇f=0)"],
      rows: [
        ["Definida Positiva (H ≻ 0)", "Todos λᵢ > 0", "Tigela para cima → Mínimo local estrito (suficiente)"],
        ["Semidefinida Positiva (H ≽ 0)", "Todos λᵢ ≥ 0", "Condição necessária para mínimo local / Função convexa"],
        ["Definida Negativa (H ≺ 0)", "Todos λᵢ < 0", "Tigela para baixo → Máximo local estrito"],
        ["Indefinida", "Há λᵢ > 0 e λⱼ < 0", "Sobe num eixo, desce noutro → Ponto de sela"]
      ]
    },
    traps: [
      "Combinação CÔNICA exige só λᵢ ≥ 0 (NÃO exige Σλᵢ = 1 — isso é combinação CONVEXA!).",
      "Hessiana definida NEGATIVA garante MÁXIMO local, não mínimo!",
      "Atenção na lista: Q2 tem todas as 5 alternativas verdadeiras e Q60 tem 2 funções convexas (x² e e⁻ˣ) — veja a nota no validador!"
    ]
  },
  {
    id: "M2",
    short: "Módulo 2",
    title: "Introdução à Otimização & Irrestrita",
    slides: ["aula3_modificada.pdf"],
    bigPicture: "Todo problema de otimização tem 3 ingredientes (variáveis de decisão, função objetivo e restrições). Sem restrições, buscamos pontos estacionários (∇f = 0) e usamos a Hessiana (2ª ordem) para distinguir mínimo, máximo e sela.",
    svgType: "m2_contours",
    keyIdeas: [
      {
        title: "Os 3 Componentes Fundamentais",
        body: "1) <strong>Variáveis de decisão (x)</strong>: o que podemos escolher. 2) <strong>Função objetivo f(x)</strong>: o que queremos min/max. 3) <strong>Restrições (g(x) ≤ 0, h(x) = 0)</strong>: limites do mundo real."
      },
      {
        title: "Taxonomia dos Problemas",
        body: "<strong>PL</strong>: FO linear + restrições lineares + contínuas (classe P). <strong>PQ</strong>: FO quadrática (convexa = P; não-convexa = NP-difícil). <strong>PI / MILP</strong>: variáveis inteiras/binárias (NP-difícil). <strong>PNL</strong>: funções não-lineares."
      },
      {
        title: "Otimalidade Irrestrita (1ª e 2ª Ordem)",
        body: "<strong>1ª ordem (necessária, NÃO suficiente)</strong>: ∇f(x*) = 0 (pode ser mín, máx ou sela). <strong>2ª ordem necessária (mín)</strong>: H ≽ 0. <strong>2ª ordem suficiente (mín)</strong>: ∇f(x*) = 0 e H ≻ 0."
      },
      {
        title: "Curvas de Nível (Visualização 2D)",
        body: "Conjunto {x : f(x) = c}. <strong>Mínimo/Máximo</strong>: anéis fechados concêntricos com valores crescendo/decrescendo para fora. <strong>Ponto de sela</strong>: curvas hiperbólicas em 'X' (cresce numa direção, decresce na perpendicular)."
      }
    ],
    table: {
      headers: ["Tipo de Ponto (∇f = 0)", "Hessiana H", "Formato das Curvas de Nível"],
      rows: [
        ["Mínimo local", "H ≻ 0 (suf.) / H ≽ 0 (nec.)", "Elipses concêntricas; f aumenta ao afastar do centro"],
        ["Máximo local", "H ≺ 0 (suf.) / H ≼ 0 (nec.)", "Elipses concêntricas; f diminui ao afastar do centro"],
        ["Ponto de sela", "Indefinida (λ+ e λ−)", "Hipérboles que se cruzam (formato de 'X' / sela de cavalo)"]
      ]
    },
    traps: [
      "∇f(x*) = 0 NÃO garante mínimo! Um ponto de sela e um máximo também satisfazem ∇f = 0.",
      "Em problemas convexos, TODO mínimo local é automaticamente mínimo GLOBAL.",
      "Condição necessária de 2ª ordem para mínimo é H SEMIDEFINIDA positiva (H ≽ 0), não definida positiva (ex: f(x) = x⁴ em x=0 tem f''(0)=0)."
    ]
  },
  {
    id: "M3",
    short: "Módulo 3",
    title: "Lagrange, KKT, PL, Simplex & Dualidade",
    slides: ["aula8.pdf", "aula9.pdf", "aula10.pdf", "aula11.pdf", "aula12.pdf", "aula13.pdf", "aula14.pdf", "aula15.pdf"],
    bigPicture: "Este é o coração da disciplina! Com restrições, o ótimo vai para a fronteira (Lagrange/KKT). Em Programação Linear, o ótimo sempre está num vértice (SBF): o Simplex pula de vértice em vértice, o Dual oferece limitantes/preços-sombra e a Sensibilidade mostra a robustez da solução.",
    svgType: "m3_simplex_dual",
    keyIdeas: [
      {
        title: "Lagrange & KKT (Aula 8)",
        body: "<strong>Lagrange (igualdade h=0)</strong>: no ótimo, não dá para melhorar andando tangente à restrição ⇒ ∇f(x*) ∥ ∇h(x*), ou ∇f + λ∇h = 0. <strong>KKT (desigualdade g ≤ 0)</strong>: 1) Estacionaridade ∇f + Σμᵢ∇gᵢ + Σλⱼ∇hⱼ = 0; 2) <strong>Folga complementar μᵢ·gᵢ(x*) = 0</strong>; 3) Factibilidade primal (g ≤ 0, h = 0); 4) Factibilidade dual (μᵢ ≥ 0). Suficiente p/ ótimo global em problemas convexos!"
      },
      {
        title: "PL & Método Gráfico (Aulas 9–10)",
        body: "<strong>Por que não &lt; ou &gt;?</strong> Conjunto ficaria aberto (ótimo pode não existir, sem vértice p/ Simplex). <strong>Teorema Fundamental da PL</strong>: se há ótimo finito, há um vértice ótimo. 4 tipos: Único, Múltiplos (FO paralela a aresta), Inviável (F=∅), Ilimitado. <em>Obs.: região ilimitada pode ter ótimo finito!</em>"
      },
      {
        title: "Simplex Primal, Duas Fases & Bland (Aulas 11–13)",
        body: "<strong>Forma Padrão</strong>: min cᵀx, Ax = b (b≥0), x ≥ 0 (folga +s p/ ≤; excesso −s p/ ≥). <strong>SBF ↔ Vértice</strong>. <strong>Entrada (min)</strong>: custo reduzido c̄_q &lt; 0. <strong>Saída</strong>: razão mínima min{b̄ᵢ/ā_iq : ā_iq &gt; 0} mantém x_B ≥ 0. <strong>Parada (min)</strong>: todos c̄ⱼ ≥ 0 (max direto: c̄ⱼ ≤ 0). <strong>Ilimitado</strong>: c̄_q &lt; 0 e toda coluna pivô ā_iq ≤ 0. <strong>Duas Fases</strong>: obrigatória com ≥ ou =; w*=0 acha SBF, w*&gt;0 é inviável. <strong>Degenerescência</strong> (x_Bi = 0) → risco de ciclagem → <strong>Regra de Bland</strong> (menor índice na entrada e saída) garante término finito! <strong>Klee-Minty</strong>: pior caso exponencial (2ⁿ), mas prática polinomial."
      },
      {
        title: "Dualidade, Folgas Compl., Dual Simplex & Sensibilidade (Aulas 14–15)",
        body: "<strong>Dualidade Fraca</strong>: Primal(min) ≥ Dual(max) [e Primal(max) ≤ Dual(min)!]. <strong>Forte</strong>: ótimos coincidem (gap=0). Primal ilimitado ⇒ Dual inviável (mas Primal inviável ⇒ Dual ilimitado OU inviável!). <strong>Folgas Complementares</strong>: recurso com folga ⇒ shadow price yᵢ* = 0. <strong>Dual Simplex</strong>: começa dual-factível (c̄≥0) e primal-infactível (b̄&lt;0) — ótimo p/ B&B e cortes! <strong>Primal-Dual</strong>: usa Subproblema Primal Restrito (redes/combinatória). <strong>Sensibilidade</strong>: variar cⱼ altera só otimalidade; variar bᵢ altera só viabilidade; shadow price vale dentro do intervalo de viabilidade."
      }
    ],
    table: {
      headers: ["Critério", "Simplex", "Pontos Interiores"],
      rows: [
        ["Trajetória", "Vértices e arestas (fronteira)", "Atravessa o interior do poliedro"],
        ["Complexidade Pior Caso", "Exponencial (Klee-Minty: 2ⁿ)", "Polinomial — O(n³·⁵)"],
        ["Desempenho Prático", "Excelente (pequenos/médios); O(m)", "Excelente em problemas gigantes e esparsos"],
        ["Destaque / Reotimização", "Warm-start perfeito (essencial em B&B/B&C e sensibilidade)", "Reotimização difícil após adicionar cortes"]
      ]
    },
    traps: [
      "Q28a PEGADINHA: Para MAX no primal, o Dual (min) é MAIOR OU IGUAL ao primal (Dual ≥ Primal), não menor!",
      "Q28d PEGADINHA: Se o primal é inviável, o dual NÃO é sempre ilimitado — pode ser inviável também!",
      "KKT NÃO é suficiente para qualquer problema — exige CONVEXIDADE (f, gᵢ convexas e hⱼ afins) para suficiência global.",
      "Variáveis de folga/excesso têm sentido físico; variáveis ARTIFICIAIS servem apenas na Fase 1 e devem valer 0 e sair antes da Fase 2."
    ]
  },
  {
    id: "M4",
    short: "Módulo 4",
    title: "Programação Inteira, B&B, Cortes & B&C",
    slides: ["aula16.pdf", "aula17.pdf", "aula18.pdf", "aula18a.pdf", "aula19.pdf", "aula20.pdf", "aula21.pdf"],
    bigPicture: "Quando variáveis são inteiras/binárias, arredondar o PL falha (gera soluções infactíveis ou ruins). Solvers exatos combinam: Pré-processamento + Relaxação Linear (limitantes) + Planos de Corte (Gomory aperta o poliedro) + Heurísticas Primais (bom incumbente) + Árvore Branch-and-Bound (enumeração implícita com 3 podas).",
    svgType: "m4_bb_gomory",
    keyIdeas: [
      {
        title: "Modelagem Binária & Arredondamento (Aulas 16–17)",
        body: "Binárias (y ∈ {0,1}) modelam: <strong>Custo fixo</strong> (cx + Fy, x ≤ My), <strong>Pelo menos k de n</strong> (Σyᵢ ≥ k), <strong>OU lógico</strong> (y₁+y₂ ≥ 1 com Big-M), <strong>If-Then</strong>. Arredondar PL pode violar restrições (infactível) ou ficar longe do ótimo. Clássicos: Mochila, Cobertura de Conjuntos, Alocação (<strong>Totalmente Unimodular → PL já dá inteiro!</strong>), TSP (DFJ tem RL mais forte que MTZ), CVRP/HVRP."
      },
      {
        title: "Relaxação Linear & Árvore B&B (Aula 18)",
        body: "Relaxação Linear (RL) tira x ∈ ℤ: dá <strong>limitante superior na MAX</strong> (z_RL ≥ z_PI) e <strong>limitante inferior na MIN</strong> (z_RL ≤ z_PI). B&B faz enumeração implícita mantendo o <strong>incumbente</strong> (melhor inteiro achado). <strong>3 Podas</strong>: 1) Infactibilidade; 2) Limite (RL do nó pior/igual ao incumbente); 3) Integralidade (RL já é inteira → atualiza incumbente)."
      },
      {
        title: "Ramificação & Estratégias de Busca (Aula 19)",
        body: "<strong>Ramificação</strong>: Infactibilidade máxima (mais próxima de 0.5 — barata), Pseudocustos, Strong Branching (cara, precisa), Reliability (híbrido padrão dos solvers). <strong>Busca</strong>: DFS (menor memória O(d), acha 1ª solução rápido, mas explora mais nós); BFS (memória O(bᵈ)); Best-First (menos nós / prova ótimo rápido, mais memória). Solvers usam híbrido (DFS + Best-First)."
      },
      {
        title: "Planos de Corte, Gomory, B&C, Heurísticas & Presolve (Aulas 20–21)",
        body: "<strong>Plano de corte</strong>: desigualdade válida (não corta NENHUM ponto inteiro!) violada pela RL atual → aproxima poliedro da envoltória convexa conv(S). <strong>Gomory</strong>: derivado de linha fracionária do tableau ótimo do Simplex (Σf_ij x_j ≥ f_i), reotimizado com <strong>Dual Simplex</strong>. <strong>Branch-and-Cut</strong> = B&B + Cortes (Gomory, Clique, MIR, SECs). <strong>Heurísticas primais</strong> acham incumbentes rápidos (aceleram poda sem perder exatidão). <strong>Presolve</strong> simplifica o modelo antes do B&B."
      }
    ],
    table: {
      headers: ["Busca no B&B", "Memória", "1ª Solução Inteira", "Nós Explorados", "Garante Ótimo?"],
      rows: [
        ["DFS (Profundidade)", "Baixa — O(d)", "Rápida (mergulha)", "Muitos", "Sim"],
        ["BFS (Largura)", "Altíssima — O(bᵈ)", "Média", "Muitos", "Sim"],
        ["Best-First", "Alta / Variável", "Lenta", "Mínimo teórico", "Sim"],
        ["Híbrido (Solvers)", "Controlada", "Rápida (DFS)", "Poucos (Best-First)", "Sim"]
      ]
    },
    traps: [
      "Cortes de Gomory NUNCA cortam soluções inteiras factíveis (são desigualdades válidas!).",
      "Branch-and-Cut NEM SEMPRE é mais rápido que B&B puro (overhead de gerar cortes fracos pode custar caro).",
      "Gomory NÃO é o único tipo de corte (há Clique, Lift-and-Project, MIR, Flow Covers, SECs).",
      "Heurísticas primais dentro do B&B NÃO comprometem a garantia de otimalidade exata — só aceleram a poda!"
    ]
  },
  {
    id: "M5",
    short: "Módulo 5",
    title: "Decomposição & Relaxação Lagrangiana",
    slides: ["aula22.pdf", "aula23.pdf"],
    bigPicture: "Quando um problema inteiro tem 'restrições difíceis' que acoplam blocos fáceis, movemos essas restrições para a função objetivo cobrando um preço (λ ≥ 0) por violá-las. O problema se decompõe em subproblemas fáceis, mas a função dual L(λ) tem 'quinas' (não-diferenciável), exigindo o Método do Subgradiente.",
    svgType: "m5_lagrangian",
    keyIdeas: [
      {
        title: "Ideia da Relaxação Lagrangiana (Aula 22)",
        body: "Separar restrições em <strong>difíceis/acopladoras (Ax ≥ b)</strong> e <strong>fáceis (Dx ≥ e, x ∈ ℤ)</strong>. Penalizar violações na FO com λ ≥ 0: <strong>L(λ) = min_{x∈F} {cᵀx + λᵀ(b − Ax)}</strong>. O problema relaxado fica decomponível em blocos independentes ou polinomiais!"
      },
      {
        title: "Dual Lagrangiano & Direção dos Limitantes (Aula 22)",
        body: "<strong>Para MIN</strong>: L(λ) ≤ z* (limitante <em>inferior</em>) ⇒ Dual Lagrangiano faz <strong>max_{λ≥0} L(λ)</strong> (côncava). <strong>Para MAX</strong>: L(λ) ≥ z* (limitante <em>superior</em>!) ⇒ Dual Lagrangiano faz <strong>min_{λ≥0} L(λ)</strong> (convexa)."
      },
      {
        title: "Por que Subgradiente? (Aula 23)",
        body: "L(λ) é o mínimo (ou máximo) pontual de funções afins em λ ⇒ é <strong>linear por partes com quinas (não-diferenciável)</strong> e sem fórmula fechada. O <strong>subgradiente g(λ) = b − Ax(λ)</strong> (vetor de violações!) generaliza o gradiente. Atualização: <strong>λ^{k+1} = max(0, λ^k + t_k · g^k)</strong> (passos decrescentes ou Polyak). Oscila e converge devagar (alternativas: Bundle / Feixe)."
      },
      {
        title: "Dualidade Lagrangiana vs. PL & Outras Decomposições",
        body: "Dualidade em PL é caso particular (gap = 0 sempre). Em PI, a Relaxação Lagrangiana costuma ter <strong>gap de dualidade &gt; 0</strong> (usa-se como limitante no B&B!). <strong>Mapa de Decomposições (Q57)</strong>: Restrições acopladoras → <em>Lagrangiana</em> | Variáveis complicadoras acoplando blocos → <em>Benders</em> | Nº exponencial de variáveis → <em>Geração de Colunas / Branch-and-Price</em>."
      }
    ],
    table: {
      headers: ["Aspecto", "Dualidade em PL", "Dualidade Lagrangiana (em PI)"],
      rows: [
        ["Natureza do Dual", "Outro PL (linear, suave)", "Côncavo/Convexo linear por partes (NÃO-diferenciável)"],
        ["Como resolver o Dual", "Simplex / Pontos Interiores", "Método do Subgradiente / Bundle (Feixe)"],
        ["Gap de Dualidade", "Sempre ZERO (Dualidade Forte)", "Pode ser > 0 (exceto se subproblema tiver propriedade de integralidade/TU)"],
        ["Limitante para MAX", "Dual ≥ Primal (Superior)", "Dual Lagrangiano ≥ Primal (Superior)"]
      ]
    },
    traps: [
      "Q66b PEGADINHA: Para MAXIMIZAÇÃO, o dual lagrangiano fornece limitante SUPERIOR (não inferior!).",
      "L(λ) NÃO é sempre diferenciável — tem 'quinas' onde a solução ótima do subproblema x(λ) muda!",
      "A relaxação lagrangiana NÃO garante gap zero em problemas inteiros (pode restar gap de dualidade).",
      "Diferencie: RESTRIÇÕES complicadoras → Relaxação Lagrangiana | VARIÁVEIS complicadoras → Decomposição de Benders | Variáveis exponenciais → Geração de Colunas."
    ]
  }
];
