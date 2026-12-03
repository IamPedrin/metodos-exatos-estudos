// Motor de Validação Semântica em Português + Diagramas Visuais (Dual Coding SVG)
window.Validator = (function () {
  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[−–—]/g, "-")
      .replace(/≤/g, "<=")
      .replace(/≥/g, ">=")
      .replace(/\s+/g, " ")
      .trim();
  }

  function validateMC(question, selectedKey) {
    const isCorrect = question.answer.includes(selectedKey);
    return {
      isCorrect,
      score: isCorrect ? 100 : 0,
      selectedKey,
      acceptedKeys: question.answer,
      explanation: question.explanation,
      bugNote: question.bugNote || null
    };
  }

  function validateVF(question, selections) {
    let correctCount = 0;
    const details = question.items.map((item) => {
      const userVal = selections[item.key];
      const ok = userVal === item.answer;
      if (ok) correctCount++;
      return {
        key: item.key,
        text: item.text,
        userVal,
        expected: item.answer,
        ok,
        explanation: item.explanation
      };
    });
    const score = Math.round((correctCount / question.items.length) * 100);
    return {
      isCorrect: score === 100,
      score,
      correctCount,
      total: question.items.length,
      details
    };
  }

  function validateOpen(question, rawText, manualOverrides = {}) {
    const norm = normalizeText(rawText);
    const wordCount = norm ? norm.split(/\s+/).filter(Boolean).length : 0;

    let totalWeight = 0;
    let earnedWeight = 0;

    const criteriaResults = question.rubric.map((crit, idx) => {
      totalWeight += crit.weight;
      const matchedPatterns = [];
      for (const pat of crit.patterns) {
        const pNorm = normalizeText(pat);
        if (pNorm && norm.includes(pNorm)) {
          matchedPatterns.push(pat);
        }
      }
      const autoHit = matchedPatterns.length > 0;
      const overridden = manualOverrides[idx] === true;
      const hit = autoHit || overridden;
      if (hit) earnedWeight += crit.weight;

      return {
        index: idx,
        label: crit.label,
        weight: crit.weight,
        autoHit,
        overridden,
        hit,
        matchedPatterns
      };
    });

    const score = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;
    let tier = "gap";
    let feedbackTitle = "Lacunas encontradas — revise os pontos em vermelho e tente reexplicar!";
    if (wordCount < 6 && Object.keys(manualOverrides).length === 0) {
      tier = "short";
      feedbackTitle = "Resposta muito curta! Tente explicar com mais detalhes (Técnica Feynman).";
    } else if (score >= 85) {
      tier = "mastered";
      feedbackTitle = "Excelente domínio conceitual! Você cobriu os pontos-chave da prova.";
    } else if (score >= 65) {
      tier = "good";
      feedbackTitle = "Bom caminho! Faltou apenas 1 ponto importante para fechar 100%.";
    }

    return {
      score,
      tier,
      feedbackTitle,
      wordCount,
      criteriaResults,
      passed: score >= 70
    };
  }

  function buildAICorrectionPrompt(question, userAnswer) {
    return [
      `Sou estudante de Métodos Exatos (XMAC02 - UNIFEI) revisando para a prova de amanhã.`,
      `Por favor, corrija minha resposta conceitual (nota 0 a 10), aponte o que acertei, o que faltou e eventuais erros conceituais:`,
      ``,
      `Questão ${question.id} (${question.title}): ${question.prompt}`,
      ``,
      `Minha resposta: "${userAnswer || "(ainda não escrevi)"}"`,
      ``,
      `Referência dos slides: ${question.slides.join(", ")}`
    ].join("\n");
  }

  return {
    normalizeText,
    validateMC,
    validateVF,
    validateOpen,
    buildAICorrectionPrompt
  };
})();

