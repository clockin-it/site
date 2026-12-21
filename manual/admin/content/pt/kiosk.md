# Kiosk

O Kiosk é **um aparelho que todo mundo usa** para marcar o ponto, como um tablet na parede da entrada. A pessoa para na frente dele, e ele reconhece o rosto dela. Nesta tela você cria os Kiosks e diz quem pode usar cada um.

> Quem é **Admin. de RH** ou **RH** pode criar, mudar e desativar.

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Kiosk**.
3. Pronto! A lista de Kiosks abriu.

![O botão Kiosk, no menu da esquerda](kiosk-open.png)

## A lista de Kiosks

1. **Nome:** escreva aqui para procurar um Kiosk.
2. **Criar:** faz um Kiosk novo.
3. **Lápis:** muda o Kiosk.
4. **Olho:** mostra tudo sobre o Kiosk.

![A lista de Kiosks, com os números de 1 a 4](kiosk-list-wide.png)

A coluna **Status** diz como o Kiosk está:

- **Pareando:** espera você digitar o código no aparelho.
- **Expirado:** o código venceu. Você precisa de um novo.
- **Ativo:** está pronto para usar.
- **Inativo:** foi desativado. Não marca mais o ponto.

## Como criar um Kiosk

Clique em **Criar** e siga os números da figura:

1. **Nome:** dê o nome do lugar, como "Recepção".
2. **Empresa:** a empresa onde o aparelho fica.
3. **Grupos de Colaboradores:** quem pode marcar o ponto nele.
4. **Fuso horário:** a hora do lugar. Deixe **Usar o da empresa** se for a mesma hora.
5. **Relatório de fraude:** deixe na **seta azul**. Está explicado mais abaixo.
6. **Salvar:** clique aqui no fim. Sem salvar, o Kiosk não existe.

