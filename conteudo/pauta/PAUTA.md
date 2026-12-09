# Pauta do O que dar?

Como usar: a A.G. diz "hoje vamos fazer o post do dia X"; o Claude pega a palavra daqui, segue o fluxo de `conteudo/COMO-FUNCIONA.md` e risca da lista quando publicar.
Dados de volume e dificuldade: exports de palavras orgânicas de 8 concorrentes (nov/2026), em `concorrentes.json` (800 palavras com dificuldade até 29 e volume a partir de 150). Regenerar com `node _fonte-layout/analisa-concorrentes.js <pasta-dos-csv> conteudo/pauta/concorrentes.json`.

Regra de ouro: **um post por intenção**. Várias palavras do mesmo assunto ("dica de presente amigo secreto", "dicas de presente para amigo secreto"...) viram UM post só, com a principal no título e as outras no texto. Dois posts sobre a mesma coisa competem entre si no Google.

## Palavras guardadas pela A.G.
| Palavra | Volume | Dificuldade | Quem dos concorrentes aparece | Melhor época |
|---|---|---|---|---|
| presente criativo para bebê recém-nascido (junto: presente para recém-nascido) | 480 | 6 | buscandopresente (2º) | qualquer época |
| o que dar de presente de 15 anos | 590 | 6 | buscandopresente (5º) | qualquer época; forte em dezembro (festas) |
| presente de aniversário para menina de 10 anos | 590 | 6 | buscandopresente (4º), presentespara (9º) | qualquer época; Dia das Crianças (out) |
| lembrança para médico | 590 | 6 | buscandopresente (19º) | fim de ano e Dia do Médico (18/out) |
| ~~chocolate para presentear~~ (agendado 25/11; atualizar na Páscoa) | sem dado | – | nenhum concorrente | Natal, amigo secreto e Páscoa |
| presente para casa | sem dado | – | nenhum concorrente | Natal; chá de casa nova |
| presente para recém-nascido | sem dado | – | (entra no post do bebê) | qualquer época |

## Cronograma (publicar de 3 a 6 semanas antes da data)
**Aprovado pela A.G. em 22/11/2026: as semanas de 23/11 a 18/12. Janeiro em diante e as datas de 2027 ainda serão decididos juntos.**
**Frequência: 4 posts por semana (segunda, terça, quinta e sexta), publicados às 7h (mudança pedida pela A.G. em 29/11/2026; antes eram 5, de segunda a sexta).** Se um dia não der, o post passa para o próximo dia de publicação e o resto da semana anda junto.

### Semana 23 a 29/11: Natal e amigo secreto (urgente, o pico é na 1ª quinzena de dezembro)
- **seg 23/11**: presentes para quem gosta de cerveja (590, kd 6): **pronto e agendado (23/11, 7h)**
- **ter 24/11**: presente para amigo secreto criativo / dicas de presente amigo secreto (590, kd 7) + lembrancinha unissex (590): **pronto e agendado (24/11, 7h)**
- **qua 25/11**: chocolate para presentear (sua) + chocolate para dar de presente (480) + amigo chocolate criativo (390): **pronto e agendado (25/11, 7h)**
- **qui 26/11**: sugestão de presente de Natal / ideias presente natal (590, kd 8): **pronto e agendado (26/11, 7h)**; "dica de lembrancinha de Natal" (590, kd 9) ficou de fora, para outro post
- sex 27/11: não saiu; o post da amiga passou para seg 30/11

### Semana 30/11 a 4/12
- **seg 30/11**: presente de Natal para amiga (590, kd 9) + presente para amiga secreta criativo (590): **pronto e agendado (30/11, 7h)**
- **ter 1/12**: presente de formatura (990, kd 5) + presente de formatura ensino médio (480): **pronto e agendado (1/12, 7h)**; commit local, vai ao GitHub quando a A.G. pedir a publicação
- **qui 3/12**: ideia de presente de Natal para namorado (590, kd 13): **pronto e publicado (3/12)**
- **sex 4/12**: presente para chefe homem / sugestão de presente para chefe feminino (590 / 480): amigo secreto da firma: **pronto e agendado (4/12, 7h)**

### Semana 7 a 11/12
- **seg 7/12**: presente para professor (610, kd 9): fim do ano letivo: **pronto e publicado (8/12)**
- **ter 8/12**: presentes tecnológicos para homens / presentes masculinos criativos (590, kd 7): **pronto e publicado (8/12)**; texto escrito pelo Claude (teste de ranqueamento)
- **qui 10/12**: presente para marido (740, kd 7): **pronto, agendado para 10/12, 7h**; texto escrito pelo Claude no tom da A.G.
- **sex 11/12**: ideias de presente para esposa (590, kd 7): **pronto, agendado para 11/12, 7h**; texto escrito pelo Claude no molde do post de 1 mês de namoro

### Semana 14 a 18/12 (última hora de Natal)
- **seg 14/12**: presente barato (910, kd 9): compras de última hora: **34 ideias, pronto e agendado (14/12, 7h)**; texto escrito pelo Claude
- **ter 15/12**: presente para mulheres / presentes até 100 reais feminino (910 / 590, kd 7): **39 ideias, pronto e agendado (15/12, 7h)**; texto escrito pelo Claude
- **qui 17/12**: presente para casa (sua): Natal e casa nova: **40 ideias, pronto e agendado (17/12, 7h)**; texto escrito pelo Claude; capa Lummi
- **sex 18/12**: o que dar de presente para homem (990, kd 8)

Saíram de dezembro com a troca para 4 por semana (vão para janeiro): lembrança para médico (sua), presente para adolescentes (990), o que dar de presente de 15 anos (sua) + menino de 15 anos, presente de aniversário para menina de 10 anos (sua) + meninos de 10 anos.

### Janeiro e fevereiro (sem data forte: bons para os assuntos de sempre)
- vindos de dezembro: lembrança para médico, presente para adolescentes, o que dar de presente de 15 anos, menina de 10 anos
- presentes para namorado (760, kd 9): saiu de dezembro quando a cerveja entrou
- presente criativo para bebê recém-nascido (sua), presente para pai de primeira viagem (590), presente para menino de 1 ano (590)
- dicas de presente de casamento (590) e presente de casamento elegante (480): época de casamentos; o que dar para casal em bodas (590)
- ideias de presentes para crianças (590), livro para presentear (920)

### Datas seguintes (2027)
| Data | Começar a publicar | Palavras |
|---|---|---|
| Dia da Mulher (8/3) | meados de fevereiro | presente para mulheres, presentes femininos |
| Páscoa (28/3) | início de março | chocolate para presentear (atualizar), lembrancinha de páscoa |
| Dia das Mães (9/5) | meados de abril | dicas de presente para mãe (590), o que dar para o dia das mães (590), presente dias das mães ideias (880) |
| Dia dos Namorados (12/6) | meados de maio | atualizar o post de Dia dos Namorados; presentes para namorado; surpresa para esposa |
| Dia dos Pais (8/8) | meados de julho | presentes dia dos pais ideias (590), presente feito à mão (590) |
| Dia das Crianças (12/10) e Professores (15/10) | meados de setembro | ideias de presentes para crianças, presente para dia dos professores (720) |
| Dia do Médico (18/10) | fim de setembro | lembrança para médico (atualizar) |

## Fora da pauta, por ora
- Mensagens e textos de aniversário (ex.: "mensagem de feliz aniversário para filho", 990): é o que mais traz visita ao sigaja, mas não vende produto. Pode servir depois para levar leitores aos posts de presente.
