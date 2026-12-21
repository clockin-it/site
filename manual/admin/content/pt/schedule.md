# Escala

A Escala mostra **os dias e as horas em que cada pessoa trabalha**. A pessoa vê a escala dela no aplicativo e pode receber lembretes dos horários.

Cada horário da escala se chama **agenda**. Exemplo: das 08:00 às 12:00 é uma agenda. Das 13:00 às 17:00 é outra.

> Quem é **Admin. de RH** ou **RH** pode fazer tudo nesta tela. A Escala **não impede** ninguém de marcar o ponto: ela só mostra os horários. A hora em que a pessoa marcou fica em [Marcação de ponto](#punching).

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Escala**.
3. Pronto! A tela abriu.

![O botão Escala, no menu da esquerda](schedule-open.png)

<!-- only: wfs -->

## A escala vem do {provider}?

Abra a escala de uma pessoa. Apareceu o aviso da figura? Então a escala dela vem do **{provider}**, outro sistema da sua empresa.

1. **Aviso azul:** diz que aqui você **só olha**. Para mudar, mude no **{provider}**.

Com o aviso, os botões **Nova agenda**, **Gerar escala** e **Limpar a escala** não aparecem.

Não apareceu o aviso? A escala dessa pessoa é feita aqui. Siga o resto desta página.

![A escala de uma pessoa com o aviso azul, no número 1](schedule-wfs-month-wide.png)

<!-- end -->

## Por onde começar

1. **Colaborador:** escreva o nome ou a matrícula para ver a escala de **uma pessoa**.
2. **Gerar escala:** faz muitos dias de uma vez, para uma ou **várias pessoas**.
3. **Importar do sistema de origem:** traz a escala de um arquivo.

![A tela da Escala, com os números de 1 a 3](schedule-start-wide.png)

## A escala de uma pessoa

Cada quadrado é um dia. Cada faixa é uma agenda.

1. **Colaborador:** de quem é a escala.
2. **Setas:** mudam o mês. **Hoje** volta para o mês de agora.
3. **Selecionar agendas:** escolhe várias, para mudar ou excluir juntas.
4. **Calendário** ou **Lista:** muda o jeito de ver.
5. **Nova agenda:** faz uma agenda.
6. **Gerar escala:** faz muitas agendas de uma vez.
7. **Exportar CSV:** baixa a escala do mês, para abrir em uma planilha.
8. **Limpar a escala:** exclui muitas agendas de uma vez.
9. **Filtrar pelo status:** mostra só o que você quer ver.

Viu um **+1** na faixa? A pessoa sai no **dia seguinte**.

![A escala de uma pessoa, com os números de 1 a 9](schedule-month-wide.png)

## Como fazer uma agenda

Clique no **+** do dia, ou em **Nova agenda**. Siga os números da figura:

1. **Dia do início:** o dia em que a pessoa entra.
2. **Hora do início:** a hora em que ela entra.
3. **Dia do fim:** o dia em que ela sai. Trabalha de noite? Escolha o dia seguinte.
4. **Hora do fim:** a hora em que ela sai.
5. **Id externo:** é um código para o sistema. Deixe como está.
6. **Status:** está explicado mais abaixo. Pode ficar **Sem status**.
7. **Salvar:** clique aqui no fim.

A pessoa tem hora de almoço? Faça **duas agendas**: uma antes e outra depois do almoço.

> Duas agendas da mesma pessoa **não podem ficar na mesma hora**. O sistema avisa e não salva.

![A janela de fazer uma agenda, com os números de 1 a 7](schedule-form-wide.png)

## Status: o que quer dizer?

- **Sem status:** a agenda vale normalmente.
- **Publicado:** o horário já foi divulgado.
- **Confirmado:** a pessoa disse que vem.
- **Cancelado:** o horário **não vale mais**. Ele fica riscado, e a pessoa não recebe lembrete.

## Como mudar ou excluir uma agenda

1. Clique na faixa da agenda.
2. Para mudar, troque o que você quiser e clique em **Salvar**.
3. Para excluir, clique em **Excluir** e depois em **Confirmar**.

## Como gerar a escala de vários dias

Clique em **Gerar escala** e siga os números da figura:

1. **Colaboradores:** escolha uma ou mais pessoas.
2. **De** e **Até:** o primeiro e o último dia.
3. **Modelo:** **Dia com intervalo** tem parada. **Turno corrido** não tem. **Turno da noite** termina no dia seguinte.
4. **Início** e **Fim:** as horas de entrar e de sair.
5. **Dias de trabalho:** os verdes são de trabalho. Os outros são folga. Clique para trocar.
6. **Status das agendas:** pode ficar **Sem status**.

![A tela de gerar a escala, com os números de 1 a 6](schedule-generate-wide.png)

## Confira e envie

1. **Pré-visualização:** veja como a escala vai ficar.
2. **Enviar:** clique aqui no fim. Sem enviar, nada é gravado.

Já tem agenda no mesmo horário? A nova aparece em **laranja**. O sistema **não envia** essa e deixa a antiga como está.

> O sistema **não conhece os feriados**. Se for folga, exclua a agenda desse dia depois.

![A pré-visualização da escala, com os números 1 e 2](schedule-preview-wide.png)

## Como mudar ou excluir várias juntas

1. Clique no botão **Selecionar agendas**.
2. Clique em cada agenda que você quer.
3. **Editar seleção:** muda a hora ou o status de todas. Salve no fim.
4. **Excluir seleção:** tira todas as escolhidas.

![Três agendas selecionadas, com os números de 1 a 4](schedule-select-wide.png)

## Como limpar a escala

Clique em **Limpar a escala** e escolha:

1. **As agendas que começam num período:** tira só os dias que você escolher.
2. **A escala inteira:** tira **tudo**, até os meses que já passaram.
3. **Limpar:** clique aqui para excluir.

> **Cuidado!** Não dá para desfazer. Na dúvida, clique antes em **Exportar CSV** para guardar uma cópia do mês.

![A janela de limpar a escala, com os números de 1 a 3](schedule-clear-wide.png)

## Como importar de um arquivo

Use só se a sua empresa faz a escala em **outro sistema**. Peça o arquivo para quem cuida dele: a tela mostra como ele tem que ser.

1. **Escolher o arquivo:** pegue o arquivo no seu computador. Nada muda ainda.
2. **Excluir as agendas:** deixe em **Só dos colaboradores do arquivo**.
3. **Confira:** o sistema conta o que vai mudar, criar e excluir.
4. **Aplicar:** clique aqui para gravar.

> **Cuidado!** Nos dias do arquivo, o sistema **exclui** as agendas que não estão nele. Com **De todos os colaboradores**, saem até as de quem não está no arquivo.

![A tela de importar, com os números de 1 a 4](schedule-import-wide.png)

<!-- only: system successfactors -->

## Não consegue mudar?

Apareceu o aviso **Agenda sincronizada com o WFS**? A escala dessa pessoa vem do **WFS**, outro sistema da sua empresa. Mude por lá.

<!-- end -->

## Onde mais aparece

A escala também fica na tela de cada pessoa. Abra em [Colaborador](#employee) e clique em **Escala**.

Quer avisar as pessoas de que a escala mudou? Mande um aviso em [Notificações](#notifications).
