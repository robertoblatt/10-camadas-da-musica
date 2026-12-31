# Dez Camadas da Música

Laboratório de Escuta inspirado no vídeo **10 Levels of Advanced Listening**, de Nahre Sol.

> O percurso oficial preserva a sequência, os exemplos e as observações da pesquisadora. O participante escuta e registra suas próprias impressões antes de revelar as observações de Nahre Sol.

## Tecnologias
- HTML
- CSS
- JavaScript (ES modules)
- Armazenamento local das respostas nesta primeira versão

## Executar localmente
Abra a pasta com um servidor HTTP local (por exemplo, a extensão Live Server do VS Code). Como os arquivos JavaScript usam módulos ES, não abra o `index.html` diretamente como `file://`.

## Estrutura
- `index.html`: ponto de entrada
- `src/styles.css`: identidade visual alinhada ao aplicativo Ouvidos dos Surdos do Ruba
- `src/data.js`: níveis, perguntas, exemplos e referências
- `src/app.js`: navegação, players, registro das respostas e revelação das observações
- `docs/`: decisões editoriais e inventário de mídia
- `assets/audio/nivel-10/`: áudio anônimo do Nível 10 (arquivos ainda precisam ser adicionados ao repositório)

## Estado desta primeira versão
A interface inicial e o fluxo pedagógico estão implementados. Links que ainda precisam de validação estão marcados nos dados e na documentação; não foram inventados. Os arquivos MP3 enviados na conversa ainda não foram transferidos para o GitHub. Por seu tamanho, o armazenamento definitivo deverá usar Git LFS ou hospedagem de áudio externa.

## Referência principal
[10 Levels of Advanced Listening — Nahre Sol](https://youtu.be/blWnqtNxhYA)

Nome editorial: **Dez Camadas da Música**.

## Publicação
O site é publicado pelo GitHub Pages usando GitHub Actions. A origem de publicação deve permanecer configurada como **GitHub Actions** em Settings → Pages.
