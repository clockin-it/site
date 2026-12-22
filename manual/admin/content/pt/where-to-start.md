# Por onde começar

Esta página mostra **a ordem certa** para cadastrar tudo, até as pessoas marcarem o ponto. Cada caixa do desenho é uma tela do sistema, menos o App clockin.it, que é de cada pessoa.

## O caminho

Comece em cima e siga as setas. Clique em uma caixa para abrir a explicação dela.

<!-- only: wfs successfactors -->

A sua empresa usa o **{provider}**, outro sistema. O caminho é o mesmo, mas as caixas com **Vem do {provider}** chegam prontas: nelas, você só confere.

<!-- end -->

<div class="flow">
<section class="flow-part">
<h3>Começo</h3>
<ol>
<li><a href="#holding">Grupo Empresarial</a> <span>A caixa maior. Tudo fica dentro dela.</span> <em>Já vem pronto</em></li>
</ol>
</section>
<section class="flow-part">
<h3>Onde as pessoas trabalham</h3>
<ol>
<li><a href="#brand">Marca</a> <span>O nome na placa da loja.</span> <em class="flow-you">Você cria</em></li>
<li><a href="#company">Empresa</a> <span>Quem contrata as pessoas.</span>
<!-- only: system -->
<em class="flow-you">Você cria</em></li>
<!-- only: wfs successfactors -->
<em>Vem do {provider}</em></li>
<!-- end -->
<li><a href="#organizational-unit">Unid. Organizacional</a> <span>Uma parte da empresa.</span>
<!-- only: system -->
<em>O suporte cria</em></li>
<!-- only: wfs successfactors -->
<em>Vem do {provider}</em></li>
<!-- end -->
<li><a href="#department">Departamento</a> <span>Uma parte da unidade.</span>
<!-- only: system -->
<em>O suporte cria</em></li>
<!-- only: wfs successfactors -->
<em>Vem do {provider}</em></li>
<!-- end -->
</ol>
</section>
<section class="flow-part">
<h3>Quem trabalha</h3>
<ol>
<li><a href="#employee">Colaborador</a> <span>Cada pessoa que trabalha na empresa.</span>
<!-- only: system -->
<em class="flow-you">Você cria</em></li>
<!-- only: wfs successfactors -->
<em>Vem do {provider}</em></li>
<!-- end -->
<!-- only: system successfactors -->
<li class="flow-optional"><a href="#schedule">Escala</a> <span>Os dias e as horas de trabalho.</span> <em>Se quiser</em></li>
<!-- only: wfs -->
<li><a href="#schedule">Escala</a> <span>Os dias e as horas de trabalho.</span> <em>Vem do {provider} ou você cria</em></li>
<!-- end -->
</ol>
</section>
<section class="flow-part">
<h3>A regra do ponto</h3>
<ol>
<li class="flow-optional"><a href="#geofence">Cerca Virtual</a> <span>O lugar onde pode marcar o ponto.</span> <em>Se quiser</em></li>
<li><a href="#employees-group">Grupo de Colaboradores</a> <span>Diz como as pessoas marcam o ponto.</span> <em class="flow-you">Você cria</em></li>
</ol>
</section>
<section class="flow-part">
<h3>Onde marcar o ponto: um dos dois, ou os dois</h3>
<ol>
<li><a href="../app/?lang=pt-BR#sign-in">App clockin.it</a> <span>No celular ou no computador de cada um.</span> <em>Cada pessoa entra</em></li>
<li data-or="ou"><a href="#kiosk">Kiosk</a> <span>Um aparelho só, para todo mundo.</span> <em class="flow-you">Você cria</em></li>
</ol>
</section>
<section class="flow-part">
<h3>Pronto!</h3>
<ol>
<li><a href="#punching">Marcação de ponto</a> <span>Veja quem marcou, a que horas e onde.</span> <em>É só olhar</em></li>
</ol>
</section>
</div>

## Antes de começar

