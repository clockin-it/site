# Grupo de Colaboradores

Um grupo junta **várias pessoas** para dar a elas a **mesma regra de ponto**, de uma vez só. Você muda em um lugar e vale para todas.

> Exemplo: todo mundo da Loja Centro vai marcar o ponto no Kiosk. Em vez de mudar pessoa por pessoa, você faz **um grupo** da Loja Centro.

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Grupo de Colaboradores**.
3. Pronto! A lista de grupos abriu.

![O botão Grupo de Colaboradores, no menu da esquerda](group-open.png)

## A lista de grupos

1. **Nome:** escreva aqui para procurar um grupo.
2. **Criar:** faz um grupo novo.
3. **Lápis:** muda o grupo.
4. **Olho:** só mostra o grupo, sem mudar nada.
5. **Lixeira:** apaga o grupo.

> Só quem é **Admin. de RH** pode criar, mudar e apagar. Quem é **RH** só pode olhar.

![A lista de grupos, com os números de 1 a 5](group-list-wide.png)

## Como criar um grupo

Clique em **Criar** e siga os números da figura:

1. **Nome:** dê um nome fácil, como "Loja Centro".
2. **Tipo de grupo:** escolha quem entra no grupo.
3. **Configuração de Ponto:** escolha as regras do grupo.
4. **Salvar:** clique aqui no fim. Sem salvar, o grupo não existe.

![A tela de criar um grupo, com os números de 1 a 4](group-create-wide.png)

## Tipo de grupo: quem entra?

- **Colaboradores:** as pessoas que você escolher, uma por uma.
- **Gerentes:** as pessoas que **têm aquele gerente**. O próprio gerente não entra.
- [Departamentos](#department), [Unidades Organizacionais](#organizational-unit), **Empresas** ou **Marcas:** todo mundo que trabalha ali.
- **Todo Grupo Empresarial:** todas as pessoas. Não precisa escolher mais nada.
- **Múltiplo:** mistura vários tipos no mesmo grupo.

![As opções do Tipo de grupo](group-types.png)

## Escolha quem entra

1. Escolheu o tipo? Aparece **um campo novo** embaixo dele.
2. Clique nesse campo.
3. Clique em quem vai entrar. Pode ser mais de um.

> Cada pessoa, departamento, empresa ou marca só pode ser escolhido em **um grupo**. Se já estiver em outro, o sistema avisa e não salva.

![O campo novo que aparece depois de escolher o tipo](group-people-wide.png)

## As regras do grupo

A Configuração de Ponto do grupo tem **as mesmas opções** do Grupo Empresarial. A resposta vale só para quem está no grupo:

- **Seta azul (Herdar):** "este grupo não responde". O sistema pergunta para o próximo.
- **Certo verde (Ativo):** "sim, para o grupo".
- **X vermelho (Inativo):** "não, para o grupo".
- **Lápis (Sobrescrever):** "eu respondo". Escolha a resposta logo embaixo.

> Quer saber o que faz cada opção? Está tudo explicado em [Grupo Empresarial](#holding).

## Quem manda?

O sistema pergunta **de cima para baixo** e obedece **o primeiro que responder**.

<ol class="ladder">
<li><span><strong>Grupo Empresarial.</strong> Ganha de todos.</span></li>
<li><span><strong><a href="#employee">Colaborador.</a></strong> O cadastro da própria pessoa.</span></li>
<li><span><strong>Grupo de Colaboradores</strong> (esta tela). É ouvido se os dois de cima não responderam.</span></li>
</ol>

> Mudou o grupo e nada aconteceu? Alguém de cima respondeu primeiro. Olhe o **Grupo Empresarial** e depois o cadastro da **pessoa**.

## E se a pessoa estiver em dois grupos?

Pode acontecer: o João está no grupo do departamento dele e também no grupo da empresa. O sistema pergunta primeiro para o grupo **mais perto da pessoa**:

<ol class="ladder ladder-flat">
<li><span>Grupo de <strong>Colaboradores</strong>, com o nome da pessoa</span></li>
<li><span>Grupo do <strong>Gerente</strong> dela</span></li>
<li><span>Grupo do <strong>Departamento</strong></span></li>
<li><span>Grupo da <strong>Unidade Organizacional</strong></span></li>
<li><span>Grupo da <strong>Empresa</strong></span></li>
<li><span>Grupo da <strong>Marca</strong></span></li>
<li><span><strong>Todo Grupo Empresarial</strong></span></li>
</ol>

| Grupo do departamento | Grupo da empresa | O João pode marcar pela web? |
| --- | --- | --- |
| **✕ Inativo** | ✓ Ativo | **Não.** O departamento está mais perto dele. |
| ↓ Herdar | **✓ Ativo** | **Sim.** O departamento não respondeu. |

> **Cuidado com os nomes!** A tela **Grupo Empresarial** é a **mais forte** de todas. O tipo de grupo **Todo Grupo Empresarial** é o **mais fraco**: só vale quando ninguém mais respondeu. Ele é ótimo para a regra geral da casa, que pode ter exceções.

## Como mudar um grupo

1. Na lista, clique no **lápis** do grupo.
2. Mude o que você quiser.
3. Clique em **Salvar**.

## Como apagar um grupo

1. Na lista, clique na **lixeira** do grupo.
2. O sistema pergunta se você tem certeza. Leia o aviso e confirme.

As pessoas **não** são apagadas. Elas só deixam de seguir as regras daquele grupo.

> **Cuidado!** O grupo também diz quem pode usar um [Kiosk](#kiosk). Se um Kiosk usa o grupo apagado, quem estava só nele **não marca mais o ponto** naquele Kiosk.
