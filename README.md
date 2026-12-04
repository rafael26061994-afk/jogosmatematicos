# 🧭 Jogos Matemáticos PIPA — 7º Ano (v13)

Website completo e autônomo com **7 jogos digitais do 7º Ano**, do componente AFMAT02 — Jogos Matemáticos / Programa PIPA — SEE-MG / Metodologia Mind Lab.

## Jogos incluídos

1. **Batalha dos Submarinos** (`jogos/batalha-submarinos.html`) — plano cartesiano e pares ordenados.
2. **Jogo Moonwalk** (`jogos/moonwalk.html`) — adição e subtração de números inteiros.
3. **Ratinhos** (`jogos/ratinhos.html`) — incógnitas, valores ocultos e álgebra inicial.
4. **Code Breaker** (`jogos/code-breaker.html`) — dedução lógica, análise combinatória e restrições numéricas.
5. **Perudo** (`jogos/perudo.html`) — probabilidade teórica/experimental e valor esperado.
6. **Cartão Vermelho** (`jogos/cartao-vermelho.html`) — razão, proporção e frações equivalentes.
7. **Mancala** (`jogos/mancala.html`) — aritmética modular, múltiplos e contagem cíclica.

## Padrão visual e estrutural v13

- Portal redesenhado no padrão visual do pacote Jogos Matemáticos PIPA v13 do 6º ano.
- Catálogo com filtros por bimestre e busca por jogo/conteúdo matemático.
- Cabeçalhos dos jogos e componentes globais com o sistema visual v13.
- Componentes pedagógicos próprios do 7º ano (Objetivo do Jogo e Regras do Jogo) preservados.
- Conteúdos, regras, controles, tabuleiros, lógica e textos originais dos sete jogos preservados; as alterações nas páginas de jogo se limitam à camada visual/acessibilidade/PWA e a ajustes de estabilidade/responsividade sem mudar as regras.
- Mancala: a previsão de destino agora atualiza apenas o destaque visual, sem reconstruir as covas sob o cursor e perder o clique do mouse.
- Code Breaker: o histórico mantém todas as colunas em uma área de rolagem horizontal própria em telas estreitas, sem alargar a página inteira.

## Acessibilidade preservada

- Painel compacto **♿ Acessibilidade**, no padrão v13.
- Ajuste do tamanho da fonte.
- Tema padrão, fundo branco e alto contraste.
- Leitura em voz alta em Português (`pt-BR`), botão de parar e narração automática do status.
- Integração com o intérprete VLibras.
- Os controles de acessibilidade ficam no painel para liberar espaço ao tabuleiro e ao conteúdo principal.

## Instalação e funcionamento offline

- `manifest.webmanifest` e ícones PIPA incluídos.
- `sw.js` instala os arquivos locais em cache e usa estratégia rede-primeiro, com cópia em cache como reserva offline.
- Depois da primeira visita com internet, portal, estilos, scripts e sete jogos podem ser carregados sem conexão. O VLibras depende de conexão externa.
- O cache usa o identificador `pipa-7ano-v13`, separado do pacote do 6º ano.

## Como publicar no GitHub Pages

1. Extraia o ZIP.
2. Envie **todo o conteúdo** para a raiz do repositório: `index.html`, `README.md`, `manifest.webmanifest`, `sw.js`, `assets/` e `jogos/`.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.
5. Salve e abra o endereço publicado com internet para instalar a versão atualizada.

Se o pacote anterior já estiver publicado, substitua os arquivos. Para forçar a atualização após uma instalação antiga, abra o site com internet e recarregue a página.

## Validação realizada

- 8 páginas (portal + 7 jogos) verificadas quanto à abertura, painel de acessibilidade e erros de JavaScript no Chromium.
- 7 ações principais testadas em navegador automatizado: disparo no plano cartesiano, movimento no Moonwalk, rolagem dos dados, tentativa no Code Breaker, lance no Perudo, coleta no Cartão Vermelho e semeadura no Mancala.
- Portal: filtros por bimestre, busca dos jogos e links do catálogo testados.
- 8 páginas verificadas em viewport móvel de 390 px; sem rolagem horizontal da página e com painel de acessibilidade funcional.
- Sintaxe dos scripts, referências locais, IDs, sete links do catálogo e 15 recursos locais do cache PWA verificados.

Os testes foram automatizados em Chromium e não substituem a conferência final em computadores e celulares físicos da escola. O VLibras usa um serviço externo e depende de internet.
