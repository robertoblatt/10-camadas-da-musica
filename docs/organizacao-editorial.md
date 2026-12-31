# Organização editorial

## Princípio de preservação

O percurso oficial segue a sequência das músicas e das perguntas do vídeo original de Nahre Sol. Não reorganizar os dez níveis nem introduzir o embaralhamento nesta etapa.

## Sequência pedagógica de cada nível

1. Cabeçalho com palavra-chave em destaque, pergunta orientadora em cor de ênfase e título explicativo em terceiro nível.
2. Cards de todos os exemplos oficiais daquele nível.
3. Em cada card: player da música, campo de impressão pessoal, botão para salvar e, depois do registro, botão para revelar a síntese escrita das observações de Nahre Sol.
4. A síntese escrita permanece dentro do card da música correspondente e deve ser suficientemente desenvolvida para explicar o que a pesquisadora percebe, sem se apresentar como citação literal.
5. Card compacto de contribuição musical, opcional e recolhido por padrão.
6. Seção final de vídeo com os trechos específicos do comentário original correspondentes aos exemplos oficiais.
7. A seção de vídeo só libera os players quando todas as impressões dos exemplos oficiais daquele nível estiverem salvas. A contribuição musical não é pré-requisito.
8. Depois da seção de vídeo, quando houver, card separado de exemplos alternativos, opcional e recolhido por padrão.

## Recortes do vídeo original

- Os 24 intervalos foram mapeados a partir da transcrição original com timestamps.
- Cada ocorrência de uma obra recebe o comentário específico daquele nível. Não reutilizar um único trecho genérico quando a obra reaparece em outro nível.
- Cada objeto de exemplo contém `commentaryStart` e `commentaryEnd`, em segundos absolutos.
- A incorporação usa o vídeo original de Nahre Sol com os parâmetros `start` e `end`.
- No Nível 10, a seção de 13:11 a 15:53 é o comentário conceitual sobre devaneio musical apresentado por Nahre Sol e Elizabeth Margulis, não uma análise individualizada da gravação de Liszt.
- A tabela completa de tempos está em `docs/midia-e-pendencias.md`.

## Regra de liberação dos comentários em vídeo

- A contagem considera apenas os exemplos oficiais do nível, nunca os exemplos alternativos.
- Um exemplo é considerado concluído quando sua impressão foi salva no navegador.
- Se houver 1 exemplo oficial, 1 impressão salva libera 1 trecho.
- Se houver 2 exemplos oficiais, 2 impressões salvas liberam 2 trechos.
- Se houver 3 exemplos oficiais, 3 impressões salvas liberam 3 trechos.
- Se houver 4 exemplos oficiais, 4 impressões salvas liberam 4 trechos.

## Regras para os cards alternativos

- Não misturar exemplos alternativos com o percurso oficial.
- Não apresentar sugestões de imagens, sentimentos, histórias ou interpretações antes da escuta.
- Não antecipar identificação, título ou compositor quando a proposta for escuta anônima.
- O card permanece fechado por padrão.

## Nível 10 — Devaneio musical

- Palavra-chave: DEVANEIO.
- Título explicativo: Sonhando com a música.
- Pergunta oficial: “Para onde esta música me leva?”
- Exemplo principal: gravação de Liszt, versão para dois pianos, sem identificação antes da escuta.
- Card alternativo: quatro gravações anônimas em MP3 — Gershwin (*Rhapsody in Blue*), Strauss (*Also sprach Zarathustra*), Grieg (*Morning Mood*) e a amostra identificada dos Beatles (*Flying*) via YouTube.
- Nas gravações anônimas, não mostrar título, artista ou compositor antes do registro do participante.
- No exemplo principal em MP3, exigir pelo menos 60 segundos efetivos de reprodução e o salvamento da impressão antes de habilitar a revelação do título e do compositor.
- Em *Flying*, a identificação é explícita desde o início.
- Não sugerir possíveis interpretações ao participante.

## Persistência dos registros

As respostas ficam em localStorage no navegador utilizado. Isso não constitui coleta centralizada. A coleta compartilhada exigirá backend, armazenamento seguro e política de privacidade.


## Revelação do exemplo principal do Nível 10

- Após pelo menos 60 segundos efetivos de reprodução do MP3 e o salvamento da primeira impressão, o participante pode revelar a identificação.
- A revelação apresenta Franz Liszt (1811–1886), *Mephistopheles — da Sinfonia Fausto*, em quatro blocos: O compositor, O contexto histórico, Sobre a obra e A intenção musical.
- Os subtítulos usam tipografia serifada em itálico, diferenciada do corpo do texto.
- Depois da ficha, apresentar a pergunta: “Em que medida as informações sobre a intenção musical se aproximam daquilo que você percebeu durante a escuta? Você ficou surpreso com essa descoberta ou já esperava por algo assim?” seguida de: “Sua percepção encontrou pontos de contato com a proposta do compositor ou seguiu por caminhos diferentes?”
- A segunda reflexão é opcional e fica salva localmente no navegador.
- A contagem dos 60 segundos deve considerar somente reprodução efetiva, com metadados de áudio válidos; contadores legados não podem liberar a identificação.
- O salvamento da primeira impressão deve produzir confirmação visual inequívoca.
