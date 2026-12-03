# Métodos Exatos (XMAC02) — Sistema de Estudo Acelerado

Aplicação web local (sem dependências externas) para revisão rápida da disciplina de **Métodos Exatos (UNIFEI)**, baseada nos 20 slides da pasta `slides/` e nas 77 questões de `lista_suprema.pdf`.

## Como iniciar o projeto

Pré-requisito: **Python 3** instalado (nenhuma biblioteca extra é necessária).

1. No terminal, entre na pasta do projeto e inicie o servidor local:

```bash
python3 app-estudo/server.py
```

*(Opcional: para usar outra porta, rode `python3 app-estudo/server.py 8080`.)*

2. Abra no navegador:

```
http://127.0.0.1:8765
```

3. Para encerrar o servidor, pressione `Ctrl + C` no terminal.

## Estrutura

- `app-estudo/` — Aplicação web interativa (Plano 24h, Mapas & Resumos SVG, Validador das 77 questões, Flashcards Leitner, Simulado Intercalado e Caderno de Erros).
- `slides/` — Slides originais das aulas (`aula1.pdf` a `aula23.pdf`), servidos automaticamente pelo app em `/slides/`.
- `lista_suprema.pdf` — Lista oficial de 77 exercícios conceituais, servida em `/lista_suprema.pdf`.
