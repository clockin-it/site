# Kiosk

O Kiosk é **um aparelho que todo mundo usa** para marcar o ponto, como um tablet na parede da entrada. A pessoa para na frente dele, e ele reconhece o rosto dela. Nesta aba você cria os Kiosks e cuida deles.

> Quem é **Admin. de RH** ou **RH** pode criar, mudar e desativar. O **gestor** não vê esta aba.

## Como abrir

- **No celular:** toque em **Kiosk**, embaixo.
- **No computador:** clique em **Kiosk**, do lado esquerdo.

São os mesmos Kiosks do Admin Web. O que você muda em um aparece no outro.

## A lista de Kiosks

1. **Mais (+):** cria um Kiosk novo.
2. **Nome:** clique nele para abrir o Kiosk.
3. **Status:** diz como o Kiosk está.
4. **Lupa:** procura pelo nome, pelo status ou pelo tipo de aparelho.

![A lista de Kiosks no computador, com os números de 1 a 4](kiosk-list-wide.png)

![A lista de Kiosks no celular, com os números de 1 a 4](kiosk-list-phone.png)

## Status: o que quer dizer?

- **Pareando:** espera você digitar o código no aparelho.
- **Expirado:** o código venceu. Você precisa de um novo.
- **Ativo:** está pronto para usar.
- **Inativo:** foi desativado. Não marca mais o ponto.

## Como criar um Kiosk

Clique no **mais (+)** e siga os números da figura. No celular, é igual:

1. **Nome do kiosk:** dê o nome do lugar, como "Recepção".
2. **Empresa:** a empresa onde o aparelho fica.
3. **Grupos de colaboradores:** quem pode marcar o ponto nele. Escolha pelo menos um.
4. **Relatório de fraude:** deixe em **Herdar**. Está explicado mais abaixo.
5. **Fuso horário:** a hora do lugar. Deixe **Usar o da empresa** se for a mesma hora.
6. **Criar kiosk:** clique aqui no fim.

Não tem um grupo? Ele é criado no **Admin Web**, em **Grupo de Colaboradores**.

![A tela de criar um Kiosk, com os números de 1 a 6](kiosk-create-wide.png)

## Como ligar o aparelho ao Kiosk

Depois de criar, aparece um **código**. Ele liga o aparelho ao sistema. Isso se chama **parear**.

1. No aparelho, abra o aplicativo do Kiosk.
2. Digite a **Empresa**, igual está na tela.
3. Digite o **Código de pareamento**.
4. Espere. Quando a tela mostrar **Kiosk conectado**, clique em **Concluir**.

O aparelho está longe? Clique em **Copiar código** e mande para quem está com ele.

![A janela com a Empresa e o Código de pareamento](kiosk-pairing.png)

## A janela do código fechou, ou o código venceu?

O código vale por **1 hora**. Abra o Kiosk na lista e olhe o **primeiro botão**, no pé da tela:

- **Parear**, com uma corrente: mostra o mesmo código de novo. Só aparece no aparelho em que você criou o Kiosk.
- **Gerar novo código**, com uma seta que dá a volta: faz outro código.

O código antigo **para de valer na hora**. Se o Kiosk está **Pareando**, o sistema pergunta se você tem certeza.

![Um Kiosk Expirado, com o botão de gerar novo código no pé da tela](kiosk-expired-wide.png)

## A tela do Kiosk

1. **Dados:** o nome, o status, o aparelho, a empresa e as datas.
2. **Código de administrador:** o código que abre os ajustes do aparelho.
3. **Grupos:** quem pode marcar o ponto nele.
4. **Colaboradores:** as pessoas desses grupos. Arraste para cima para ver todas.
5. **Editar:** muda o nome, a empresa, os grupos, o relatório de fraude e o fuso.
6. **Desativar:** desliga o Kiosk para sempre.

Mudou alguma coisa em **Editar**? Clique em **Salvar alterações** no fim.

![A tela do Kiosk no computador, com os números de 1 a 6](kiosk-view-wide.png)

![A tela do Kiosk no celular, com os números de 1 a 6](kiosk-view-phone.png)

## A pessoa não consegue marcar? Confira

Procure o nome dela em **Colaboradores**, na tela do Kiosk:

- **Não está lá:** ela não está em nenhum **grupo** deste Kiosk. Arrume no **Admin Web**.
- **Bolinha amarela (Sem face):** falta cadastrar o rosto. Veja em [Câmera](#camera) ou em [Foto](#photo).
- **Bolinha vermelha (Bloqueado):** alguma regra não deixa. O que está **riscado** é o que falta. Veja em [Colaboradores](#employees).
- **Bolinha verde (Liberado):** está tudo certo. No aparelho, toque no **logo** e em **Sincronizar**, para ele receber as novidades.

## Código de administrador

É uma senha de **6 números**. Ela abre os ajustes **no aparelho**. Cada Kiosk já nasce com a sua.

- **Olho:** mostra ou esconde o código.
- **Duas folhas:** copia o código.
- **Seta que dá a volta:** faz um código novo.

Para usar: no aparelho, toque no **logo**, depois em **Administrar**, e digite o código.

> **Não confunda!** O **Código de pareamento** liga o aparelho ao sistema. O **Código de administrador** abre os ajustes do aparelho. Conte só para quem cuida do Kiosk.

## Como trocar o código de administrador

1. Clique na **seta que dá a volta**, ao lado do código.
2. Escolha **Sem prazo** (vale sempre), **Dias** ou **Horas**.
3. Escolheu **Dias** ou **Horas**? Diga quantos.
4. Clique em **Gerar**. O código novo aparece.

O código antigo ainda pode funcionar **por um tempo**. A janela diz até quando.

![A janela de gerar um novo código de administrador](kiosk-code-new.png)

## Relatório de fraude

O Kiosk **sempre impede** a fraude, como usar a foto de outra pessoa. Esta opção só diz se ele **avisa** o sistema:

- **Herdar:** não está configurado neste Kiosk. Vale a regra da empresa e dos grupos. É o melhor para quase todo mundo.
- **Desligado:** não avisa.
- **Ligado:** avisa.
- **Ligado, com a posição:** avisa e diz o lugar.

Os avisos aparecem no **Admin Web**, em **Fraude de Ponto**.

## Como desativar um Kiosk

Use quando o aparelho quebrou, sumiu ou não vai mais ser usado.

1. Abra o Kiosk.
2. Clique em **Desativar**.
3. Leia o aviso. Ele diz até quando o aparelho ainda funciona.
4. Clique em **Desativar kiosk**.

> **Cuidado!** Não dá para ativar de novo. Para usar o aparelho outra vez, **crie um Kiosk novo**. As marcações já feitas **não** são apagadas.

![A janela que pergunta se você quer desativar o Kiosk](kiosk-off.png)
