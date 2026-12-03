// Questões 52 a 77 — Módulo 5 (Decomposição & Relaxação Lagrangiana) + Miscellaneous / Síntese
window.QUESTIONS_PART_3 = [
  {
    id: 52, module: "M5", type: "open", critical: true, slides: ["aula22.pdf"],
    title: "Relaxação Lagrangiana",
    prompt: "Explique a ideia central da Relaxação Lagrangiana. O que significa 'relaxar as restrições difíceis' e 'pagar um preço' por violá-las? Por que isso pode simplificar o problema?",
    hint1: "Separe restrições difíceis (acopladoras) vs fáceis. Mova as difíceis para a FO multiplicadas por penalidades λ ≥ 0. Mostre que o restante se decompõe em subproblemas independentes ou fáceis!",
    hint2: "Palavras-chave: restrições difíceis/acopladoras, mover para função objetivo, penalidade/multiplicador λ ≥ 0, subproblemas independentes / decomposição / mais fáceis de resolver.",
    rubric: [
      { label: "Move as restrições difíceis/acopladoras do conjunto de restrições para a função objetivo", weight: 35, patterns: ["dific", "acopl", "mover", "remov", "funcao objetivo", "retira"] },
      { label: "'Pagar um preço': violações são penalizadas na FO usando multiplicadores λ ≥ 0", weight: 30, patterns: ["penali", "preco", "multiplicador", "lambda", "violac"] },
      { label: "Simplificação: as restrições que restam formam subproblemas fáceis, polinomiais ou decomponíveis em blocos independentes", weight: 35, patterns: ["decomp", "independent", "bloco", "facil", "polinomial", "subproblema", "estrutura"] }
    ],
    modelAnswer: "A ideia central da Relaxação Lagrangiana (Aula 22) é separar as restrições em 'difíceis' (geralmente acopladoras entre blocos) e 'fáceis'. Em vez de exigir rigidamente as restrições difíceis, nós as removemos do conjunto factível e as incorporamos à função objetivo multiplicadas por multiplicadores λ ≥ 0 — ou seja, permitimos violá-las, mas cobrando um preço (penalidade) proporcional à violação.\nIsso simplifica drasticamente o problema porque o conjunto restante (apenas restrições fáceis) geralmente se decompõe em subproblemas menores independentes ou com estrutura combinatória fácil (como mochilas separadas ou árvore geradora mínima)."
  },
  {
    id: 53, module: "M5", type: "open", critical: true, slides: ["aula22.pdf"],
    title: "O Problema Dual Lagrangiano",
    prompt: "O que é a função dual lagrangiana L(λ)? Por que o problema dual lagrangiano busca o melhor λ? Para um problema de maximização, o dual lagrangiano fornece um limitante superior ou inferior? Justifique.",
    hint1: "Defina L(λ) (valor ótimo do problema relaxado para um λ fixo), diga que otimizar λ busca o limitante MAIS APERTADO, e tenha certeza absoluta: para MAX, L(λ) ≥ z* ⇒ limitante SUPERIOR (dual minimiza L(λ))!",
    hint2: "Palavras-chave: valor ótimo do subproblema relaxado para λ fixo, melhor limitante (mais apertado), maximização → limitante SUPERIOR (L(λ) ≥ z*), espaço factível maior + termo não-negativo.",
    rubric: [
      { label: "L(λ) é o valor ótimo do problema relaxado em função do vetor de multiplicadores λ ≥ 0", weight: 30, patterns: ["l(lambda)", "valor otimo", "relaxado", "funcao de lambda", "multiplicador"] },
      { label: "O dual lagrangiano otimiza λ para encontrar o limitante mais apertado (mais próximo de z*)", weight: 25, patterns: ["mais apertado", "melhor limitante", "proximo", "otimiza lambda", "minimiz"] },
      { label: "Para MAXIMIZAÇÃO, fornece um LIMITANTE SUPERIOR (L(λ) ≥ z*)", weight: 25, patterns: ["superior", "maior ou igual", ">="] },
      { label: "Justificativa: relaxar amplia o conjunto factível e, para soluções factíveis, o termo de penalidade/bônus λᵀ(b−Ax) ≥ 0 não reduz o objetivo", weight: 20, patterns: ["maior", "amplia", "espaco", "nao-negativ", "factivel", "relaxacao"] }
    ],
    modelAnswer: "A função dual lagrangiana L(λ) retorna o valor ótimo do problema relaxado para um vetor fixo de penalidades λ ≥ 0. Como qualquer λ ≥ 0 gera um limitante válido, o Problema Dual Lagrangiano otimiza sobre λ ≥ 0 para obter o limitante MAIS APERTADO possível (mais próximo de z*).\nPara um problema de MAXIMIZAÇÃO, o dual lagrangiano fornece um LIMITANTE SUPERIOR (L(λ) ≥ z*, logo o dual faz min_{λ≥0} L(λ)). Justificativa: ao relaxar restrições, o conjunto factível fica maior e, para toda solução viável original (Ax ≤ b com λ ≥ 0), o termo λᵀ(b − Ax) ≥ 0 só pode aumentar ou manter o valor da função objetivo."
  },
  {
    id: 54, module: "M5", type: "open", critical: true, slides: ["aula23.pdf"],
    title: "Método do Subgradiente",
    prompt: "O que é o método do subgradiente e por que ele é necessário na Relaxação Lagrangiana? Por que a função dual pode não ser diferenciável? Como o subgradiente generaliza a ideia de gradiente nesse contexto?",
    hint1: "Lembre da Aula 23: L(λ) é o mínimo/máximo de funções afins ⇒ linear por partes com 'quinas' (não-diferenciável!). O subgradiente g(λ) = b − Ax(λ) generaliza o gradiente via hiperplano de suporte e atualiza λ^{k+1} = max(0, λ^k + t_k g^k).",
    hint2: "Palavras-chave: iterativo, L(λ) côncava/convexa linear por partes, quinas/bicos (troca da solução x(λ)), não-diferenciável, subgradiente = vetor de violações b − Ax(λ), hiperplano de suporte.",
    rubric: [
      { label: "Método iterativo (λ^{k+1} = max(0, λ^k + t_k g^k)) necessário porque L(λ) não é diferenciável (nem tem fórmula fechada)", weight: 30, patterns: ["iterativ", "nao diferenciavel", "nao e diferenciavel", "passo", "atualiz", "lambda"] },
      { label: "Por que não diferenciável: L(λ) é envoltória linear por partes com 'quinas' onde a solução ótima do subproblema x(λ) muda", weight: 35, patterns: ["quina", "bico", "linear por partes", "envoltoria", "muda", "troca", "solucao otima"] },
      { label: "Subgradiente generaliza o gradiente (define hiperplano de suporte; coincide com o gradiente onde é suave) e vale g(λ) = b − Ax(λ)", weight: 35, patterns: ["generaliza", "hiperplano", "suporte", "violacao", "b - ax", "coincide", "direcao"] }
    ],
    modelAnswer: "O Método do Subgradiente (Aula 23) é um algoritmo iterativo (λ^{k+1} = max(0, λ^k + t_k·g^k)) usado para otimizar a função dual lagrangiana L(λ), pois não podemos usar métodos clássicos baseados em derivadas.\nPor que L(λ) não é diferenciável: como é o mínimo (ou máximo) de funções afins em λ sobre x ∈ F, L(λ) forma uma envoltória linear por partes cheia de 'quinas' nos pontos onde a solução ótima do subproblema x(λ) muda (além de não ter fórmula fechada).\nComo o subgradiente generaliza o gradiente: nos pontos suaves ele coincide com o gradiente; nas quinas, representa qualquer vetor g que define um hiperplano de suporte acima da função côncava (ou abaixo da convexa). Na Relaxação Lagrangiana, o subgradiente é simplesmente o vetor de violações g(λ) = b − Ax(λ)."
  },
  {
    id: 55, module: "M5", type: "open", critical: true, slides: ["aula14.pdf", "aula22.pdf", "aula23.pdf"],
    title: "Dualidade Lagrangiana vs. Dualidade em PL",
    prompt: "Compare a dualidade lagrangiana com a dualidade em Programação Linear. Em que elas se assemelham? Em que diferem? Qual a relação com o gap de dualidade?",
    hint1: "Semelhanças: multiplicadores associados a restrições + dualidade fraca + PL é caso particular. Diferenças: PL sempre tem gap 0 e dual é outro PL; em PI, o dual lagrangiano é não-diferenciável e pode manter gap > 0!",
    hint2: "Palavras-chave: multiplicadores/preços, dualidade fraca, PL é caso particular, não-diferenciável vs linear, gap de dualidade zero em PL vs possível gap > 0 em PI.",
    rubric: [
      { label: "Semelhanças: ambas associam multiplicadores a restrições, geram limitantes (dualidade fraca) e PL é caso particular da Lagrangiana", weight: 35, patterns: ["semelh", "multiplicador", "limitante", "dualidade fraca", "caso particular", "generaliza"] },
      { label: "Diferenças: em PL o dual é outro PL resolvido via Simplex; na Lagrangiana (PI) o dual é não-diferenciável (resolvido via subgradiente/bundle)", weight: 30, patterns: ["difer", "nao diferenciavel", "subgradiente", "outro pl", "inteira", "linear"] },
      { label: "Gap de dualidade: em PL é sempre ZERO (dualidade forte); em PI com relaxação lagrangiana pode existir GAP > 0 (exige B&B)", weight: 35, patterns: ["gap", "zero", "dualidade forte", "positivo", "> 0", "branch"] }
    ],
    modelAnswer: "• Semelhanças: ambas associam multiplicadores (preços) às restrições, satisfazem a dualidade fraca (fornecendo limitantes) e a dualidade em PL é matematicamente um caso particular da dualidade lagrangiana.\n• Diferenças: em PL o dual é outro PL linear e contínuo (resolvido por Simplex/PI); em Programação Inteira, o dual lagrangiano é uma função côncava/convexa não-diferenciável resolvida por Subgradiente ou Bundle.\n• Gap de dualidade: em PL (havendo ótimo finito), vale a Dualidade Forte com GAP = 0 sempre. Já na Relaxação Lagrangiana para PI, normalmente existe um GAP DE DUALIDADE POSITIVO (z* ≠ z_D), salvo casos especiais (como matrizes totalmente unimodulares), sendo necessário usar z_D como limitante dentro de um Branch-and-Bound."
  },
  {
    id: 56, module: "MISC", type: "vf", critical: false, slides: ["aula8.pdf", "aula12.pdf", "aula14.pdf", "aula18.pdf"],
    title: "Conexões Conceituais",
    prompt: "Assinale V ou F sobre as conexões entre os tópicos:",
    items: [
      { key: "a", text: "A dualidade em PL pode ser vista como um caso particular da teoria de multiplicadores de Lagrange.", answer: true, explanation: "Verdadeiro (Aulas 8 e 14): as variáveis duais são exatamente os multiplicadores de Lagrange/KKT." },
      { key: "b", text: "As condições KKT generalizam as condições de otimalidade para problemas com restrições de desigualdade.", answer: true, explanation: "Verdadeiro (Aula 8)." },
      { key: "c", text: "O Simplex é um caso particular do gradient descent.", answer: false, explanation: "FALSO! O Simplex faz pivoteamento algébrico saltando entre vértices adjacentes do poliedro — não é descida do gradiente." },
      { key: "d", text: "O Branch-and-Bound usa a relaxação linear como ferramenta de limite.", answer: true, explanation: "Verdadeiro (Aula 18): a RL gera os limitantes duais para podar subárvores." }
    ]
  },
  {
    id: 57, module: "MISC", type: "open", critical: true, slides: ["aula14.pdf", "aula17.pdf", "aula18.pdf", "aula21.pdf", "aula22.pdf"],
    title: "Escolha de Método",
    prompt: "Para cada situação, indique qual método/abordagem é mais adequado e justifique brevemente:\n a) Problema de PL com milhares de restrições e poucas variáveis.\n b) Problema de PL com solução inicial infactível mas custos reduzidos satisfazendo o critério de otimalidade.\n c) Problema inteiro com estrutura de mochila.\n d) Problema com número exponencial de variáveis.\n e) Problema com variáveis complicadoras que acoplam blocos.",
    hint1: "Mapeie cada um dos 5 cenários ao método clássico correspondente dos slides: (a) Dual, (b) Dual Simplex, (c) B&B ou Programação Dinâmica, (d) Geração de Colunas / Branch-and-Price, (e) Decomposição de Benders!",
    hint2: "Palavras-chave: (a) Resolver o Dual, (b) Dual Simplex, (c) Branch-and-Bound / Programação Dinâmica, (d) Geração de Colunas (Branch-and-Price), (e) Decomposição de Benders.",
    rubric: [
      { label: "(a) Resolver o Dual (ou Pontos Interiores): o dual terá poucas restrições e o custo do Simplex depende de m", weight: 20, patterns: ["dual", "poucas restricoes", "pontos interiores"] },
      { label: "(b) Dual Simplex: começa dual-factível (custos reduzidos ok) e restaura factibilidade primal", weight: 20, patterns: ["dual simplex", "simplex dual"] },
      { label: "(c) Branch-and-Bound (com RL gulosa O(n log n)) ou Programação Dinâmica", weight: 20, patterns: ["branch", "programacao dinamica", "gulosa", "knapsack", "mochila"] },
      { label: "(d) Geração de Colunas / Branch-and-Price (gera variáveis sob demanda)", weight: 20, patterns: ["geracao de colunas", "column generation", "branch-and-price", "colunas"] },
      { label: "(e) Decomposição de Benders (específica para VARIÁVEIS complicadoras acoplando blocos)", weight: 20, patterns: ["benders", "decomposicao"] }
    ],
    modelAnswer: "a) Resolver o problema Dual via Simplex (pois o dual terá poucas restrições e milhares de variáveis, reduzindo drasticamente o tamanho da matriz básica B — ou usar Pontos Interiores).\nb) Método Dual Simplex — projetado exatamente para partir de uma base dual-factível (custos reduzidos ótimos) e primal-infactível.\nc) Branch-and-Bound (aproveitando a relaxação linear gulosa O(n log n) por razão vᵢ/wᵢ) ou Programação Dinâmica (pseudopolinomial).\nd) Geração de Colunas (ou Branch-and-Price em PI), pois evita enumerar explicitamente as exponenciais variáveis, gerando apenas as promissoras via subproblema de precificação.\ne) Decomposição de Benders — feita especificamente para problemas com VARIÁVEIS complicadoras acoplando blocos (contraste: para RESTRIÇÕES complicadoras, usa-se Relaxação Lagrangiana)."
  },
  {
    id: 58, module: "MISC", type: "open", critical: false, slides: ["aula13.pdf", "aula18.pdf", "aula21.pdf", "aula22.pdf", "aula23.pdf"],
    title: "Limitações",
    prompt: "Discuta as limitações de cada abordagem estudada (Simplex, pontos interiores, B&B, B&C, relaxação lagrangiana). Por que nenhum método é 'melhor' em todos os cenários? O que significa dizer que a escolha do método depende da estrutura do problema?",
    hint1: "Cite 1 limitação-chave de cada um dos 5 métodos e conclua conectando com a estrutura do problema (esparsidade, integralidade, blocos acoplados, relaxação forte vs fraca).",
    hint2: "Palavras-chave: Simplex (pior caso exponencial / grandes densos), PI (warm-start ruim), B&B (árvore exponencial em RL fraca), B&C (overhead de cortes), Lagrangiana (gap > 0 e subgradiente lento), estrutura do problema.",
    rubric: [
      { label: "Limitações de Simplex (pior caso exponencial / muito grande) e Pontos Interiores (warm-start difícil)", weight: 30, patterns: ["simplex", "exponencial", "pontos interiores", "warm", "reotimiz"] },
      { label: "Limitações de B&B (explosão de nós com RL fraca) e B&C (overhead de cortes / difícil projetar cortes fortes)", weight: 30, patterns: ["b&b", "explos", "b&c", "overhead", "cortes"] },
      { label: "Limitações da Relaxação Lagrangiana (gap de dualidade > 0, oscilação/lentidão do subgradiente)", weight: 20, patterns: ["lagrangiana", "gap", "subgradiente", "oscil", "lenta"] },
      { label: "Conclusão: trade-offs entre velocidade, memória e qualidade dependem da estrutura (esparsidade, blocos, acoplamento)", weight: 20, patterns: ["estrutura", "trade-off", "cenario", "bloco", "esparso", "depende"] }
    ],
    modelAnswer: "• Simplex: pior caso exponencial (Klee-Minty) e pode ficar lento em LPs gigantes.\n• Pontos Interiores: ruim para warm-start/reotimização incremental (como no B&B).\n• Branch-and-Bound: explosão exponencial de nós quando a relaxação linear é fraca.\n• Branch-and-Cut: gerar cortes tem overhead e projetar famílias de cortes fortes depende do problema.\n• Relaxação Lagrangiana: pode manter gap de dualidade positivo e o subgradiente oscila e converge devagar.\nNenhum método domina todos os cenários porque existem trade-offs entre custo por iteração, qualidade do limitante e uso de memória. A escolha depende da ESTRUTURA do problema (esparsidade, existência de blocos independentes, restrições/variáveis acopladoras, matriz totalmente unimodular etc.)."
  },
  {
    id: 59, module: "MISC", type: "open", critical: false, slides: ["aula3_modificada.pdf", "aula8.pdf"],
    title: "Otimização Irrestrita vs. Restrita",
    prompt: "Compare, conceitualmente, as condições de otimalidade para problemas irrestritos e restritos. O que muda quando restrições são adicionadas? Por que as condições KKT são mais complexas que a simples anulação do gradiente?",
    hint1: "Sem restrições: ótimo está no interior ⇒ ∇f = 0. Com restrições: ótimo costuma bater na fronteira com ∇f ≠ 0! E não sabemos de antemão quais desigualdades estão ativas ⇒ KKT precisa de multiplicadores + folga complementar + factibilidades.",
    hint2: "Palavras-chave: fronteira, ∇f ≠ 0 no ótimo, restrições ativas vs inativas, combinatória de quais são ativas, Lagrangiano, folga complementar, factibilidade primal e dual.",
    rubric: [
      { label: "Na irrestrita, podemos mover em qualquer direção ⇒ no ótimo ∇f(x*) = 0 (e Hessiana ≽ 0)", weight: 30, patterns: ["irrestrita", "gradiente nulo", "gradiente = 0", "qualquer direcao", "hessiana"] },
      { label: "Com restrições, o ótimo pode ocorrer na fronteira com ∇f(x*) ≠ 0 (restrições barram a direção de descida)", weight: 35, patterns: ["fronteira", "diferente de zero", "nao e nulo", "bloquea", "impede", "barra"] },
      { label: "KKT é mais complexa pois precisa tratar restrições ativas vs inativas via multiplicadores μ ≥ 0 e folga complementar", weight: 35, patterns: ["ativa", "inativa", "folga complementar", "multiplicador", "kkt", "factibilidade"] }
    ],
    modelAnswer: "Na otimização irrestrita, podemos nos mover livremente em qualquer direção; logo, no mínimo local é obrigatório que ∇f(x*) = 0 (além de H ≽ 0).\nQuando adicionamos restrições, o ótimo frequentemente ocorre na FRONTEIRA da região factível com ∇f(x*) ≠ 0 — a função ainda gostaria de descer, mas as restrições ativas bloqueiam o movimento.\nAs condições KKT são mais complexas porque não sabemos a priori quais restrições de desigualdade estarão ativas ou inativas no ótimo: por isso, exigem simultaneamente a estacionaridade do Lagrangiano, factibilidade primal, não-negatividade dos multiplicadores (factibilidade dual) e folga complementar (μᵢgᵢ = 0)."
  },
  {
    id: 60, module: "MISC", type: "mc", critical: true, slides: ["aula2.pdf"],
    title: "Convexidade",
    prompt: "Qual das funções abaixo é convexa?",
    bugNote: "⚠️ ATENÇÃO (Bug na lista!): TANTO (b) f(x) = x² QUANTO (d) f(x) = e⁻ˣ são estritamente CONVEXAS! Pela 2ª derivada (Aula 2): (x²)'' = 2 > 0 e (e⁻ˣ)'' = e⁻ˣ > 0 para todo x ∈ ℝ! Já (−x²)'' = −2 < 0 (côncava), (sen x)'' = −sen x (nem convexa nem côncava) e (ln x)'' = −1/x² < 0 (côncava). O validador aceita tanto (b) quanto (d)!",
    options: [
      { key: "a", text: "f(x) = −x²" },
      { key: "b", text: "f(x) = x²" },
      { key: "c", text: "f(x) = sen(x)" },
      { key: "d", text: "f(x) = e⁻ˣ" },
      { key: "e", text: "f(x) = ln(x)" }
    ],
    answer: ["b", "d"],
    explanation: "Pelo critério f''(x) ≥ 0 (Aula 2): (b) f''(x) = 2 > 0 (convexa) E (d) f''(x) = e⁻ˣ > 0 (também convexa!). Se aparecer na prova, (b) é o exemplo mais canônico, mas vale alertar o professor sobre (d)!"
  },
  {
    id: 61, module: "MISC", type: "mc", critical: false, slides: ["aula8.pdf"],
    title: "KKT",
    prompt: "Em um problema de minimização com restrições de desigualdade gᵢ(x) ≤ 0, a condição de folga complementar de KKT estabelece que:",
    options: [
      { key: "a", text: "λᵢ ≥ 0 e gᵢ(x) ≤ 0." },
      { key: "b", text: "λᵢ gᵢ(x) = 0." },
      { key: "c", text: "∇f(x) = 0." },
      { key: "d", text: "λᵢ = 0 para todo i." },
      { key: "e", text: "gᵢ(x) = 0 para todo i." }
    ],
    answer: ["b"],
    explanation: "Correta: (b) λᵢ·gᵢ(x) = 0 (Aula 8, slide 11 — lá usando μᵢ no lugar de λᵢ). A alternativa (a) descreve factibilidade dual e primal, não folga complementar."
  },
  {
    id: 62, module: "MISC", type: "mc", critical: false, slides: ["aula11.pdf", "aula12.pdf"],
    title: "Simplex",
    prompt: "No Simplex para minimização, se todos os custos reduzidos das variáveis não-básicas são não-negativos, então:",
    options: [
      { key: "a", text: "O problema é ilimitado." },
      { key: "b", text: "A solução atual é ótima." },
      { key: "c", text: "O problema é inviável." },
      { key: "d", text: "Deve-se continuar iterando." },
      { key: "e", text: "Há múltiplas soluções ótimas necessariamente." }
    ],
    answer: ["b"],
    explanation: "Correta: (b) (Aulas 11–12): em minimização, c̄ⱼ ≥ 0 para todo j é o critério de parada/otimalidade. (Obs.: se algum c̄ⱼ não-básico for exatamente 0, PODE haver múltiplos ótimos, mas não necessariamente.)"
  },
  {
    id: 63, module: "MISC", type: "mc", critical: false, slides: ["aula14.pdf"],
    title: "Dualidade",
    prompt: "Se o problema primal é ilimitado (para maximização), então o problema dual é:",
    options: [
      { key: "a", text: "Também ilimitado." },
      { key: "b", text: "Inviável." },
      { key: "c", text: "Com solução ótima finita." },
      { key: "d", text: "Igual ao primal." },
      { key: "e", text: "Sempre viável." }
    ],
    answer: ["b"],
    explanation: "Correta: (b) Inviável (Aula 14): pela dualidade fraca, qualquer solução dual factível imporia um teto finito ao primal de maximização; como o primal cresce sem limite, o dual não pode ter solução factível."
  },
  {
    id: 64, module: "MISC", type: "mc", critical: false, slides: ["aula18.pdf"],
    title: "B&B",
    prompt: "No Branch-and-Bound, a poda por limite é aplicada quando:",
    options: [
      { key: "a", text: "A solução da relaxação é inteira." },
      { key: "b", text: "O limite da subárvore é pior que o incumbente." },
      { key: "c", text: "A subárvore é inviável." },
      { key: "d", text: "O problema é ilimitado." },
      { key: "e", text: "Todas as variáveis são binárias." }
    ],
    answer: ["b"],
    explanation: "Correta: (b) (Aula 18): (a) é poda por integralidade; (c) é poda por infactibilidade; (b) é exatamente a poda por limite (pior ou igual ao incumbente)."
  },
  {
    id: 65, module: "MISC", type: "vf", critical: false, slides: ["aula18.pdf", "aula20.pdf", "aula21.pdf"],
    title: "Programação Inteira (V/F)",
    prompt: "Assinale V ou F:",
    items: [
      { key: "a", text: "A relaxação linear de um problema de maximização inteira fornece um limitante superior para o valor ótimo inteiro.", answer: true, explanation: "Verdadeiro (Aula 18): z_RL* ≥ z_PI* na maximização." },
      { key: "b", text: "O Branch-and-Bound garante encontrar o ótimo global se executado até o fim.", answer: true, explanation: "Verdadeiro: é um método exato." },
      { key: "c", text: "Os cortes de Gomory podem cortar soluções inteiras factíveis.", answer: false, explanation: "FALSO! Todo plano de corte (inclusive Gomory) é uma desigualdade VÁLIDA — jamais corta soluções inteiras factíveis." },
      { key: "d", text: "O Branch-and-Cut é sempre mais rápido que o Branch-and-Bound puro.", answer: false, explanation: "FALSO! O custo de gerar cortes e resolver LPs maiores pode ocasionalmente superar o ganho." },
      { key: "e", text: "Heurísticas primais não afetam a corretude do B&B, apenas a eficiência.", answer: true, explanation: "Verdadeiro (Aula 21): apenas geram incumbentes mais cedo para acelerar a poda." }
    ]
  },
  {
    id: 66, module: "MISC", type: "vf", critical: true, slides: ["aula22.pdf", "aula23.pdf"],
    title: "Relaxação Lagrangiana (V/F)",
    prompt: "Assinale V ou F:",
    items: [
      { key: "a", text: "A relaxação lagrangiana remove restrições difíceis e as incorpora à função objetivo.", answer: true, explanation: "Verdadeiro (Aula 22): penalizando violações com multiplicadores λ ≥ 0." },
      { key: "b", text: "O dual lagrangiano fornece um limitante inferior para problemas de maximização.", answer: false, explanation: "FALSO! PEGADINHA: para MAXIMIZAÇÃO, a relaxação lagrangiana fornece um limitante SUPERIOR (L(λ) ≥ z*)!" },
      { key: "c", text: "A função dual lagrangiana é sempre diferenciável.", answer: false, explanation: "FALSO! É linear por partes com 'quinas' (não-diferenciável), por isso exige o Método do Subgradiente." },
      { key: "d", text: "O método do subgradiente é usado para otimizar a função dual.", answer: true, explanation: "Verdadeiro (Aula 23)." },
      { key: "e", text: "A relaxação lagrangiana sempre encontra a solução ótima inteira sem gap.", answer: false, explanation: "FALSO! Em problemas inteiros geralmente permanece um gap de dualidade positivo." }
    ]
  },
  {
    id: 67, module: "MISC", type: "vf", critical: true, slides: ["aula15.pdf"],
    title: "Análise de Sensibilidade (V/F)",
    prompt: "Assinale V ou F:",
    items: [
      { key: "a", text: "O shadow price indica a variação no valor ótimo da FO por unidade de aumento no RHS de uma restrição.", answer: true, explanation: "Verdadeiro (Aula 15): ∂z*/∂bᵢ = yᵢ* (dentro do intervalo de viabilidade)." },
      { key: "b", text: "A análise de sensibilidade usa a base ótima final do Simplex.", answer: true, explanation: "Verdadeiro: utiliza B⁻¹, x_B* e custos reduzidos c̄ do tableau ótimo." },
      { key: "c", text: "Variações nos coeficientes da FO não afetam a viabilidade da solução.", answer: true, explanation: "Verdadeiro: x_B = B⁻¹b não depende do vetor c (afeta apenas otimalidade)." },
      { key: "d", text: "Variações no RHS não afetam a otimalidade da base.", answer: true, explanation: "Verdadeiro: custos reduzidos c̄_N = c_N − c_BᵀB⁻¹N não dependem de b (logo a base permanece dual-factível; alterar b afeta apenas a viabilidade primal)." },
      { key: "e", text: "Os intervalos de otimalidade e viabilidade são independentes.", answer: true, explanation: "Verdadeiro (para uma base fixa): o intervalo de otimalidade de cⱼ depende apenas de c e B⁻¹N (independe de b), enquanto o de viabilidade de bᵢ depende apenas de b e B⁻¹ (independe de c)." }
    ]
  },
  {
    id: 68, module: "MISC", type: "mc", critical: false, slides: ["aula16.pdf"],
    title: "Modelagem",
    prompt: "Qual técnica de modelagem é mais adequada para representar um custo fixo (custo incorrido apenas se a produção for positiva)?",
    options: [
      { key: "a", text: "Variável de folga." },
      { key: "b", text: "Variável binária multiplicada por uma constante." },
      { key: "c", text: "Restrição de igualdade." },
      { key: "d", text: "Variável livre." },
      { key: "e", text: "Multiplicador de Lagrange." }
    ],
    answer: ["b"],
    explanation: "Correta: (b) (Aula 16): custo fixo F·y com y ∈ {0,1} e restrição de ligação Big-M (x ≤ M·y)."
  },
  {
    id: 69, module: "MISC", type: "vf", critical: false, slides: ["aula2.pdf", "aula10.pdf"],
    title: "Geometria da Otimização (V/F)",
    prompt: "Assinale V ou F:",
    items: [
      { key: "a", text: "Um poliedro é sempre um conjunto convexo.", answer: true, explanation: "Verdadeiro (Aula 2): interseção finita de semiespaços (todos convexos)." },
      { key: "b", text: "A interseção de conjuntos convexos é convexa.", answer: true, explanation: "Verdadeiro (Aula 2, slide 6)." },
      { key: "c", text: "Um ponto extremo de um poliedro não pode ser escrito como combinação convexa de dois outros pontos distintos do poliedro.", answer: true, explanation: "Verdadeiro: definição exata de ponto extremo (vértice)." },
      { key: "d", text: "Todo problema de PL tem pelo menos um vértice.", answer: false, explanation: "FALSO! Um PL inviável (F = ∅) não tem vértices, e mesmo um poliedro não-vazio sem x ≥ 0 que contenha uma reta inteira (ex: x₁ + x₂ ≤ 1 em ℝ²) não possui nenhum vértice!" },
      { key: "e", text: "A região factível de um PL pode ser ilimitada.", answer: true, explanation: "Verdadeiro (Aula 10): e mesmo sendo ilimitada, o PL pode ter ótimo finito ou ser ilimitado." }
    ]
  },
  {
    id: 70, module: "MISC", type: "vf", critical: false, slides: ["aula1.pdf", "aula2.pdf"],
    title: "Fundamentos (V/F)",
    prompt: "Assinale V ou F:",
    items: [
      { key: "a", text: "A norma de um vetor é sempre não-negativa.", answer: true, explanation: "Verdadeiro (Aula 1): ‖x‖ ≥ 0 e ‖x‖ = 0 ⇔ x = 0." },
      { key: "b", text: "A transposta de uma matriz m×n é n×m.", answer: true, explanation: "Verdadeiro (Aula 2)." },
      { key: "c", text: "O posto de uma matriz é sempre menor ou igual ao mínimo entre m e n.", answer: true, explanation: "Verdadeiro (Aula 2, slide 14): rank(A) ≤ min{m, n}." },
      { key: "d", text: "Autovetores associados a autovalores distintos são linearmente independentes.", answer: true, explanation: "Verdadeiro: teorema clássico de Álgebra Linear." },
      { key: "e", text: "Toda matriz quadrada é inversível.", answer: false, explanation: "FALSO! Apenas matrizes quadradas com determinante ≠ 0 (posto completo) são inversíveis." }
    ]
  },
  {
    id: 71, module: "MISC", type: "open", critical: false, slides: ["aula1.pdf", "aula8.pdf"],
    title: "Otimização Restrita",
    prompt: "Descreva o raciocínio geométrico das condições KKT. Por que, no ótimo, o gradiente da função objetivo deve ser uma combinação dos gradientes das restrições ativas? O que acontece se uma restrição não está ativa? Como isso se relaciona com as folgas complementares?",
    hint1: "Conecte o cone normal (combinação cônica com μᵢ ≥ 0 dos gradientes das restrições ativas equilibrando −∇f) com o fato de restrições inativas não impedirem movimento local (⇒ μᵢ = 0, folga complementar).",
    hint2: "Palavras-chave: −∇f dentro do cone das restrições ativas, combinação cônica (μᵢ ≥ 0), nenhuma direção de descida factível, restrição inativa (gᵢ < 0) implica μᵢ = 0, folga complementar μᵢgᵢ = 0.",
    rubric: [
      { label: "No ótimo, −∇f(x*) é combinação cônica (μᵢ ≥ 0) dos gradientes das restrições ativas (cone normal)", weight: 35, patterns: ["cone", "conica", "combinacao", "ativas", "gradiente", "oposto", "equilibra"] },
      { label: "Por quê: se não fosse, existiria uma direção factível formando ângulo agudo com −∇f permitindo melhorar f", weight: 25, patterns: ["direcao", "descida", "melhorar", "factivel", "mover"] },
      { label: "Restrição inativa (gᵢ(x*) < 0) não interfere localmente no ótimo ⇒ seu multiplicador μᵢ = 0", weight: 20, patterns: ["inativa", "nao interfere", "interior", "zero", "mu_i = 0", "nulo"] },
      { label: "Relação com folga complementar: μᵢ·gᵢ(x*) = 0 garante exatamente que se gᵢ < 0 então μᵢ = 0", weight: 20, patterns: ["folga complementar", "produto", "g_i", "= 0"] }
    ],
    modelAnswer: "Geometricamente, no mínimo local x*, não pode existir nenhuma direção factível que aponte no sentido de descida (−∇f). Como as restrições ativas gᵢ(x*) = 0 têm gradientes apontando para FORA da região factível, a condição −∇f(x*) = Σ_{ativas} μᵢ*∇gᵢ(x*) com μᵢ* ≥ 0 significa que −∇f(x*) pertence ao cone normal (combinação cônica) gerado pelos gradientes das restrições ativas — toda tentativa de descer viola alguma restrição ativa.\nSe uma restrição está INATIVA (gᵢ(x*) < 0), x* está longe de sua fronteira e ela não restringe movimentos locais; logo, não contribui para equilibrar −∇f e seu multiplicador deve ser μᵢ* = 0. Isso é formalizado exatamente pela condição de folga complementar μᵢ*·gᵢ(x*) = 0."
  },
  {
    id: 72, module: "MISC", type: "open", critical: false, slides: ["aula16.pdf", "aula18.pdf", "aula20.pdf", "aula21.pdf"],
    title: "Do PL à Programação Inteira",
    prompt: "Explique a transição conceitual do PL para a Programação Inteira. Por que a relaxação linear é tão importante? Como o B&B usa a relaxação para explorar o espaço de soluções de forma inteligente? O que muda quando adicionamos cortes?",
    hint1: "Conte a 'história completa' do Módulo 4 em 4 frases: PL (convexo, P) → PI (discreto, NP-difícil) → RL dá limitantes → B&B poda com esses limitantes → Cortes apertam a RL rumo a conv(S) (Branch-and-Cut).",
    hint2: "Palavras-chave: discreto/não-convexo (NP-difícil), relaxação linear (limitantes duais), B&B (enumeração implícita e poda), cortes (fortalecem RL / reduzem árvore / Branch-and-Cut).",
    rubric: [
      { label: "Transição PL → PI: adicionar integralidade torna o conjunto discreto/não-convexo (de classe P para NP-difícil)", weight: 25, patterns: ["discret", "nao-convexo", "np-dificil", "integralidade", "convexo"] },
      { label: "RL é importante por ser rápida e fornecer limitantes duais confiáveis", weight: 25, patterns: ["relaxacao linear", "limitante", "rapida", "polinomial"] },
      { label: "B&B usa a RL para podar subárvores inteiras (por infactibilidade, limite e integralidade)", weight: 25, patterns: ["branch", "poda", "subarvore", "incumbente", "implicita"] },
      { label: "Adicionar cortes (B&C) fortalece a RL aproximando-a de conv(S), apertando limitantes e reduzindo o nº de nós", weight: 25, patterns: ["cortes", "fortalece", "envoltoria", "branch-and-cut", "menos nos", "gap"] }
    ],
    modelAnswer: "Na passagem de PL para Programação Inteira, exigir x ∈ ℤ transforma uma região convexa contínua (classe P) em um conjunto discreto não-convexo (NP-difícil), onde vértices do poliedro não são mais necessariamente inteiros.\nA Relaxação Linear é a ponte essencial: é rápida de resolver e fornece limitantes duais. O Branch-and-Bound usa esses limitantes para explorar o espaço por enumeração implícita, podando subárvores por infactibilidade, limite ou integralidade.\nQuando adicionamos planos de corte (Branch-and-Cut), fatiamos regiões fracionárias da RL sem perder pontos inteiros, aproximando o poliedro da envoltória convexa conv(S) — gerando limitantes mais apertados e árvores muito menores."
  },
  {
    id: 73, module: "MISC", type: "open", critical: false, slides: ["aula17.pdf"],
    title: "Logística",
    prompt: "Suponha que você precisa planejar rotas de entrega para uma frota heterogênea de veículos. Conceitualmente, como você formularia esse problema como um modelo de Programação Inteira?",
    hint1: "Baseado na Aula 17 (CVRP / HVRP): variáveis binárias x_{ijk} (veículo k vai do cliente i ao j), objetivo minimizar custos fixos/variáveis por veículo, restrições de visita única, fluxo, capacidade Q_k de cada veículo e eliminação de subrotas (SECs)!",
    hint2: "Palavras-chave: HVRP, x_{ijk} ∈ {0,1}, minimizar custo de rota/ativação, cada cliente visitado 1 vez, conservação de fluxo, capacidade heterogênea Q_k, saída/retorno ao depósito, eliminação de subrotas (SECs).",
    rubric: [
      { label: "Variáveis binárias indexadas por arco e veículo (x_{ijk} = 1 se veículo k vai de i para j; e opcionalmente uso do veículo y_k)", weight: 25, patterns: ["binaria", "x_ijk", "veiculo", "aresta", "arco", "rota"] },
      { label: "Objetivo: minimizar custo total de transporte/distância (mais custos fixos dos veículos usados)", weight: 20, patterns: ["minimiz", "custo", "distancia", "fixo"] },
      { label: "Restrições de roteamento: cada cliente visitado exatamente 1 vez, conservação de fluxo e saída/retorno ao depósito", weight: 25, patterns: ["cliente", "uma vez", "fluxo", "deposito", "sai", "retorna"] },
      { label: "Restrições de capacidade heterogênea (Q_k específico de cada veículo) e eliminação de subrotas (SECs)", weight: 30, patterns: ["capacidade", "heterogene", "subrota", "subtour", "ciclo", "sec"] }
    ],
    modelAnswer: "É uma variante do Problema de Roteamento de Veículos com Frota Heterogênea (HVRP — Aula 17):\n• Variáveis de decisão: binárias x_{ijk} ∈ {0,1} indicando se o veículo k percorre o arco (i, j) (e opcionalmente y_k ∈ {0,1} se o veículo k é ativado).\n• Função objetivo: MINIMIZAR o custo total de deslocamento (e eventual custo fixo de ativação), considerando custos específicos por tipo de veículo.\n• Restrições principais: (1) cada cliente é visitado exatamente uma vez; (2) conservação de fluxo (se veículo k entra no cliente i, deve sair dele); (3) veículos saem e retornam ao depósito; (4) capacidade específica Q_k de cada veículo k respeitando as demandas dos clientes atendidos; (5) eliminação de subrotas (SECs) desconectadas do depósito (geralmente adicionadas dinamicamente via Branch-and-Cut)."
  },
  {
    id: 74, module: "MISC", type: "open", critical: false, slides: ["aula16.pdf", "aula21.pdf"],
    title: "Produção",
    prompt: "Uma indústria precisa decidir quanto produzir de cada produto, com restrições de recursos e custos fixos de ativação. Como modelar os custos fixos? Que tipo de variável usar? O problema resultante é um PL puro ou um PLI? Como você o resolveria conceitualmente?",
    hint1: "Junte Aula 16 + Aula 21: variável binária yᵢ + custo Fᵢyᵢ + Big-M (xᵢ ≤ Mᵢyᵢ) → vira PLI Mista (MILP) → resolver com Branch-and-Cut (presolve + cortes + heurísticas + B&B).",
    hint2: "Palavras-chave: variável binária yᵢ ∈ {0,1}, Big-M (xᵢ ≤ Mᵢyᵢ), PLI Mista (MILP), não é PL puro, Branch-and-Cut.",
    rubric: [
      { label: "Modelagem do custo fixo: variável binária yᵢ ∈ {0,1} na FO (+Fᵢyᵢ) ligada à produção contínua xᵢ via Big-M (xᵢ ≤ Mᵢyᵢ)", weight: 40, patterns: ["binaria", "big-m", "big m", "x <= m", "ativacao", "custo fixo", "y_i"] },
      { label: "Classificação: é um PLI Misto (MILP), NÃO um PL puro (mistura contínuas xᵢ com binárias yᵢ)", weight: 30, patterns: ["pli", "milp", "mista", "misto", "inteira", "nao e pl"] },
      { label: "Resolução conceitual: solver exato de Branch-and-Cut (presolve + relaxação linear + planos de corte + heurísticas primais + B&B)", weight: 30, patterns: ["branch-and-cut", "branch-and-bound", "b&c", "b&b", "cortes", "solver"] }
    ],
    modelAnswer: "• Modelagem dos custos fixos: para cada produto i, usa-se uma variável contínua (ou inteira) xᵢ ≥ 0 para a quantidade produzida e uma variável BINÁRIA yᵢ ∈ {0,1} indicando se a linha/produto i foi ativado. Somamos +Fᵢyᵢ na FO e adicionamos a restrição de ligação Big-M: xᵢ ≤ Mᵢ·yᵢ (escolhendo Mᵢ o mais apertado possível).\n• Classificação: o modelo resultante é um PLI Misto (MILP), e não um PL puro, devido às variáveis binárias yᵢ.\n• Resolução conceitual: via Branch-and-Cut — aplicando pré-processamento, resolvendo a relaxação linear, adicionando planos de corte para fortalecer a RL, usando heurísticas primais para obter bons incumbentes e ramificando na árvore de B&B até provar otimalidade."
  },
  {
    id: 75, module: "MISC", type: "open", critical: false, slides: ["aula3_modificada.pdf", "aula17.pdf", "aula21.pdf"],
    title: "Heurísticas vs. Exatos",
    prompt: "Discuta a diferença entre métodos exatos e heurísticas. Por que, em problemas NP-difíceis, heurísticas podem ser necessárias na prática? No contexto do B&B, o que são heurísticas primais e como elas ajudam a acelerar um método exato sem comprometer a garantia de otimalidade?",
    hint1: "Exatos (garantem ótimo global, custo exponencial no pior caso) vs Heurísticas (rápidas, sem garantia de ótimo, vitais em instâncias enormes). Feche explicando que heurísticas primais só melhoram o incumbente → mais poda por limite, mantendo prova exata!",
    hint2: "Palavras-chave: garantia de ótimo global, tempo exponencial em NP-difíceis, grandes instâncias/tempo limitado, heurísticas primais → incumbente forte → poda por limite → mantém exatidão.",
    rubric: [
      { label: "Diferença: métodos exatos garantem ótimo global (mas podem levar tempo exponencial); heurísticas são rápidas mas sem garantia de otimalidade", weight: 35, patterns: ["exato", "otimo global", "garantia", "heuristica", "rapida", "sem garantia"] },
      { label: "Em NP-difíceis grandes, métodos exatos podem estourar tempo/memória → heurísticas entregam boas soluções em tempo viável", weight: 30, patterns: ["np-dificil", "tempo", "escala", "grande", "inviavel", "pratic"] },
      { label: "Heurísticas primais no B&B geram bons incumbentes cedo, acelerando a poda por limite SEM comprometer a exatidão (pois só se poda com base nos limitantes duais)", weight: 35, patterns: ["incumbente", "poda", "limite", "acelera", "nao compromete", "exatidao", "corretude"] }
    ],
    modelAnswer: "• Exatos vs. Heurísticas: métodos exatos garantem encontrar e provar a otimalidade global, mas em problemas NP-difíceis podem demandar tempo exponencial. Heurísticas (e meta-heurísticas) encontram boas soluções rapidamente, sem provar se são ótimas.\n• Por que heurísticas são necessárias: em instâncias industriais massivas (ex.: roteamento com milhares de clientes) ou decisões em tempo real, esperar um método exato pode ser impraticável.\n• Heurísticas primais no B&B: são heurísticas embutidas no solver para achar boas soluções inteiras (incumbentes) rapidamente. Elas aceleram o método exato porque um incumbente forte dispara muito mais PODAS POR LIMITE — sem comprometer a garantia de otimalidade, pois nenhum nó promissor é descartado indevidamente (a poda sempre respeita os limitantes duais válidos)."
  },
  {
    id: 76, module: "MISC", type: "open", critical: false, slides: ["aula16.pdf", "aula17.pdf", "aula18.pdf"],
    title: "Modelagem",
    prompt: "Por que se diz que 'a modelagem é a parte mais difícil' da otimização? Discuta a importância de escolher boas variáveis de decisão, restrições bem formuladas e uma função objetivo adequada. Dê um exemplo conceitual de como uma modelagem ruim pode levar a um problema computacionalmente intratável.",
    hint1: "Dois modelos matematicamente equivalentes podem ter desempenhos 1000× diferentes no solver! Cite a força da relaxação linear (gap de integralidade) e exemplos dos slides: Big-M frouxo ou MTZ vs DFJ no TSP.",
    hint2: "Palavras-chave: formulação forte vs fraca, gap de integralidade, relaxação linear apertada, Big-M muito grande, MTZ vs DFJ no TSP, explosão de variáveis/nós.",
    rubric: [
      { label: "Traduzir um problema real sem ambiguidade em variáveis, FO e restrições é complexo e define a tratabilidade", weight: 30, patterns: ["traduz", "variave", "restric", "objetivo", "dificil", "real"] },
      { label: "Boas formulações geram relaxações lineares mais apertadas (menor gap de integralidade) e menos nós no B&B", weight: 35, patterns: ["relaxacao", "apertada", "forte", "gap", "integralidade", "menos nos", "arvore"] },
      { label: "Exemplo de modelagem ruim (ex.: Big-M exageradamente grande, MTZ com RL fraca vs DFJ no TSP, restrições redundantes/explosivas)", weight: 35, patterns: ["big-m", "big m", "mtz", "dfj", "tsp", "caixeiro", "froux", "exemplo", "intratavel", "exponencial"] }
    ],
    modelAnswer: "A modelagem é a parte mais difícil porque traduzir um problema real para matemática exige capturar todas as regras sem perder tratabilidade: dois modelos que representam o MESMO conjunto inteiro podem ter tempos de resolução completamente diferentes.\nEscolher boas variáveis, restrições apertadas e uma FO adequada determina quão próxima a relaxação linear fica da envoltória convexa (menor gap de integralidade), o que controla diretamente o tamanho da árvore de B&B.\nExemplos dos slides (Aulas 16–17): (1) escolher um Big-M arbitrariamente gigante enfraquece a relaxação linear e gera erros numéricos, travando o solver; (2) no TSP, a formulação MTZ tem RL muito mais fraca que a DFJ, fazendo o B&B explorar drasticamente mais nós."
  },
  {
    id: 77, module: "MISC", type: "open", critical: false, slides: ["aula18a.pdf", "aula21.pdf"],
    title: "Reflexão Final",
    prompt: "Qual foi o tópico mais desafiador da disciplina para você e por quê? Como você relacionaria os conceitos aprendidos com problemas reais de sua área de interesse? Que ferramentas (solvers, linguagens, bibliotecas) você pretende usar em projetos futuros e por quê?",
    hint1: "Questão pessoal de reflexão! Organize em 3 parágrafos curtos: (1) seu tópico mais difícil + por quê, (2) aplicação em Computação/sua área (ex: alocação de registradores, redes, ML, logística, nuvem), (3) ferramentas dos laboratórios (Python, PuLP, Python-MIP, CBC, HiGHS, Gurobi/CPLEX).",
    hint2: "Palavras-chave: tópico desafiador, aplicação em Computação/área real, ferramentas (Python, PuLP, Python-MIP, SciPy, HiGHS, CBC, Gurobi, CPLEX).",
    rubric: [
      { label: "Identifica um tópico desafiador da disciplina e justifica o motivo", weight: 33, patterns: ["desafiador", "dificil", "simplex", "dual", "kkt", "lagrang", "gomory", "branch", "modelagem", "porque", "pois"] },
      { label: "Relaciona com problemas reais da área (Computação, ML, redes, logística, compiladores, nuvem, finanças)", weight: 33, patterns: ["real", "computacao", "logistica", "rede", "machine learning", "alocacao", "nuvem", "rota", "compilador", "empresa", "projeto", "sistema"] },
      { label: "Cita ferramentas/solvers concretos (Python, PuLP, Python-MIP, SciPy, CBC, HiGHS, Gurobi ou CPLEX) e justifica", weight: 34, patterns: ["python", "pulp", "python-mip", "mip", "scipy", "cbc", "highs", "gurobi", "cplex", "solver"] }
    ],
    modelAnswer: "Resposta pessoal! Exemplo bem estruturado baseado nos laboratórios do curso:\n1) Tópico desafiador: Relaxação Lagrangiana e Cortes de Gomory, por exigirem conectar álgebra (tableau/subgradiente) com intuição geométrica.\n2) Aplicação na Computação: otimização de alocação de recursos em nuvem, roteamento em redes, alocação de registradores em compiladores (coloração de grafos) e seleção de features/SVM em Machine Learning.\n3) Ferramentas: Python com PuLP para prototipagem rápida de PL/PLI, Python-MIP quando precisar de callbacks de Branch-and-Cut (cortes/lazy constraints), e solvers como HiGHS/CBC (open-source) ou Gurobi/CPLEX (comerciais de alta performance)."
  }
];
