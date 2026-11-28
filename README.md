# Receitas da Vovó Joana

## Páginas de receitas e SEO

O catálogo inclui 14 receitas existentes e duas sugestões extras, todas com fotografia publicável e JSON-LD Recipe. As páginas são geradas no build, com sitemap, robots e URLs canônicas. Os campos desconhecidos são nulos no catálogo, incluindo avaliações, calorias e os tempos separados de muitas receitas.

Defina `NEXT_PUBLIC_SITE_ORIGIN` com o domínio público e `JOANA_BASE_PATH` apenas quando a hospedagem usar um subdiretório. Se usar subdiretório, publique também o robots.txt na raiz do domínio e confirme que aponta para o sitemap desse subdiretório.

O formulário requer `NEXT_PUBLIC_CONTACT_ENDPOINT`, uma URL pública de um provedor que aceite POST multipart, CORS e faça a entrega da mensagem. Use proteção antispam no provedor. Sem a configuração, o formulário fica indisponível. Revise a política com os dados do responsável, o provedor, os prazos e a configuração real de cookies antes de ativar a coleta ou anunciar. Este projeto não conecta AdSense.

## Mapa visual

| Ordem | Desktop | Celular |
| --- | --- | --- |
| 1 | Capa com pão de queijo e relógio | Capa com retrato, feijoada e estatísticas |
| 2 | Feijoada, pudim e coxinha em destaque | Destaques em coluna com pão de queijo |
| 3 | Categorias em lista | Categorias em duas colunas |
| 4 | História da Vovó Joana | Retrato e história em coluna |
| 5 | Quadro de bilhetes | Quadro vertical |
| 6 | Dicas de cozinha | Dicas em linhas |
| 7 | Carta da Vovó | Carta e rodapé no mesmo painel das dicas |

Os PNGs originais preservam tipografia, cor, textura e sombras do desenho. Não é possível identificar com certeza o nome da fonte dos títulos ou recuperar suas propriedades de edição a partir do PNG. Os controles abertos usam Georgia e os valores creme #FBEFDF, carvão quente #29150E, terracota #A53312 e oliva #465620. São valores escolhidos para os controles, não medições dos originais.

## Arquivos

```
app/
  layout.jsx
  page.jsx
  references.js
  stage.jsx
  style.css
public/
  luz-estudio.hdr
  ref/
    d0.webp até d6.webp
    m0.webp até m5.webp
  pratos/
next.config.mjs
postcss.config.mjs
package.json
package-lock.json
README.md
```

## Executar

```sh
npm ci
npm run dev
```

Abra http://localhost:3000. Execute `npm run build` para exportar a pasta `out` e publique seu conteúdo na raiz de um host estático. O conteúdo da referência é uma imagem por seção. Controles acessíveis sobre as imagens abrem painéis HTML reais.

O modelo 3D é opcional. Coloque os arquivos em `public/` e defina as variáveis `NEXT_PUBLIC_FEIJOADA_GLB`, `NEXT_PUBLIC_PUDIM_GLB`, `NEXT_PUBLIC_COXINHA_GLB` ou `NEXT_PUBLIC_PAO_GLB` com caminhos como `/pudim.glb` antes do build. O painel usa iluminação HDR local, órbita e zoom. Sem GLB configurado, o painel mostra a fotografia correspondente.

As artes em WebP usam compressão sem perdas. Somente as imagens compatíveis com a largura da tela são solicitadas, com carregamento sob demanda após a capa.

O formulário de e-mail depende de um provedor externo para registrar inscrições.
