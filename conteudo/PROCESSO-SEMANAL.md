# Processo semanal (combinado com a A.G. em 23/12/2026)

Uma sessão por post, com o nome "Post DD/MM – palavra-chave". Os 4 posts da semana (seg, ter, qui, sex, 7h) andam juntos.

## Etapa 1: candidatos (sessão do post, 30 itens)
1. Conferir se o tema compete com post já feito (`conteudo/posts/`).
2. Procurar primeiro no banco: `node _fonte-layout/extras/banco.js "palavra1|palavra2"`. No máximo 8 itens podem repetir de outros posts; preço sempre conferido de novo.
3. Completar na Amazon com Playwright, um perfil por sessão (`C:/Users/annag/.playwright-oquedar-<slug>`), ritmo lento. Captcha ou login: avisar a A.G. e deixar a janela aberta; nunca resolver.
4. Só itens presenteáveis, de qualidade, em estoque, categorias misturadas, sem estereótipo.
5. Gravar só em `_fonte-layout/pesquisa-<apelido>-candidatos.json` e `conteudo/pesquisas/<apelido>-candidatos.html` (modelo: `gatos-candidatos`). Não mexer em catálogo, pauta, posts nem fazer commit.
6. Parar e esperar a A.G. validar os produtos e mandar a capa.

## Etapa 2: depois da aprovação
1. Mercado Livre e Shopee dos aprovados, no Chrome da A.G.: **uma sessão por vez** (o navegador e as contas são um só). Links sempre de afiliado; Amazon com a tag `oquedar09-20`.
2. Texto no modelo do post `presente-barato`, com as regras do curso de SEO (memória `curso-seo-playbook`): title 50 a 60, meta 120 a 150, um H1, alt em todas as imagens, links internos, FAQ, schema.
3. Conferir com `OQD_AGORA`, commitar só os arquivos do post e enviar ao GitHub **antes** do dia. Sem envio, o post não sai.

## Etapa 3: no dia
- 7h: o robô "Despertador dos posts" publica.
- 7h15: a rotina do Claude confere o post no ar, pede a indexação no Search Console e prepara o pin para a A.G. aprovar.
