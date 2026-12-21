# Marcação de ponto

Cada vez que a pessoa entra ou sai, ela marca o ponto. Isso se chama **marcação**. Esta tela mostra **todas as marcações**: quem marcou, a que horas e onde.

> Aqui só se olha: **ninguém muda nem apaga** uma marcação. Quem é **Admin. de RH** ou **RH** vê as marcações de todos. Quem é **Gerente** vê as da equipe e as dele. Veja em [Entrar no sistema](#sign-in).

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Marcação de ponto**.
3. Pronto! A lista de marcações abriu.

![O botão Marcação de ponto, no menu da esquerda](punching-open.png)

## A lista de marcações

Cada linha é uma marcação. A mais nova fica em cima.

1. **Mostrar Mapa:** mostra no mapa onde cada pessoa marcou.
2. **Filtros:** mostra só o que você quer ver.
3. **Exportar:** baixa as marcações, para abrir em uma planilha.
4. **Título da coluna:** clique nele para mudar a ordem da lista.
5. **Linha:** clique nela para ver tudo sobre a marcação.

![A lista de marcações, com os números de 1 a 5](punching-list-wide.png)

## O que quer dizer cada coluna?

Não entendeu um desenho? Passe o mouse em cima dele e leia o nome.

- **Foto** e **Face AId:** o **certo verde** diz que a foto ou o rosto foi registrado. O **X vermelho** diz que não foi.
- **Evento:** **Entrada** (seta verde), **Saída** (seta vermelha) ou **Automático** (robô azul). Automático é quando há um botão só para marcar.
- **Estado:** hoje é sempre **Marcado**.
- **Sincronização:** **Online** quer dizer que tinha internet. **Offline** quer dizer que não tinha: a marcação ficou no aparelho e foi enviada depois.
- **Coletor:** por onde a pessoa marcou. **App** é o celular dela. [Kiosk](#kiosk) é o aparelho que todos usam. **WEB** é o navegador da internet.
- **Cerca geográfica:** se a pessoa estava no lugar certo. Veja as cores logo abaixo.
- **Registrado em:** a hora em que a pessoa marcou.
- **Sincronizado em:** a hora em que a marcação chegou ao sistema.

## As cores da cerca

A cerca é um círculo no mapa que mostra a área de marcação de ponto. Veja mais em [Cerca Virtual](#geofence).

- **Verde (Dentro):** marcou dentro da cerca.
- **Vermelha (Fora):** marcou fora da cerca. A marcação **vale**, mas confira o lugar.
- **Azul (Não exigida):** o sistema não pediu o lugar. É o normal no Kiosk.
- **Amarela (Sem localização):** o aparelho não disse onde estava.
- **Laranja (Sem cercas):** a pessoa não tem nenhuma cerca escolhida.

## Como ver no mapa

1. **Mostrar Mapa:** abre o mapa. **Ocultar Mapa** fecha.
2. **O mapa:** cada pino é uma marcação, com a cor da cerca. O círculo verde com um número junta marcações que estão perto: clique nele para separar.
3. **Idx:** o número do pino no mapa.

> Marcação **sem lugar** não aparece no mapa. Ela continua na lista.

![O mapa ao lado da lista, com os números de 1 a 3](punching-map-wide.png)

## As palavras curtas

Com o mapa aberto, a lista fica apertada. Alguns títulos encolhem:

| Aparece | Quer dizer |
| --- | --- |
| **Idx** | O número da marcação, na lista e no mapa |
| **Evt.** | Evento: entrada, saída ou automático |
| **Est.** | Estado |
| **Col.** | Coletor: por onde a pessoa marcou |
| **Cerca** | Cerca geográfica: dentro ou fora do lugar |

Algumas colunas somem, como a Foto. Feche o mapa e elas voltam.

## Como filtrar

Clique em **Filtros** e escolha. A lista muda **na hora**.

1. **Onde a pessoa trabalha:** a marca, a empresa, a unidade ou o departamento.
2. **Gerente** e **Colaborador:** escreva o nome ou a matrícula. O gerente mostra a equipe dele.
3. **Como foi a marcação:** o evento, a cerca, o coletor e outros. Pode escolher mais de um.
4. **Data Inicial** e **Data Final:** o primeiro e o último dia.
5. **Horário inicial** e **Horário final:** só funcionam depois que você escolhe a data.
6. **Remover todos os filtros:** volta a mostrar tudo.
7. **Fechar:** fecha os filtros. A sua escolha continua valendo.

Cada filtro escolhido aparece em cima da lista. Para tirar um, clique no **X** dele.

![Os filtros, com os números de 1 a 7](punching-filters-wide.png)

## A tela da marcação

Clique em uma linha da lista, ou em um pino do mapa, para ver:

1. **X:** fecha e volta para a lista.
2. **Setas:** mostram a marcação anterior e a próxima.
3. **Geração de Comprovante:** baixa o comprovante desta marcação.
4. **Registro:** como foi a marcação.
5. **Verificação:** a cerca, a foto e o rosto. A nota do **Face AId** diz o quanto o rosto parece com o da pessoa.
6. **Foto:** clique nela para ver maior.
7. **Horários:** a hora da marcação e a hora em que ela chegou ao sistema.
8. **Mapa:** o pino é a pessoa. O círculo grande é a cerca.

![A tela da marcação, com os números de 1 a 8](punching-view-wide.png)

## A foto não aparece?

Leia o que está escrito no lugar dela:

- **Não registrado:** a marcação veio sem foto.
- **Aguardando:** a foto ainda não chegou ao sistema.
- **Não pedida pela config:** a regra de ponto diz para não guardar fotos.
- **Excluída:** o tempo de guardar a foto acabou.

> Quem escolhe por quantos dias a foto fica guardada é o **Armazenamento de Fotos**. Veja em [Grupo Empresarial](#holding).

## Como baixar o comprovante

O comprovante é um **papel em PDF** que prova que a pessoa marcou o ponto.

1. Abra a marcação.
2. Clique em **Geração de Comprovante**.
3. Espere. O arquivo aparece nos downloads do navegador.

> O botão está **apagado**? Passe o mouse nele para ler o motivo. O comprovante só existe para quem trabalha no **Brasil**.

## Como exportar

Antes, filtre a lista: o arquivo leva **só o que está no filtro**. Depois clique em **Exportar**.

1. **Todos** ou **Escolher:** leva todos os campos, ou só os que você marcar.
2. **Campos:** clique em cada um que você quer. O verde vai para o arquivo.
3. **Exportar CSV:** baixa o arquivo.

São mais de 1.000 marcações? O sistema pergunta antes se você quer filtrar ou exportar assim mesmo.

![A janela de exportar, com os números de 1 a 3](punching-export-wide.png)

## O que o Gerente vê?

- As marcações **da equipe dele** e as **dele mesmo**. As outras não aparecem.
- Se a pessoa trocou de gerente, as marcações antigas ficam com o **gerente antigo**.
- O comprovante, só das marcações **dele**, e por **3 dias**. Depois disso, ou para a equipe, peça ao **RH**.

## Não achou uma marcação? Confira

1. Ficou algum **filtro** ligado? A tela lembra do último que você usou.
2. O aparelho estava **sem internet**? A marcação só aparece quando ele se conecta.
3. A pessoa **pode** marcar o ponto? Veja o **Registro de ponto** em [Colaborador](#employee).

> Quer saber a hora em que a pessoa **deveria** entrar? Isso fica na [Escala](#schedule). Quer **contar** as marcações de cada pessoa? Veja o [Relatório de Ponto](#punching-report).
