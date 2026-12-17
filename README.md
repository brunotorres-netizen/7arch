# Site 7arch

Site estático gerado a partir de dois arquivos de dados. Sem dependências: só Node 18+.

## Editar e publicar

1. Edite os dados:
   - `data/pacotes.json`: pacotes, faixas de m², preços, prazos, revisões, links de pagamento, tabela comparativa.
   - `data/site.json`: dados da empresa (CNPJ, CAU…), WhatsApp, link de agendamento, IDs do GA4 e do Meta Pixel, portfólio, bairros, empreendimentos e FAQ.
2. Gere as páginas: `npm run build`
3. Faça commit de tudo (as páginas geradas incluídas) e dê push. O GitHub Pages publica a raiz do repositório.

Não edite os `index.html` gerados à mão: o próximo build sobrescreve. O código está em `src/` (`lib.mjs` = layout e componentes, `build.mjs` = páginas).

## Pagamento

Cada pacote tem `checkout.pix` e `checkout.cartao` (ou um par por faixa de m²). Cole ali os links de pagamento do gateway, com o desconto de Pix já configurado no próprio link. Link vazio = o botão de pagar abre o WhatsApp com o resumo pronto. Configure no gateway o redirecionamento após pagamento para `/obrigado/`.

## Pendências

- Campos entre colchetes em `data/site.json` (razão social, CNPJ, endereço, arquiteta, CAU). Aparecem destacados no rodapé, no checkout e nas páginas legais até serem preenchidos.
- Fontes Kollektif: coloque `Kollektif-Bold.woff2` (e opcionalmente `Kollektif.woff2`) em `assets/fonts/` e rode o build. Até lá, os títulos usam Lato.
- `agendamento_url` (Calendly, Google Agenda…), `medicao.ga4` e `medicao.meta_pixel`. A medição só carrega depois do aceite de cookies.
- Empreendimentos: o exemplo tem `"publicar": false` (gera página com noindex). Duplique, preencha e marque `true`.
- `sob_medida.referencia` em `data/site.json`: faixa de preço por m² mostrada em /sob-medida (hoje R$ 150 a R$ 250/m², a validar).
- Textos legais: revisar com advogado, em especial a regra de início antes do 8º dia.
