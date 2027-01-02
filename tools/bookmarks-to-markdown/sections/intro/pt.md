## Como exportar favoritos do Chrome, Edge ou Firefox

No Chrome, abra o Gerenciador de favoritos e escolha **Exportar favoritos** no menu. No Edge, abra Favoritos e escolha **Exportar favoritos**. No Firefox, abra a biblioteca de favoritos e use **Importar e backup** para exportar os favoritos em HTML. O backup em JSON do Firefox usa outro formato.

Solte o arquivo HTML aqui. Confira o código-fonte Markdown e copie o texto para uma nota ou baixe `bookmarks.md`. Você pode abrir o arquivo no Obsidian ou adicionar a lista a um README. Para conferir o resultado, cole o texto no [visualizador de Markdown](/pt/tools/markdown-previewer/).

## Como as pastas viram uma lista em Markdown

Cada pasta com nome vira um item em negrito na lista. Os links aparecem logo abaixo, com recuo e na mesma ordem do arquivo exportado. Veja como fica um favorito chamado MDN dentro da pasta Leitura.

```text
- **Leitura**
  - [MDN](<https://developer.mozilla.org/>)
```

Os links repetidos continuam em suas posições. Se o link não tiver título, o endereço aparece como texto do link. Os sinais de menor e maior que envolvem o endereço evitam que os parênteses interrompam o link. Para obter uma planilha com os caminhos das pastas e as datas, use o [conversor de favoritos para CSV](/pt/tools/bookmarks-to-csv-converter/).

## Quais links entram na lista?

Use um arquivo HTML de favoritos de até 20 MiB exportado do navegador em UTF-8. Listas muito grandes ou com muitos níveis podem ultrapassar o limite de conversão. Só entram na lista endereços HTTP e HTTPS sem credenciais de acesso embutidas. O conversor ignora favoritos que executam código (bookmarklets), arquivos locais e páginas de configurações do navegador. Ícones, descrições e datas ficam de fora.

O conversor lê o arquivo no navegador sem visitar as páginas salvas nem baixar os ícones. Antes de compartilhar o Markdown, verifique se há links privados ou tokens de acesso.
