# Notificações

Notificação é **um aviso que aparece no celular** da pessoa, como o "nova mensagem" de um aplicativo de conversa. Nesta tela você manda um aviso para uma pessoa, para uma equipe ou para todo mundo.

> Quem é **Admin. de RH** ou **RH** pode mandar. Não achou o botão? Troque o Perfil para **Completo** no [Menu do usuário](#user-menu).

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Notificações**.
3. Pronto! A tela abriu em **Enviar notificação**.

![O botão Notificações, no menu da esquerda](notifications-open.png)

No alto da tela tem duas abas:

- **Enviar notificação:** para mandar um aviso.
- **Eventos do push:** mostra o que mudou nos aparelhos que recebem avisos. **Push** é só outro nome para notificação.

## Para quem vai o aviso?

Siga os números da figura:

1. **App dos colaboradores:** marque aqui. As listas aparecem embaixo.
2. **Toda a holding:** ligue para mandar para **todo mundo**. As listas somem.
3. **Listas:** escolha por [Marca](#brand), [Empresa](#company), [Unid. Organizacional](#organizational-unit), [Departamento](#department), [Colaborador](#employee) ou [Grupo de Colaboradores](#employees-group).
4. **Gestores:** escolha um gestor para avisar a **equipe** dele.

![Para quem vai o aviso, com os números de 1 a 4](notifications-who-wide.png)

> **Cuidado!** As listas **somam**. Se você escolhe a empresa Loja Centro e a Ana, recebe a loja **inteira** e também a Ana. Quer avisar só a Ana? Escolha só a Ana.

## Como avisar uma equipe

- O gestor **não recebe**. Quer avisar o gestor também? Coloque o nome dele em **Colaboradores**.
- **Incluir toda a equipe abaixo:** desligado, recebe só quem responde direto ao gestor. Ligado, recebe todo mundo que está abaixo dele, até o último.

## Só um aparelho, ou o Kiosk

1. **Colaborador:** em **Aparelhos específicos**, escolha a pessoa. Os aparelhos dela aparecem.
2. **Aparelhos:** marque o aparelho. Se está escrito **não recebe push**, o aviso não chega nele.
3. **Kiosks:** deixe **desmarcado**. O Kiosk ainda **não mostra** avisos na tela.

![Os aparelhos de uma pessoa e os Kiosks, com os números de 1 a 3](notifications-devices-wide.png)

## O que vai no aviso?

Desça a tela e siga os números da figura:

1. **Alerta:** deixe assim. Com **Só dados**, **nada aparece** para a pessoa.
2. **Título:** poucas palavras, como "Escala de dezembro".
3. **Texto:** o recado.
4. **URL da imagem:** o endereço de uma figura na internet. Se não tem, deixe vazio.
5. **Dados:** deixe vazio. É só para quem faz o aplicativo.
6. **Enviar:** clique aqui no fim.

O botão **Enviar** está apagado? Leia a frase ao lado dele: ela diz o que falta.

![O que vai no aviso, com os números de 1 a 6](notifications-message-wide.png)

## Confira antes de enviar

Depois do **Enviar**, aparece uma janela. O aviso **ainda não foi**.

1. Leia **para quem** vai e **qual** é o título.
2. Está certo? Clique em **Enviar**. Agora sim, ele vai.
3. Está errado? Clique em **Cancelar** e arrume.

Depois de enviado, **não dá para apagar** o aviso do celular das pessoas.

![A janela que pergunta se você quer enviar o aviso](notifications-confirm.png)

## Foi?

Olhe a mensagem que aparece embaixo da tela:

- **Verde:** o aviso saiu. Ele chega em uns **30 segundos**.
- **Vermelha:** deu errado. Leia o motivo antes de tentar de novo.
- **Amarela:** o sistema estava ocupado. Espere um pouco e envie de novo. Alguém pode receber duas vezes.

Ficou verde? **Não clique em Enviar de novo**: o aviso iria outra vez. A tela continua preenchida, mas ele já foi.

> Esta tela **não guarda** os avisos enviados, nem diz quem leu.

## A pessoa não recebeu? Confira

1. No aplicativo, em **Configurações**, as **Notificações** estão ligadas?
2. O **celular** deixa o aplicativo mostrar avisos? Veja nos ajustes do celular.
3. Ela usa pelo **navegador**? Precisa entrar com **Continuar conectado** e deixar o navegador mostrar avisos.
4. Duas pessoas usam o **mesmo navegador**? Com as notificações das duas ligadas, **nenhuma** recebe.
5. O **Status** dela está **Ativo** em [Colaborador](#employee)? Quem está inativo não recebe.

O aplicativo do computador com **Windows** ou **Linux** não recebe avisos.

## Eventos do push

Cada aparelho tem um **endereço** para receber avisos, como uma casa tem um endereço para receber cartas. Aqui ele se chama **FID**. Esta lista mostra o que aconteceu com cada endereço. Ela **não** mostra os avisos que você enviou.

1. **Evento:** mostra só um tipo de evento.
2. **Adicionar filtro:** procura também pelo FID, pela plataforma ou pela data.
3. **Colunas:** escolhe quais colunas aparecem.
4. **Exportar:** baixa a lista, para abrir em uma planilha.

**Coletor** é o aparelho. **App individual** é o aplicativo de uma pessoa. Se aparece o nome de um [Kiosk](#kiosk), clique nele para abrir.

![A lista de eventos, com os números de 1 a 4](notifications-events-wide.png)

## O que cada evento quer dizer?

- **FID recebido:** o aparelho ganhou um endereço.
- **Notificações ligadas:** a pessoa ligou os avisos no aplicativo.
- **Notificações desligadas:** a pessoa desligou. Ela **não recebe** mais.
- **FID transferido com prova:** o endereço passou do acesso antigo para o novo. Está tudo certo.
- **FID invalidado pelo FCM:** o endereço parou de valer, como quando a pessoa apaga o aplicativo. Se ela ainda usa, é só abrir o aplicativo.
- **Coletor antigo sem prova** (amarelo): a pessoa entrou de novo, e o sistema não conseguiu confirmar o acesso antigo.
- **Tentativa de tomar o push** (vermelho): outro acesso tentou usar o endereço deste aparelho. O sistema **não deixou**.

Você não precisa fazer nada aqui: a lista é só para olhar. Ninguém muda nem apaga um evento.
