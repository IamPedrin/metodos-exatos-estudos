// Questões 1 a 26 — Módulos 1, 2 e 3 (Parte 1: Lagrange, KKT, PL, Gráfico, Simplex I–III)
window.QUESTIONS_PART_1 = [
  {
    id: 1, module: "M1", type: "vf", critical: true, slides: ["aula1.pdf", "aula2.pdf"],
    title: "Vetores e Convexidade",
    prompt: "Assinale V (verdadeiro) ou F (falso):",
    items: [
      { key: "a", text: "Um conjunto é convexo se, para quaisquer dois pontos nele, o segmento de reta que os une está inteiramente contido no conjunto.", answer: true, explanation: "Definição exata de conjunto convexo (Aula 2): (1−λ)x + λy ∈ S para todo λ ∈ [0,1]." },
      { key: "b", text: "A combinação cônica de vetores exige que os coeficientes sejam não-negativos e que sua soma seja igual a 1.", answer: false, explanation: "FALSO! Combinação CÔNICA exige apenas λᵢ ≥ 0 (sem restrição na soma). Exigir λᵢ ≥ 0 E Σλᵢ = 1 é a definição de combinação CONVEXA (Aula 1)." },
      { key: "c", text: "O span de um conjunto de vetores é sempre um subespaço vetorial.", answer: true, explanation: "Verdadeiro (Aula 1): o span reúne todas as combinações lineares possíveis, formando sempre um subespaço vetorial fechado sob soma e multiplicação por escalar." },
      { key: "d", text: "A independência linear de um conjunto de vetores significa que nenhum vetor pode ser escrito como combinação linear dos demais.", answer: true, explanation: "Verdadeiro (Aula 1): equivalente a dizer que λ₁v₁ + ... + λₖvₖ = 0 implica λ₁ = ... = λₖ = 0." },
      { key: "e", text: "Um hiperplano em ℝⁿ é um conjunto convexo.", answer: true, explanation: "Verdadeiro (Aula 2): H = {x : aᵀx = b} é a interseção de dois semiespaços fechados (aᵀx ≤ b e aᵀx ≥ b), ambos convexos." }
    ]
  },
  {
    id: 2, module: "M1", type: "mc", critical: false, slides: ["aula1.pdf", "aula2.pdf"],
    title: "Matrizes e Transformações Lineares",
    prompt: "Sobre matrizes e suas propriedades, qual alternativa é incorreta?",
    bugNote: "⚠️ ATENÇÃO (Bug no enunciado da lista!): Rigorosamente, TODAS as 5 alternativas (a–e) são matematicamente verdadeiras segundo os slides (Aulas 1 e 2): posto = nº máx. de linhas/colunas LI; SPD ⇔ autovalores > 0; inversa existe ⇔ det ≠ 0 (para matriz quadrada); se m > n, rank(A) ≤ min(m,n) = n < m, logo NUNCA tem posto completo de linha; traço = soma da diagonal principal. Provavelmente houve erro de digitação ao redigir (d) (trocando 'linha' por 'coluna') ou (c) (omitindo 'quadrada'). O validador aceita qualquer alternativa aqui para você revisar todas!",
    options: [
      { key: "a", text: "O posto de uma matriz é o número de linhas (ou colunas) linearmente independentes." },
      { key: "b", text: "Uma matriz simétrica definida positiva tem todos os autovalores estritamente positivos." },
      { key: "c", text: "A inversa de uma matriz existe sempre que o determinante é diferente de zero." },
      { key: "d", text: "Uma matriz m×n com m > n nunca pode ter posto completo de linha." },
      { key: "e", text: "O traço de uma matriz é a soma dos elementos da diagonal principal." }
    ],
    answer: ["a", "b", "c", "d", "e"],
    explanation: "Todas as 5 afirmações são verdadeiras (Aulas 1 e 2)! Se cair algo parecido na prova, verifique: (1) rank(A) ≤ min(m,n), então se m > n não pode ter posto completo de LINHA (m), mas PODE ter posto completo de COLUNA (n); (2) determinante e inversa só se aplicam a matrizes quadradas."
  },
  {
    id: 3, module: "M1", type: "open", critical: true, slides: ["aula2.pdf", "aula3_modificada.pdf"],
    title: "Gradiente e Hessiana",
    prompt: "Explique, com suas palavras, o significado geométrico do vetor gradiente em um ponto de uma função de duas variáveis. Em seguida, responda: o que a matriz Hessiana revela sobre a curvatura da função naquele ponto? Por que a Hessiana é fundamental para as condições de otimalidade de segunda ordem?",
    hint1: "Divida em 3 partes: (1) O que o gradiente aponta e sua relação com curvas de nível; (2) O que a Hessiana mede (curvatura / 2ª derivada / autovalores); (3) Por que só ∇f = 0 não basta (distinguir mínimo, máximo e sela).",
    hint2: "Palavras-chave: máximo crescimento, ortogonal/perpendicular às curvas de nível, segundas derivadas parciais, curvatura, definida positiva/negativa/indefinida, distinguir mínimo/máximo/ponto de sela.",
    rubric: [
      { label: "Gradiente aponta para a direção de máximo crescimento (e −∇f para máxima descida)", weight: 25, patterns: ["crescimento", "cresce", "subida", "aumenta", "descida", "variacao"] },
      { label: "Gradiente é ortogonal/perpendicular às curvas de nível", weight: 20, patterns: ["ortogonal", "perpendicular", "curva de nivel", "curvas de nivel", "90"] },
      { label: "Hessiana reúne segundas derivadas e revela a curvatura local (concavidade/convexidade)", weight: 25, patterns: ["curvatura", "segunda derivada", "segundas derivadas", "concavidade", "convexidade", "autovalor", "forma quadratica"] },
      { label: "Na 2ª ordem, distingue se um ponto estacionário (∇f=0) é mínimo, máximo ou ponto de sela", weight: 30, patterns: ["minimo", "maximo", "sela", "definida positiva", "definida negativa", "indefinida", "estacionario", "classificar", "distinguir"] }
    ],
    modelAnswer: "1) Gradiente (∇f): geometricamente, aponta para a direção de maior taxa de crescimento local da função (enquanto −∇f é a direção de máxima descida) e é sempre ortogonal (perpendicular) à curva de nível que passa pelo ponto.\n2) Hessiana (∇²f): é a matriz das segundas derivadas parciais e revela a curvatura local da função em cada direção (via forma quadrática dᵀHd e seus autovalores — Teorema de Rayleigh-Ritz).\n3) Condições de 2ª ordem: anular o gradiente (∇f = 0) identifica apenas pontos estacionários, sem dizer qual é o tipo. A Hessiana classifica o ponto: definida positiva (λᵢ > 0) garante mínimo local; definida negativa (λᵢ < 0) garante máximo local; indefinida indica ponto de sela."
  },
  {
    id: 4, module: "M1", type: "mc", critical: false, slides: ["aula3_modificada.pdf"],
    title: "Álgebra Linear e Otimização",
    prompt: "Qual das afirmações abaixo melhor relaciona álgebra linear e otimização?",
    options: [
      { key: "a", text: "A convexidade de um conjunto pode ser verificada resolvendo um sistema linear." },
      { key: "b", text: "A direção de máxima descida de uma função é dada pelo vetor oposto ao gradiente." },
      { key: "c", text: "A Hessiana ser definida negativa garante que o ponto é um mínimo local." },
      { key: "d", text: "O posto da matriz de restrições não influencia a existência de solução." },
      { key: "e", text: "Autovetores determinam o valor ótimo da função objetivo." }
    ],
    answer: ["b"],
    explanation: "Correta: (b) (Aula 3): −∇f(x) minimiza a derivada direcional ⟨∇f(x), d⟩ = −‖∇f(x)‖². Erro das demais: (c) H definida negativa indica MÁXIMO local; (d) o posto determina redundância e existência de solução de Ax=b."
  },
  {
    id: 5, module: "M2", type: "open", critical: false, slides: ["aula3_modificada.pdf"],
    title: "Definição de Problema de Otimização",
    prompt: "Quais são os três componentes fundamentais de um problema de otimização? Dê um exemplo cotidiano (não matemático) de um problema que possa ser modelado como otimização, identificando cada componente.",
    hint1: "Liste os 3 ingredientes formais e depois mapeie cada um em um exemplo real (ex: rota de viagem, dieta, organizar horas de estudo).",
    hint2: "Palavras-chave: variáveis de decisão, função objetivo, restrições + exemplo cotidiano com os 3 mapeados.",
    rubric: [
      { label: "Cita Variáveis de Decisão", weight: 25, patterns: ["variave", "decisao"] },
      { label: "Cita Função Objetivo (maximizar ou minimizar)", weight: 25, patterns: ["objetivo", "maximizar", "minimizar"] },
      { label: "Cita Restrições (limites/condições)", weight: 25, patterns: ["restric", "limite", "condic"] },
      { label: "Apresenta um exemplo cotidiano identificando os componentes", weight: 25, patterns: ["exemplo", "rota", "viagem", "dieta", "tempo", "orcamento", "dinheiro", "estudo", "compra", "mochila", "cardapio", "carro", "onibus"] }
    ],
    modelAnswer: "Os três componentes fundamentais são: (1) Variáveis de decisão (escolhas sob nosso controle), (2) Função objetivo (critério a minimizar ou maximizar) e (3) Restrições (limites físicos, financeiros ou lógicos que precisam ser respeitados).\nExemplo cotidiano (planejar compras no mercado): Variáveis de decisão = quantidade de cada alimento a comprar; Função objetivo = minimizar o gasto total (ou maximizar o valor nutricional); Restrições = orçamento disponível, calorias mínimas e espaço na mochila."
  },
  {
    id: 6, module: "M2", type: "mc", critical: false, slides: ["aula3_modificada.pdf", "aula9.pdf"],
    title: "Taxonomia de Problemas",
    prompt: "Um problema em que a função objetivo é linear, as restrições são lineares e as variáveis são contínuas é classificado como:",
    options: [
      { key: "a", text: "Programação Não-Linear Inteira" },
      { key: "b", text: "Programação Linear" },
      { key: "c", text: "Programação Quadrática" },
      { key: "d", text: "Programação por Restrições" },
      { key: "e", text: "Problema de Otimização Irrestrita" }
    ],
    answer: ["b"],
    explanation: "Correta: (b) Programação Linear (Aulas 3 e 9): FO linear (cᵀx), restrições lineares (Ax ≤ b) e variáveis contínuas (x ∈ ℝⁿ). Pertence à classe P."
  },
  {
    id: 7, module: "M2", type: "vf", critical: true, slides: ["aula3_modificada.pdf"],
    title: "Condições de Otimalidade Irrestrita",
    prompt: "Assinale V ou F:",
    items: [
      { key: "a", text: "A condição de primeira ordem (gradiente nulo) é necessária para um mínimo local, mas não suficiente.", answer: true, explanation: "Verdadeiro: todo mínimo local irrestrito diferenciável tem ∇f(x*) = 0, mas máximos e pontos de sela também têm." },
      { key: "b", text: "A condição de segunda ordem suficiente para um mínimo local exige Hessiana definida positiva.", answer: true, explanation: "Verdadeiro (Aula 3): ∇f(x*) = 0 e ∇²f(x*) ≻ 0 garantem mínimo local estrito." },
      { key: "c", text: "Se o gradiente é nulo e a Hessiana é indefinida, o ponto é necessariamente um máximo local.", answer: false, explanation: "FALSO! Hessiana indefinida (autovalores positivos e negativos) significa que o ponto é um PONTO DE SELA, não um máximo local." },
      { key: "d", text: "Um ponto de sela satisfaz a condição de primeira ordem.", answer: true, explanation: "Verdadeiro: no ponto de sela o gradiente é zero (∇f(x*) = 0), por isso a condição de 1ª ordem não é suficiente." },
      { key: "e", text: "A condição de segunda ordem necessária para um mínimo local exige Hessiana semidefinida positiva.", answer: true, explanation: "Verdadeiro: em todo mínimo local irrestrito (C²), ∇²f(x*) ≽ 0 (semidefinida positiva, λᵢ ≥ 0)." }
    ]
  },
  {
    id: 8, module: "M2", type: "open", critical: true, slides: ["aula3_modificada.pdf"],
    title: "Visualização de Curvas de Nível",
    prompt: "Explique o que são curvas de nível de uma função de duas variáveis. Como você identificaria graficamente um mínimo local, um máximo local e um ponto de sela a partir das curvas de nível?",
    hint1: "Defina f(x,y) = c (fatias horizontais de altura constante) e descreva o formato geométrico (anéis concêntricos vs hipérboles cruzadas) para cada um dos 3 pontos.",
    hint2: "Palavras-chave: valor constante f(x,y)=c, curvas fechadas/concêntricas, valores crescem/decrescem para fora, ponto de sela, hipérboles / cruzamento em X.",
    rubric: [
      { label: "Define curvas de nível como pontos onde f(x,y) = c (valor constante)", weight: 25, patterns: ["constante", "mesmo valor", "f(x", "altura", "fatia", "corte"] },
      { label: "Mínimo local: curvas fechadas/concêntricas com valores aumentando ao se afastar do centro", weight: 25, patterns: ["minimo", "concentr", "fechad", "elipse", "cresce", "aumenta", "fora"] },
      { label: "Máximo local: curvas fechadas/concêntricas com valores diminuindo ao se afastar do centro", weight: 25, patterns: ["maximo", "diminui", "decresce", "menor", "topo", "pico"] },
      { label: "Ponto de sela: curvas hiperbólicas / que se cruzam (sobe numa direção, desce em outra)", weight: 25, patterns: ["sela", "hiperbol", "cruz", "direcoes opostas", "sobe", "desce"] }
    ],
    modelAnswer: "Curvas de nível são os conjuntos de pontos (x₁, x₂) nos quais a função assume um mesmo valor constante: f(x₁, x₂) = c (como linhas de altitude em um mapa topográfico).\n• Mínimo local: aparece no centro de curvas fechadas concêntricas (ovais/círculos) cujos valores de c AUMENTAM conforme nos afastamos do ponto.\n• Máximo local: aparece no centro de curvas fechadas concêntricas cujos valores de c DIMINUEM conforme nos afastamos do ponto.\n• Ponto de sela: aparece onde curvas de nível se cruzam ou formam hipérboles (em formato de 'X'), de modo que f cresce ao andar numa direção e decresce na direção perpendicular."
  },
  {
    id: 9, module: "M3", type: "open", critical: true, slides: ["aula8.pdf"],
    title: "Multiplicadores de Lagrange",
    prompt: "Explique a intuição geométrica dos multiplicadores de Lagrange para restrições de igualdade. Por que, no ótimo, o gradiente da função objetivo é paralelo ao gradiente da restrição? O que o multiplicador representa economicamente?",
    hint1: "Pense em caminhar sobre a curva h(x)=0: se ∇f tivesse componente tangente à curva, você ainda poderia melhorar f! Depois conecte λ ao preço-sombra.",
    hint2: "Palavras-chave: curva de nível tangente à restrição, componente tangente nula, ∇f paralelo a ∇h (∇f + λ∇h = 0), preço-sombra / sensibilidade / taxa de variação do ótimo.",
    rubric: [
      { label: "No ótimo, a curva de nível de f tangencia a superfície da restrição h(x)=0", weight: 25, patterns: ["tangenc", "tangente", "curva de nivel", "superficie", "fronteira"] },
      { label: "Se ∇f não fosse paralelo a ∇h, haveria componente tangente permitindo melhorar f mantendo h(x)=0", weight: 30, patterns: ["paralel", "colinear", "componente", "caminhar", "andar", "melhorar", "ortogonal", "perpendicular"] },
      { label: "Condição algébrica ∇f(x*) + λ∇h(x*) = 0 (ou ∇f = −λ∇h)", weight: 20, patterns: ["gradiente", "lagrang", "lambda", "multiplo"] },
      { label: "Interpretação econômica: preço-sombra (taxa de variação de f* ao relaxar/perturbar a restrição)", weight: 25, patterns: ["preco-sombra", "preco sombra", "shadow", "sensibilidade", "marginal", "variacao", "relaxar", "recurso", "custo"] }
    ],
    modelAnswer: "Geometricamente, buscamos o menor (ou maior) valor de f sobre a superfície h(x) = 0. Se no ponto x* o gradiente ∇f tivesse qualquer componente tangente à superfície h(x) = 0, poderíamos nos mover ao longo da restrição e melhorar f. Portanto, no ótimo, a componente tangente é nula: ∇f(x*) é ortogonal à superfície de restrição — exatamente como ∇h(x*). Assim, os dois gradientes são paralelos (curva de nível tangente à restrição): ∇f(x*) + λ∇h(x*) = 0.\nEconomicamente, o multiplicador λ representa o preço-sombra (sensibilidade marginal): indica quanto o valor ótimo f* varia aproximadamente para cada unidade de relaxamento/perturbação ε na restrição (Δf* ≈ −λ·ε)."
  },
  {
    id: 10, module: "M3", type: "vf", critical: true, slides: ["aula8.pdf"],
    title: "Condições KKT",
    prompt: "Assinale V ou F sobre as condições KKT:",
    items: [
      { key: "a", text: "As condições KKT generalizam os multiplicadores de Lagrange para restrições de desigualdade.", answer: true, explanation: "Verdadeiro (Aula 8): KKT estende Lagrange para incluir gᵢ(x) ≤ 0 junto com hⱼ(x) = 0." },
      { key: "b", text: "A condição de folga complementar estabelece que o multiplicador e a restrição não podem ser ambos diferentes de zero (para o caso de desigualdade).", answer: true, explanation: "Verdadeiro: μᵢ·gᵢ(x*) = 0 implica que ou gᵢ(x*) = 0 (ativa) ou μᵢ = 0 (inativa)." },
      { key: "c", text: "As condições KKT são necessárias e suficientes para qualquer problema de otimização.", answer: false, explanation: "FALSO! Para problemas não-convexos, KKT NÃO é suficiente (pode dar máximo ou sela) e exige qualificação de restrições (regularidade) para ser necessária." },
      { key: "d", text: "Em problemas convexos, as condições KKT são suficientes para o ótimo global.", answer: true, explanation: "Verdadeiro (Aula 8, slide 14): se f e gᵢ são convexas e hⱼ são afins, qualquer ponto KKT é ótimo global." },
      { key: "e", text: "As condições KKT incluem a viabilidade primal e a não-negatividade dos multiplicadores de desigualdade.", answer: true, explanation: "Verdadeiro: factibilidade primal (gᵢ ≤ 0, hⱼ = 0) e factibilidade dual (μᵢ ≥ 0) fazem parte das 4 condições KKT." }
    ]
  },
  {
    id: 11, module: "M3", type: "open", critical: false, slides: ["aula9.pdf"],
    title: "Modelagem em PL",
    prompt: "O que são variáveis de decisão, função objetivo e restrições em um modelo de Programação Linear? Dê um exemplo de um problema real (ex.: mistura, transporte, alocação) e identifique esses três elementos conceitualmente.",
    hint1: "Enfatize que em PL tudo é LINEAR e variáveis são CONTÍNUAS (x ≥ 0). Dê um dos exemplos da Aula 9 (alocação de recursos, mistura ou transporte).",
    hint2: "Palavras-chave: lineares, contínuas, cᵀx, Ax ≤ b, exemplo (mistura / transporte / alocação de produção).",
    rubric: [
      { label: "Variáveis de decisão: quantidades contínuas sob controle (geralmente x ≥ 0)", weight: 25, patterns: ["variave", "continu", "quantidad", "decisao"] },
      { label: "Função objetivo: combinação linear cᵀx a maximizar ou minimizar", weight: 25, patterns: ["objetivo", "linear", "lucro", "custo", "maximizar", "minimizar"] },
      { label: "Restrições: igualdades/desigualdades lineares limitando recursos/demandas", weight: 25, patterns: ["restric", "linear", "recurso", "capacidade", "demanda", "disponivel"] },
      { label: "Exemplo real estruturado (mistura, transporte, alocação ou fluxo)", weight: 25, patterns: ["mistura", "transporte", "alocacao", "producao", "fabrica", "produto", "dieta", "fluxo"] }
    ],
    modelAnswer: "Em Programação Linear (PL): (1) Variáveis de decisão são quantidades contínuas que escolhemos (tipicamente x ≥ 0); (2) Função objetivo é uma expressão linear cᵀx a ser maximizada (ex: lucro) ou minimizada (ex: custo); (3) Restrições são equações ou inequações lineares (≤, ≥ ou =) que representam limites de recursos ou requisitos.\nExemplo (Alocação de Recursos — Aula 9): uma fábrica produz produtos P₁ e P₂. Variáveis = quantidades x₁, x₂ produzidas; Função objetivo = maximizar o lucro total 40x₁ + 30x₂; Restrições = limites de horas de máquina, matéria-prima e mão de obra (e x₁, x₂ ≥ 0)."
  },
  {
    id: 12, module: "M3", type: "open", critical: true, slides: ["aula9.pdf"],
    title: "Por que não < ou >?",
    prompt: "Por que, na modelagem de Programação Linear, não se utilizam restrições estritas (< ou >)? Qual a implicação disso para a geometria da região factível?",
    hint1: "Lembre dos 3 motivos da Aula 9 (slide 5): conjunto aberto → ótimo pode não existir (só ínfimo), ausência de fronteira/vértices para o Simplex, e realidade prática.",
    hint2: "Palavras-chave: conjunto aberto (não fechado), ótimo pode não existir (ex: min x s.a. x>0), fronteira fora do conjunto, sem vértices para o Simplex.",
    rubric: [
      { label: "Com < ou >, a região factível se torna um conjunto ABERTO (sem fronteira incluída)", weight: 35, patterns: ["aberto", "fronteira", "borda", "fechado"] },
      { label: "O ótimo pode NÃO existir (existe apenas ínfimo/supremo, ex.: min x com x > 0)", weight: 35, patterns: ["nao exist", "infimo", "supremo", "aproxima", "nunca ating", "atingido", "limite"] },
      { label: "Implicação algorítmica: o Simplex busca vértices na fronteira, que deixariam de ser factíveis", weight: 30, patterns: ["vertice", "simplex", "ponto extremo", "poliedro"] }
    ],
    modelAnswer: "Conforme a Aula 9 (slide 5), há três razões principais:\n1) Teórica/Geométrica: desigualdades estritas (< ou >) produzem uma região factível ABERTA (sem sua fronteira). Como o ótimo de um PL está na fronteira, o ótimo pode simplesmente NÃO existir (ex.: minimizar x sujeito a x > 0 nunca atinge mínimo, apenas se aproxima de 0).\n2) Algorítmica: o Simplex navega por vértices (pontos extremos na fronteira); sem incluir a fronteira, não existem vértices factíveis.\n3) Prática: limites físicos (capacidade máxima, demanda mínima) são naturalmente expressos por ≤ e ≥."
  },
  {
    id: 13, module: "M3", type: "mc", critical: false, slides: ["aula10.pdf"],
    title: "Método Gráfico",
    prompt: "No método gráfico para PL em 2D, a solução ótima, quando existe, sempre ocorre:",
    options: [
      { key: "a", text: "No centro da região factível." },
      { key: "b", text: "Em um vértice (ponto extremo) da região factível." },
      { key: "c", text: "Em um ponto interior da região factível." },
      { key: "d", text: "Fora da região factível." },
      { key: "e", text: "Em qualquer ponto da região factível, pois todos têm o mesmo valor." }
    ],
    answer: ["b"],
    explanation: "Correta: (b) — Teorema Fundamental da Programação Linear (Aula 10): se um PL possui solução ótima finita, ao menos um vértice (ponto extremo) é ótimo. (Se houver múltiplos ótimos, toda a aresta entre dois vértices ótimos também é ótima, mas inclui vértices.)"
  },
  {
    id: 14, module: "M3", type: "open", critical: true, slides: ["aula10.pdf"],
    title: "Tipos de Problemas em PL",
    prompt: "Descreva os quatro tipos possíveis de problemas de PL quanto à solução: (i) ótimo finito único, (ii) múltiplos ótimos, (iii) inviável e (iv) ilimitado. Dê uma característica geométrica de cada um no plano 2D.",
    hint1: "Descreva cada um dos 4 casos + sua assinatura geométrica em 2D (1 vértice, aresta paralela à FO, região vazia, região aberta na direção do gradiente). Bônus: lembre que região ilimitada ≠ problema ilimitado!",
    hint2: "Palavras-chave: único vértice, curva de nível paralela à restrição ativa (aresta), interseção vazia (F=∅), região aberta na direção de melhoria da FO.",
    rubric: [
      { label: "(i) Ótimo único: a reta da FO toca a região factível em exatamente 1 vértice", weight: 25, patterns: ["unico", "um vertice", "unico vertice", "ponto extremo"] },
      { label: "(ii) Múltiplos ótimos: reta da FO paralela a uma restrição ativa → toda a aresta entre dois vértices é ótima", weight: 25, patterns: ["multipl", "infinit", "paralel", "aresta", "segmento"] },
      { label: "(iii) Inviável: restrições contraditórias → região factível vazia (F = ∅)", weight: 25, patterns: ["inviavel", "infactivel", "vazi", "contraditor", "sem intersecao", "nao ha solucao"] },
      { label: "(iv) Ilimitado: região aberta na direção de otimização da FO (z vai para +∞ ou −∞)", weight: 25, patterns: ["ilimitad", "infinito", "cresce indefinidamente", "aberta", "direcao"] }
    ],
    modelAnswer: "(i) Ótimo finito único: existe exatamente um ponto ótimo; em 2D, a última reta de nível da FO toca o poliedro em um único vértice.\n(ii) Múltiplos ótimos (infinitas soluções): o valor ótimo z* é único, mas infinitos pontos o atingem; em 2D, a curva de nível da FO é paralela a uma restrição ativa, tornando ótima toda a aresta (segmento) entre dois vértices ótimos.\n(iii) Inviável (infactível): não há ponto que satisfaça todas as restrições; em 2D, os semiplanos têm interseção vazia (F = ∅).\n(iv) Ilimitado: a FO melhora indefinidamente (z → +∞ na max ou −∞ na min); em 2D, a região factível é aberta na direção de melhoria da FO. (Atenção: uma região factível ilimitada ainda pode ter ótimo finito se a FO empurrar contra uma restrição!)"
  },
  {
    id: 15, module: "M3", type: "open", critical: false, slides: ["aula11.pdf"],
    title: "Forma Padrão",
    prompt: "O que é a forma padrão e a forma canônica de um PL? Por que o Simplex exige essa forma? O que são variáveis de folga e variáveis de excesso, e quando cada uma é utilizada?",
    hint1: "Defina Padrão (min cᵀx, Ax=b, x≥0, b≥0) vs Canônica (desigualdades Ax≥b ou ≤b). Explique por que igualdades ajudam a álgebra matricial (Ax=b → Bx_B=b) e diferencie folga (+s) vs excesso (−s).",
    hint2: "Palavras-chave: igualdades Ax=b, x≥0, b≥0, matriz básica B, folga (+s para ≤), excesso (−s para ≥).",
    rubric: [
      { label: "Forma padrão: min cᵀx sujeito a igualdades Ax = b (b ≥ 0) e x ≥ 0", weight: 25, patterns: ["padrao", "igualdade", "ax = b", "ax=b", "nao-negativ", "x >= 0"] },
      { label: "Forma canônica: restrições expressas em desigualdades (Ax ≥ b ou ≤ b, x ≥ 0)", weight: 20, patterns: ["canonica", "desigualdade"] },
      { label: "Simplex exige forma padrão para trabalhar com sistemas lineares / matriz básica inversível B", weight: 25, patterns: ["sistema", "matriz", "base", "basica", "algebra", "tableau", "pivoteamento"] },
      { label: "Folga (+s ≥ 0) transforma ≤ em =; Excesso (−s ≥ 0) transforma ≥ em =", weight: 30, patterns: ["folga", "excesso", "menor ou igual", "maior ou igual", "soma", "subtrai", "<=", ">="] }
    ],
    modelAnswer: "• Forma Padrão (Aula 11): min cᵀx s.a. Ax = b, x ≥ 0, b ≥ 0 (todas as restrições são igualdades). O Simplex exige essa forma porque igualdades permitem particionar A = [B | N] e resolver diretamente sistemas lineares Bx_B = b para encontrar vértices (SBFs).\n• Forma Canônica: min cᵀx s.a. Ax ≥ b, x ≥ 0 (ou ≤, conforme convenção) — mais natural para modelagem e dualidade.\n• Variável de folga (slack, +s ≥ 0): usada em restrições ≤ (ex: aᵀx + s = b), representa recurso sobrando.\n• Variável de excesso (surplus, −s ≥ 0): usada em restrições ≥ (ex: aᵀx − s = b), representa quanto se ultrapassou o requisito mínimo."
  },
  {
    id: 16, module: "M3", type: "open", critical: false, slides: ["aula10.pdf", "aula11.pdf"],
    title: "Soluções Básicas Viáveis",
    prompt: "Explique a relação entre soluções básicas viáveis/factíveis (SBV/SBF) e vértices do poliedro factível. Por que o Simplex se concentra em SBVs em vez de explorar todo o interior da região factível?",
    hint1: "Conecte álgebra (fixar n−m não-básicas = 0 e resolver Bx_B = b ≥ 0) com geometria (vértice) e cite o Teorema Fundamental da PL (busca finita).",
    hint2: "Palavras-chave: equivalência/bijeção SBF ↔ vértice, n−m variáveis nulas, Teorema Fundamental da PL, número finito de vértices.",
    rubric: [
      { label: "Há equivalência (correspondência direta) entre cada SBF/SBV e um vértice do poliedro", weight: 35, patterns: ["vertice", "ponto extremo", "correspond", "equival", "bijecao", "representa"] },
      { label: "Algebricamente, uma SBF fixa n−m não-básicas em zero e resolve Bx_B = b ≥ 0", weight: 30, patterns: ["nao-basica", "nao basica", "zero", "b^-1", "invers", "matriz basica", "x_b"] },
      { label: "Pelo Teorema Fundamental da PL, o ótimo (se existir) ocorre num vértice → busca finita", weight: 35, patterns: ["teorema fundamental", "otimo", "finit", "interior", "infinit"] }
    ],
    modelAnswer: "Existe uma correspondência direta entre soluções básicas factíveis (SBFs) e vértices do poliedro: escolher m colunas LI de A (matriz básica B), fixar as n−m variáveis não-básicas em 0 e obter x_B = B⁻¹b ≥ 0 equivale geometricamente a estar na interseção de n restrições ativas (um vértice).\nComo o interior do poliedro tem infinitos pontos e o Teorema Fundamental da PL garante que, se existe ótimo finito, pelo menos um vértice é ótimo, o Simplex restringe a busca ao conjunto FINITO de SBFs, saltando de vértice em vértice sempre melhorando a FO."
  },
  {
    id: 17, module: "M3", type: "mc", critical: false, slides: ["aula12.pdf"],
    title: "Pivoteamento",
    prompt: "No contexto do método Simplex, o pivoteamento consiste em:",
    options: [
      { key: "a", text: "Escolher aleatoriamente uma nova solução." },
      { key: "b", text: "Trocar uma variável básica por uma não-básica, caminhando para um vértice adjacente." },
      { key: "c", text: "Calcular a inversa da matriz de restrições." },
      { key: "d", text: "Eliminar uma restrição do problema." },
      { key: "e", text: "Resolver o problema dual." }
    ],
    answer: ["b"],
    explanation: "Correta: (b) (Aula 12): o pivoteamento realiza uma mudança de base (1 variável não-básica entra, 1 básica sai), o que geometricamente move a solução ao longo de uma aresta para um vértice adjacente."
  },
  {
    id: 18, module: "M3", type: "open", critical: true, slides: ["aula12.pdf"],
    title: "Critério de Entrada e Saída",
    prompt: "Explique o critério de entrada (custo reduzido) e o critério de saída (teste da razão mínima) do Simplex primal. Por que o teste da razão mínima garante que a nova solução continua factível?",
    hint1: "Entrada: qual não-básica melhora z (c̄_q < 0 em min, regra de Dantzig/Bland). Saída: min{b̄ᵢ / ā_iq : ā_iq > 0}. Por quê? Olhe para x_Bi = b̄ᵢ − ā_iq · x_q ≥ 0!",
    hint2: "Palavras-chave: custo reduzido negativo (min), taxa de melhoria, teste da razão mínima (b̄ᵢ/ā_iq com ā_iq > 0), primeira variável a zerar, evita valores negativos (mantém x_B ≥ 0).",
    rubric: [
      { label: "Critério de entrada: escolhe variável não-básica com custo reduzido que melhora a FO (c̄_q < 0 em min; Dantzig escolhe o mais negativo)", weight: 35, patterns: ["custo reduzido", "negativo", "melhor", "dantzig", "nao-basica", "nao basica"] },
      { label: "Critério de saída: teste da razão mínima min{b̄ᵢ / ā_iq} apenas para coeficientes ā_iq > 0", weight: 35, patterns: ["razao minima", "menor razao", "positivo", "divisao", "b_i", "a_iq", "quociente"] },
      { label: "Garantia de factibilidade: limita x_q ao maior valor antes que alguma variável básica fique negativa (x_B ≥ 0)", weight: 30, patterns: ["nao negativ", "negativ", "zero", "zerar", "factib", "viabil", "x_b >= 0", "fronteira"] }
    ],
    modelAnswer: "• Critério de entrada (custo reduzido): em minimização, escolhe-se uma variável não-básica com custo reduzido c̄_q < 0 (na regra de Dantzig, o mais negativo), pois aumentar x_q reduz o valor de z.\n• Critério de saída (teste da razão mínima): ao crescer x_q, as variáveis básicas variam como x_Bi = b̄ᵢ − ā_iq·x_q. Para manter x_Bi ≥ 0 quando ā_iq > 0, é preciso x_q ≤ b̄ᵢ / ā_iq. Escolhemos a linha p com a MENOR razão b̄ᵢ / ā_iq (para ā_iq > 0).\n• Por que mantém factibilidade: porque paramos exatamente quando a PRIMEIRA variável básica atinge zero; se aumentássemos x_q além desse limite, ela se tornaria negativa, violando x ≥ 0."
  },
  {
    id: 19, module: "M3", type: "open", critical: false, slides: ["aula11.pdf", "aula12.pdf"],
    title: "Critério de Parada",
    prompt: "Qual é o critério de parada do Simplex para um problema de minimização? E para maximização? O que significa quando o critério de parada é atingido?",
    hint1: "Atenção às convenções da Aula 12: para min (forma padrão), todos c̄ⱼ ≥ 0. Para max (direto), todos c̄ⱼ ≤ 0 (ou ≥ 0 se convertido para min −cᵀx). Interprete o significado: nenhuma variável pode melhorar z.",
    hint2: "Palavras-chave: minimização c̄ⱼ ≥ 0, maximização c̄ⱼ ≤ 0 (ou ≥ 0 na forma padrão), nenhuma não-básica melhora a FO, ótimo global atingido.",
    rubric: [
      { label: "Minimização: todos os custos reduzidos são não-negativos (c̄ⱼ ≥ 0)", weight: 35, patterns: ["minimiz", "maior ou igual a zero", "nao-negativo", "nao negativo", ">= 0", "positivos"] },
      { label: "Maximização: custos reduzidos ≤ 0 (na formulação direta de max) ou ≥ 0 se convertido para min −cᵀx", weight: 35, patterns: ["maximiz", "<= 0", "nao-positivo", "nao positivo", "menor ou igual", "converter", "negativos"] },
      { label: "Significado: nenhuma variável não-básica pode melhorar z ⇒ SBF atual é ótima global", weight: 30, patterns: ["otim", "nao pode melhorar", "nenhuma variavel", "global", "piorar"] }
    ],
    modelAnswer: "• Para minimização (forma padrão): o Simplex para quando todos os custos reduzidos satisfazem c̄ⱼ ≥ 0 para todo j.\n• Para maximização: na formulação direta (c̄ⱼ = cⱼ − c_BᵀB⁻¹Aⱼ), para quando todos c̄ⱼ ≤ 0 (obs.: se convertido para min −cᵀx na forma padrão como nos slides da Aula 12, a linha z no tableau também para quando todos os coeficientes são ≥ 0).\n• Significado: aumentar qualquer variável não-básica só pode manter ou piorar o valor de z; como o problema é convexo, a SBF atual é garantidamente uma solução ÓTIMA GLOBAL."
  },
  {
    id: 20, module: "M3", type: "open", critical: false, slides: ["aula10.pdf", "aula12.pdf"],
    title: "Problema Ilimitado",
    prompt: "Como o Simplex detecta que um problema é ilimitado? Explique o que acontece no teste da razão quando todos os coeficientes da coluna pivô são não-positivos. Qual a interpretação geométrica desse fenômeno?",
    hint1: "Junte: (1) variável candidata entra (c̄_q < 0 em min), (2) toda a coluna pivô tem ā_iq ≤ 0, logo o teste da razão não encontra bloqueio, (3) geometricamente, existe um raio/aresta infinita factível.",
    hint2: "Palavras-chave: coluna pivô toda ≤ 0, teste da razão vazio/sem limite, x_q → +∞, semirreta / raio / aresta infinita na direção de melhoria.",
    rubric: [
      { label: "Detecção: existe c̄_q < 0 (em min), mas todos os coeficientes da coluna pivô são ≤ 0", weight: 35, patterns: ["nao-positivo", "nao positivo", "<= 0", "negativo ou zero", "coluna pivo", "nenhum positivo"] },
      { label: "Teste da razão: nenhuma variável básica limita o crescimento de x_q (pode ir a +∞ mantendo x_B ≥ 0)", weight: 35, patterns: ["crescer indefinidamente", "infinito", "sem limite", "nao zera", "nenhuma variavel sai", "aumentar"] },
      { label: "Interpretação geométrica: existe uma semirreta (raio/aresta infinita) factível onde a FO melhora sem fim", weight: 30, patterns: ["raio", "semirreta", "aresta infinita", "direcao", "regiao aberta", "poliedro ilimitado"] }
    ],
    modelAnswer: "O Simplex detecta ilimitabilidade quando existe uma variável não-básica atrativa (c̄_q < 0 em min), mas TODOS os elementos da sua coluna pivô são não-positivos (ā_iq ≤ 0 para todo i).\nNo teste da razão mínima (x_Bi = b̄ᵢ − ā_iq·x_q), como ā_iq ≤ 0, aumentar x_q mantém ou AUMENTA todas as variáveis básicas — nenhuma delas jamais se torna negativa! Assim, x_q pode crescer até +∞ fazendo z → −∞.\nGeometricamente, o Simplex encontrou uma semirreta (raio/aresta infinita) contida no poliedro ao longo da qual a função objetivo melhora indefinidamente."
  },
  {
    id: 21, module: "M3", type: "open", critical: true, slides: ["aula13.pdf"],
    title: "Simplex de Duas Fases",
    prompt: "Por que o Simplex de Duas Fases é necessário? Em que situações a Fase 1 é obrigatória? O que significa terminar a Fase 1 com valor ótimo w* = 0? E com w* > 0?",
    hint1: "O Simplex precisa começar em uma SBF. Sem restrições apenas ≤ (com b ≥ 0), não há base identidade óbvia. Explique quando a Fase 1 entra e interprete w* = 0 vs w* > 0.",
    hint2: "Palavras-chave: SBF inicial, restrições ≥ ou = (ou b < 0), variáveis artificiais, min w = Σaᵢ, w*=0 (viável → Fase 2), w*>0 (inviável).",
    rubric: [
      { label: "Necessidade: encontrar uma Solução Básica Factível (SBF) inicial quando não há uma óbvia", weight: 25, patterns: ["sbf", "sbv", "solucao basica", "inicial", "base inicial"] },
      { label: "Quando obrigatória: presença de restrições ≥, = (ou bᵢ < 0 após ajuste)", weight: 25, patterns: ["maior ou igual", "igualdade", ">=", "=", "b < 0", "negativo"] },
      { label: "w* = 0: todas as variáveis artificiais zeraram → SBF válida do problema original (segue para Fase 2)", weight: 25, patterns: ["w* = 0", "w=0", "igual a zero", "fase 2", "viavel", "factivel", "artificiais zer"] },
      { label: "w* > 0: problema original é inviável / infactível (não existe solução factível)", weight: 25, patterns: ["w* > 0", "maior que zero", "inviavel", "infactivel", "sem solucao"] }
    ],
    modelAnswer: "O Simplex primal precisa iniciar em uma SBF conhecida. Quando há apenas restrições ≤ com b ≥ 0, as variáveis de folga formam imediatamente uma base identidade factível. Porém, quando existem restrições de tipo ≥ ou = (ou bᵢ < 0), não há SBF óbvia — tornando a Fase 1 obrigatória.\nNa Fase 1, adicionamos variáveis artificiais aᵢ ≥ 0 e resolvemos o PL auxiliar min w = Σaᵢ:\n• Se w* = 0: todas as artificiais são zero ⇒ encontramos uma SBF factível do problema original e avançamos para a Fase 2 (removendo as artificiais e restaurando a FO original).\n• Se w* > 0: não é possível zerar as violações ⇒ o problema original é INVIÁVEL (infactível)."
  },
  {
    id: 22, module: "M3", type: "open", critical: false, slides: ["aula11.pdf", "aula13.pdf"],
    title: "Variáveis Artificiais",
    prompt: "O que são variáveis artificiais e por que elas são introduzidas? Qual a diferença entre variáveis de folga, de excesso e artificiais? O que deve acontecer com as variáveis artificiais ao final da Fase 1?",
    hint1: "Compare o papel físico (folga/excesso pertencem ao problema) vs papel puramente matemático/auxiliar (artificiais formam identidade e medem violação). Fale do destino delas no fim da Fase 1.",
    hint2: "Palavras-chave: matriz identidade inicial, medir violação, folga (+s para ≤), excesso (−s para ≥), sem significado físico, zerar e remover antes da Fase 2.",
    rubric: [
      { label: "Artificiais são variáveis auxiliares (aᵢ ≥ 0) introduzidas para formar uma base identidade inicial / medir violação", weight: 35, patterns: ["auxiliar", "identidade", "base inicial", "violacao", "fase 1"] },
      { label: "Diferença: folga (+s, ≤) e excesso (−s, ≥) pertencem ao modelo original (têm sentido físico); artificiais não têm", weight: 35, patterns: ["folga", "excesso", "fisico", "original", "artificial", "nao pertencem"] },
      { label: "Ao final da Fase 1 (se factível), todas devem valer zero e ser removidas antes da Fase 2", weight: 30, patterns: ["zero", "zerar", "remov", "elimin", "descart", "fase 2"] }
    ],
    modelAnswer: "Variáveis artificiais (aᵢ ≥ 0) são variáveis puramente auxiliares introduzidas em restrições ≥ ou = para construir uma matriz identidade inicial na Fase 1, medindo o grau de violação das restrições originais.\nDiferença: variáveis de folga (+s, para ≤) e excesso (−s, para ≥) fazem parte do problema original e têm interpretação física (sobra ou excedente de recurso). Já as artificiais não têm significado físico e alteram a região factível se forem positivas.\nAo final da Fase 1 (para um problema viável), todas as variáveis artificiais devem valer ZERO e ser removidas do tableau antes do início da Fase 2."
  },
  {
    id: 23, module: "M3", type: "open", critical: true, slides: ["aula13.pdf"],
    title: "Degenerescência e Ciclagem",
    prompt: "O que é uma solução básica degenerada? Como a degenerescência pode levar à ciclagem no Simplex? O que a Regra de Bland propõe para evitar a ciclagem e qual sua garantia teórica?",
    hint1: "Defina degenerescência (básica = 0 / > n restrições ativas), mostre o elo com ciclagem (razão mínima = 0 → troca base sem melhorar z → loop), e enuncie a Regra de Bland (menor índice na entrada e na saída).",
    hint2: "Palavras-chave: variável básica igual a zero, razão mínima zero, não melhora z, revisitar bases (loop infinito), Regra de Bland (menor índice entrada e saída), garante término finito.",
    rubric: [
      { label: "SBF degenerada: pelo menos uma variável básica vale zero (mais de n restrições ativas no vértice)", weight: 25, patterns: ["basica", "igual a zero", "= 0", "vale zero", "nula", "mais de n"] },
      { label: "Ciclagem: pivô com razão 0 muda a base sem alterar x nem z, podendo revisitar bases em loop infinito", weight: 25, patterns: ["loop", "ciclo", "revisitar", "mesma base", "nao melhora", "razao zero", "mesmo vertice"] },
      { label: "Regra de Bland: escolhe o MENOR ÍNDICE tanto para entrar (c̄ⱼ < 0) quanto para sair (em empates)", weight: 25, patterns: ["bland", "menor indice", "entrada", "saida", "empate"] },
      { label: "Garantia teórica: nunca cicla e termina em número finito de iterações (≤ C(n,m))", weight: 25, patterns: ["finito", "nunca cicla", "termina", "garante", "converg"] }
    ],
    modelAnswer: "• Solução básica degenerada: é uma SBF em que pelo menos uma variável básica vale zero (x_Bi = 0). Geometricamente, mais de n restrições se cruzam no mesmo vértice.\n• Como gera ciclagem: quando b̄ᵢ = 0 e ā_iq > 0, o teste da razão dá 0; o pivoteamento muda a base sem mover de vértice nem melhorar z. Uma sequência de pivôs degenerados pode retornar a uma base já visitada, entrando em loop infinito (ciclagem).\n• Regra de Bland (1977): (1) entra a variável de MENOR ÍNDICE entre as que têm custo reduzido negativo; (2) em caso de empate no teste da razão, sai a variável de MENOR ÍNDICE.\n• Garantia teórica: o Simplex NUNCA cicla e termina em no máximo C(n, m) iterações."
  },
  {
    id: 24, module: "M3", type: "vf", critical: false, slides: ["aula13.pdf"],
    title: "Complexidade do Simplex",
    prompt: "Assinale V ou F:",
    items: [
      { key: "a", text: "O Simplex tem complexidade polinomial no pior caso.", answer: false, explanation: "FALSO! No pior caso, o Simplex é EXPONENCIAL (provado por Klee-Minty, 1972)." },
      { key: "b", text: "O exemplo de Klee-Minty mostra que o Simplex pode visitar um número exponencial de vértices.", answer: true, explanation: "Verdadeiro (Aula 13): no cubo deformado de Klee-Minty, o Simplex (Dantzig) visita todos os 2ⁿ vértices." },
      { key: "c", text: "Resultados de caso médio mostram que o Simplex é tipicamente eficiente na prática.", answer: true, explanation: "Verdadeiro: caso médio polinomial (Borgwardt) e smoothed analysis (Spielman & Teng); na prática faz O(m) iterações." },
      { key: "d", text: "Métodos de pontos interiores têm complexidade polinomial no pior caso.", answer: true, explanation: "Verdadeiro (Aula 13): complexidade polinomial garantida no pior caso, ex. O(n³·⁵)." },
      { key: "e", text: "O Simplex é sempre mais rápido que métodos de pontos interiores em problemas grandes.", answer: false, explanation: "FALSO! Em problemas muito grandes e esparsos, métodos de pontos interiores costumam ser mais rápidos que o Simplex." }
    ]
  },
  {
    id: 25, module: "M3", type: "open", critical: false, slides: ["aula13.pdf"],
    title: "Simplex vs. Pontos Interiores",
    prompt: "Compare o método Simplex e os métodos de pontos interiores quanto a: (i) trajetória no poliedro, (ii) complexidade teórica, (iii) desempenho prático e (iv) tipos de problemas em que cada um se destaca. Por que o Simplex ainda é amplamente usado em solvers comerciais?",
    hint1: "Compare nos 4 eixos da tabela da Aula 13 (slide 18) e feche explicando o superpoder do Simplex em solvers: warm-start / reotimização em B&B e análise de sensibilidade!",
    hint2: "Palavras-chave: vértices/fronteira vs interior, exponencial vs polinomial, grandes/esparsos vs pequenos/médios, warm-start, reotimização (B&B/Dual Simplex), sensibilidade.",
    rubric: [
      { label: "(i) Trajetória: Simplex caminha por vértices/arestas (fronteira); Pontos Interiores atravessa o interior", weight: 25, patterns: ["vertice", "aresta", "fronteira", "interior"] },
      { label: "(ii) Complexidade: Simplex exponencial no pior caso (polinomial caso médio); PI polinomial no pior caso", weight: 25, patterns: ["exponencial", "polinomial", "pior caso", "klee"] },
      { label: "(iii)/(iv) Desempenho/Destaque: PI brilha em problemas gigantes e esparsos; Simplex em pequenos/médios e reotimização", weight: 25, patterns: ["grande", "esparso", "pequeno", "medio", "pratic"] },
      { label: "Por que ainda usado em solvers: warm-start (reotimização rápida em B&B/B&C), solução básica e sensibilidade", weight: 25, patterns: ["warm", "reotimiz", "branch", "sensibilidade", "base", "dual simplex"] }
    ],
    modelAnswer: "(i) Trajetória: Simplex percorre vértices e arestas na fronteira do poliedro; Pontos Interiores (PI) caminha pelo interior da região factível até convergir à fronteira ótima.\n(ii) Complexidade teórica: Simplex tem pior caso exponencial (Klee-Minty), porém caso médio polinomial; PI tem pior caso polinomial (ex.: O(n³·⁵)).\n(iii) e (iv) Prática e destaque: Simplex é muito rápido em problemas pequenos/médios e em sequências de PLs similares; PI se destaca em problemas muito grandes e esparsos.\nPor que o Simplex domina em solvers comerciais: porque fornece solução básica exata, permite análise de sensibilidade imediata e tem excelente WARM-START (reotimização via Dual Simplex após adicionar cortes/ramificações no Branch-and-Bound/Branch-and-Cut)."
  },
  {
    id: 26, module: "M3", type: "open", critical: false, slides: ["aula11.pdf", "aula12.pdf"],
    title: "Tableau do Simplex",
    prompt: "O que cada parte do tableau do Simplex representa? Explique o significado: (i) das colunas das variáveis básicas, (ii) da linha z, (iii) da coluna RHS e (iv) dos custos reduzidos. Por que as colunas das variáveis básicas formam a matriz identidade?",
    hint1: "Explique os 4 blocos do tableau (Aula 11, slides 10–16) e mostre que multiplicar Ax=b por B⁻¹ produz I·x_B + B⁻¹N·x_N = B⁻¹b!",
    hint2: "Palavras-chave: identidade I_m (pré-multiplicação por B⁻¹), linha z (FO e custos reduzidos), RHS (valores atuais das básicas b̄ = B⁻¹b e valor de z), taxa de variação de z.",
    rubric: [
      { label: "(i) Colunas básicas + por que formam identidade: pré-multiplicar Ax=b por B⁻¹ isola x_B (I·x_B + B⁻¹Nx_N = B⁻¹b)", weight: 30, patterns: ["identidade", "b^-1", "inversa", "isol", "basica"] },
      { label: "(ii) Linha z: representa a função objetivo expressa em termos das variáveis não-básicas (custos reduzidos e valor atual de z)", weight: 20, patterns: ["linha z", "objetivo", "fo", "valor atual"] },
      { label: "(iii) Coluna RHS: valores atuais das variáveis básicas (b̄ = B⁻¹b) e valor da FO (z₀ ou −z₀)", weight: 25, patterns: ["rhs", "lado direito", "valores atuais", "valor das variaveis", "b barra"] },
      { label: "(iv) Custos reduzidos: taxa de variação na FO por aumento unitário da variável não-básica (zero para básicas)", weight: 25, patterns: ["custo reduzido", "taxa", "variacao", "unitario", "melhoria"] }
    ],
    modelAnswer: "(i) Colunas das variáveis básicas: formam a matriz identidade I_m porque, ao pré-multiplicar o sistema Bx_B + Nx_N = b por B⁻¹, obtemos I·x_B + B⁻¹Nx_N = B⁻¹b — cada variável básica fica isolada com coeficiente 1 em sua linha e 0 nas demais.\n(ii) Linha z: expressa a função objetivo em função das variáveis não-básicas, contendo os custos reduzidos e o valor atual da FO.\n(iii) Coluna RHS (lado direito): fornece os valores atuais das variáveis básicas na SBF corrente (b̄ = B⁻¹b) e o valor atual da função objetivo (−z₀ ou z₀).\n(iv) Custos reduzidos (c̄ⱼ = cⱼ − c_BᵀB⁻¹Aⱼ): indicam a taxa de variação da FO por unidade de aumento de xⱼ (são sempre 0 para variáveis básicas)."
  }
];