> **Cuidado!** Sem nenhum grupo, o Kiosk é criado, mas **ninguém marca o ponto nele**. Ainda não tem um grupo? Veja em [Grupo de Colaboradores](#employees-group).

![A tela de criar um Kiosk, com os números de 1 a 6](kiosk-create-wide.png)

## Como ligar o aparelho ao Kiosk

Depois de salvar, aparece um **código**. Ele liga o aparelho ao sistema. Isso se chama **parear**.

1. No aparelho, abra o aplicativo do Kiosk.
2. Digite a **Empresa**, igual está na tela.
3. Digite o **Código de pareamento**.
4. Espere. Quando a tela mostrar **Kiosk conectado**, clique em **Concluir**.

> O aparelho está longe? Clique em **Copiar código** e mande para quem está com ele.

![A janela com a Empresa e o Código de pareamento](kiosk-pairing.png)

## O código venceu ou sumiu?

O código vale por **1 hora**, e só aparece nessa janela. Se ela fechou ou se o código venceu, faça outro:

1. Na lista, clique no **olho** do Kiosk.
2. Clique em **Gerar novo código**.
3. Digite o código novo no aparelho.

> O código antigo **para de valer na hora**. O botão só aparece enquanto o Kiosk está **Pareando** ou **Expirado**. Se o Kiosk está **Pareando**, o sistema pergunta se você tem certeza: clique em **Gerar novo código** de novo.

![O botão Gerar novo código, em um Kiosk Expirado](kiosk-expired-wide.png)

## A tela do Kiosk

Clique no **olho**, na lista, para ver:

1. **Desativar:** desliga o Kiosk para sempre.
2. **Alterar:** muda o nome, a empresa, os grupos, o fuso e o relatório de fraude.
3. **Informações Básicas:** o nome, o aparelho, a empresa e os grupos.
4. **Código de administrador:** o código que abre os ajustes do aparelho.
5. **Colaboradores Vinculados:** as pessoas dos grupos deste Kiosk.

![A tela do Kiosk, com os números de 1 a 5](kiosk-view-wide.png)

No fim da tela ficam os **Eventos do push** deste Kiosk. Veja o que eles querem dizer em [Notificações](#notifications).

## Quem consegue marcar o ponto?

Olhe a **bolinha** ao lado do nome, em **Colaboradores Vinculados**:

- **Verde (Liberado):** pode marcar neste Kiosk.
- **Amarela (Sem biometria facial):** falta cadastrar o rosto.
- **Vermelha (Bloqueado):** alguma regra não deixa.

## A coluna Situação

Cada desenho conta uma coisa sobre a pessoa. **Verde** quer dizer que está certo. **Vermelho e riscado** é o que falta. Passe o mouse em cima para ler o nome. Siga os números da figura:

1. **Sincronizável:** o Kiosk recebe a pessoa. Ele só fica verde quando o 2, o 3, o 5 e o 6 estão certos. Se está riscado (**Não sincronizável**), ela não aparece no aparelho.
2. **Registro de ponto habilitado:** a pessoa marca o ponto. Se está riscado (**Registro de ponto desabilitado pela empresa**), mude em [Colaborador](#employee).
3. **Kiosk configurado:** o **Ponto Kiosk** está ligado para ela na Configuração de Ponto. Se está riscado (**Kiosk não configurado**), quem manda primeiro é o [Grupo Empresarial](#holding), depois o Colaborador, depois o grupo.
4. **Com biometria facial:** o rosto dela está cadastrado. Se está riscado (**Sem biometria facial**), cadastre o rosto na aba **Face AId**, na tela [Colaborador](#employee).
5. **Ativo:** a pessoa está ativa. Se está cinza, com o desenho de proibido (**Inativo**), ela está inativa, ou o departamento, a unidade, a empresa, a marca ou o grupo empresarial dela está.
6. **Contrato ativo:** a pessoa está contratada. **Amarelo** (**Cadastrado**): ela ainda não foi contratada; confira o **Admitido Em** dela. **Vermelho**: ela foi desligada ou excluída.

Na figura, a **Maria** só tem o 4 riscado: falta o rosto, e a bolinha dela é amarela. O **Pedro** tem o 1 e o 3 riscados: o Ponto Kiosk não está ligado para ele.

![As pessoas do Kiosk, com os números de 1 a 6 nos desenhos da Situação](kiosk-people-wide.png)

## A pessoa não consegue marcar? Confira

1. Ela está em um dos **grupos** do Kiosk? Veja em [Grupo de Colaboradores](#employees-group).
2. O **Registro de ponto** dela está **Habilitado**? Veja em [Colaborador](#employee).
3. O **Ponto Kiosk** está ligado para ela? Quem manda primeiro é o [Grupo Empresarial](#holding), depois o Colaborador, depois o grupo.
4. O **rosto** dela está cadastrado? Veja na aba **Face AId**, na tela [Colaborador](#employee).
5. Arrumou agora? No aparelho, toque no **logo** e em **Sincronizar**. Assim ele recebe as novidades.

## Código de administrador

É uma senha de **6 números**. Ela abre o menu e os ajustes **no aparelho**. Cada Kiosk tem a sua.

1. **Olho:** mostra ou esconde o código.
2. **Copiar código:** copia para você colar em outro lugar.
3. **Gerar novo código de administrador:** troca o código.

Para usar: no aparelho, toque no **logo**, depois em **Administrar**, e digite o código.

> **Não confunda!** O **Código de pareamento** liga o aparelho ao sistema. O **Código de administrador** abre os ajustes do aparelho. Conte só para quem cuida do Kiosk.

![O Código de administrador, com os números de 1 a 3](kiosk-code-wide.png)

## Como trocar o código de administrador

1. Clique em **Gerar novo código de administrador**.
2. Escolha **Sem expiração** (vale sempre) ou **Expira em** (vale por um tempo).
3. Escolheu **Expira em**? Diga quantas **Horas** ou **Dias**.
4. Clique em **Gerar**. O código novo aparece.

> O código antigo ainda pode funcionar **por um tempo**, até o aparelho se atualizar pela internet. Com prazo **0**, o código já nasce vencido e não abre nada.

![A janela de gerar um novo código de administrador](kiosk-code-new.png)

## Relatório de fraude

O Kiosk **sempre impede** a fraude, como usar a foto de outra pessoa. Esta opção só diz se ele **avisa** o sistema. Os avisos aparecem em [Fraude de Ponto](#punching-fraud).

- **Seta azul (Herdar):** **não está configurado neste Kiosk**. Vale o próximo da lista abaixo.
- **Lápis (Sobrescrever):** configurar aqui. Escolha **Desligado**, **Ligado** ou **Ligado, com a posição**.

Vale a configuração que está **mais em cima** nesta lista:

<ol class="ladder">
<li><span><strong><a href="#holding">Grupo Empresarial.</a></strong> <strong>Manda em tudo.</strong> O que está configurado lá vale para todos os Kiosks.</span></li>
<li><span><strong>Kiosk</strong> (esta tela). É usado se não está configurado no Grupo Empresarial.</span></li>
<li><span><strong>Grupos ligados ao Kiosk.</strong> Se forem vários, vale o relatório <strong>mais completo</strong>.</span></li>
<li><span>O grupo <strong>Todo Grupo Empresarial</strong>, da tela <strong><a href="#employees-group">Grupo de Colaboradores.</a></strong> É o mais fraco.</span></li>
</ol>

Não está configurado em nenhum lugar? Então fica **desligado**.

> Na lista, **Herdar (ligado)** quer dizer: não está configurado neste Kiosk, e o que vale é "ligado", que veio de outro lugar da lista.

## O Kiosk não bloqueia pela cerca

O Kiosk fica parado no lugar dele. Por isso, ele **nunca bloqueia** a marcação por causa da [Cerca Virtual](#geofence). Ele também não mostra aviso de cerca para a pessoa.

A opção **Geolocalização** do Ponto Kiosk diz se o aparelho manda o lugar dele junto com a marcação:

- **Inativo:** o lugar não é guardado. Em [Marcação de ponto](#punching), a cerca aparece como **Não exigida**.
- **Ativo:** o lugar é guardado, e o sistema confere a cerca **da pessoa**. Em [Marcação de ponto](#punching), a marcação aparece como **Dentro** ou **Fora**.

> A Geolocalização está em **Ativo**? Escolha para essas pessoas a cerca do lugar do Kiosk. Se a cerca delas for de outro lugar, toda marcação no Kiosk aparece como **Fora**.

## Como desativar um Kiosk

Use quando o aparelho quebrou, sumiu ou não vai mais ser usado.

1. Abra o Kiosk pelo **olho**.
2. Clique em **Desativar**.
3. Leia o aviso e clique em **Desativar** de novo.

> **Cuidado!** Não dá para ativar de novo. Para usar o aparelho outra vez, **crie um Kiosk novo**. As marcações já feitas **não** são apagadas: elas continuam em [Marcação de ponto](#punching).

![A janela que pergunta se você quer desativar o Kiosk](kiosk-off.png)
