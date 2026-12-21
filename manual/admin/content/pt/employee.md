# Colaborador

<!-- only: system -->

Colaborador é **cada pessoa** que trabalha na empresa. Nesta tela você cadastra as pessoas, muda os dados delas e escolhe como cada uma marca o ponto.

> Quem é **Admin. de RH** pode cadastrar, mudar e apagar. Quem é **RH** no Brasil só pode olhar. Fora do Brasil, também muda a função de RH e o Ponto, no botão **Editar Configuração** da lista.

<!-- only: wfs successfactors -->

Colaborador é **cada pessoa** que trabalha na empresa. Nesta tela você vê as pessoas e escolhe como cada uma marca o ponto.

<!-- only: wfs -->

> As pessoas vêm do **{provider}**, outro sistema da sua empresa. Aqui você não cadastra nem apaga. Quem é **Admin. de RH** muda a foto, a função de RH e o Ponto. Quem é **RH** muda a função de RH e o Ponto, no botão **Editar Configuração** da lista.

<!-- only: successfactors -->

> As pessoas vêm do **{provider}**, outro sistema da sua empresa. Aqui você não cadastra nem apaga. Quem é **Admin. de RH** muda a foto, a função de RH e o Ponto. Quem é **RH** só pode olhar.

<!-- end -->

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Colaborador**.
3. Pronto! A lista de pessoas abriu.

![O botão Colaborador, no menu da esquerda](employee-open.png)

## A lista de pessoas

<!-- only: system -->

1. **Nome:** escreva aqui para procurar alguém.
2. **Criar:** cadastra uma pessoa nova.
3. **Lápis:** muda os dados da pessoa.
4. **Olho:** só mostra os dados, sem mudar nada.
5. **Lixeira:** apaga a pessoa.

<!-- only: wfs -->

1. **Nome:** escreva aqui para procurar alguém.
2. **Lápis:** muda o que pode ser mudado aqui.
3. **Olho:** só mostra os dados, sem mudar nada.
4. **Editar Configuração:** muda a função de RH e o Ponto da pessoa.

<!-- only: successfactors -->

1. **Nome:** escreva aqui para procurar alguém.
2. **Lápis:** muda o que pode ser mudado aqui.
3. **Olho:** só mostra os dados, sem mudar nada.

<!-- end -->

> Em cima da lista tem a aba **Face AId**. Ela mostra o cadastro dos rostos, para quem marca o ponto com o rosto.

<!-- only: system -->

![A lista de pessoas, com os números de 1 a 5](employee-list-wide.png)

<!-- only: wfs -->

![A lista de pessoas, com os números de 1 a 4](employee-wfs-list-wide.png)

<!-- only: successfactors -->

![A lista de pessoas, com os números de 1 a 3](employee-successfactors-list-wide.png)

<!-- end -->

<!-- only: system -->

## Como cadastrar uma pessoa

Clique em **Criar** e preencha os campos. Os que têm **\*** são obrigatórios. Siga os números da figura:

