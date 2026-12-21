# Departamento

O Departamento é uma **parte da unidade**, como o "Balcão" dentro de "Vendas". É nele que as pessoas trabalham. Ele fica dentro de uma [Unid. Organizacional](#organizational-unit).

<!-- only: system -->

> Quem é **Admin. de RH** pode mudar. Quem é **RH** só pode olhar. Não achou o botão? Troque o Perfil para **Completo** no [Menu do usuário](#user-menu).

<!-- only: wfs successfactors -->

> Os departamentos vêm do **{provider}**, outro sistema da sua empresa. Aqui você **só olha**. Não achou o botão? Troque o Perfil para **Completo** no [Menu do usuário](#user-menu).

<!-- end -->

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Departamento**.
3. Pronto! A lista de departamentos abriu.

![O botão Departamento, no menu da esquerda](department-open.png)

## A lista de departamentos

1. **Nome:** escreva aqui para procurar um departamento.
<!-- only: system -->
2. **Lápis:** muda o departamento. Só aparece para quem é **Admin. de RH**.
<!-- only: wfs successfactors -->
2. **Lápis:** abre o departamento. Só aparece para quem é **Admin. de RH**.
<!-- end -->
3. **Olho:** mostra o departamento.

![A lista de departamentos, com os números de 1 a 3](department-list-wide.png)

<!-- only: system -->

## Como pedir um departamento novo

Só o **suporte do clockin.it** cria um departamento. Por isso, você não vê o botão Criar.

1. Anote a [Empresa](#company) e a [Unid. Organizacional](#organizational-unit) onde ele vai ficar.
2. Escolha um **código** curto, como "balcao". Ele não pode repetir na mesma unidade.
3. Escolha o **nome** que todos conhecem, como "Balcão".
4. Fale com o suporte do clockin.it.

> **Confira bem a empresa e a unidade!** Depois de criado, o departamento não consegue mais alterar estas informações.

<!-- only: wfs successfactors -->

## De onde vem um departamento novo?

Ele é criado no **{provider}**, e o clockin.it copia de lá sozinho.

1. Peça o departamento novo para quem cuida do **{provider}**.
2. Espere a próxima cópia. Ela não é na mesma hora.
3. Procure o departamento na lista.

<!-- end -->

## A tela do departamento

Clique no **olho**, na lista, para ver:

<!-- only: system -->
1. **Alterar:** muda os dados.
<!-- only: wfs successfactors -->
1. **Alterar:** abre os dados. Eles ficam **cinza**, porque vêm do **{provider}**.
<!-- end -->
2. **Informações Básicas:** o nome e o código.
3. **Marca:** a marca da empresa.
4. **Empresa:** a empresa onde ele fica.
5. **Unidade Organizacional:** a unidade onde ele fica.

![A tela do departamento, com os números de 1 a 5](department-view-wide.png)

## Como mudar um departamento

<!-- only: system -->

Na lista, clique no **lápis** do departamento e siga os números da figura:

1. **Código da Empresa:** a empresa dele. Fica **cinza**, porque não muda.
2. **Código Unidade Organizacional:** a unidade dele. Também fica **cinza**.
3. **Código do Departamento:** o nome curto para o sistema.
4. **Nome:** o nome que todos conhecem.
5. **Status:** diz se o departamento funciona. Está explicado mais abaixo.
6. **Salvar:** clique aqui no fim. Sem salvar, nada muda.

Os outros campos também estão cinza? Eles vêm de **outro sistema** da sua empresa. Mude por lá.

![A tela de mudar o departamento, com os números de 1 a 6](department-edit-wide.png)

<!-- only: wfs -->

Mude no **{provider}**, e não aqui. Clicou no **lápis**? Todos os campos ficam **cinza**:

1. **Aviso azul:** diz quais campos vêm do **{provider}**: a empresa, a unidade, o código, o nome e o status.

Peça a mudança para quem cuida do **{provider}**. Depois, ela aparece aqui sozinha.

![A tela do departamento com os campos cinza e o aviso azul, no número 1](department-wfs-edit-wide.png)

<!-- only: successfactors -->

Mude no **{provider}**, e não aqui. Clicou no **lápis**? Todos os campos ficam **cinza**:

1. **Aviso azul:** diz quais campos vêm do **{provider}**: a empresa, a unidade, o código, o nome e o status.

Peça a mudança para quem cuida do **{provider}**. Depois, ela aparece aqui sozinha.

![A tela do departamento com os campos cinza e o aviso azul, no número 1](department-successfactors-edit-wide.png)

<!-- end -->

## Ativo ou inativo?

<!-- only: system -->

- **Ativo:** o departamento funciona normalmente.
- **Inativo:** ninguém desse departamento **marca o ponto**. As pessoas continuam cadastradas.

Voltou para **Ativo**? As pessoas voltam a marcar o ponto.

> **Cuidado!** Você trabalha nesse departamento? Com ele inativo, **você também não entra** no sistema.

<!-- only: wfs successfactors -->

O **Status** vem do **{provider}**.

- **Ativo:** o departamento funciona normalmente.
- **Inativo:** ninguém desse departamento **marca o ponto**. As pessoas continuam cadastradas.

<!-- end -->

## Como mudar uma pessoa de departamento

<!-- only: system -->

1. Abra a pessoa em [Colaborador](#employee) e clique em **Alterar**.
2. Escolha o **Departamento** novo. Ele é de outra unidade? Troque antes a **Unidade Organizacional**.
3. Escolha de novo o **Gerente**: o sistema limpa esse campo.
4. Clique em **Salvar**.

<!-- only: wfs successfactors -->

O departamento de cada pessoa também vem do **{provider}**. Peça a troca para quem cuida dele. Depois, o departamento novo aparece em [Colaborador](#employee).

<!-- end -->

## Como apagar um departamento

<!-- only: system -->

Só o **suporte do clockin.it** apaga um departamento. Por isso, você não vê a lixeira.

1. Anote o **nome** e o **código** do departamento.
2. Anote a **empresa** e a **unidade** dele.
3. Fale com o suporte do clockin.it.

> O sistema **não deixa** apagar um departamento que tem **pessoas** ou **marcações de ponto**. Nesse caso, mude o Status para **Inativo**.

<!-- only: wfs successfactors -->

Não dá para apagar um departamento aqui. Por isso, você não vê a lixeira. Ele vem do **{provider}**: fale com quem cuida dele.

<!-- end -->

## Regra de ponto para o departamento inteiro

Quer dar a mesma regra para todo mundo do departamento? Faça um [Grupo de Colaboradores](#employees-group) do tipo **Departamentos** e escolha o departamento nele.
