# Esboços da solução — Sistema de Gestão da Marmitaria

## 1. Objetivo

Desenvolver uma solução digital simples para substituir a organização manual de pedidos recebidos pelo WhatsApp, reduzindo erros de personalização, atrasos e dificuldades no controle financeiro.

## 2. Ideias consideradas

Durante a etapa de ideação, foram consideradas três possibilidades:

- **Painel de pedidos:** centralizar os pedidos em uma única interface, com informações dos clientes, produtos, quantidades e observações.
- **Fila da cozinha:** organizar os pedidos por status, permitindo identificar aqueles que aguardam preparação, estão sendo preparados ou estão prontos.
- **Controle financeiro:** apresentar valores totais, pagamentos confirmados e valores pendentes.

## 3. Solução escolhida

A solução escolhida foi um Web App com quatro áreas principais:

1. **Painel:** visão geral dos pedidos, indicadores e pesquisa.
2. **Cozinha:** acompanhamento da preparação dos pedidos.
3. **Entregas:** identificação dos pedidos prontos e em transporte.
4. **Financeiro:** acompanhamento do faturamento, pagamentos e pendências.

## 4. Fluxo de utilização proposto

1. O atendente cadastra o pedido e os dados do cliente.
2. Seleciona o tamanho, quantidade e personalizações da marmita.
3. Informa a forma de pagamento e o tipo de entrega.
4. O sistema calcula automaticamente o valor total.
5. O pedido aparece no painel e na fila da cozinha.
6. O responsável atualiza o status conforme o andamento.
7. O pagamento pode ser confirmado e acompanhado no financeiro.

## 5. Justificativa da escolha

A solução prioriza simplicidade, rapidez e facilidade de utilização. A centralização das informações reduz a dependência de mensagens dispersas, enquanto os status permitem acompanhar cada pedido.

O armazenamento local com LocalStorage foi escolhido para permitir uma primeira versão funcional sem depender de infraestrutura de servidor ou banco de dados externo.

## 6. Relação com os problemas identificados

| Problema | Funcionalidade proposta |
|---|---|
| Pedidos perdidos no WhatsApp | Painel centralizado |
| Personalizações esquecidas | Campo específico de personalizações |
| Atrasos na preparação | Fila da cozinha |
| Falta de visibilidade da entrega | Controle de status |
| Dificuldade de conferir pagamentos | Controle financeiro |
| Falta de visão do faturamento | Indicadores financeiros |

## 7. Resultado esperado

Espera-se que a aplicação reduza a desorganização operacional, facilite a conferência dos pedidos e proporcione maior controle sobre a rotina da marmitaria.