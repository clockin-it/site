# Empresa

A Empresa é **quem contrata as pessoas**. No Brasil, cada uma tem o seu **CNPJ**. Ela fica dentro de uma [Marca](#brand).

> Quem é **Admin. de RH** pode criar, mudar e apagar. Quem é **RH** só pode olhar. Não achou o botão? Troque o Perfil para **Completo** no [Menu do usuário](#user-menu).

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Empresa**.
3. Pronto! A lista de empresas abriu.

![O botão Empresa, no menu da esquerda](company-open.png)

## A lista de empresas

1. **Descrição:** escreva aqui o nome da empresa para procurar.
2. **Criar:** faz uma empresa nova.
3. **Lápis:** muda a empresa.
4. **Olho:** mostra tudo sobre a empresa.
5. **Lixeira:** apaga a empresa.

![A lista de empresas, com os números de 1 a 5](company-list-wide.png)

## Como criar uma empresa

Clique em **Criar** e siga os números da figura. Os campos com **\*** são obrigatórios.

1. **Localização:** **BRA** é Brasil. **GLB** é qualquer outro país. Este campo não apareceu? Vá para o próximo.
2. **Código da Marca:** a marca da empresa. Ainda não tem? Crie primeiro em [Marca](#brand).
3. **Código da Empresa** e **Nome:** um código curto, como "loja-centro", e o nome que todos conhecem.
4. **Nome Legal:** o nome que está nos papéis da empresa, a razão social.
5. **CNPJ/CPF** e **Segundo Documento:** o número da empresa. O segundo só é preciso para quem tem **CNO** ou **CAEPF**.
6. **CPF do responsável padrão:** o CPF de quem responde pelo que o sistema registra sozinho. Vazio, vale o do Grupo Empresarial.
7. **Estado**, **Cidade**, **Endereço** e **CEP:** onde a empresa fica. Escolha o Estado primeiro.
8. **Fuso horário:** a hora do lugar. Deixe **O do grupo empresarial** se for a mesma hora.
9. **Idioma padrão:** a língua dos e-mails. Deixe **Herdar da marca** para usar a mesma da marca.
10. **Salvar:** clique aqui no fim. Sem salvar, a empresa não existe.

Escolheu **GLB**? Aparecem menos campos: a marca, o código, o nome, o fuso e o idioma.

> **Confira bem o CNPJ/CPF:** depois de salvar, não dá para mudar.

![A tela de criar uma empresa, com os números de 1 a 10](company-create-wide.png)

## A tela da empresa

Clique no **olho**, na lista, para ver:

1. **Alterar:** muda os dados.
2. **Deletar:** apaga a empresa.
3. **Obrigações legais:** baixa os arquivos que a lei pede. Só aparece para o Brasil.
4. **Informações Básicas:** os nomes, os documentos, o endereço, o fuso e o idioma.
5. **Marca:** a marca da empresa.

![A tela da empresa, com os números de 1 a 5](company-view-wide.png)

## Como mudar uma empresa

1. Na lista, clique no **lápis** da empresa.
2. Mude o que você quiser.
3. Clique em **Salvar**.

> Campo **cinza** não dá para mudar aqui. É o CNPJ/CPF, ou um dado que vem de outro sistema da sua empresa.

## Ativa ou inativa?

No fim da tela de mudar fica o **Status**:

- **Ativo:** a empresa funciona normalmente.
- **Inativo:** **ninguém dessa empresa marca o ponto**. As pessoas continuam cadastradas.

> **Cuidado!** No Brasil, trocar o Status também fica gravado no arquivo de ponto da lei. Use **Inativo** só quando a empresa parou de funcionar.

![A tela de mudar a empresa, com o Status marcado](company-status-wide.png)

## Obrigações legais

São os arquivos que a lei do Brasil pede. O contador ou o fiscal pode pedir um deles para você.

1. **Atestado Técnico:** o papel que diz que o sistema segue a lei. Clique em **Baixar**.
2. **Data de Início** e **Data de Término:** os dias que você quer no AFD e no relatório.
3. **Arquivo Fonte de Dados (AFD):** o arquivo de ponto que o fiscal lê. Clique em **Baixar**.
4. **Relatório de ponto:** todas as marcações, para abrir em uma planilha. Clique em **Exportar CSV**.

No relatório, você pode escolher **uma pessoa** só. E em **Campos**, clique em **Escolher** para tirar o que não precisa.

> Quer o AFD inteiro, desde o primeiro dia? Deixe as duas datas **vazias**.

![A janela das Obrigações legais, com os números de 1 a 4](company-legal-wide.png)

## Como apagar uma empresa

1. Na lista, clique na **lixeira** da empresa.
2. O sistema pergunta se você tem certeza. Clique em **Confirmar**.

> O sistema **não deixa** apagar uma empresa que tem [Unidade Organizacional](#organizational-unit) ou [Kiosk](#kiosk). Nesse caso, mude o Status para **Inativo**.

![A janela que pergunta se você quer apagar a empresa](company-delete.png)

## Regra de ponto para a empresa inteira

Quer dar a mesma regra para todo mundo da empresa? Faça um [Grupo de Colaboradores](#employees-group) do tipo **Empresas** e escolha a empresa nele.
