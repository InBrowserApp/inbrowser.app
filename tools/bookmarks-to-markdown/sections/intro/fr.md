## Exporter les favoris de Chrome, Edge ou Firefox

Dans Chrome, ouvrez le gestionnaire de favoris et sélectionnez **Exporter les favoris** dans son menu. Dans Edge, ouvrez les favoris et choisissez **Exporter les favoris**. Dans la bibliothèque de Firefox, utilisez **Importation et sauvegarde** pour exporter les marque-pages au format HTML. Les sauvegardes JSON de Firefox utilisent un autre format.

Déposez le fichier HTML ici. Vérifiez le code source Markdown, puis copiez-le dans une note ou téléchargez `bookmarks.md`. Vous pouvez ouvrir le fichier dans Obsidian ou ajouter la liste à un README. Pour vérifier le rendu, collez le texte dans l’[aperçu Markdown](/fr/tools/markdown-previewer/).

## Comment les dossiers deviennent une liste Markdown

Chaque dossier nommé devient un élément de liste en gras. Ses liens apparaissent en retrait en dessous, dans l’ordre de l’export. Voici par exemple le résultat pour un favori nommé MDN dans le dossier « À lire ».

```text
- **À lire**
  - [MDN](<https://developer.mozilla.org/>)
```

Les liens en double restent à leur place. Si un lien n’a pas de titre, son adresse sert de libellé. Les chevrons qui encadrent l’adresse permettent de conserver les parenthèses dans le lien. Pour obtenir un tableau avec les chemins des dossiers et les dates, utilisez le [convertisseur de favoris en CSV](/fr/tools/bookmarks-to-csv-converter/).

## Quels liens sont inclus ?

Utilisez un fichier HTML de favoris exporté depuis votre navigateur, encodé en UTF-8 et limité à 20 Mio. Les listes très longues ou comportant de nombreux niveaux peuvent dépasser la limite de conversion. Seules les adresses HTTP et HTTPS sans identifiants de connexion intégrés sont incluses. Les marque-pages qui exécutent du code (bookmarklets), les fichiers locaux et les pages de paramètres du navigateur sont ignorés. Les icônes, les descriptions et les dates sont exclues.

Le convertisseur lit le fichier dans votre navigateur sans consulter les pages enregistrées ni télécharger les icônes. Avant de partager le Markdown, vérifiez si le texte contient des liens privés ou des jetons d’accès.
