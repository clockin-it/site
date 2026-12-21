# Unidade Organizacional

A Unidade Organizacional é uma **parte da empresa**, como "Vendas" ou "Estoque". Ela fica dentro de uma [Empresa](#company), e os departamentos ficam dentro dela. Veja em [Departamento](#department).

<!-- only: system -->

> Quem é **Admin. de RH** pode mudar. Quem é **RH** só pode olhar. Não achou o botão? Troque o Perfil para **Completo** no [Menu do usuário](#user-menu).

<!-- only: wfs successfactors -->

> As unidades vêm do **{provider}**, outro sistema da sua empresa. Aqui você **só olha**. Não achou o botão? Troque o Perfil para **Completo** no [Menu do usuário](#user-menu).

<!-- end -->

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Unid. Organizacional**.
3. Pronto! A lista de unidades abriu.

![O botão Unid. Organizacional, no menu da esquerda](unit-open.png)

## A lista de unidades

1. **Nome:** escreva aqui para procurar uma unidade.
<!-- only: system -->
2. **Lápis:** muda a unidade. Só aparece para quem é **Admin. de RH**.
<!-- only: wfs successfactors -->
2. **Lápis:** abre a unidade. Só aparece para quem é **Admin. de RH**.
<!-- end -->
3. **Olho:** mostra a unidade.

![A lista de unidades, com os números de 1 a 3](unit-list-wide.png)

<!-- only: system -->

## Como pedir uma unidade nova

Só o **suporte do clockin.it** cria uma unidade. Por isso, você não vê o botão Criar.

1. Anote a [Empresa](#company) onde a unidade vai ficar.
2. Escolha um **código** curto, como "vendas". Ele não pode repetir na mesma empresa.
3. Escolha o **nome** que todos conhecem, como "Vendas".
4. Fale com o suporte do clockin.it.

> **Confira bem a empresa!** Depois de criada, a unidade não muda de empresa.

<!-- only: wfs successfactors -->

## De onde vem uma unidade nova?

Ela é criada no **{provider}**, e o clockin.it copia de lá sozinho.

1. Peça a unidade nova para quem cuida do **{provider}**.
2. Espere a próxima cópia. Ela não é na mesma hora.
3. Procure a unidade na lista.

<!-- end -->

## A tela da unidade

Clique no **olho**, na lista, para ver:

<!-- only: system -->
1. **Alterar:** muda os dados.
<!-- only: wfs successfactors -->
1. **Alterar:** abre os dados. Eles ficam **cinza**, porque vêm do **{provider}**.
<!-- end -->
2. **Informações Básicas:** o nome e o código.
3. **Marca:** a marca da empresa.
4. **Empresa:** a empresa onde a unidade fica.

![A tela da unidade, com os números de 1 a 4](unit-view-wide.png)

## Como mudar uma unidade

<!-- only: system -->

Na lista, clique no **lápis** da unidade e siga os números da figura:

1. **Código da Empresa:** a empresa da unidade. Fica **cinza**, porque não muda.
2. **Código da Unidade Organizacional:** o nome curto para o sistema.
3. **Nome:** o nome que todos conhecem.
4. **Status:** diz se a unidade funciona. Está explicado mais abaixo.
5. **Salvar:** clique aqui no fim. Sem salvar, nada muda.

Os outros campos também estão cinza? Eles vêm de **outro sistema** da sua empresa. Mude por lá.

![A tela de mudar a unidade, com os números de 1 a 5](unit-edit-wide.png)

<!-- only: wfs -->

Mude no **{provider}**, e não aqui. Clicou no **lápis**? Todos os campos ficam **cinza**:

1. **Aviso azul:** diz quais campos vêm do **{provider}**: a empresa, o código, o nome e o status.

Peça a mudança para quem cuida do **{provider}**. Depois, ela aparece aqui sozinha.

![A tela da unidade com os campos cinza e o aviso azul, no número 1](unit-wfs-edit-wide.png)

<!-- only: successfactors -->

Mude no **{provider}**, e não aqui. Clicou no **lápis**? Todos os campos ficam **cinza**:

1. **Aviso azul:** diz quais campos vêm do **{provider}**: a empresa, o código, o nome e o status.

Peça a mudança para quem cuida do **{provider}**. Depois, ela aparece aqui sozinha.

![A tela da unidade com os campos cinza e o aviso azul, no número 1](unit-successfactors-edit-wide.png)

<!-- end -->

## Ativa ou inativa?

<!-- only: system -->

- **Ativo:** a unidade funciona normalmente.
- **Inativo:** ninguém dessa unidade **marca o ponto**. As pessoas continuam cadastradas.

Voltou para **Ativo**? As pessoas voltam a marcar o ponto.

> **Cuidado!** Você trabalha nessa unidade? Com ela inativa, **você também não entra** no sistema.

<!-- only: wfs successfactors -->

O **Status** vem do **{provider}**.

- **Ativo:** a unidade funciona normalmente.
- **Inativo:** ninguém dessa unidade **marca o ponto**. As pessoas continuam cadastradas.

<!-- end -->

## Como mudar uma pessoa de unidade

<!-- only: system -->

1. Abra a pessoa em [Colaborador](#employee) e clique em **Alterar**.
2. Escolha a **Unidade Organizacional** nova.
3. Escolha de novo o **Departamento** e o **Gerente**: o sistema limpa os dois.
4. Clique em **Salvar**.

<!-- only: wfs successfactors -->

A unidade de cada pessoa também vem do **{provider}**. Peça a troca para quem cuida dele. Depois, a unidade nova aparece em [Colaborador](#employee).

<!-- end -->

## Como apagar uma unidade

<!-- only: system -->

Só o **suporte do clockin.it** apaga uma unidade. Por isso, você não vê a lixeira.

1. Anote o **nome** e o **código** da unidade.
2. Anote a **empresa** dela.
3. Fale com o suporte do clockin.it.

> O sistema **não deixa** apagar uma unidade que tem departamentos. Nesse caso, mude o Status para **Inativo**. Veja em [Departamento](#department).

<!-- only: wfs successfactors -->

Não dá para apagar uma unidade aqui. Por isso, você não vê a lixeira. Ela vem do **{provider}**: fale com quem cuida dele.

<!-- end -->

## Regra de ponto para a unidade inteira

Quer dar a mesma regra para todo mundo da unidade? Faça um [Grupo de Colaboradores](#employees-group) do tipo **Unidades Organizacionais** e escolha a unidade nele.
