# Fraude de Ponto

Fraude é **tentar enganar o sistema** na hora de marcar o ponto. O aplicativo e o Kiosk percebem e avisam. Esta tela mostra esses avisos, para você olhar e dizer o que aconteceu.

> Quem é **Admin. de RH** ou **RH** pode ver e responder. Ninguém apaga um aviso. Não achou o botão? Troque o Perfil para **Completo** no [Menu do usuário](#user-menu).

## Os dois tipos de fraude

- **Fraude Facial:** alguém mostrou uma **foto** ou uma **tela** no lugar do rosto de verdade. O ponto **não** foi marcado.
- **Fraude no GPS:** o celular disse que estava em um **lugar falso**. Veja em [Marcação de ponto](#punching) se a pessoa marcou.

> O aviso **não é uma certeza**. O sistema também pode se enganar. Olhe a foto e converse com a pessoa antes de decidir.

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Fraude de Ponto**.
3. Pronto! A lista de avisos abriu.

![O botão Fraude de Ponto, no menu da esquerda](punching-fraud-open.png)

## A lista de avisos

Cada linha é um aviso.

1. **Status:** mostra só os avisos de um tipo, como os que ninguém olhou ainda.
2. **Adicionar filtro:** procura também pela data.
3. **Colunas:** escolhe quais colunas aparecem.
4. **Exportar:** baixa a lista, para abrir em uma planilha.
5. **Lápis:** responde ao aviso. Fora do Brasil ele não aparece: use o olho.
6. **Olho:** mostra tudo sobre o aviso.

**Fraude Em** é a hora em que aconteceu. O nome está vazio? O Kiosk **não reconheceu** quem era.

![A lista de avisos, com os números de 1 a 6](punching-fraud-list-wide.png)

## Status: o que quer dizer?

- **Não Verificado:** ninguém olhou ainda.
- **Falso:** você olhou, e **não** era fraude.
- **Suspeito:** você ainda está em dúvida.
- **Fraude:** você tem certeza de que era fraude.

## A tela do aviso

Clique no **olho** para ver:

1. **Alterar:** responde ao aviso.
2. **Colaborador:** de quem é o aviso.
3. **Ocorrência:** o tipo, o status e a sua observação. **Coletor** diz se foi no celular da pessoa (**App**) ou no **Kiosk**.
4. **Localização e fuso horário:** o país e a hora do lugar.
5. **Metadados:** o dia e a hora em que aconteceu.

![A tela do aviso, com os números de 1 a 5](punching-fraud-view-wide.png)

## As provas

Desça a tela para ver:

1. **Rosto:** **Prova de vida** baixa quer dizer que parece uma foto, e não uma pessoa. **Nota do rosto** diz o quanto ele parece com o colaborador.
2. **Foto:** o que a câmera viu. Na figura, alguém mostrou um celular.
3. **Localização:** o ponto **vermelho** é onde o aparelho estava. O círculo **branco** é a [Cerca Virtual](#geofence) da pessoa.

Na **Fraude no GPS**, não tem Rosto nem Foto: só o mapa.

![As provas, com os números de 1 a 3](punching-fraud-proof-wide.png)

## Como responder a um aviso

Abra o aviso pelo **olho** e clique em **Alterar**. Siga os números da figura:

1. **Status:** escolha o que aconteceu.
2. **Observação:** escreva o que você descobriu. É obrigatória.
3. **Salvar:** clique aqui no fim.

A resposta é só uma **anotação**. Ela não marca o ponto nem bloqueia a pessoa. Errou? Faça de novo.

![A tela de responder, com os números de 1 a 3](punching-fraud-edit-wide.png)

## A lista está vazia?

Pode ser que ninguém tentou enganar. Mas confira o **Relatório de fraude**: se ele está **Desligado**, o aparelho não avisa.

- No celular, veja em [Grupo Empresarial](#holding), [Colaborador](#employee) e [Grupo de Colaboradores](#employees-group).
- No Kiosk, veja em [Kiosk](#kiosk).
- Para ver também o **lugar**, escolha **Ligado, com a posição**.

## Quer receber por e-mail?

O sistema pode mandar um e-mail por dia para os **Admin. de RH**, com o número de avisos do dia anterior. Quem liga isso é o **suporte do clockin.it**: fale com ele.
