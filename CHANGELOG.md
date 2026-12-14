# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
e [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

## [1.5.1] - 2026-12-14

### Alterado
- Topo: símbolo da RC2 com o anel girando (fixo ao rolar).
- Celular: o logo grande da abertura sai; a página começa pelo título.
- CSS com `?v=1.5.1` (o Nginx guarda CSS por 7 dias).

## [1.5.0] - 2026-12-14

### Adicionado
- Página inicial da RC2 Contábil (`/`), no padrão da página do RC2Pet, em azul-marinho
  e prata: serviços, como trabalhamos (com animação do fechamento do mês), ferramentas
  gratuitas, destaque do Instagram (notas fiscais em 2027), dúvidas, contato e botão
  fixo do WhatsApp. Sem dependências externas (atende a CSP atual).
- Logo prata com fundo transparente (`assets/img/logo-rc2-prata.png` e `simbolo-rc2-prata.png`).

### Alterado
- Nginx: a raiz deixa de redirecionar para a calculadora; `.jpg` entra no cache de 7 dias.
  **Na VPS**, o arquivo é gerenciado pelo certbot: apagar à mão a linha
  `location = / { return 302 /calculadora-simples/; }` e incluir `jpg` na regra de cache.
- Logo das calculadoras leva à página inicial.
- Ícone da aba (favicon) com o símbolo da RC2 em azul, na página inicial e nas calculadoras.

## [1.4.0] - 2026-11-27

### Adicionado
- Página "Ainda vale a pena ser MEI?" (`/calculadora-simples/mei.html`), para quem não
  tem conhecimento técnico: duas perguntas (o que faz e quanto fatura) e resposta
  em linguagem simples, com o custo como MEI e como microempresa, a tabela "se o
  faturamento crescer", o ponto de equilíbrio e a regra da tolerância de 20%.
  Detalhamento dos cálculos e das regras recolhido em "Ver os cálculos".
- Mensalidade do contador editável (padrão R$ 350,00), pró-labore, empregados e
  parte de serviços (comércio e serviços).
- Motor `mei.js` (funções puras, centavos inteiros), também usado pelo RC2 Gestão;
  testes em `test/mei.test.js`.
- Aba "MEI ou empresa?" na calculadora e no comparativo; botão no quadro do MEI.

### Alterado
- Scripts e CSS com `?v=1.4.0`.

## [1.3.0] - 2026-11-25

### Adicionado
- Quadro do MEI: escolha do ano de referência (2026, 2027, 2028) e opção de
  alterar manualmente o salário mínimo e o percentual do INSS para simular o
  DAS-MEI, com botão para restaurar os valores de referência.

### Alterado
- MEI conforme a LC 238/2026: limite anual de R$ 81 mil (2026), R$ 110 mil
  (2027) e R$ 140 mil (2028 em diante); até 2 empregados a partir de 2027.
- Salário mínimo de 2027 com a previsão do PLOA (R$ 1.741), marcado como
  estimativa até o decreto oficial.
- Valores do MEI e cálculo do DAS-MEI em centavos inteiros.
- Campos de valor formatados ao sair do campo: dinheiro como "R$ 1.234,56" e
  percentuais como "5,00%" (calculadora e comparativo), inclusive os valores
  iniciais das premissas.
- Scripts com `?v=1.3.0` para o navegador não usar JS antigo em cache.

## [1.2.1] - 2026-10-29

### Corrigido
- Comparativo de regimes: novo campo RBT12 (receita dos 12 meses anteriores),
  que passa a definir a faixa e a alíquota efetiva do Simples, o Fator R, o
  limite de R$ 4,8 milhões e o sublimite de R$ 3,6 milhões. Antes, a receita
  anual era usada como RBT12. Em branco, continua usando a receita anual.

## [1.2.0] - 2026-10-29

### Adicionado
- Comparativo de regimes na Reforma Tributária (`/calculadora-simples/comparar.html`):
  Simples (tudo no DAS), Simples com IBS/CBS por fora, Lucro Presumido e Lucro
  Real, de 2027 a 2033, com recomendação que considera o crédito de IBS/CBS
  aproveitado pelos clientes empresas. Tabelas dos Anexos I a V extraídas da
  LC 214/2025 (redação da LC 227/2026); premissas da CBS/IBS editáveis.
- Testes (`node --test test/calculo.test.js test/regimes.test.js`) e ferramenta
  de extração das tabelas da lei (`ferramentas/lc214/`).

### Alterado
- Calculadora do DAS: o ano do período de apuração escolhe as tabelas — até 2026
  as da LC 123/2006; a partir de 2027 as da LC 214/2025 (CBS e IBS no lugar de
  PIS/COFINS, IBS substituindo o ICMS/ISS de 2029 a 2033, 6ª faixa com 0,1 ponto
  a menos em 2027–2028). Monofásico e exportação passam a excluir CBS/IBS; acima
  do sublimite o IBS também sai do DAS; aviso sobre o Anexo II (só IPI mantido).
- Tabelas informativas mostram as alíquotas até 2026, 2027–2028 e de 2029 em diante.
- Calculadora: terceira aba com link para o comparativo.

## [1.1.0] - 2026-09-30

### Alterado
- HSTS ativo (HTTPS confirmado).
- Logs de acesso em `/var/log/nginx-rc2/` (retenção de ~13 meses para as
  estatísticas de visitas, geradas pelo `rc2-sistemas-site`).

## [1.0.0] - 2026-09-29

### Adicionado
- Site público da RC2 Contábil em `contabil.rc2sistemas.cloud`, estático e
  independente dos sistemas da VPS.
- Calculadora do Simples Nacional (versão simples e completa), migrada do
  repositório RCSystem-Racoes (onde estava em `/calculadora-simples/` até a v2.4.0).
- Configuração Nginx com CSP estrita, cabeçalhos de segurança e log de acesso
  com IP anonimizado.
