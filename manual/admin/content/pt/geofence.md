# Cerca Virtual

A cerca é um **círculo no mapa**. Dentro dele, a pessoa pode marcar o ponto. Nesta tela você desenha os círculos, um para cada lugar de trabalho.

> Quem é **Admin. de RH** ou **RH** pode criar, mudar e apagar.

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Cerca Virtual**.
3. Pronto! O mapa e a lista de cercas abriram.

![O botão Cerca Virtual, no menu da esquerda](geofence-open.png)

## O mapa e a lista

1. **Nome:** escreva aqui para procurar uma cerca.
2. **Criar:** faz uma cerca nova.
3. **Lápis:** muda a cerca.
4. **Olho:** mostra a cerca, sem mudar nada.
5. **Lixeira:** apaga a cerca.

No mapa, o círculo **verde** está ativo e o **vermelho** está inativo. O número no mapa é o mesmo da lista.

![O mapa com quatro cercas e a lista, com os números de 1 a 5](geofence-list-wide.png)

## Como criar uma cerca

Clique em **Criar** e siga os números da figura:

1. **Nome:** dê o nome do lugar, como "Loja Centro".
2. **Descrição:** escreva algo que ajude a lembrar. Não é obrigatória.
3. **Desenhar Área:** faz o círculo no mapa. Veja como logo abaixo.
4. **Salvar:** clique aqui no fim. Sem salvar, a cerca não existe.

> Antes de desenhar, ache o lugar no mapa: arraste o mapa com o mouse e use o **+** para chegar mais perto.

![A tela de criar uma cerca, com os números de 1 a 4](geofence-create-wide.png)

## Como desenhar o círculo

1. Clique em **Desenhar Área**.
2. Aperte o botão do mouse **no meio do lugar** e não solte.
3. Arraste para o lado. O círculo cresce.
4. Solte o botão. Pronto, o círculo está feito!

Depois do desenho, você pode acertar:

1. **Raio:** o tamanho do círculo, em **metros**, do meio até a borda.
2. **Inserir Coordenadas de um URL:** abra o lugar no Google Maps, copie o link **da barra de cima do navegador** e cole aqui. O círculo aparece no meio daquele mapa, com 100 metros. O link curto, do botão Compartilhar, não funciona.
3. **Redesenhar:** troca o círculo por outro, que você desenha de novo.

![A cerca desenhada no mapa, com os números de 1 a 3](geofence-circle-wide.png)

## Criei a cerca. Já está valendo?

**Ainda não!** A cerca sozinha não faz nada. Alguém precisa usar:

1. Abra a **Configuração de Ponto** do [Grupo Empresarial](#holding), do [Colaborador](#employee) ou do [Grupo de Colaboradores](#employees-group).
2. Em **Cercas Virtuais**, escolha **Cercas selecionadas** e marque a sua cerca.
3. Em **Modo de localização**, escolha **Avisar fora da cerca** ou **Bloquear fora da cerca**. Ele aparece duas vezes: em **Ponto Web** e em **Ponto Coletor Individual**. Configure nos dois.
4. Clique em **Salvar**.

> São **duas** configurações: **qual** é o lugar e **o que fazer** fora dele. Se faltar uma, a cerca não funciona.

![As opções das Cercas Virtuais, na Configuração de Ponto](holding-fences-wide.png)

## O que acontece fora da cerca?

| Modo de localização | Dentro da cerca | Fora da cerca |
| --- | --- | --- |
| **Desligada** | Marca. | Marca. O lugar não é olhado. |
| **Registrar a localização** | Marca. | Marca. O lugar fica guardado. |
| **Avisar fora da cerca** | Marca. | Avisa. A pessoa escolhe se marca assim mesmo. |
| **Bloquear fora da cerca** | Marca. | **Não marca.** |

> Escolheu várias cercas? Basta a pessoa estar **dentro de uma** delas.

![As opções do Modo de localização](holding-location.png)

## Quem manda?

Vale a configuração que está **mais em cima** nesta lista:

<ol class="ladder">
<li><span><strong><a href="#holding">Grupo Empresarial.</a></strong> <strong>Manda em tudo.</strong> O que está configurado lá vale para todos.</span></li>
<li><span><strong><a href="#employee">Colaborador.</a></strong> Vale só para aquela pessoa, e <strong>ganha do grupo</strong>.</span></li>
<li><span><strong><a href="#employees-group">Grupo de Colaboradores.</a></strong> É usado no que não está configurado nos dois de cima.</span></li>
</ol>

As cercas **não se somam**. Se o Colaborador tem a cerca "Loja Centro" e o grupo tem a cerca "Depósito", só vale a **Loja Centro**.

> **Cuidado!** "Nenhuma cerca" **não** quer dizer "pode em qualquer lugar". Com **Bloquear fora da cerca**, ninguém consegue marcar o ponto!

## Como desligar uma cerca

Use quando o lugar fechou, mas você quer guardar a cerca.

1. Na lista, clique no **lápis** da cerca.
2. Em **Status**, escolha **Inativo**.
3. Clique em **Salvar**.

> **Cuidado!** Cerca inativa **não conta**. Se todas as cercas escolhidas para a pessoa estão inativas, é igual a "Nenhuma cerca". Com **Bloquear fora da cerca**, ela **não marca o ponto em lugar nenhum**.

![O campo Status, na tela de mudar a cerca](geofence-status.png)

## Como apagar uma cerca

1. Na lista, clique na **lixeira** da cerca.
2. O sistema pergunta se você tem certeza. Clique em **Confirmar**.

> O sistema **não deixa** apagar uma cerca que está **em uso** em uma Configuração de Ponto. Primeiro tire a cerca de lá. Depois volte e apague.

![A janela que pergunta se você quer apagar a cerca](geofence-delete.png)

## E no Kiosk?

O [Kiosk](#kiosk) **não bloqueia** pela cerca: ele fica parado no lugar dele. O **Modo de localização** vale só para o ponto marcado no **celular da pessoa** e na **web**.

Mas a cerca ainda ajuda a conferir. Com a **Geolocalização** do Ponto Kiosk ativa, a marcação no Kiosk aparece como **Dentro** ou **Fora**. Veja como em [Kiosk](#kiosk).

## Quem marcou fora da cerca?

Veja em [Marcação de ponto](#punching): a coluna **Cerca geográfica** diz se cada pessoa marcou dentro ou fora.
