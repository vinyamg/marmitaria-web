# Marmitaria Web — Sistema de Gestão de Pedidos
**Aplicação publicada:** https://vinyamg.github.io/marmitaria-web/  
**Quadro**: https://github.com/users/vinyamg/projects/2  
**Repositório:** https://github.com/vinyamg/marmitaria-web
## 1. Sobre o projeto

O Marmitaria Web é uma aplicação desenvolvida para auxiliar pequenas marmitarias no gerenciamento de pedidos, organização da cozinha, controle de entregas e acompanhamento financeiro.

O projeto surgiu a partir do cenário de uma pequena marmitaria que enfrenta dificuldades para organizar pedidos recebidos pelo WhatsApp, controlar personalizações, acompanhar pagamentos e evitar atrasos.

A proposta é centralizar essas operações em uma interface simples, intuitiva e acessível pelo navegador.

## 2. Objetivos

- Centralizar os pedidos em um único sistema.
- Reduzir erros relacionados às personalizações dos clientes.
- Organizar a fila de preparação da cozinha.
- Facilitar o acompanhamento das entregas.
- Melhorar o controle de pagamentos e faturamento.

## 3. Funcionalidades

### Painel de pedidos
- Cadastro de pedidos.
- Identificação dos clientes.
- Seleção do tamanho e quantidade das marmitas.
- Registro de personalizações e observações.
- Cálculo automático do valor total.
- Pesquisa e filtragem de pedidos.

### Cozinha
- Visualização dos pedidos aguardando preparação.
- Atualização do status dos pedidos.
- Organização do fluxo de preparação.

### Entregas
- Identificação de pedidos prontos.
- Acompanhamento dos pedidos em entrega.

### Financeiro
- Visualização do faturamento.
- Identificação de pagamentos confirmados.
- Controle de valores pendentes.
- Separação dos valores por forma de pagamento.

## 4. Tecnologias utilizadas

- HTML5 — estrutura da aplicação.
- CSS3 — estilização e responsividade.
- JavaScript — lógica e funcionalidades.
- LocalStorage — persistência local dos pedidos.
- Vitest — testes automatizados.
- Git e GitHub — versionamento e armazenamento do código.

## 5. Estrutura do projeto

```text
marmitaria-web/
├── docs/
│   ├── design-sprint/
│   │   ├── jornada-atual.md
│   │   ├── esbocos.md
│   │   └── testes-prototipo.md
│   └── scrum-kanban/
│       ├── product-backlog.md
│       └── sprints.md
├── src/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── app.js
│       ├── pedidos.js
│       ├── caixa.js
│       └── storage.js
├── tests/
│   └── app.test.js
├── package.json
├── package-lock.json
└── README.md
```

## 6. Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- Navegador atualizado

### Instalação

Clone o repositório:

```bash
git clone https://github.com/vinyamg/marmitaria-web.git
```

Entre na pasta:

```bash
cd marmitaria-web
```

Instale as dependências:

```bash
npm install
```

### Executar a aplicação

A partir da raiz do projeto, execute:

```bash
cd src
python3 -m http.server 8000
```

Acesse pelo navegador:

```text
http://localhost:8000
```

Para encerrar o servidor, utilize `Ctrl + C` no terminal.

## 7. Testes automatizados

O projeto utiliza Vitest para verificar regras importantes da aplicação.

Para executar os testes:

```bash
npm test
```

Os testes implementados verificam:

1. Cálculo correto do valor dos pedidos, incluindo taxa de entrega.
2. Cadastro de pedidos com suas respectivas personalizações.
3. Alteração do status dos pedidos.
4. Cálculo do faturamento, valores pagos e pendentes.

Na execução realizada durante o desenvolvimento, os quatro testes automatizados foram aprovados.

## 8. Metodologias ágeis e XP

O desenvolvimento foi organizado com base em práticas de Scrum e Kanban.

O Product Backlog foi estruturado utilizando histórias de usuário e critérios de aceitação.

O planejamento foi dividido em duas Sprints, com acompanhamento das atividades em um quadro Kanban e definição de limite de trabalho em andamento (WIP).

Também foram aplicadas práticas relacionadas à Programação Extrema (XP), incluindo desenvolvimento incremental, versionamento com Git e testes automatizados.

Os testes automatizados foram adicionados após a implementação inicial das funcionalidades, não caracterizando a aplicação integral do ciclo TDD desde o início.

## 9. Design Sprint e usabilidade

Foi analisada a jornada atual de atendimento da marmitaria, identificando problemas relacionados à organização dos pedidos, personalizações, preparação, entregas e pagamentos.

A partir dessa análise, foram elaboradas propostas de solução e implementada uma aplicação funcional.

Foram realizados testes de utilização com dois participantes, que simularam operações de cadastro, acompanhamento de pedidos e controle financeiro.

Ambos conseguiram concluir as atividades propostas sem dificuldades e não apresentaram sugestões de melhoria.

## 10. Uso de Inteligência Artificial

Ferramentas de Inteligência Artificial foram utilizadas como apoio durante o desenvolvimento, principalmente para:

- Auxiliar na estruturação dos arquivos e organização do projeto.
- Sugerir implementações em HTML, CSS e JavaScript.
- Apoiar a criação dos testes automatizados.
- Auxiliar na documentação e organização das metodologias ágeis.
- Identificar e corrigir erros durante o desenvolvimento.

As decisões sobre funcionalidades, tecnologias, estrutura e requisitos foram acompanhadas e avaliadas durante o desenvolvimento do projeto.

A aplicação foi executada e testada pelo desenvolvedor, incluindo a realização de testes manuais e automatizados.

## 11. Limitações e melhorias futuras

A versão atual utiliza LocalStorage, portanto os dados ficam armazenados localmente no navegador e não são compartilhados entre dispositivos.

Outras limitações incluem:

- Ausência de autenticação de usuários.
- Ausência de banco de dados remoto.
- Ausência de integração com sistemas de pagamento.
- Ausência de sincronização entre diferentes dispositivos.

Como melhorias futuras, podem ser implementados banco de dados, autenticação, relatórios financeiros mais completos e integração com serviços externos.

## 12. Repositório

Projeto desenvolvido como atividade acadêmica da disciplina de metodologias ágeis.

**GitHub:** https://github.com/vinyamg/marmitaria-web