1. Abra o Admin Web. Veja como em [Entrar no sistema](#sign-in).
2. Troque o Perfil para **Completo**, no [Menu do usuário](#user-menu). No Básico, faltam botões, como Marca e Empresa.
3. No menu da esquerda, clique em **Cadastro**. As telas do Admin Web ficam ali.

![O menu da esquerda no Perfil Completo, com todos os botões](user-menu-left-full.png)

## Onde as pessoas trabalham

É como uma caixa dentro da outra. Por isso a ordem importa: a Empresa precisa de uma Marca, e o Departamento precisa de uma Unidade Organizacional.

<!-- only: system -->

1. [Grupo Empresarial](#holding): já existe quando você entra. Não precisa mudar nada nele para começar.
2. [Marca](#brand): crie a primeira. Tem mais de um nome de loja? Crie uma marca para cada.
3. [Empresa](#company): crie e escolha a marca dela.
4. [Unid. Organizacional](#organizational-unit): peça ao **suporte do clockin.it**. Só ele cria.
5. [Departamento](#department): peça ao suporte também. Peça os dois **juntos**, para não esperar duas vezes.

<!-- only: wfs successfactors -->

1. [Grupo Empresarial](#holding): já existe quando você entra. Não precisa mudar nada nele para começar.
2. [Marca](#brand): ela **não vem** do {provider}. Precisa de mais uma? Crie aqui.
3. [Empresa](#company): chega do {provider}. Confira a **marca** e o **fuso horário** dela: isso se escolhe aqui.
4. [Unid. Organizacional](#organizational-unit): chega do {provider}. Só confira.
5. [Departamento](#department): chega do {provider}. Só confira.

<!-- end -->

## Quem trabalha

<!-- only: system -->

6. [Colaborador](#employee): cadastre cada pessoa e escolha onde ela trabalha. Deixe o **Registro de ponto** em **Habilitado** para quem marca o ponto.
7. [Escala](#schedule): faça se você quer que a pessoa veja os horários dela no aplicativo. Sem escala, ela marca o ponto do mesmo jeito.

> Cadastre **os gerentes primeiro**. Assim, você já consegue escolher o **Gerente** das outras pessoas.

<!-- only: wfs successfactors -->

6. [Colaborador](#employee): as pessoas chegam do {provider}. Confira se o **Registro de ponto** está **Habilitado** para quem marca o ponto.
<!-- only: wfs -->
7. [Escala](#schedule): ela vem do {provider}? Então aqui você **só olha**: para mudar, mude no {provider}. Não vem? **Você cria** aqui. Sem escala, a pessoa marca o ponto do mesmo jeito.
<!-- only: successfactors -->
7. [Escala](#schedule): faça se você quer que a pessoa veja os horários dela no aplicativo. Sem escala, ela marca o ponto do mesmo jeito.

<!-- end -->

## A regra do ponto

8. [Cerca Virtual](#geofence): faça se as pessoas só podem marcar o ponto em um lugar. Ela vem **antes** do grupo, porque é no grupo que você escolhe a cerca.
9. [Grupo de Colaboradores](#employees-group): crie um grupo e ligue o jeito de marcar: **Ponto Web**, **Ponto Coletor Individual** (o celular da pessoa) ou **Ponto Kiosk**.

Fez uma cerca? No grupo, escolha **as duas coisas**: a cerca, em **Cercas Virtuais**, e o que acontece fora dela, em **Modo de localização**. Se faltar uma, a cerca não funciona.

A regra é igual para todo mundo? Faça um grupo só, do tipo **Todo Grupo Empresarial**.

> **Cuidado!** Não pule o passo 9. No começo, tudo está **desligado**: sem uma regra, **ninguém marca o ponto**, mesmo com o cadastro pronto.

## Onde marcar o ponto

10. [App clockin.it](../app/?lang=pt-BR#sign-in): cada pessoa entra com a conta dela, no celular ou no navegador. Na primeira vez, ela cria a senha. O código chega no **e-mail** que está no cadastro dela.
11. [Kiosk](#kiosk): crie o Kiosk, escolha o **grupo** do passo 9 e ligue o aparelho. Cadastre também o **rosto** de cada pessoa: é assim que ele sabe quem é.

## Deu certo?

12. [Marcação de ponto](#punching): peça para uma pessoa marcar o ponto e procure o nome dela na lista. Apareceu? Está tudo pronto!

Quer ver quem ainda não marcou? Abra o [Relatório de Ponto](#punching-report).

## Chegou algo novo? Não comece de novo

<!-- only: system -->

- **Uma pessoa nova:** faça só o passo 6. Se o lugar onde ela trabalha já tem um grupo, a regra já vale para ela. Ela marca no Kiosk? Cadastre também o **rosto** dela.
- **Um departamento novo:** comece no passo 5.
- **Uma empresa nova:** comece no passo 3.
- **Mais um aparelho:** faça só o passo 11.

<!-- only: wfs successfactors -->

- **Uma pessoa nova:** ela chega do {provider}. Se o lugar onde ela trabalha já tem um grupo, a regra já vale para ela. Ela marca no Kiosk? Cadastre também o **rosto** dela.
- **Uma empresa nova:** ela chega do {provider}. Confira a marca e o fuso, no passo 3, e a regra, no passo 9.
- **Mais um aparelho:** faça só o passo 11.

<!-- end -->

## A pessoa não consegue marcar o ponto? Confira

- O **Registro de ponto** dela está **Habilitado**? Veja no passo 6.
- A regra dela está **ligada**? Veja no passo 9. Está, e mesmo assim não marca? Olhe o [Grupo Empresarial](#holding): o que está configurado lá ganha do grupo.
- Ela, o departamento, a unidade e a empresa dela estão **ativos**?
- É no Kiosk? Ela precisa estar no **grupo** do Kiosk e ter o **rosto** cadastrado. Veja em [Kiosk](#kiosk).
