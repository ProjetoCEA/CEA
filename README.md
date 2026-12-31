# Projeto CEA

Site independente do Projeto CEA (Conhecendo a Engenharia de Alimentos), uma iniciativa de extensão do curso de Engenharia de Alimentos. A equipe do CEA administra o site e responde pelo conteúdo. A UFMS não participa da gestão deste domínio.

## 🎯 Objetivo
Divulgar conteúdos, ações e oportunidades relacionadas à Engenharia de Alimentos.

## 🌐 Acesse o site
https://projetocea.com.br/

## 🧱 Estrutura do projeto
- index.html → Página inicial
- /css → Estilos
- /js → Scripts
- /assets → Imagens e arquivos
- /pages → Páginas internas

## Desenvolvimento local

Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/. O site usa HTML, CSS e JavaScript e dispensa compilação.

## Publicação

O GitHub Pages serve o domínio definido em `CNAME`. Ao criar ou renomear uma página, confira os links internos, a URL canônica, o campo `og:url` e o arquivo `sitemap.xml`. Teste a navegação no celular e com teclado antes de publicar.

O [Desafio CEA](https://desafio.projetocea.com.br/) é mantido separadamente.

## 👥 Equipe
Projeto desenvolvido por acadêmicos do curso de Engenharia de Alimentos da UFMS.

## 🚀 Como contribuir
Leia o arquivo CONTRIBUTING.md

## 📄 Licença
Este projeto está sob a licença MIT.

## Publicar um artigo no Blog

Use Node.js 20 ou superior. A lista pública em `artigos.json` contém apenas artigos aprovados. Mantenha rascunhos fora do repositório. Adicione um objeto por artigo dentro dos colchetes, separando os objetos por vírgula.

```json
{
  "slug": "identificador-unico",
  "tema": "Ciência na cozinha",
  "titulo": "Título do artigo",
  "resumo": "Apresente a pergunta central do artigo.",
  "autor": "Nome de quem assina",
  "data": "2026-12-27",
  "capa": "",
  "alt": "",
  "secoes": [
    {"titulo": "Título da seção", "paragrafos": ["Primeiro parágrafo.", "Segundo parágrafo."]}
  ],
  "fontes": [
    {"nome": "Autor, título e ano da referência", "url": "https://example.org/"}
  ]
}
```

1. Substitua o exemplo pelas informações revisadas. Escolha **Tendências e inovação**, **Mitos e verdades**, **Ciência na cozinha**, **Sabores do Cerrado e do Pantanal**, **Segurança dos alimentos** ou **Engenharia e tecnologia**. Use um identificador permanente com letras minúsculas sem acentos, números e hífens. A data ordena os artigos e não agenda publicações.
2. Para incluir uma imagem autorizada, informe o caminho a partir da raiz, como `img/capa.webp`, e descreva a imagem em `alt`. Sem imagem, deixe os dois campos vazios.
3. Execute `node gerar-blog.mjs` na raiz. O comando gera páginas HTML individuais, busca, filtros, ordem cronológica, tempo de leitura aproximado e URLs no sitemap. Alterar apenas o JSON no GitHub não executa o gerador.
4. Confira os links, a autoria, as fontes e a prévia no celular. Publique juntos o JSON, as imagens, `pages/blog.html`, `pages/artigo-*.html` e `sitemap.xml`. Para retirar um artigo, remova sua entrada, gere novamente e retire também o HTML correspondente do repositório.

### Publicidade futura

O gerador reserva `apos-lista` após os cartões e `fim-artigo` após as referências. Ambos permanecem ocultos e sem código de anúncios. Antes de ativar, confirme a aprovação do domínio, revise a política e o consentimento para publicidade e configure os blocos responsivos do AdSense apenas nas páginas com conteúdo. Não reutilize a escolha de estatísticas para publicidade. Mantenha as áreas ocultas sem anúncio preenchido.
