<div align="center">

<img src="docs/assets/readme/cabecalho-site.png" alt="Vetor Inteligência Aplicada — inteligência aplicada para sistemas críticos dos setores público e privado" width="100%">

**Site institucional da Vetor Inteligência Aplicada: apresenta as frentes de atuação, a pilha orientada à decisão responsável e os princípios de governança, nos temas claro e escuro.**

Vetor Inteligência Aplicada · Site público · <a href="https://vetoraplicada.com.br">vetoraplicada.com.br</a>

</div>

---

## Sumário

1. [O problema](#1-o-problema)
2. [O que o site apresenta](#2-o-que-o-site-apresenta)
3. [Destaques](#3-destaques)
4. [Arquitetura](#4-arquitetura)
5. [Pilha tecnológica](#5-pilha-tecnológica)
6. [Como rodar localmente](#6-como-rodar-localmente)
7. [Estrutura do repositório](#7-estrutura-do-repositório)
8. [Dados, fontes e licenças de terceiros](#8-dados-fontes-e-licenças-de-terceiros)
9. [Segurança e privacidade](#9-segurança-e-privacidade)
10. [Estado e próximos passos](#10-estado-e-próximos-passos)
11. [Licença e contato](#11-licença-e-contato)

---

## 1. O problema

Quem chega de fora precisa entender, em uma página, o que a empresa faz, como trata a decisão e onde está sediada. Um site institucional que mistura produto interno, detalhe de implementação e discurso comercial dificulta essa leitura.

Este repositório é o site institucional da **Vetor Inteligência Aplicada**. Ele apresenta a empresa, as frentes de atuação e os princípios de governança. Não é área logada, não é demonstração de produto e não publica documentação interna.

## 2. O que o site apresenta

| Seção | Conteúdo |
|---|---|
| **Abertura** | Propósito da empresa e registro com as capacidades de agentes de IA, interoperabilidade, dados geoespaciais e governança. |
| **Atuação** | Quatro frentes: agentes de IA auditáveis, engenharia de dados e interoperabilidade, inteligência geoespacial e monitoramento, e sistemas para políticas públicas. |
| **Arquitetura** | Pilha em quatro camadas, das fontes e dados à decisão humana, com trilha de auditoria. |
| **Governança** | Auditabilidade nativa, supervisão humana obrigatória, padrões abertos e portabilidade, e privacidade e LGPD desde a concepção. |
| **Institucional** | Dados da empresa, sede em Brasília/DF e contato. |
| **Tema** | Tema claro e tema escuro, com a preferência guardada no navegador, e menu adaptado para celular. |

## 3. Destaques

Capturas do site publicado em [https://vetor-ia.vercel.app](https://vetor-ia.vercel.app), em 1920×1080, nos temas claro e escuro.

### Abertura

![Abertura do site institucional no tema claro, com o título, o texto de apresentação e o registro de capacidades](docs/assets/readme/inicio-claro.png)

![Abertura do site institucional no tema escuro, com o título, o texto de apresentação e o registro de capacidades](docs/assets/readme/inicio-escuro.png)

*Abertura do site, com navegação, alternância de tema e o registro institucional.*

### Frentes de atuação

![Seção de frentes de atuação no tema claro, com os quatro cartões de atuação](docs/assets/readme/atuacao-claro.png)

![Seção de frentes de atuação no tema escuro, com os quatro cartões de atuação](docs/assets/readme/atuacao-escuro.png)

*As quatro frentes de atuação, em cartões de mesma hierarquia.*

### Arquitetura e governança

![Seção de arquitetura no tema escuro, com a pilha em quatro camadas e a trilha de auditoria, seguida dos princípios de governança](docs/assets/readme/arquitetura-escuro.png)

![Seção de arquitetura no tema claro, com a pilha em quatro camadas e a trilha de auditoria](docs/assets/readme/arquitetura-claro.png)

*Pilha operacional: fontes e dados, camada semântica, agentes auditáveis e decisão humana.*

## 4. Arquitetura

![Diagrama institucional em três camadas: fontes e dados; camada semântica e interoperabilidade; agentes auditáveis e decisão humana, com trilha de auditoria e princípios de governança](docs/assets/readme/arquitetura-site.png)

- **Fontes e dados.** Bases públicas, sistemas legados e dados geoespaciais.
- **Camada semântica e interoperabilidade.** Padrões abertos, contratos de API, terminologias e modelagem semântica.
- **Agentes auditáveis.** Citação de evidências, registro de decisão e retorno determinístico.
- **Decisão humana.** Revisão, validação e responsabilidade institucional.
- **Trilha de auditoria.** Registro das etapas, somente de acréscimo.

O site em si é uma página estática: HTML, CSS e JavaScript, sem etapa de build.

## 5. Pilha tecnológica

| Camada | Tecnologia |
|---|---|
| Página | HTML5, CSS3 e JavaScript, sem dependências |
| Tipografia | Inter e IBM Plex Sans / IBM Plex Mono |
| Publicação | Hospedagem estática na Vercel |

## 6. Como rodar localmente

Abra `index.html` no navegador ou sirva a pasta:

```bash
python3 -m http.server 8000
```

Depois, acesse [http://localhost:8000](http://localhost:8000).

## 7. Estrutura do repositório

| Caminho | Papel |
|---|---|
| `index.html` | Página institucional |
| `styles.css` | Estilos e temas claro e escuro |
| `script.js` | Alternância de tema e menu móvel |
| `assets/` | Ícones e marca do site |
| `vercel.json` | Publicação e cabeçalhos |
| `docs/assets/readme/` | Cabeçalho, diagrama e capturas deste README |

## 8. Dados, fontes e licenças de terceiros

O site apresenta dados institucionais públicos da empresa. Não há base operacional nem dado pessoal de terceiros. As fontes tipográficas são carregadas de serviço externo de fontes.

## 9. Segurança e privacidade

- A publicação define cabeçalhos de segurança em `vercel.json`.
- O site não tem formulário de coleta nem área autenticada.
- A preferência de tema fica apenas no navegador.

## 10. Estado e próximos passos

O site está publicado em [https://vetoraplicada.com.br](https://vetoraplicada.com.br) e em [https://vetor-ia.vercel.app](https://vetor-ia.vercel.app).

## 11. Licença e contato

Conteúdo institucional da **Vetor Inteligência Aplicada**. Todos os direitos reservados.

**VETOR INTELIGENCIA APLICADA INOVA SIMPLES (I.S.)** · CNPJ 70.889.043/0001-55 · <a href="https://vetoraplicada.com.br">vetoraplicada.com.br</a> · contato@vetoraplicada.com.br · Brasília/DF
