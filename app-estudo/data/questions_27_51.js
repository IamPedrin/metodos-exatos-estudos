// Questões 27 a 51 — Módulo 3 (Parte 2: Dualidade, Sensibilidade, Dual/Primal-Dual) + Módulo 4 (PLI, B&B, Cortes, B&C)
window.QUESTIONS_PART_2 = [
  {
    id: 27, module: "M3", type: "open", critical: false, slides: ["aula14.pdf"],
    title: "Construção do Dual",
    prompt: "Qual é a ideia intuitiva por trás da construção do problema dual? Por que o dual fornece um limitante para o valor ótimo do primal? O que significa dizer que o dual é uma 'visão por outro ângulo' do mesmo problema?",
    hint1: "Pense em combinar linearmente as restrições do primal com pesos y ≥ 0 para obter um 'piso' (ou 'teto') gratuito para cᵀx — e na interpretação econômica (produção vs precificação de recursos).",
    hint2: "Palavras-chave: combinação linear das restrições, limitante (inferior/superior), otimizar o melhor limitante, interpretação econômica (preços dos recursos vs quantidades), involução.",
    rubric: [
      { label: "Ideia intuitiva: fazer combinações lineares das restrições do primal com multiplicadores y para limitar a FO", weight: 35, patterns: ["combinacao linear", "multiplicador", "pesos", "restricoes"] },
      { label: "Por que fornece limitante: qualquer combinação válida produz um limite (inferior p/ min, superior p/ max), e o dual busca o mais apertado", weight: 35, patterns: ["limitante", "limite", "inferior", "superior", "cota", "melhor", "apertado"] },
      { label: "'Outro ângulo': enquanto o primal decide quantidades/atividades, o dual precifica os recursos (e o dual do dual é o primal)", weight: 30, patterns: ["econom", "preco", "recurso", "sombra", "angulo", "perspectiva", "simetr", "involucao"] }
    ],
    modelAnswer: "A ideia intuitiva do dual é buscar o melhor limitante possível para a função objetivo do primal fazendo combinações lineares válidas das restrições do primal usando multiplicadores y. Por exemplo, num primal de minimização (min cᵀx, Ax ≥ b, x ≥ 0), se y ≥ 0 e yᵀA ≤ cᵀ, então automaticamente bᵀy ≤ yᵀAx ≤ cᵀx para todo x factível — ou seja, bᵀy é um limitante inferior gratuito, e o dual maximiza esse limitante.\nDizer que é uma 'visão por outro ângulo' significa que primal e dual descrevem a mesma realidade econômica: se o primal escolhe quanto produzir para maximizar lucro, o dual determina o menor preço justo (preço-sombra) para os recursos que valha pelo menos o lucro dos produtos (além disso, o dual do dual é o próprio primal)."
  },
  {
    id: 28, module: "M3", type: "vf", critical: true, slides: ["aula14.pdf"],
    title: "Dualidade Fraca e Forte",
    prompt: "Assinale V ou F:",
    items: [
      { key: "a", text: "O teorema da dualidade fraca afirma que o valor do dual é sempre menor ou igual ao valor do primal (para maximização no primal).", answer: false, explanation: "FALSO! PEGADINHA CLÁSSICA: quando o PRIMAL é de MAXIMIZAÇÃO, o dual é de MINIMIZAÇÃO, logo Primal ≤ Dual (ou seja, o valor do dual é MAIOR OU IGUAL ao do primal!)." },
      { key: "b", text: "O teorema da dualidade forte garante que, se ambos os problemas têm solução ótima, os valores ótimos coincidem.", answer: true, explanation: "Verdadeiro (Aula 14): em PL, havendo ótimo finito, min cᵀx = max bᵀy (gap de dualidade = 0)." },
      { key: "c", text: "Se o primal é ilimitado, o dual é inviável.", answer: true, explanation: "Verdadeiro: corolário direto da dualidade fraca — se existisse solução dual factível, ela limitaria o primal." },
      { key: "d", text: "Se o primal é inviável, o dual é sempre ilimitado.", answer: false, explanation: "FALSO! PEGADINHA CLÁSSICA: se o primal é inviável, o dual pode ser ilimitado OU TAMBÉM INVIÁVEL!" },
      { key: "e", text: "O dual do dual é o primal.", answer: true, explanation: "Verdadeiro: Teorema da Involução (Aula 14, slide 6)." }
    ]
  },
  {
    id: 29, module: "M3", type: "open", critical: true, slides: ["aula14.pdf"],
    title: "Folgas Complementares",
    prompt: "Explique o teorema das folgas complementares. O que ele diz sobre a relação entre as variáveis de decisão do primal e as restrições do dual (e vice-versa)? Por que isso é útil na prática?",
    hint1: "Escreva a lógica 'se sobrou folga → variável correspondente = 0' nos dois sentidos (primal↔dual) e cite utilidades práticas (verificar otimalidade sem re-resolver, recuperar solução dual, interpretação econômica).",
    hint2: "Palavras-chave: produto igual a zero, yᵢ(aᵢᵀx − bᵢ) = 0 e (cⱼ − yᵀAⱼ)xⱼ = 0, recurso com folga tem preço-sombra zero, xⱼ > 0 implica restrição dual ativa, certificado de otimalidade.",
    rubric: [
      { label: "Enuncia o princípio: o produto de cada variável pela folga da restrição correspondente no outro problema é zero", weight: 30, patterns: ["produto", "igual a zero", "= 0", "folga", "complementar"] },
      { label: "Primal → Dual: se uma restrição primal tem folga, sua variável dual é 0 (e se yᵢ* > 0, restrição primal é ativa)", weight: 25, patterns: ["recurso", "preco-sombra", "preco sombra", "ativa", "apertada", "y_i", "dual e zero", "dual = 0"] },
      { label: "Dual → Primal: se xⱼ* > 0, a restrição dual j é ativa (e se a restrição dual tem folga, xⱼ* = 0)", weight: 20, patterns: ["x_j", "variavel primal", "restricao dual", "vice-versa", "vice versa"] },
      { label: "Utilidade prática: testar/certificar otimalidade, obter solução dual a partir da primal (ou vice-versa), gestão de recursos", weight: 25, patterns: ["verificar", "certific", "recuperar", "obter", "otimalidade", "econom", "primal-dual", "gargalo"] }
    ],
    modelAnswer: "O Teorema das Folgas Complementares (Aula 14) estabelece que x* e y* factíveis são ótimos se, e somente se: yᵢ*·(aᵢᵀx* − bᵢ) = 0 (∀i) e (cⱼ − y*ᵀAⱼ)·xⱼ* = 0 (∀j).\nEm palavras:\n• Se uma restrição primal tem folga (recurso sobrando), sua variável dual (preço-sombra) é obrigatoriamente ZERO. Inversamente, se yᵢ* > 0, o recurso está totalmente utilizado (restrição ativa/gargalo).\n• Se uma variável primal xⱼ* > 0, a j-ésima restrição do dual deve ser satisfeita com igualdade (ativa); se a restrição dual tem folga, xⱼ* = 0.\nUtilidade prática: permite certificar otimalidade rapidamente, calcular a solução dual diretamente a partir da primal (resolvendo um sistema linear menor), identificar recursos gargalo e embasar o algoritmo Primal-Dual."
  },
  {
    id: 30, module: "M3", type: "open", critical: true, slides: ["aula14.pdf", "aula15.pdf"],
    title: "Interpretação das Variáveis Duais",
    prompt: "O que representam economicamente as variáveis duais (multiplicadores) de um PL? O que são shadow prices e como eles ajudam na tomada de decisão? Dê um exemplo conceitual de como um gestor usaria essa informação.",
    hint1: "Defina shadow price (∂z*/∂bᵢ = valor marginal de +1 unidade do recurso, dentro do intervalo de viabilidade) e dê um exemplo concreto de decisão (comprar hora extra ou matéria-prima se custar menos que o shadow price).",
    hint2: "Palavras-chave: preço-sombra / shadow price, variação marginal da FO por unidade de recurso, ∂z*/∂bᵢ, intervalo de viabilidade, decisão de contratar/comprar recurso extra.",
    rubric: [
      { label: "Define shadow price como o valor marginal / taxa de variação de z* por unidade adicional do recurso bᵢ", weight: 35, patterns: ["marginal", "variacao", "unidade", "recurso", "rhs", "preco-sombra", "preco sombra", "shadow"] },
      { label: "Ressalta validade dentro do intervalo de viabilidade (e que recurso com folga tem shadow price 0)", weight: 25, patterns: ["intervalo", "viabilidade", "folga", "zero", "escasso", "gargalo"] },
      { label: "Exemplo gerencial claro: comparar preço de mercado do recurso extra com o shadow price para decidir compra/expansão", weight: 40, patterns: ["gestor", "pagar", "comprar", "contratar", "hora extra", "maquina", "fabrica", "lucro", "custo", "vale a pena", "decisao"] }
    ],
    modelAnswer: "Economicamente, as variáveis duais yᵢ* são os SHADOW PRICES (preços-sombra) dos recursos: indicam quanto o valor ótimo da FO (z*) varia ao aumentar em 1 unidade a disponibilidade bᵢ do recurso i (∂z*/∂bᵢ = yᵢ*), válido dentro do intervalo de viabilidade (se o recurso tem folga, seu shadow price é 0).\nComo ajuda um gestor (exemplo): se o shadow price de horas de máquina é R$ 50/hora e um turno extra custa R$ 35/hora, vale a pena contratar horas extras (ganho líquido de R$ 15/hora, respeitando o intervalo de viabilidade). Se o shadow price de outro insumo for R$ 0, o gestor sabe que há sobra e não deve gastar comprando mais."
  },
  {
    id: 31, module: "M3", type: "open", critical: true, slides: ["aula15.pdf"],
    title: "Análise de Sensibilidade",
    prompt: "O que é análise de sensibilidade em PL? Quais tipos de variações ela investiga? Por que é importante para aplicações práticas saber os intervalos de otimalidade e de viabilidade?",
    hint1: "Defina estudo pós-otimalidade (sem re-resolver do zero), cite as 2 variações principais (coeficientes da FO cⱼ → intervalo de otimalidade; RHS bᵢ → intervalo de viabilidade) e explique a utilidade prática diante de incertezas de mercado.",
    hint2: "Palavras-chave: pós-otimalidade, variação em cⱼ (intervalo de otimalidade), variação em bᵢ / RHS (intervalo de viabilidade), robustez, preços/recursos oscilam, sem re-resolver do zero.",
    rubric: [
      { label: "Define análise de sensibilidade como estudo de como mudanças nos parâmetros afetam a solução ótima sem re-resolver do zero", weight: 25, patterns: ["parametro", "mudanca", "alterac", "pos-otimalidade", "re-resolver", "reotimiz", "base otima"] },
      { label: "Investiga variações nos coeficientes da FO (cⱼ) → Intervalo de Otimalidade (base continua ótima)", weight: 25, patterns: ["funcao objetivo", "coeficiente", "c_j", "intervalo de otimalidade", "otimalidade"] },
      { label: "Investiga variações no RHS (bᵢ) → Intervalo de Viabilidade (base continua factível e shadow prices valem)", weight: 25, patterns: ["rhs", "lado direito", "b_i", "recurso", "intervalo de viabilidade", "viabilidade", "factibilidade"] },
      { label: "Importância prática: dados reais têm incerteza (preços, estoques); saber as margens de segurança dá robustez à decisão", weight: 25, patterns: ["incerteza", "robustez", "mercado", "margem", "pratic", "planejamento", "flutuac", "risco"] }
    ],
    modelAnswer: "Análise de sensibilidade é o estudo pós-otimalidade que avalia como alterações nos parâmetros do modelo afetam a solução ótima, usando a base ótima final do Simplex sem precisar resolver o PL do zero.\nPrincipais variações investigadas (Aula 15):\n1) Coeficientes da FO (cⱼ): define o INTERVALO DE OTIMALIDADE — faixa em que a base (e solução) ótima permanece a mesma.\n2) Lado direito / recursos (bᵢ): define o INTERVALO DE VIABILIDADE — faixa em que a mesma base permanece factível e os shadow prices continuam válidos.\nImportância prática: no mundo real, preços, custos e estoques oscilam constantemente; conhecer esses intervalos mostra quão robusta é a decisão e até onde os dados podem variar antes que o plano ótimo precise ser refeito."
  },
  {
    id: 32, module: "M3", type: "mc", critical: true, slides: ["aula14.pdf"],
    title: "Simplex Dual",
    prompt: "O método Simplex dual é mais adequado quando:",
    options: [
      { key: "a", text: "A solução inicial é factível e ótima." },
      { key: "b", text: "A solução inicial é ótima (custos reduzidos satisfazem o critério) mas infactível." },
      { key: "c", text: "O problema é ilimitado." },
      { key: "d", text: "O problema não tem restrições." },
      { key: "e", text: "Todas as variáveis são inteiras." }
    ],
    answer: ["b"],
    explanation: "Correta: (b) (Aula 14): o Dual Simplex mantém factibilidade dual (custos reduzidos satisfazendo otimalidade, c̄ⱼ ≥ 0) e trabalha para restaurar a factibilidade primal (eliminando b̄ᵢ < 0). Por isso é indispensável ao adicionar cortes/ramificações no B&B!"
  },
  {
    id: 33, module: "M3", type: "open", critical: false, slides: ["aula14.pdf"],
    title: "Primal-Dual",
    prompt: "O que é o método primal-dual simplex? Como ele combina ideias dos dois problemas? Em que situações ele é vantajoso em relação ao Simplex primal puro?",
    hint1: "Lembre dos slides 17–20 da Aula 14 (Dantzig-Ford-Fulkerson): parte de y dual-factível, usa folgas complementares para montar o conjunto ativo J, resolve o Subproblema Primal Restrito (RSP) e atualiza y até zerar w*.",
    hint2: "Palavras-chave: factibilidade dual inicial, folgas complementares, subproblema primal restrito (RSP), atualização de y, fluxo em redes / matching / problemas combinatórios.",
    rubric: [
      { label: "Mantém uma solução dual factível e busca factibilidade primal satisfazendo folgas complementares", weight: 35, patterns: ["dual factivel", "dual-factivel", "folga complementar", "folgas complementares", "factibilidade primal"] },
      { label: "Resolve um Subproblema Primal Restrito (RSP) sobre o conjunto ativo J e atualiza y se w* > 0", weight: 35, patterns: ["subproblema", "restrito", "rsp", "conjunto ativo", "atualiz", "combin"] },
      { label: "Vantajoso quando há solução dual inicial fácil (ex: y=0) e em problemas combinatórios/redes (fluxo, matching, transporte)", weight: 30, patterns: ["rede", "fluxo", "matching", "combinator", "estrutura", "transporte", "dual inicial"] }
    ],
    modelAnswer: "O método Primal-Dual (Dantzig, Ford e Fulkerson, 1956 — Aula 14) parte de uma solução dual factível y e usa as condições de folgas complementares para definir o conjunto ativo J = {j : cⱼ − yᵀAⱼ = 0}. Em seguida, resolve um Subproblema Primal Restrito (RSP) usando apenas variáveis em J para minimizar violações (Σwᵢ). Se w* = 0, alcançou factibilidade primal + dual + folgas complementares ⇒ ótimo! Se w* > 0, usa a solução dual do RSP para atualizar y e liberar novas variáveis em J.\nVantagens sobre o Simplex primal: evita a Fase 1 quando uma solução dual inicial é trivial (ex.: y = 0 quando c ≥ 0) e explora estruturas combinatórias especiais, sendo base de algoritmos clássicos para fluxo em redes, transporte e matching."
  },
  {
    id: 34, module: "M3", type: "open", critical: true, slides: ["aula8.pdf", "aula14.pdf"],
    title: "Dualidade e KKT",
    prompt: "Qual é a conexão conceitual entre a dualidade em Programação Linear e os multiplicadores de Lagrange / condições KKT da otimização contínua? Em que sentido a dualidade em PL é um caso particular da teoria de Lagrange?",
    hint1: "Mostre o encaixe peça por peça: PL é convexo linear → KKT é necessário e suficiente; multiplicadores μ/λ = variáveis duais y; estacionaridade = factibilidade dual; folga complementar KKT = folgas complementares em PL.",
    hint2: "Palavras-chave: PL é convexo, KKT necessário e suficiente, multiplicadores = variáveis duais (preços-sombra), estacionaridade ↔ factibilidade dual, folga complementar idêntica, Lagrangiano gera o dual.",
    rubric: [
      { label: "PL é um problema convexo com restrições lineares ⇒ KKT é condição necessária e suficiente para ótimo global", weight: 25, patterns: ["convexo", "necessaria e suficiente", "global", "linear"] },
      { label: "As variáveis duais yᵢ do PL são exatamente os multiplicadores de Lagrange/KKT (preços-sombra)", weight: 30, patterns: ["variaveis duais", "multiplicadores", "iguais", "correspondem", "preco-sombra", "preco sombra"] },
      { label: "Estacionaridade do Lagrangiano + sinal dos multiplicadores equivalem à factibilidade dual (e folga complementar KKT = folgas complementares em PL)", weight: 25, patterns: ["estacionariedade", "folga complementar", "factibilidade dual", "lagrangiano"] },
      { label: "Formular o problema dual lagrangiano de um PL produz exatamente o PL Dual (com gap zero)", weight: 20, patterns: ["caso particular", "dual lagrangiano", "gap zero", "mesmo dual", "generaliza"] }
    ],
    modelAnswer: "Como um PL tem função objetivo e restrições lineares (logo convexas), as condições KKT são necessárias e suficientes para o ótimo global. Ao aplicar Lagrange/KKT a um PL:\n1) Os multiplicadores de Lagrange/KKT são exatamente as variáveis duais yᵢ (preços-sombra).\n2) A estacionaridade do Lagrangiano (∇_x L = 0) junto com a não-negatividade dos multiplicadores produz exatamente a factibilidade dual.\n3) A folga complementar de KKT (μᵢgᵢ = 0) é idêntica ao Teorema das Folgas Complementares da PL.\n4) Maximizar o mínimo do Lagrangiano gera exatamente o problema Dual da PL (com gap zero). Assim, a dualidade em PL é o caso particular linear da teoria geral de Lagrange/KKT."
  },
  {
    id: 35, module: "M4", type: "open", critical: false, slides: ["aula16.pdf"],
    title: "Por que Programação Inteira?",
    prompt: "Por que muitos problemas reais exigem variáveis inteiras ou binárias? Dê dois exemplos de situações em que variáveis contínuas não fazem sentido. Por que não basta arredondar a solução de um PL contínuo?",
    hint1: "Cite indivisibilidade + decisões sim/não, dê 2 exemplos concretos (aviões, fábricas, rotas, turnos) e cite as 3 armadilhas do arredondamento (Aula 16).",
    hint2: "Palavras-chave: indivisível, decisões sim/não (binárias), exemplos (fábricas, aviões, alocação), arredondamento gera infactibilidade ou subotimalidade (sem garantia).",
    rubric: [
      { label: "Muitas decisões reais são indivisíveis (contagens inteiras) ou lógicas de sim/não (binárias)", weight: 30, patterns: ["indivis", "discret", "sim/nao", "sim ou nao", "binari", "inteir"] },
      { label: "Dá dois exemplos reais (ex: comprar aviões/veículos, abrir fábricas, escolher itens/rotas/turnos)", weight: 35, patterns: ["aviao", "avioes", "fabrica", "caminhao", "veiculo", "funcionario", "maquina", "rota", "projeto", "mochila", "turno"] },
      { label: "Arredondar PL contínuo pode gerar solução infactível, subótima (longe do ótimo) e sem garantia de qualidade", weight: 35, patterns: ["infactivel", "inviavel", "subotim", "garantia", "violar", "longe do otimo"] }
    ],
    modelAnswer: "Muitos problemas reais envolvem itens indivisíveis ou escolhas lógicas de sim/não que não admitem frações.\nDois exemplos (Aula 16): (1) comprar 2,7 aviões ou alocar 3,4 funcionários; (2) decidir se abre ou não uma fábrica (0 ou 1) ou se um veículo percorre uma aresta de rota.\nNão basta arredondar a solução do PL contínuo porque o arredondamento pode: (1) violar restrições tornando a solução infactível, (2) produzir uma solução viável porém subótima (muito pior que o ótimo inteiro), e (3) não oferecer nenhuma garantia teórica sobre a distância até o ótimo."
  },
  {
    id: 36, module: "M4", type: "vf", critical: true, slides: ["aula16.pdf"],
    title: "Modelagem com Variáveis Binárias",
    prompt: "Assinale V ou F sobre modelagem com variáveis binárias:",
    items: [
      { key: "a", text: "Variáveis binárias podem modelar custos fixos (custo incorrido apenas se a variável de decisão for positiva).", answer: true, explanation: "Verdadeiro (Aula 16): Custo = cx + Fy com restrição de ativação x ≤ My." },
      { key: "b", text: "A restrição 'ao menos k de n' pode ser modelada com uma soma de binárias maior ou igual a k.", answer: true, explanation: "Verdadeiro (Aula 16): aᵢᵀx ≤ bᵢ + M(1 − yᵢ) e Σyᵢ ≥ k." },
      { key: "c", text: "Disjunção lógica (ou) pode ser modelada com variáveis binárias e uma restrição do tipo 'pelo menos uma'.", answer: true, explanation: "Verdadeiro (Aula 16): usa-se Big-M em cada restrição e y₁ + y₂ ≥ 1." },
      { key: "d", text: "Restrições 'if-then' não podem ser modeladas em programação inteira.", answer: false, explanation: "FALSO! Restrições condicionais 'se-então' (if-then) PODEM sim ser modeladas em PI usando variáveis binárias e Big-M (Aula 16, slide 7)." },
      { key: "e", text: "Variáveis inteiras permitem modelar decisões de sim/não.", answer: true, explanation: "Verdadeiro (Aula 16): uma variável binária y ∈ {0,1} é um caso especial de variável inteira (0 ≤ y ≤ 1, y ∈ ℤ)." }
    ]
  },
  {
    id: 37, module: "M4", type: "open", critical: true, slides: ["aula16.pdf"],
    title: "Arredondamento",
    prompt: "Explique por que arredondar a solução ótima de uma relaxação linear pode produzir uma solução infactível ou subótima. Dê um exemplo conceitual (sem números) de como o arredondamento pode falhar.",
    hint1: "Explique os dois mecanismos de falha: arredondar para cima estoura capacidade (infactível); arredondar para baixo desperdiça recurso e ignora outro vértice inteiro melhor em outra direção.",
    hint2: "Palavras-chave: arredondar para cima viola restrição (infactível), arredondar para baixo perde eficiência/ignora outra combinação inteira (subótima), exemplo conceitual (mochila / produção de 2 itens).",
    rubric: [
      { label: "Infactibilidade: arredondar para cima pode ultrapassar limites de recursos/restrições ativas", weight: 35, patterns: ["infactivel", "inviavel", "viola", "estour", "ultrapass", "acima", "cima"] },
      { label: "Subotimalidade: arredondar para baixo desperdiça recurso enquanto o ótimo inteiro pode estar em outra combinação/direção", weight: 35, patterns: ["subotim", "baixo", "longe", "outra combinacao", "pior", "desperdic"] },
      { label: "Exemplo conceitual claro (ex.: fábrica ou mochila trocando um item fracionado por outro que cabe inteiro)", weight: 30, patterns: ["exemplo", "mochila", "produto", "fabrica", "maquina", "item", "capacidade", "orcamento"] }
    ],
    modelAnswer: "Na relaxação linear, a solução ótima costuma ficar num vértice sobre restrições apertadas (ativas). Se arredondarmos uma coordenada fracionária PARA CIMA, ultrapassamos a fronteira da restrição ativa — gerando uma solução INFACTÍVEL. Se arredondarmos PARA BAIXO para manter factibilidade, podemos desperdiçar muito recurso e perder o verdadeiro ótimo inteiro, que frequentemente está em outra região/eixo do poliedro (SUBÓTIMA).\nExemplo conceitual: ao encher uma mochila com itens grandes e médios, o PL pode escolher apenas itens grandes preenchendo o restante com 'meio item grande'. Arredondar para cima estoura o peso; arredondar para baixo deixa metade da mochila vazia, quando trocar por vários itens médios inteiros daria um valor muito maior."
  },
  {
    id: 38, module: "M4", type: "open", critical: true, slides: ["aula18.pdf"],
    title: "Relaxação Linear",
    prompt: "O que é a relaxação linear de um problema de programação inteira? Por que ela é importante? Qual a relação entre o valor ótimo da relaxação e o valor ótimo do problema inteiro (para maximização e para minimização)?",
    hint1: "Defina (remover integralidade x ∈ ℤ → x ∈ ℝ), diga por que importa (rápida/polinomial + gera limitantes duais p/ B&B) e acerte as desigualdades para MAX e MIN!",
    hint2: "Palavras-chave: remove restrição de integralidade, conjunto factível maior, resolve em tempo polinomial (Simplex), MAX: z_RL ≥ z_PI (limitante superior), MIN: z_RL ≤ z_PI (limitante inferior).",
    rubric: [
      { label: "Definição: remover as restrições de integralidade (x ∈ ℤ passa a x ∈ ℝ), ampliando o espaço factível", weight: 25, patterns: ["integralidade", "remov", "relax", "continua", "inteira"] },
      { label: "Importância: é resolúvel rapidamente (PL), fornece limitantes duais para poda no B&B e certifica ótimo se já der inteira", weight: 25, patterns: ["rapido", "polinomial", "limitante", "branch", "poda", "gap", "se for inteira"] },
      { label: "Para MAXIMIZAÇÃO: z_RL ≥ z_PI (limitante SUPERIOR)", weight: 25, patterns: ["maximiz", "superior", ">=", "maior ou igual"] },
      { label: "Para MINIMIZAÇÃO: z_RL ≤ z_PI (limitante INFERIOR)", weight: 25, patterns: ["minimiz", "inferior", "<=", "menor ou igual"] }
    ],
    modelAnswer: "A relaxação linear (RL) de um PLI é o PL obtido ao remover as restrições de integralidade (permitindo que variáveis inteiras/binárias assumam valores contínuos). Como o conjunto factível fica maior (F_PI ⊆ F_RL), ela é muito importante pois pode ser resolvida rapidamente (Simplex/PI), fornece limitantes essenciais para podar a árvore de Branch-and-Bound e, caso sua solução já saia inteira, ela é automaticamente ótima para o PLI.\nRelação entre os valores ótimos:\n• Maximização: z_RL* ≥ z_PI* (a RL fornece um LIMITANTE SUPERIOR).\n• Minimização: z_RL* ≤ z_PI* (a RL fornece um LIMITANTE INFERIOR)."
  },
  {
    id: 39, module: "M4", type: "open", critical: false, slides: ["aula18.pdf"],
    title: "Branch-and-Bound",
    prompt: "Explique a ideia fundamental do Branch-and-Bound. O que significa 'dividir para conquistar' nesse contexto? O que é enumeração implícita e por que ela é mais eficiente que a enumeração explícita?",
    hint1: "Branch = dividir espaço em subproblemas (xⱼ ≤ ⌊xⱼ*⌋ e xⱼ ≥ ⌈xⱼ*⌉); Bound = calcular limitantes via RL para podar subárvores inteiras sem testar cada solução (= enumeração implícita).",
    hint2: "Palavras-chave: dividir para conquistar (ramificação), limitantes (relaxação), podar subárvores, enumeração implícita vs explosão 2ⁿ da explícita.",
    rubric: [
      { label: "Dividir para conquistar (Branch): particiona o espaço de busca em subproblemas menores (ramificando variáveis fracionárias)", weight: 35, patterns: ["divid", "particion", "ramific", "subproblema", "branch", "fracionar"] },
      { label: "Limitantes (Bound): resolve relaxações em cada nó para limitar o melhor valor possível daquela subárvore", weight: 30, patterns: ["bound", "limitante", "relaxacao", "limite", "poda"] },
      { label: "Enumeração implícita: descarta (poda) milhões de soluções de uma vez sem avaliá-las individualmente, evitando a explosão exponencial da explícita", weight: 35, patterns: ["implicita", "explicita", "descarta", "poda", "subarvore", "exponencial", "2^n", "testar todas"] }
    ],
    modelAnswer: "O Branch-and-Bound combina duas ideias: 'Branch' (dividir para conquistar) particiona o problema em subproblemas menores disjuntos ao ramificar variáveis fracionárias (xⱼ ≤ ⌊xⱼ*⌋ e xⱼ ≥ ⌈xⱼ*⌉), e 'Bound' usa a relaxação linear para calcular um limitante otimista de cada subárvore.\nEnumeração implícita significa provar que nenhuma solução de uma subárvore pode superar a melhor solução já conhecida (incumbente) e podá-la inteira de uma só vez. É drasticamente mais eficiente que a enumeração explícita porque evita testar individualmente cada uma das 2ⁿ combinações possíveis, mantendo ainda a garantia de ótimo global."
  },
  {
    id: 40, module: "M4", type: "open", critical: false, slides: ["aula18.pdf"],
    title: "Árvore de B&B",
    prompt: "O que é a árvore de Branch-and-Bound? O que representa cada nó? O que é o incumbente e por que ele é importante para a eficiência do algoritmo?",
    hint1: "Descreva a estrutura da árvore (raiz = PLI relaxado, nós = subproblemas com novas restrições de ramificação) e defina o incumbente (melhor solução inteira viável encontrada até agora → alimenta a poda por limite!).",
    hint2: "Palavras-chave: raiz (RL original), nó = subproblema com restrições acumuladas, folhas = nós podados/inteiros, incumbente = melhor solução inteira factível, fortalece poda por limite.",
    rubric: [
      { label: "Árvore de B&B organiza a partição hierárquica do espaço de busca a partir da raiz", weight: 25, patterns: ["arvore", "raiz", "hierarq", "ramific", "espaco"] },
      { label: "Cada nó representa um subproblema (PLI original + restrições de ramificação acumuladas até ali)", weight: 30, patterns: ["no", "subproblema", "restricoes", "relaxacao", "caminho"] },
      { label: "Incumbente é a melhor solução INTEIRA factível encontrada até o momento", weight: 25, patterns: ["incumbente", "melhor solucao", "inteira", "factivel", "viavel"] },
      { label: "Importância: um bom incumbente aperta o limite primal e permite podar muito mais subárvores por limite", weight: 20, patterns: ["poda", "limite", "descartar", "reduz", "eficiencia", "menos nos"] }
    ],
    modelAnswer: "A árvore de Branch-and-Bound é a estrutura hierárquica que representa a divisão progressiva do espaço de soluções. A raiz é o problema original (sua relaxação linear), cada nó interno representa um subproblema com as restrições de ramificação acumuladas do caminho até ele, e as folhas são nós podados ou soluções inteiras.\nO INCUMBENTE é a melhor solução inteira factível encontrada até o momento (inicia em −∞ para max ou +∞ para min). Ele é vital para a eficiência porque serve de referência na poda por limite: quanto melhor (mais apertado) o incumbente, mais subárvores são descartadas rapidamente."
  },
  {
    id: 41, module: "M4", type: "open", critical: true, slides: ["aula18.pdf"],
    title: "Poda",
    prompt: "Descreva os três mecanismos de poda do Branch-and-Bound. Explique quando cada um é aplicado e por que ele permite descartar uma subárvore.",
    hint1: "Memorize o trio de ouro da Aula 18: (1) Infactibilidade, (2) Limite (Bound), (3) Integralidade (Otimalidade). Explique o 'porquê' de cada descarte!",
    hint2: "Palavras-chave: poda por infactibilidade (RL vazia → PI vazia), poda por limite (RL pior/igual ao incumbente), poda por integralidade (RL já inteira → atualiza incumbente, nada melhor nessa subárvore).",
    rubric: [
      { label: "1) Poda por Infactibilidade: RL do nó é inviável ⇒ o subproblema inteiro (subconjunto) também é inviável", weight: 33, patterns: ["infactibil", "inviabil", "inviavel", "infactivel", "vazio"] },
      { label: "2) Poda por Limite (Bound): limitante da RL é pior ou igual ao incumbente ⇒ nenhuma solução da subárvore vence o incumbente", weight: 34, patterns: ["limite", "bound", "pior", "incumbente", "nao melhora", "superar"] },
      { label: "3) Poda por Integralidade (Otimalidade): solução da RL já é inteira ⇒ é ótima para essa subárvore (atualiza incumbente se melhor)", weight: 33, patterns: ["integralidade", "inteira", "otimalidade", "atualiza", "nao precisa ramificar"] }
    ],
    modelAnswer: "Os três mecanismos de poda no B&B (Aula 18) são:\n1) Poda por Infactibilidade: quando a relaxação linear do nó é inviável. Como F_PI ⊆ F_RL = ∅, não existe nenhuma solução inteira naquela subárvore.\n2) Poda por Limite (Bound): quando o valor ótimo da RL do nó é pior ou igual ao incumbente (z_RL ≤ z_inc na max; z_RL ≥ z_inc na min). Como a RL já é otimista, nenhuma solução inteira na subárvore pode superar o incumbente.\n3) Poda por Integralidade (Otimalidade): quando a solução ótima da RL já tem todas as variáveis inteiras. Ela é automaticamente a melhor solução inteira possível daquele subproblema (atualizamos o incumbente se for melhor e não precisamos ramificar mais)."
  },
  {
    id: 42, module: "M4", type: "open", critical: false, slides: ["aula19.pdf"],
    title: "Ramificação",
    prompt: "O que é uma estratégia de ramificação no B&B? Por que a escolha da variável a ramificar influencia o desempenho? O que é a regra da infactibilidade máxima e por que ela é uma heurística razoável?",
    hint1: "Defina (regra para escolher qual variável fracionária dividir), explique o impacto (redução do gap / tamanho da árvore pode mudar ordens de grandeza) e explique a regra da infactibilidade máxima (mais próxima de 0.5).",
    hint2: "Palavras-chave: escolher variável fracionária, tamanho da árvore, aperto dos limitantes, infactibilidade máxima / mais fracionária (próxima de 0,5), mais indecisa, barata.",
    rubric: [
      { label: "Estratégia de ramificação decide QUAL variável fracionária será dividida (xⱼ ≤ ⌊xⱼ*⌋ / ≥ ⌈xⱼ*⌉)", weight: 30, patterns: ["qual variavel", "escolh", "fracionaria", "dividir", "ramificar"] },
      { label: "Impacto: uma boa escolha melhora os limitantes nos filhos rapidamente e reduz drasticamente o tamanho da árvore", weight: 35, patterns: ["tamanho da arvore", "nos", "poda", "gap", "limitante", "desempenho", "rapido"] },
      { label: "Infactibilidade máxima (mais fracionária): escolhe a variável mais próxima de 0,5 ('mais indecisa'), heurística barata que tende a forçar maior mudança nos filhos", weight: 35, patterns: ["0.5", "0,5", "meio", "mais fracionaria", "indecisa", "barata", "simples", "distancia"] }
    ],
    modelAnswer: "Uma estratégia de ramificação define qual variável fracionária da RL será escolhida para gerar os dois nós filhos (xⱼ ≤ ⌊xⱼ*⌋ e xⱼ ≥ ⌈xⱼ*⌉). Essa escolha impacta enormemente o desempenho porque ramificar variáveis 'chave' aperta rapidamente os limitantes duais nos filhos, disparando podas cedo e evitando a explosão da árvore.\nA regra da infactibilidade máxima (ou mais fracionária) escolhe a variável cuja parte fracionária é mais próxima de 0,5. É razoável porque é muito barata computacionalmente e ataca a variável 'mais indecisa' entre o piso e o teto, tendendo a provocar maior degradação da RL (aperto do limitante) em ambos os ramos."
  },
  {
    id: 43, module: "M4", type: "mc", critical: false, slides: ["aula19.pdf"],
    title: "Busca",
    prompt: "Qual estratégia de busca em B&B tende a usar menos memória, mas pode explorar mais nós?",
    options: [
      { key: "a", text: "Best-first" },
      { key: "b", text: "Largura (BFS)" },
      { key: "c", text: "Profundidade (DFS)" },
      { key: "d", text: "Aleatória" },
      { key: "e", text: "Nenhuma das anteriores" }
    ],
    answer: ["c"],
    explanation: "Correta: (c) Profundidade (DFS) (Aula 19): usa pilha com memória O(d) (apenas o caminho atual), encontra a 1ª solução inteira rápido, mas pode perder tempo explorando subárvores ruins antes de achar bons limitantes."
  },
  {
    id: 44, module: "M4", type: "open", critical: true, slides: ["aula19.pdf"],
    title: "Impacto das Estratégias",
    prompt: "Compare as estratégias de busca DFS, BFS e best-first em B&B quanto a: (i) uso de memória, (ii) tempo para encontrar a primeira solução, (iii) qualidade do incumbente ao longo da busca e (iv) garantia de encontrar o ótimo. Em que situações cada uma é preferível?",
    hint1: "Percorra os 4 critérios da tabela da Aula 19 (DFS vs BFS vs Best-First) — atenção ao (iv): TODAS garantem o ótimo se forem até o fim! Feche citando quando preferir cada uma (e o híbrido dos solvers).",
    hint2: "Palavras-chave: DFS O(d) memória + 1ª solução rápida; BFS O(bᵈ) memória; Best-First menos nós/prova ótimo rápido + mais memória; todas garantem ótimo; híbrido em solvers.",
    rubric: [
      { label: "(i) Memória: DFS baixa O(d) < Best-First alta/variável < BFS exponencial O(bᵈ)", weight: 25, patterns: ["memoria", "o(d)", "exponencial", "dfs", "bfs", "menor"] },
      { label: "(ii)/(iii) 1ª solução e incumbente: DFS mergulha e acha incumbente cedo (nem sempre bom); Best-First demora para 1ª solução mas foca nós promissores", weight: 25, patterns: ["primeira solucao", "incumbente", "rapido", "mergulha", "demora", "promissor"] },
      { label: "(iv) Garantia de ótimo: TODAS garantem ótimo global se rodarem até o fim (Best-First fecha o gap/prova ótimo mais rápido)", weight: 25, patterns: ["todas garantem", "garantia", "otimo", "prova", "menos nos", "gap"] },
      { label: "Preferência: DFS (pouca RAM / precisar solução viável rápido), Best-First (provar otimalidade com memória disponível), Híbrido nos solvers", weight: 25, patterns: ["preferivel", "pouca memoria", "hibrid", "provar", "solver", "quando"] }
    ],
    modelAnswer: "(i) Uso de memória: DFS usa muito pouca memória — O(d) (pilha); Best-First usa memória alta/variável (fila de prioridade); BFS usa memória exponencial O(bᵈ) (fila).\n(ii) Tempo até 1ª solução: DFS é a mais rápida (mergulha até folhas inteiras); BFS é intermediária; Best-First tende a demorar mais (fica no topo da árvore).\n(iii) Qualidade do incumbente: DFS encontra um incumbente cedo (às vezes fraco); Best-First prioriza os nós de melhor limitante, gerando incumbentes melhores quando atinge folhas e minimizando o número total de nós.\n(iv) Garantia de ótimo: TODAS as três garantem encontrar o ótimo global se executadas até o fim, mas Best-First prova otimalidade mais rápido.\nQuando preferir: DFS quando memória é limitada ou precisa-se de solução viável rápida; Best-First para provar otimalidade com memória disponível; BFS raramente é usada em B&B; na prática, solvers usam estratégia HÍBRIDA (mergulho DFS para achar incumbente + Best-First para fechar o gap)."
  },
  {
    id: 45, module: "M4", type: "open", critical: false, slides: ["aula20.pdf"],
    title: "Planos de Corte",
    prompt: "O que é um plano de corte (cutting plane)? Qual o objetivo de se adicionar cortes a um problema de programação inteira? Por que se diz que os cortes 'fortalecem' a relaxação linear?",
    hint1: "Cite as 2 propriedades obrigatórias (Validade: não corta nenhum ponto inteiro; Eficácia: corta a RL fracionária atual) e conecte com a envoltória convexa conv(S) e a redução do gap de integralidade.",
    hint2: "Palavras-chave: desigualdade linear válida, não elimina soluções inteiras, viola/corta a solução fracionária da RL, aproxima da envoltória convexa, reduz gap de integralidade.",
    rubric: [
      { label: "Definição: desigualdade linear válida (satisfeita por TODAS as soluções inteiras) que é violada pela solução atual da RL", weight: 40, patterns: ["desigualdade", "valida", "inteiras", "nao corta", "viola", "fracionaria"] },
      { label: "Objetivo: eliminar regiões fracionárias do poliedro da RL para melhorar o limitante dual e reduzir ramificações", weight: 30, patterns: ["eliminar", "cortar", "limitante", "arvore", "ramific", "otimo inteiro"] },
      { label: "Por que 'fortalecem': encolhem o poliedro da RL aproximando-o da envoltória convexa conv(S) e diminuindo o gap de integralidade", weight: 30, patterns: ["envoltoria convexa", "conv", "gap", "aperta", "menor", "aproxima", "fortalece"] }
    ],
    modelAnswer: "Um plano de corte é uma desigualdade linear αᵀx ≤ β que satisfaz duas propriedades (Aula 20): (1) Validade — é respeitada por TODAS as soluções inteiras factíveis do PLI; (2) Eficácia — é violada pela solução fracionária atual da relaxação linear.\nSeu objetivo é cortar partes fracionárias do poliedro da RL sem perder nenhuma solução inteira. Diz-se que os cortes 'fortalecem' a relaxação porque encolhem o poliedro contínuo aproximando-o da envoltória convexa dos pontos inteiros conv(S), o que diminui o gap de integralidade, gera limitantes mais apertados e reduz drasticamente a árvore de B&B."
  },
  {
    id: 46, module: "M4", type: "open", critical: true, slides: ["aula20.pdf"],
    title: "Cortes de Gomory",
    prompt: "Explique a ideia geométrica dos cortes de Gomory fracionários. Como eles 'fatiam' o poliedro da relaxação linear sem cortar soluções inteiras viáveis? De onde o corte é derivado no Simplex?",
    hint1: "Ideia geométrica (fatia o vértice fracionário mantendo todos os pontos inteiros de um lado), derivação algébrica (de uma linha do tableau ótimo do Simplex cuja variável básica inteira tem RHS fracionário, separando piso + parte fracionária → Σf_ij x_j ≥ f_i).",
    hint2: "Palavras-chave: fatia vértice fracionário, pontos inteiros permanecem válidos, linha do tableau ótimo do Simplex, básica inteira com RHS fracionário, parte fracionária (piso/floor), Dual Simplex.",
    rubric: [
      { label: "Geometria: introduz um hiperplano que 'fatia' o vértice fracionário da RL mantendo todas as soluções inteiras intactas", weight: 35, patterns: ["fatia", "vertice", "hiperplano", "fracionario", "nao corta", "intact", "inteir"] },
      { label: "Origem no Simplex: derivado de uma linha do tableau ótimo cuja variável básica (inteira) possui valor RHS fracionário", weight: 35, patterns: ["linha", "tableau", "simplex", "basica", "rhs", "fracionario"] },
      { label: "Mecânica: separa coeficientes em parte inteira (piso) e fracionária (f_ij), gerando Σf_ij x_j ≥ f_i (reotimizado via Dual Simplex)", weight: 30, patterns: ["parte inteira", "parte fracionaria", "piso", "floor", "f_i", "dual simplex", "reotimiz"] }
    ],
    modelAnswer: "Geometricamente, um corte de Gomory adiciona um hiperplano que 'fatia' (remove) o vértice ótimo fracionário atual do poliedro da RL, deixando todos os pontos da malha inteira factível do lado válido da desigualdade.\nNo Simplex (Aula 20), o corte é derivado diretamente de qualquer linha do tableau ótimo onde uma variável básica inteira x_Bi assume valor fracionário b̄ᵢ. Decompõe-se cada coeficiente em piso + parte fracionária (ā_ij = ⌊ā_ij⌋ + f_ij e b̄ᵢ = ⌊b̄ᵢ⌋ + fᵢ). Como qualquer solução inteira obriga o lado inteiro da equação a ser inteiro e f_ij ≥ 0, deduz-se a desigualdade válida Σ_{j∈N} f_ij·xⱼ ≥ fᵢ — claramente violada pela solução atual (onde xⱼ = 0), sendo reotimizada via Dual Simplex."
  },
  {
    id: 47, module: "M4", type: "open", critical: true, slides: ["aula21.pdf"],
    title: "Branch-and-Cut",
    prompt: "O que é o método Branch-and-Cut? Como ele integra Branch-and-Bound e planos de corte? Quais as vantagens dessa integração em relação a usar cada técnica isoladamente?",
    hint1: "Lema da Aula 21: 'Branch quando necessário, cut quando possível'. Explique como combina os dois (cortes na raiz e nós selecionados → B&B) e por que vence cada um isolado (B&B puro explode; cortes puros convergem devagar/instáveis).",
    hint2: "Palavras-chave: integração B&B + planos de corte, cortes no nó raiz (e nós da árvore), B&B puro explode em RL fraca, cortes puros têm instabilidade numérica / convergência lenta, estado da arte.",
    rubric: [
      { label: "Definição e integração: aplica planos de corte dentro dos nós do B&B (especialmente na raiz) para apertar a RL antes de ramificar", weight: 40, patterns: ["integra", "combina", "raiz", "no", "branch-and-bound", "planos de corte", "cortes", "ramificar"] },
      { label: "Vantagem sobre B&B puro: fortalece a RL e evita explosão exponencial de nós quando a relaxação é fraca", weight: 30, patterns: ["b&b puro", "explosao", "menos nos", "arvore menor", "relaxacao fraca", "poda"] },
      { label: "Vantagem sobre planos de corte puros: evita convergência lenta, cortes fracos e instabilidade numérica ao recorrer à ramificação", weight: 30, patterns: ["cortes puros", "lenta", "instabilidade", "numerica", "converg", "cortes fracos"] }
    ],
    modelAnswer: "Branch-and-Cut (Aula 21) é o método estado da arte em programação inteira que integra Planos de Corte dentro do algoritmo Branch-and-Bound ('Branch quando necessário, cut quando possível'). Em cada nó (especialmente no nó raiz), geram-se cortes válidos (Gomory, Clique, MIR, SECs etc.) para apertar o limitante da RL antes de decidir pela ramificação.\nVantagens sobre cada técnica isolada:\n• Vs. B&B puro: B&B isolado sofre explosão combinatória quando a RL é fraca; os cortes encolhem drasticamente a árvore.\n• Vs. Planos de Corte puros: usar só cortes gera muitos cortes fracos, convergência lenta e instabilidade numérica; ramificar quebra esses gargalos com segurança."
  },
  {
    id: 48, module: "M4", type: "open", critical: true, slides: ["aula21.pdf"],
    title: "Heurísticas Primais",
    prompt: "O que são heurísticas primais no contexto de B&B/B&C? Por que encontrar boas soluções incumbentes rapidamente é importante? Como um bom incumbente ajuda na poda?",
    hint1: "Defina (algoritmos rápidos que buscam soluções inteiras viáveis durante a árvore: arredondamento com reparo, diving, RINS) e conecte diretamente com a poda por limite (sem perder garantia de otimalidade!).",
    hint2: "Palavras-chave: soluções inteiras factíveis rápidas, incumbente, arredondamento/diving/RINS, aperta limite primal, dispara mais podas por limite, não compromete exatidão.",
    rubric: [
      { label: "Definição: rotinas rápidas executadas durante o B&B/B&C para encontrar soluções inteiras factíveis (ex: rounding, diving, RINS)", weight: 35, patterns: ["rapida", "inteira", "factivel", "viavel", "arredondamento", "diving", "rins", "heuristica"] },
      { label: "Importância de achar bons incumbentes cedo: reduz o gap primal-dual logo no início da busca", weight: 30, patterns: ["incumbente", "cedo", "gap", "primal", "rapidamente"] },
      { label: "Como ajuda na poda: um incumbente forte torna a condição de PODA POR LIMITE muito mais fácil de satisfazer, eliminando enormes subárvores", weight: 35, patterns: ["poda", "limite", "bound", "descarta", "subarvore", "menos nos", "exatidao", "otimalidade"] }
    ],
    modelAnswer: "Heurísticas primais (Aula 21) são rotinas rápidas executadas na raiz e durante a árvore de B&B/B&C (como arredondamento com reparo, diving heuristics, RINS e local branching) cujo objetivo é gerar boas soluções inteiras factíveis.\nEncontrar um bom incumbente cedo é crucial porque ele define o limite primal usado na PODA POR LIMITE: quanto melhor o incumbente, mais nós terão sua RL pior que ele e serão podados imediatamente — reduzindo em ordens de magnitude o tamanho da árvore, SEM comprometer a garantia exata de otimalidade."
  },
  {
    id: 49, module: "M4", type: "open", critical: false, slides: ["aula21.pdf"],
    title: "Pré-processamento",
    prompt: "O que é pré-processamento em programação inteira? Dê exemplos conceituais de técnicas de pré-processamento (e.g.: fixação de variáveis, eliminação de restrições redundantes) e explique por que elas podem acelerar a resolução.",
    hint1: "Presolve ocorre ANTES do B&B simplificando o modelo matematicamente sem mudar o ótimo. Cite 3+ técnicas (Aula 21) e explique os 2 ganhos: menor dimensão + RL mais apertada.",
    hint2: "Palavras-chave: presolve, antes do B&B, fixação de variáveis, restrições redundantes, aperto de limites (bound tightening), eliminação por custo reduzido, menor tamanho e RL mais forte.",
    rubric: [
      { label: "Definição: simplificação automática do modelo (presolve) ANTES de iniciar o B&B, preservando o conjunto ótimo", weight: 30, patterns: ["antes", "simplific", "presolve", "reduz", "modelo"] },
      { label: "Cita técnicas concretas (fixação de variáveis, restrições redundantes, bound tightening, detecção de inviabilidade, custo reduzido)", weight: 40, patterns: ["fixac", "redundante", "bound tightening", "aperto", "inviabilidade", "custo reduzido", "elimin"] },
      { label: "Por que acelera: diminui variáveis/restrições (muitas vezes ≥ 50%) e aperta a relaxação linear, gerando LPs mais rápidos e menos nós", weight: 30, patterns: ["acelera", "menor", "relaxacao", "mais forte", "menos nos", "rapido"] }
    ],
    modelAnswer: "Pré-processamento (Presolve — Aula 21) é um conjunto de transformações matemáticas aplicadas automaticamente ao modelo ANTES do Branch-and-Bound para simplificá-lo sem alterar seu ótimo.\nExemplos de técnicas: (1) fixação de variáveis cujos valores ficam forçados pelas restrições; (2) eliminação de restrições redundantes; (3) aperto de limites (bound tightening), propagando limites de umas variáveis sobre outras; (4) detecção precoce de inviabilidade; (5) eliminação por custo reduzido.\nAcelera a resolução porque reduz o tamanho do problema (frequentemente em 50% ou mais) e fortalece a relaxação linear, tornando cada LP mais rápido e diminuindo o número de nós no B&B."
  },
  {
    id: 50, module: "M4", type: "vf", critical: false, slides: ["aula21.pdf"],
    title: "B&B vs. B&C (V/F)",
    prompt: "Assinale V ou F:",
    items: [
      { key: "a", text: "O Branch-and-Cut é uma extensão do Branch-and-Bound que incorpora planos de corte.", answer: true, explanation: "Verdadeiro (Aula 21): B&C = B&B + Planos de Corte nos nós." },
      { key: "b", text: "Os cortes de Gomory são os únicos tipos de cortes usados em B&C.", answer: false, explanation: "FALSO! Solvers usam também cortes Clique, Lift-and-Project, Flow Covers, MIR e cortes específicos de problemas (ex: SECs no TSP)." },
      { key: "c", text: "Um bom incumbente pode reduzir drasticamente o número de nós explorados.", answer: true, explanation: "Verdadeiro: fortalece a poda por limite desde o início." },
      { key: "d", text: "O Branch-and-Cut nunca é mais lento que o Branch-and-Bound puro.", answer: false, explanation: "FALSO! Gerar e resolver cortes tem custo (overhead) e aumenta o tamanho dos LPs; se os cortes forem fracos, B&C pode ocasionalmente ser mais lento que B&B puro." },
      { key: "e", text: "Solvers comerciais modernos combinam B&B, cortes e heurísticas.", answer: true, explanation: "Verdadeiro (Aula 21): Gurobi, CPLEX, HiGHS e CBC integram presolve + B&B + cortes + heurísticas primais." }
    ]
  },
  {
    id: 51, module: "M4", type: "open", critical: false, slides: ["aula17.pdf"],
    title: "Modelagem: Mochila e Cobertura",
    prompt: "Descreva conceitualmente como modelar: (i) o problema da mochila binária, (ii) o problema de cobertura de conjuntos e (iii) o problema de alocação. Para cada um, identifique as variáveis de decisão e o objetivo. (Não é necessário escrever as equações.)",
    hint1: "Para cada um dos 3 modelos clássicos da Aula 17, diga: variável binária + o que ela representa + objetivo (max/min) + restrição principal (e bônus na alocação: matriz Totalmente Unimodular!).",
    hint2: "Palavras-chave: (i) xᵢ ∈ {0,1} escolhe item, max valor, peso ≤ capacidade; (ii) yⱼ ∈ {0,1} escolhe subconjunto, min custo, todo elemento coberto ≥ 1; (iii) xᵢⱼ ∈ {0,1} pessoa i na tarefa j, min custo, 1 tarefa por pessoa e 1 pessoa por tarefa.",
    rubric: [
      { label: "(i) Mochila binária: xᵢ ∈ {0,1} (incluir item i), MAX valor total, sujeito à capacidade/peso máximo", weight: 33, patterns: ["mochila", "item", "valor", "peso", "capacidade", "maximiz"] },
      { label: "(ii) Cobertura de conjuntos: yⱼ ∈ {0,1} (escolher conjunto j), MIN custo total, garantindo que todo elemento seja coberto ao menos 1 vez", weight: 33, patterns: ["cobertura", "conjunto", "subconjunto", "elemento", "coberto", "minimiz", "pelo menos"] },
      { label: "(iii) Alocação: xᵢⱼ ∈ {0,1} (atribuir agente i à tarefa j), MIN custo total, cada agente faz 1 tarefa e cada tarefa tem 1 agente", weight: 34, patterns: ["alocacao", "tarefa", "agente", "trabalhador", "exatamente um", "cada", "minimiz", "unimodular"] }
    ],
    modelAnswer: "(i) Mochila Binária: variáveis binárias xᵢ (1 se o item i vai na mochila, 0 caso contrário); objetivo: MAXIMIZAR a soma dos valores dos itens escolhidos; restrição: soma dos pesos não excede a capacidade da mochila.\n(ii) Cobertura de Conjuntos (Set Covering): variáveis binárias yⱼ (1 se o subconjunto/facilidade j é selecionado); objetivo: MINIMIZAR o custo total dos conjuntos escolhidos; restrições: cada elemento do universo deve ser coberto por pelo menos um conjunto selecionado.\n(iii) Alocação (Assignment): variáveis binárias xᵢⱼ (1 se o agente/recurso i é atribuído à tarefa j); objetivo: MINIMIZAR o custo total de atribuição; restrições: cada agente realiza exatamente uma tarefa e cada tarefa é atribuída a exatamente um agente. (Curiosidade da Aula 17: sua matriz é Totalmente Unimodular, logo o PL já dá solução inteira!)"
  }
];