// Diagramas SVG personalizados (Dual Coding) — 100% offline e nítidos
window.ModuleDiagrams = {
  m1_geometry: `
    <svg viewBox="0 0 680 190" class="diagram-svg" role="img" aria-label="Combinações e Gradiente">
      <defs>
        <marker id="arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
        </marker>
        <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e"/>
        </marker>
      </defs>
      <!-- Painel 1: Combinação Convexa vs Cônica -->
      <rect x="8" y="8" width="210" height="174" rx="12" fill="rgba(56,189,248,0.06)" stroke="rgba(148,163,184,0.25)"/>
      <text x="113" y="28" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Cônica vs. Convexa</text>
      <polygon points="40,155 185,65 185,155" fill="rgba(168,85,247,0.18)"/>
      <line x1="40" y1="155" x2="180" y2="68" stroke="#a855f7" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="40" y1="155" x2="185" y2="155" stroke="#a855f7" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="95" y1="120" x2="150" y2="155" stroke="#22c55e" stroke-width="3.5"/>
      <circle cx="95" cy="120" r="4.5" fill="#22c55e"/>
      <circle cx="150" cy="155" r="4.5" fill="#22c55e"/>
      <text x="128" y="102" fill="#c084fc" font-size="10.5">Cone (λ≥0)</text>
      <text x="64" y="172" fill="#4ade80" font-size="10.5">Segmento Convexo (Σλ=1)</text>

      <!-- Painel 2: Gradiente ortogonal -->
      <rect x="234" y="8" width="210" height="174" rx="12" fill="rgba(56,189,248,0.06)" stroke="rgba(148,163,184,0.25)"/>
      <text x="339" y="28" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">∇f Ortogonal às Curvas</text>
      <ellipse cx="335" cy="112" rx="70" ry="44" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="1.5"/>
      <ellipse cx="335" cy="112" rx="44" ry="27" fill="none" stroke="rgba(148,163,184,0.65)" stroke-width="1.5"/>
      <ellipse cx="335" cy="112" rx="18" ry="11" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="372" cy="95" r="4" fill="#f8fafc"/>
      <line x1="372" y1="95" x2="405" y2="75" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arr1)"/>
      <line x1="372" y1="95" x2="342" y2="113" stroke="#f43f5e" stroke-width="2.5" marker-end="url(#arr2)"/>
      <text x="394" y="66" fill="#38bdf8" font-size="11" font-weight="700">+∇f</text>
      <text x="318" y="130" fill="#fb7185" font-size="11" font-weight="700">−∇f</text>
      <text x="339" y="172" text-anchor="middle" fill="#94a3b8" font-size="10">−∇f = Máxima Descida</text>

      <!-- Painel 3: Curvatura da Hessiana -->
      <rect x="460" y="8" width="212" height="174" rx="12" fill="rgba(56,189,248,0.06)" stroke="rgba(148,163,184,0.25)"/>
      <text x="566" y="28" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Curvatura (Hessiana H)</text>
      <path d="M 480 65 Q 515 135 550 65" fill="none" stroke="#22c55e" stroke-width="2.5"/>
      <circle cx="515" cy="100" r="4" fill="#22c55e"/>
      <text x="515" y="120" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">H ≻ 0 (Mín)</text>
      <path d="M 580 115 Q 615 45 650 115" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
      <circle cx="615" cy="80" r="4" fill="#f59e0b"/>
      <text x="615" y="132" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">H ≺ 0 (Máx)</text>
      <text x="566" y="172" text-anchor="middle" fill="#94a3b8" font-size="10">H indefinida → Ponto de Sela</text>
    </svg>
  `,
  m2_contours: `
    <svg viewBox="0 0 680 180" class="diagram-svg" role="img" aria-label="Curvas de nível: Mínimo, Máximo e Sela">
      <rect x="8" y="8" width="210" height="164" rx="12" fill="rgba(34,197,94,0.06)" stroke="rgba(34,197,94,0.3)"/>
      <text x="113" y="28" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">Mínimo Local (H ≻ 0)</text>
      <ellipse cx="113" cy="96" rx="68" ry="44" fill="none" stroke="#22c55e" stroke-opacity="0.4" stroke-width="1.5"/>
      <ellipse cx="113" cy="96" rx="44" ry="28" fill="none" stroke="#22c55e" stroke-opacity="0.7" stroke-width="1.5"/>
      <ellipse cx="113" cy="96" rx="20" ry="13" fill="none" stroke="#4ade80" stroke-width="2"/>
      <circle cx="113" cy="96" r="4" fill="#4ade80"/>
      <text x="113" y="158" text-anchor="middle" fill="#cbd5e1" font-size="10">Valores c CRESCEM p/ fora (1→5→10)</text>

      <rect x="234" y="8" width="210" height="164" rx="12" fill="rgba(245,158,11,0.06)" stroke="rgba(245,158,11,0.3)"/>
      <text x="339" y="28" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Máximo Local (H ≺ 0)</text>
      <ellipse cx="339" cy="96" rx="68" ry="44" fill="none" stroke="#f59e0b" stroke-opacity="0.4" stroke-width="1.5"/>
      <ellipse cx="339" cy="96" rx="44" ry="28" fill="none" stroke="#f59e0b" stroke-opacity="0.7" stroke-width="1.5"/>
      <ellipse cx="339" cy="96" rx="20" ry="13" fill="none" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="339" cy="96" r="4" fill="#fbbf24"/>
      <text x="339" y="158" text-anchor="middle" fill="#cbd5e1" font-size="10">Valores c DIMINUEM p/ fora (10→5→1)</text>

      <rect x="460" y="8" width="212" height="164" rx="12" fill="rgba(244,63,94,0.06)" stroke="rgba(244,63,94,0.3)"/>
      <text x="566" y="28" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="700">Ponto de Sela (Indefinida)</text>
      <line x1="510" y1="54" x2="622" y2="138" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="622" y1="54" x2="510" y2="138" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="4 3"/>
      <path d="M 526 48 Q 566 86 606 48" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
      <path d="M 526 144 Q 566 106 606 144" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
      <path d="M 500 66 Q 552 96 500 126" fill="none" stroke="#a855f7" stroke-width="1.8"/>
      <path d="M 632 66 Q 580 96 632 126" fill="none" stroke="#a855f7" stroke-width="1.8"/>
      <circle cx="566" cy="96" r="4.5" fill="#fb7185"/>
      <text x="566" y="158" text-anchor="middle" fill="#cbd5e1" font-size="10">Hipérboles em X: sobe ↔ / desce ↕</text>
    </svg>
  `,
  m3_simplex_dual: `
    <svg viewBox="0 0 680 190" class="diagram-svg" role="img" aria-label="Poliedro Simplex 2D e Ciclo Primal-Dual">
      <defs>
        <marker id="arrSimp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#22c55e"/>
        </marker>
      </defs>
      <!-- Poliedro 2D -->
      <rect x="8" y="8" width="290" height="174" rx="12" fill="rgba(99,102,241,0.07)" stroke="rgba(148,163,184,0.25)"/>
      <text x="153" y="27" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Simplex: Saltos entre Vértices (SBFs)</text>
      <polygon points="48,152 175,152 220,98 148,54 48,76" fill="rgba(99,102,241,0.22)" stroke="#818cf8" stroke-width="2"/>
      <line x1="48" y1="152" x2="170" y2="152" stroke="#22c55e" stroke-width="3" marker-end="url(#arrSimp)"/>
      <line x1="175" y1="152" x2="216" y2="103" stroke="#22c55e" stroke-width="3" marker-end="url(#arrSimp)"/>
      <circle cx="48" cy="152" r="4.5" fill="#94a3b8"/>
      <circle cx="175" cy="152" r="4.5" fill="#4ade80"/>
      <circle cx="220" cy="98" r="6" fill="#fbbf24"/>
      <line x1="192" y1="48" x2="255" y2="138" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5 3"/>
      <text x="234" y="88" fill="#fbbf24" font-size="11" font-weight="700">x* (Ótimo)</text>
      <text x="153" y="173" text-anchor="middle" fill="#94a3b8" font-size="10">Pivô: c̄_q &lt; 0 entra | Razão mín. sai</text>

      <!-- Dualidade & KKT Bridge -->
      <rect x="314" y="8" width="358" height="174" rx="12" fill="rgba(16,185,129,0.06)" stroke="rgba(148,163,184,0.25)"/>
      <text x="493" y="27" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Mapa da Dualidade (Aula 14)</text>
      <rect x="332" y="42" width="136" height="52" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/>
      <text x="400" y="63" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">PRIMAL (Min cᵀx)</text>
      <text x="400" y="81" text-anchor="middle" fill="#cbd5e1" font-size="10">Ax ≥ b, x ≥ 0</text>

      <rect x="518" y="42" width="136" height="52" rx="8" fill="rgba(168,85,247,0.14)" stroke="#c084fc"/>
      <text x="586" y="63" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700">DUAL (Max bᵀy)</text>
      <text x="586" y="81" text-anchor="middle" fill="#cbd5e1" font-size="10">Aᵀy ≤ c, y ≥ 0</text>

      <text x="493" y="72" text-anchor="middle" fill="#4ade80" font-size="16" font-weight="700">⇄</text>
      <rect x="332" y="108" width="322" height="60" rx="8" fill="rgba(15,23,42,0.55)" stroke="rgba(148,163,184,0.25)"/>
      <text x="493" y="127" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Fraca: bᵀy ≤ cᵀx  |  Forte: bᵀy* = cᵀx* (Gap = 0)</text>
      <text x="493" y="144" text-anchor="middle" fill="#fbbf24" font-size="10.5">Primal Ilimitado ⇒ Dual Inviável (mas Inviável ⇒ Ilimit. OU Inviável!)</text>
      <text x="493" y="160" text-anchor="middle" fill="#94a3b8" font-size="10">Folga complementar: recurso c/ folga ⇒ shadow price yᵢ* = 0</text>
    </svg>
  `,
  m4_bb_gomory: `
    <svg viewBox="0 0 680 195" class="diagram-svg" role="img" aria-label="Árvore Branch-and-Bound e Corte de Gomory">
      <!-- Árvore B&B -->
      <rect x="8" y="8" width="360" height="179" rx="12" fill="rgba(99,102,241,0.07)" stroke="rgba(148,163,184,0.25)"/>
      <text x="188" y="26" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Branch-and-Bound (3 Tipos de Poda)</text>
      <line x1="188" y1="60" x2="96" y2="96" stroke="#94a3b8" stroke-width="1.8"/>
      <line x1="188" y1="60" x2="280" y2="96" stroke="#94a3b8" stroke-width="1.8"/>
      <line x1="96" y1="122" x2="54" y2="152" stroke="#94a3b8" stroke-width="1.8"/>
      <line x1="96" y1="122" x2="146" y2="152" stroke="#94a3b8" stroke-width="1.8"/>
      <!-- Raiz -->
      <rect x="132" y="34" width="112" height="28" rx="6" fill="#1e293b" stroke="#38bdf8"/>
      <text x="188" y="52" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="700">Raiz RL (x₁=2.6)</text>
      <!-- Filho Esq -->
      <rect x="44" y="96" width="104" height="26" rx="6" fill="#1e293b" stroke="#818cf8"/>
      <text x="96" y="113" text-anchor="middle" fill="#c7d2fe" font-size="10">x₁ ≤ 2 (Fracion.)</text>
      <!-- Filho Dir: Poda Infactibilidade -->
      <rect x="220" y="96" width="128" height="26" rx="6" fill="rgba(244,63,94,0.2)" stroke="#f43f5e"/>
      <text x="284" y="113" text-anchor="middle" fill="#fda4af" font-size="10" font-weight="700">x₁ ≥ 3: Infactível ✂</text>
      <!-- Neto 1: Integralidade -->
      <rect x="14" y="150" width="94" height="26" rx="6" fill="rgba(34,197,94,0.2)" stroke="#22c55e"/>
      <text x="61" y="167" text-anchor="middle" fill="#86efac" font-size="10" font-weight="700">Inteiro! (Inc.) ✂</text>
      <!-- Neto 2: Limite -->
      <rect x="116" y="150" width="114" height="26" rx="6" fill="rgba(245,158,11,0.2)" stroke="#f59e0b"/>
      <text x="173" y="167" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">RL ≤ Incumb. ✂</text>

      <!-- Corte de Gomory -->
      <rect x="384" y="8" width="288" height="179" rx="12" fill="rgba(244,63,94,0.06)" stroke="rgba(148,163,184,0.25)"/>
      <text x="528" y="26" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Plano de Corte (Gomory)</text>
      <!-- Poliedro RL -->
      <polygon points="424,160 612,160 562,56 424,78" fill="rgba(148,163,184,0.16)" stroke="#94a3b8" stroke-width="1.5"/>
      <!-- Pontos inteiros -->
      <circle cx="450" cy="140" r="4" fill="#4ade80"/><circle cx="495" cy="140" r="4" fill="#4ade80"/><circle cx="540" cy="140" r="4" fill="#4ade80"/><circle cx="585" cy="140" r="4" fill="#4ade80"/>
      <circle cx="450" cy="106" r="4" fill="#4ade80"/><circle cx="495" cy="106" r="4" fill="#4ade80"/><circle cx="540" cy="106" r="4" fill="#4ade80"/>
      <!-- Vértice fracionário cortado -->
      <circle cx="562" cy="56" r="5.5" fill="#fb7185"/>
      <line x1="484" y1="68" x2="612" y2="112" stroke="#f43f5e" stroke-width="2.5" stroke-dasharray="6 3"/>
      <text x="582" y="54" fill="#fda4af" font-size="10" font-weight="700">x*_RL cortado!</text>
      <text x="528" y="177" text-anchor="middle" fill="#86efac" font-size="10">Pontos inteiros intactos → rumo a conv(S)</text>
    </svg>
  `,
  m5_lagrangian: `
    <svg viewBox="0 0 680 185" class="diagram-svg" role="img" aria-label="Relaxação Lagrangiana e Subgradiente">
      <!-- Decomposição -->
      <rect x="8" y="8" width="290" height="169" rx="12" fill="rgba(168,85,247,0.07)" stroke="rgba(148,163,184,0.25)"/>
      <text x="153" y="27" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Relaxação Lagrangiana (Aula 22)</text>
      <rect x="26" y="42" width="254" height="36" rx="7" fill="rgba(244,63,94,0.16)" stroke="#fb7185"/>
      <text x="153" y="64" text-anchor="middle" fill="#fda4af" font-size="10.5" font-weight="700">Restrições Difíceis → FO com +λᵀ(b−Ax)</text>
      <text x="153" y="96" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="700">↓ Decompõe em blocos fáceis ↓</text>
      <rect x="26" y="108" width="118" height="40" rx="7" fill="rgba(34,197,94,0.14)" stroke="#4ade80"/>
      <text x="85" y="132" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">Subproblema 1</text>
      <rect x="162" y="108" width="118" height="40" rx="7" fill="rgba(34,197,94,0.14)" stroke="#4ade80"/>
      <text x="221" y="132" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">Subproblema 2</text>
      <text x="153" y="168" text-anchor="middle" fill="#94a3b8" font-size="10">MIN: L(λ) ≤ z*  |  MAX: L(λ) ≥ z*</text>

      <!-- Função Dual com Quinas -->
      <rect x="314" y="8" width="358" height="169" rx="12" fill="rgba(56,189,248,0.06)" stroke="rgba(148,163,184,0.25)"/>
      <text x="493" y="27" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">L(λ) Côncava com "Quinas" (Subgradiente)</text>
      <line x1="348" y1="148" x2="646" y2="148" stroke="#64748b" stroke-width="1.5"/>
      <line x1="348" y1="148" x2="348" y2="42" stroke="#64748b" stroke-width="1.5"/>
      <!-- Envoltória linear por partes -->
      <polyline points="354,132 428,74 510,58 592,86 640,126" fill="none" stroke="#38bdf8" stroke-width="3"/>
      <circle cx="428" cy="74" r="4.5" fill="#fbbf24"/>
      <circle cx="510" cy="58" r="5.5" fill="#4ade80"/>
      <circle cx="592" cy="86" r="4.5" fill="#fbbf24"/>
      <!-- Hiperplano de suporte na quina -->
      <line x1="454" y1="58" x2="566" y2="58" stroke="#4ade80" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="510" y="49" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">Ótimo Dual z_D (Quina!)</text>
      <text x="646" y="162" text-anchor="end" fill="#94a3b8" font-size="10">λ ≥ 0</text>
      <text x="493" y="168" text-anchor="middle" fill="#cbd5e1" font-size="10">g(λ) = b − Ax(λ)  |  λ^{k+1} = max(0, λ^k + t_k·g^k)</text>
    </svg>
  `
};
