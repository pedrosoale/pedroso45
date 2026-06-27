# PEDROSO 4.5

Pagina estatica de convite de aniversario pronta para GitHub Pages.

## Arquivos

- `index.html`: estrutura e textos do convite.
- `style.css`: visual responsivo, moldura, cores e detalhes decorativos.
- `script.js`: aviso caso o link do Google Forms ainda esteja como placeholder e acionamento do player de musica.
- `pedroso.jpeg`: imagem de referencia usada como detalhe visual discreto no layout.

## Como publicar no GitHub Pages

1. Crie um repositorio no GitHub.
2. Envie todos os arquivos da pasta `pedroso45` para o repositorio.
3. No GitHub, abra `Settings`.
4. Acesse `Pages`.
5. Em `Build and deployment`, selecione `Deploy from a branch`.
6. Escolha a branch principal, normalmente `main`, e a pasta `/root`.
7. Salve. O GitHub mostrara a URL da pagina publicada.

Se esta pasta ficar dentro de um repositorio maior, publique a partir da branch que contem `pedroso45` e acesse a URL usando o caminho `/pedroso45/`.

## Onde trocar o link do Google Forms

No arquivo `index.html`, procure por:

```html
href="LINK_DO_GOOGLE_FORMS"
```

Substitua `LINK_DO_GOOGLE_FORMS` pelo link publico do seu formulario.

Exemplo:

```html
href="https://docs.google.com/forms/d/e/SEU_FORMULARIO/viewform"
```

No Google Forms, use o botao `Enviar`, escolha o icone de link e copie a URL gerada.

## Onde alterar textos do convite

Edite o arquivo `index.html`.

Os principais textos ficam nestes trechos:

- Titulo: `PEDROSO 4.5`
- Subtitulo: `(quarenta e cinco anos)`
- Chamada: `Mais um ano, mais historias...`
- Data: `04 de julho`
- Horario: `a partir das 12h`
- Cardapio: `Feijoada`
- Bebida: `Traga o seu cooler com a sua bebida favorita.`
- Localizacao: link `Ver localizacao no mapa`
- Musica: `data-youtube-src` no bloco do player do YouTube
- Frase final: `Sua presenca e o principal ingrediente dessa comemoracao!`

## Observacao

O projeto usa apenas HTML, CSS e JavaScript simples, sem backend, banco de dados, frameworks ou dependencias externas obrigatorias.
