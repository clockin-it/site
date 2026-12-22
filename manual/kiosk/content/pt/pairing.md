# Ligar o aparelho

O Kiosk é **um aparelho só, que todo mundo usa** para marcar o ponto, como um tablet na parede da entrada. Antes de usar, você liga o aparelho ao sistema da empresa. Isso se chama **parear**.

> Esta aba é para **quem cuida do aparelho**, como o RH. Você só faz isso uma vez. Quer só marcar o ponto? Veja em [Marcar o ponto](#punching).

## Qual aparelho usar?

Um **tablet** ou um **celular** com câmera, ligado na tomada e na internet.

- **Android:** baixe o **clockin.it kiosk** na **Google Play**.
- **iPad ou iPhone:** baixe o **clockin.it kiosk** na **App Store**.

Os botões das lojas estão em [Baixar o aplicativo](#download).

> **Cuidado!** O Kiosk também abre no navegador, em **kiosk.clockin.it**, mas ali **ninguém marca o ponto**: o navegador não reconhece o rosto. Use o aplicativo.

## Em pé ou deitado?

Deixe o aparelho **em pé**: funciona em todos. Em alguns tablets, a tela também vira quando ele está deitado. Em outros, ela fica sempre em pé.

![A tela de ligar o aparelho, em um tablet deitado](pairing-tablet-wide.png)

## Antes de começar: pegue o código

1. No **Admin Web** ou no **App Admin**, crie o Kiosk.
2. Aparece uma janela com a **Empresa** e o **Código de pareamento**, de **8** letras e números.
3. Deixe essa janela aberta.

O código vale por **1 hora** e só serve **uma vez**.

## Como ligar o aparelho

Abra o aplicativo e siga os números da figura:

1. **Código de Verificação:** escreva o **Código de pareamento**. É o mesmo código, com outro nome.
2. **Empresa:** escreva o nome da empresa e toque nela, na lista que aparece.
3. **Registrar Kiosk:** quase nunca precisa. Com o código e a empresa certos, o aparelho se liga **sozinho**.

![A tela de ligar o aparelho, com os números de 1 a 3](pairing-form-phone.png)

Você recebeu o código em uma **mensagem**, com a empresa junto? Copie o texto inteiro e cole em um dos campos. Ele preenche os dois.

## Depois que o aparelho ligou

1. O Kiosk busca as pessoas e os rostos. Espere até ler **Colaboradores sincronizados**.
2. Toque em **Ok**.
3. O aparelho pergunta se pode usar a **câmera**. Toque em **Permitir**.
4. Pronto! A câmera ligou, e todos já podem [marcar o ponto](#punching).

![A janela que avisa que as pessoas e os rostos chegaram](pairing-done.png)

## O código venceu?

O aviso diz: **Código de registro expirado**. Quer dizer que o código passou de 1 hora.

1. Toque em **Ok**.
2. No **Admin Web** ou no **App Admin**, abra o Kiosk e clique em **Gerar novo código**.
3. Escreva o código novo no aparelho.

![O aviso de que o código venceu](pairing-expired.png)

O Kiosk já está **Ativo** em outro aparelho? Então não dá para fazer outro código: crie **um Kiosk novo**.

## O código está errado?

O aviso diz só: **Não autorizado**. Confira, nesta ordem:

1. O código está **igual** ao da janela? Olhe letra por letra.
2. A **empresa** é a certa? O código só funciona na empresa em que o Kiosk foi criado.
3. O código já foi **usado**, ou alguém fez um **mais novo**? Então ele não vale mais.
4. Nada resolveu? Faça outro código.

![O aviso de que o código não foi aceito](pairing-wrong.png)

## Não consegue ligar? Confira

- **Empresa não encontrada:** escreva de novo e escolha na lista.
- **Não foi possível conferir a empresa:** o aparelho está sem internet, ou o sistema está fora do ar. Confira a internet e tente de novo.
- **Sem permissão para a câmera:** deixe o aplicativo usar a câmera, nas configurações do aparelho.
- **Este coletor foi desativado:** alguém desativou este Kiosk. Crie **um novo** e ligue o aparelho com o código dele.

## Tem batidas guardadas no aparelho?

Embaixo do botão, pode aparecer que algumas **batidas ainda não foram ao servidor**. Batida é cada vez que alguém marcou o ponto.

- Ligue o aparelho **na mesma empresa**: elas vão sozinhas.
- Se você escolher **outra empresa**, o Kiosk pergunta antes. **Parear e apagar** apaga essas batidas **para sempre**.

## O que fazer agora?

- Ensine todos a [marcar o ponto](#punching).
- Guarde o [Código de administrador](#admin). É outro código: ele abre os ajustes do aparelho.
- Alguém novo na empresa? Veja em [Sincronizar](#sync).
- Quer mudar o idioma, o som ou a câmera? Veja em [Menu e configurações](#settings).
