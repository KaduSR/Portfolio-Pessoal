# Kadu Dev — aplicações demonstrativas

Duas aplicações independentes foram escritas para a galeria:
- \`kadu-menu-demo\`: cardápio e pedido de teste, com PostgreSQL.
- \`kadu-agenda-demo\`: catálogo de serviços e reservas de teste, com PostgreSQL.

Os repositórios \`fullstackweek-donalds\` e \`fullstackweekend-aparatus\` foram usados somente como referência de escopo e fluxo de produto. O código, textos, marcas, dados e elementos visuais destas demonstrações foram escritos de forma independente.

## Limites funcionais
- O menu registra pedidos demonstrativos; não há cobrança, entrega ou restaurante real.
- A agenda registra apenas reservas demonstrativas; não há unidade real, notificação ou pagamento.
- Não inserir dados pessoais reais nas demonstrações.

## Hospedagem
- \`menu.kadudev.com\` — projeto Docker \`kadu-menu-demo\`.
- \`agenda.kadudev.com\` — projeto Docker \`kadu-agenda-demo\`.

Os bancos usam volumes independentes e redes internas. O acesso público acontece exclusivamente pelo Traefik com HTTPS.