1. **Foto:** a foto do rosto da pessoa. Não é obrigatória.
2. **Nome** e **Email** da pessoa.
3. **Matrícula:** o número dela na empresa. Ao lado fica o **Cargo**, o trabalho que ela faz.
4. **Identificação Nacional:** é o **CPF**. Só aparece no Brasil.
5. **Função de recursos humanos:** diz se a pessoa cuida do RH no sistema.
6. **Admitido Em:** o dia em que ela começou. **Demitido Em** é o último dia de trabalho; deixe vazio.
7. **Empresa**, [Unid. Organizacional](#organizational-unit) e [Departamento](#department): onde ela trabalha. Escolha **nesta ordem**.
8. **Gerente:** quem é o chefe dela.
9. **Registro de ponto:** diz se ela marca o ponto.

No fim da tela, clique em **Salvar**.

> **Confira bem** a Matrícula e a Identificação Nacional: depois de salvar, não dá para mudar.

![A tela de cadastrar uma pessoa, com os números de 1 a 9](employee-create-wide.png)

<!-- only: wfs successfactors -->

## De onde vem uma pessoa nova?

Ela é cadastrada no **{provider}**, e o clockin.it copia de lá sozinho.

1. Peça o cadastro para quem cuida do **{provider}**.
2. Espere a próxima cópia. Ela não é na mesma hora.
3. Procure a pessoa na lista.

## Como mudar os dados de uma pessoa

Na lista, clique no **lápis** da pessoa e siga os números da figura:

<!-- only: wfs -->

1. **Ponto:** como ela marca o ponto. Está explicado mais abaixo.
2. **Aviso azul:** diz quais campos vêm do **{provider}**. Eles ficam **cinza**.
3. **Foto:** a foto do rosto da pessoa.
4. **Função de recursos humanos:** diz se a pessoa cuida do RH no sistema.
5. **Salvar:** clique aqui no fim. Sem salvar, nada muda.

> Quer mudar um campo **cinza**, como o nome, o e-mail ou o departamento? Peça para quem cuida do **{provider}**. Depois, a mudança aparece aqui sozinha.

![A tela de mudar uma pessoa, com os números de 1 a 5](employee-wfs-edit-wide.png)

<!-- only: successfactors -->

1. **Ponto:** como ela marca o ponto. Está explicado mais abaixo.
2. **Aviso azul:** diz quais campos vêm do **{provider}**. Eles ficam **cinza**.
3. **Foto:** a foto do rosto da pessoa.
4. **Outras Identificações:** pode ficar vazio.
5. **Função de recursos humanos:** diz se a pessoa cuida do RH no sistema.
6. **Salvar:** clique aqui no fim. Sem salvar, nada muda.

> Quer mudar um campo **cinza**, como o nome, o e-mail ou o departamento? Peça para quem cuida do **{provider}**. Depois, a mudança aparece aqui sozinha.

![A tela de mudar uma pessoa, com os números de 1 a 6](employee-successfactors-edit-wide.png)

<!-- end -->

## Função de recursos humanos

- **Nenhum:** a pessoa não cuida do RH. É o normal para quase todo mundo.
- **Recursos Humanos:** vê as pessoas e muda algumas coisas.
- **Administrador de Recursos Humanos:** cadastra, muda e apaga.

> **Cuidado!** Só escolha Administrador para quem cuida do sistema.

![As opções da Função de recursos humanos](employee-hr.png)

## Registro de ponto: a pessoa marca ou não?

Nem todo mundo precisa marcar o ponto. O campo **Registro de ponto** diz se **esta pessoa** marca:

- **Habilitado:** ela marca o ponto.
- **Desabilitado:** ela **não marca** em lugar nenhum: nem na web, nem no celular, nem no Kiosk. No aplicativo, ela só pode olhar.

<!-- only: wfs successfactors -->

Este campo vem do **{provider}**. Está errado? Fale com quem cuida do **{provider}**.

<!-- end -->

Quer ver quem está habilitado e quem já marcou? Veja o [Relatório de Ponto](#punching-report).

> **Não confunda** com a **Configuração de Ponto**, que diz **onde** a pessoa marca: **Ponto Web**, **Ponto Coletor Individual** ou **Ponto Kiosk**. Ela só funciona para quem está **Habilitado** aqui.

## A tela da pessoa

<!-- only: system -->

1. **Dados:** quem ela é e onde trabalha.
2. **Ponto:** como ela marca o ponto.
3. [Escala](#schedule): os dias e os horários de trabalho.
4. **Alterar:** muda os dados.
5. **Deletar:** apaga a pessoa.
6. **Geração de Comprovante:** faz o comprovante das marcações dela. Só aparece para o Brasil.

<!-- only: wfs -->

1. **Dados:** quem ela é e onde trabalha.
2. **Ponto:** como ela marca o ponto.
3. [Escala](#schedule): os dias e os horários de trabalho.
4. **Alterar:** muda o que pode ser mudado aqui.

<!-- only: successfactors -->

1. **Dados:** quem ela é e onde trabalha.
2. **Ponto:** como ela marca o ponto.
3. [Escala](#schedule): os dias e os horários de trabalho.
4. **Alterar:** muda o que pode ser mudado aqui.
5. **Geração de Comprovante:** faz o comprovante das marcações dela.

<!-- end -->

> Pode aparecer também o botão **Criar conta** ou **Resetar senha**. Ele faz uma **senha provisória** para você entregar à pessoa. A senha aparece **uma vez só**: copie antes de fechar. <!-- Veja como a pessoa usa essa senha em [Entrar no sistema](#sign-in). -->

<!-- only: system -->

![A tela da pessoa, com os números de 1 a 6](employee-view-wide.png)

<!-- only: wfs -->

![A tela da pessoa, com os números de 1 a 4](employee-wfs-view-wide.png)

<!-- only: successfactors -->

![A tela da pessoa, com os números de 1 a 5](employee-successfactors-view-wide.png)

<!-- end -->

## Configuração de Ponto só desta pessoa

Use quando **uma pessoa** precisa de uma regra diferente das outras.

1. Abra a pessoa e clique em **Ponto**.
2. Clique em **Alterar**.
3. Escolha a **seta**, o **certo**, o **X** ou o **lápis** em cada opção.
4. Clique em **Salvar**.

> As opções são as mesmas do Grupo Empresarial, menos o Relatório de fraude do Kiosk. Veja o que faz cada uma em [Grupo Empresarial](#holding).

![A Configuração de Ponto da pessoa](employee-punch-wide.png)

## Quem manda?

Vale a configuração que está **mais em cima** nesta lista:

<ol class="ladder">
<li><span><strong><a href="#holding">Grupo Empresarial.</a></strong> <strong>Manda em tudo.</strong> O que está configurado lá vale para todos.</span></li>
<li><span><strong>Colaborador</strong> (esta tela). Vale só para esta pessoa, e <strong>ganha do grupo</strong>.</span></li>
<li><span><strong><a href="#employees-group">Grupo de Colaboradores.</a></strong> É usado no que não está configurado nos dois de cima.</span></li>
</ol>

Exemplo: o grupo do João **não** marca o ponto pela web, mas o João precisa.

| Grupo Empresarial | Colaborador (João) | Grupo de Colaboradores | O João pode? |
| --- | --- | --- | --- |
| ↓ Herdar | **✓ Ativo** | ✕ Inativo | **Sim.** O João ganha do grupo. |
| **✕ Inativo** | ✓ Ativo | ✕ Inativo | **Não.** O Grupo Empresarial manda em tudo. |

> Mudou aqui e nada aconteceu? Veja duas coisas: o **Registro de ponto** da pessoa está Habilitado? No **Grupo Empresarial**, essa opção está na **seta azul**?

## Quando a pessoa sai da empresa

<!-- only: system -->

1. Clique em **Alterar**.
2. Em **Demitido Em**, coloque o último dia de trabalho.
3. Clique em **Salvar**.

> **Não apague** quem saiu: assim o histórico fica guardado. O sistema nem deixa apagar quem já tem registros, como os da tela [Marcação de ponto](#punching).

<!-- only: wfs successfactors -->

O último dia de trabalho vem do **{provider}**. Você não precisa fazer nada aqui.

1. Quem cuida do **{provider}** coloca o último dia de trabalho lá.
2. Depois da próxima cópia, ele aparece aqui, em **Demitido Em**.

<!-- end -->
