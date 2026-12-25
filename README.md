# Vetor Inteligência Aplicada — Site institucional

Site institucional da **Vetor Inteligência Aplicada** (VETOR INTELIGENCIA APLICADA INOVA SIMPLES (I.S.), CNPJ 70.889.043/0001-55), com sede em Brasília/DF.

**Site publicado:** https://vetoraplicada.com.br

## Sobre a empresa

A Vetor Inteligência Aplicada desenvolve soluções de IA aplicada, engenharia de dados e sistemas auditáveis para sistemas críticos dos setores público e privado. As frentes de atuação são:

- **Agentes de IA auditáveis** — automação documental e suporte operacional com citação de evidências, rastreabilidade de decisão e fallback determinístico.
- **Engenharia de dados e interoperabilidade** — arquiteturas orientadas a padrões abertos (OpenAPI, APIs REST, modelagem semântica e integração com sistemas legados).
- **Inteligência geoespacial e monitoramento** — cruzamento territorial, análise ambiental e painéis operacionais para tomada de decisão.
- **Sistemas para políticas públicas** — plataformas com foco em transparência, governança de dados e conformidade regulatória.

Princípios de projeto: auditabilidade nativa, supervisão humana obrigatória, padrões abertos e portabilidade, e privacidade e LGPD desde a concepção.

## Stack

- HTML5, CSS3 e JavaScript puro (sem etapa de build e sem dependências).
- Tipografia: Inter e IBM Plex Sans / IBM Plex Mono (Google Fonts).
- Tema claro e tema escuro, com preferência salva no navegador e menu adaptado para celular.
- Hospedagem estática na Vercel, com cabeçalhos de segurança definidos em `vercel.json`.

## Estrutura

```text
vetor-ia/
├── index.html          # Página institucional (atuação, arquitetura, governança e dados institucionais)
├── styles.css          # Estilos e temas claro/escuro
├── script.js           # Alternância de tema e menu móvel
├── vercel.json         # Configuração de publicação e cabeçalhos
├── assets/
│   └── favicon.svg     # Ícone do site
└── README.md
```

## Executar localmente

Basta abrir `index.html` no navegador ou servir a pasta com um servidor estático:

```bash
python3 -m http.server 8000
```

Depois, acesse http://localhost:8000.

## Contato

contato@vetoraplicada.com.br · Brasília, DF — Brasil
