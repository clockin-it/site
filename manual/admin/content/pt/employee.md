# Colaborador

Colaborador é **cada pessoa** que trabalha na empresa. Nesta tela você cadastra as pessoas, muda os dados delas e escolhe como cada uma marca o ponto.

> Quem é **Admin. de RH** pode cadastrar, mudar e apagar. Quem é **RH** no Brasil só pode olhar. Fora do Brasil, também muda a função de RH e o Ponto, no botão **Editar Configuração** da lista.

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Colaborador**.
3. Pronto! A lista de pessoas abriu.

![O botão Colaborador, no menu da esquerda](employee-open.png)

## A lista de pessoas

1. **Nome:** escreva aqui para procurar alguém.
2. **Criar:** cadastra uma pessoa nova.
3. **Lápis:** muda os dados da pessoa.
4. **Olho:** só mostra os dados, sem mudar nada.
5. **Lixeira:** apaga a pessoa.

> Em cima da lista tem a aba **Face AId**. Ela mostra o cadastro dos rostos, para quem marca o ponto com o rosto.

![A lista de pessoas, com os números de 1 a 5](employee-list-wide.png)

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

## Função de recursos humanos

- **Nenhum:** a pessoa não cuida do RH. É o normal para quase todo mundo.
- **Recursos Humanos:** vê as pessoas e muda algumas coisas.
- **Administrador de Recursos Humanos:** cadastra, muda e apaga.

> **Cuidado!** Só escolha Administrador para quem cuida do sistema.

![As opções da Função de recursos humanos](employee-hr.png)

## Registro de ponto: marca ou não marca?

- **Habilitado:** a pessoa marca o ponto.
- **Desabilitado:** a pessoa **não marca o ponto em lugar nenhum**.

Quer ver quem marcou no mês? Veja o [Relatório de Ponto](#punching-report).

> **Desabilitado ganha de tudo.** Mesmo que a Configuração de Ponto diga "sim", a pessoa não consegue marcar.

## A tela da pessoa

1. **Dados:** quem ela é e onde trabalha.
2. **Ponto:** como ela marca o ponto.
3. [Escala](#schedule): os dias e os horários de trabalho.
4. **Alterar:** muda os dados.
5. **Deletar:** apaga a pessoa.
6. **Geração de Comprovante:** faz o comprovante das marcações dela. Só aparece para o Brasil.

> Pode aparecer também o botão **Criar conta** ou **Resetar senha**. Ele faz uma **senha provisória** para você entregar à pessoa. A senha aparece **uma vez só**: copie antes de fechar. <!-- Veja como a pessoa usa essa senha em [Entrar no sistema](#sign-in). -->

![A tela da pessoa, com os números de 1 a 6](employee-view-wide.png)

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

1. Clique em **Alterar**.
2. Em **Demitido Em**, coloque o último dia de trabalho.
3. Clique em **Salvar**.

> **Não apague** quem saiu: assim o histórico fica guardado. O sistema nem deixa apagar quem já tem registros, como os da tela [Marcação de ponto](#punching).
