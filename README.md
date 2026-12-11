# Gestão de Açougue

App de gestão para açougue (HTML + JavaScript, sem servidor e sem instalação).

- **Desossa por @**: custo por kg descontando a perda, valor jogado fora e preço sugerido de cada corte
- **Cortes**: preços, quarto (traseiro/dianteiro) e qualidade (1ª/2ª), peça emendada
- **Vendas**: venda do dia, compras e despesas (com despesas que se repetem todo mês)
- **Resumo**: faturamento, gastos e lucro por mês, com comparação mês a mês
- **Tabela de preços**: para imprimir ou compartilhar
- **Funciona sem internet** (service worker) e pode ser instalado na tela inicial
- Backup em JSON; os dados ficam no aparelho de quem usa

Arquivos: `index.html`, `sw.js`, `manifest.webmanifest` e os ícones `.png`. Publique a pasta em qualquer hospedagem estática (GitHub Pages, Netlify).
