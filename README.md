# BRASA — Hamburgueria Premium
Template demonstrativo original e vendável, em português brasileiro. Uma experiência cinematográfica sobre o smash que também funciona como aplicação de cardápio e pedidos. **Não representa um restaurante real; nenhum preço, endereço, prazo ou envio é real.** BRASA é apenas o nome da vitrine de portfólio, não uma alegação de propriedade ou exclusividade de marca. Substitua pelo nome autorizado do cliente e sua tagline em `src/config.ts` antes da publicação comercial; o repositório pode manter seu nome.

## Funcionalidades
- Capítulos, progresso de rolagem e sequência GSAP ScrollTrigger fixada da chapa, queijo e burger completo; anatomia fotográfica de seis camadas com montagem/desmontagem por botão e destaques por mouse, toque e teclado; suporte a movimento reduzido.
- Cardápio pesquisável, filtros, favoritos persistidos, detalhes de produtos, fotos originais WebP em todos os itens atuais e montador fotográfico com cálculo em centavos. Itens futuros sem foto usam cards compactos.
- Carrinho persistido localmente, quantidades, entrega/retirada, taxa e frete grátis, cupom demo **BRASA10** (10% sobre subtotal), formulário validado, resumo copiável e checkout WhatsApp configurável. Estado de pedido é **simulação local**; não há backend, pagamento, rastreamento nem envio automático.
- Horário calculado no fuso configurado, previsão demonstrativa, FAQ, SEO e layout responsivo.

## Rodar
Node 22+ e npm. `npm ci`, `npm run dev`, `npm run typecheck`, `npm test`, `npm run build`, `npm run preview`. Build estático em `dist/`. No GitHub Pages, configure Settings → Pages → Source: GitHub Actions; execute o workflow Publicar demo BRASA. O Vite utiliza caminhos relativos.

## Personalizar antes de entregar
1. Em `src/config.ts`, substitua marca (`name`), slogan (`tagline`), descrição, URL final (`siteUrl`), imagem social (`socialImage`), foto base do montador (`builderImage`), cores, timezone, dias e horários, tempo de preparo, endereço, categorias, itens, ingredientes, preços em centavos, opções do montador, taxa, mínimo de entrega grátis e cupom. Horários configurados no mesmo dia; adapte a lógica para expediente atravessando meia-noite.
2. Configure `restaurant.whatsapp` com DDI + DDD + número (somente dígitos). Sem número, o checkout não abre WhatsApp. Teste com número do cliente autorizado e revise a operação; não remova avisos demo até validar os dados. Não adicione chaves ou credenciais ao frontend.
3. Troque conteúdos de história, FAQ, textos, favicon e arte em `public/images` por material aprovado. O title, description, Open Graph e Twitter são gerados no HTML pelo Vite a partir da configuração (sem rótulo de demo no preview); mantenha os avisos de demonstração dentro da página enquanto o site não for comercialmente validado. As fotografias desta demo foram geradas originalmente por IA, sem marcas de terceiros; anatomia composta por seis recortes WebP com transparência, gerados originalmente por IA. Nenhum material do reel foi copiado.
4. Confira alergênicos, horários, disponibilidade, valores e áreas/taxa de entrega com o estabelecimento; não trate estimativa como garantia. Campos pessoais do formulário não persistem; o carrinho e favoritos ficam no dispositivo. Em produção, publique aviso de privacidade e política comercial apropriados antes de receber dados pelo WhatsApp.
5. Este template é frontend estático: para pedidos registrados, estoque, pagamento, rastreamento verdadeiro ou administração multiusuário, contrate/implemente integração real com backend. Não simule isso como serviço operacional.
6. A demo é vitrine do projeto; condições de licenciamento e comercialização devem ser definidas pelo proprietário com cada comprador. Verifique disponibilidade jurídica da marca antes de usar comercialmente.

## Stack
React, Vite, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Lucide, Vitest. Nenhum serviço pago ou credencial necessária. Layout, assets e identidade demonstrativos originais. 
