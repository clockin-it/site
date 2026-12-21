# Sincronizar

O Kiosk guarda no aparelho as **pessoas** e os **rostos** delas. Ele também guarda os **pontos** que ainda não enviou. Sincronizar é **trocar as novidades** com o sistema da empresa.

> **Qualquer pessoa** pode sincronizar, sem código. Quem tem o [Código de administrador](#admin) pode fazer de novo quando quiser.

## O que vai e o que vem

- **Vem para o aparelho:** quem entrou na empresa, quem saiu e os rostos novos.
- **Vai para a empresa:** os pontos marcados sem internet.

Os **pontos** vão sozinhos. As **pessoas** e os **rostos**, não: alguém precisa sincronizar.

## Quando sincronizar?

- O RH **cadastrou** uma pessoa ou um rosto.
- O RH **mudou** os grupos deste Kiosk.
- Alguém está cadastrado, mas o Kiosk **não reconhece**.

Na primeira vez, o Kiosk faz isso sozinho, logo depois de [ligar o aparelho](#pairing).

## Como sincronizar sem o código

1. Na tela da câmera, toque no **logo**, no canto de cima.
2. Toque em **Sincronizar**.
3. Espere. Com muita gente, pode demorar alguns minutos.
4. Leu **Colaboradores sincronizados**? Toque em **Ok**.

Enquanto a janela está aberta, ninguém consegue [marcar o ponto](#punching). Escolha uma hora calma.

![O Kiosk busca as pessoas e os rostos](sync-running.png)

## O que a janela mostra

1. **Colaboradores:** quantas pessoas são novas, mudaram ou saíram.
2. **Faces:** quantos rostos chegaram ou saíram.
3. **Certinho verde:** o aparelho está igual ao sistema.
4. **Ok:** fecha a janela. Sozinha, ela fecha em **45 segundos**.

![A janela depois de sincronizar, com os números de 1 a 4](sync-done.png)

## Sincronização indisponível

Alguém sincronizou há pouco. Sem o código, é preciso esperar **5 minutos** entre uma vez e outra. A janela diz quanto falta.

- **Ok:** fecha. Tente depois.
- **Desbloquear:** pede o código e deixa fazer agora.

![O aviso de que é preciso esperar](sync-wait.png)

## Como sincronizar com o código

Abra os ajustes com o [Código de administrador](#admin) e toque nos **três risquinhos**. O [menu](#settings) tem dois botões:

- **Sincronizar Base FaceAIds:** busca as pessoas e os rostos. **FaceAId** é o rosto cadastrado.
- **Sincronizar batidas:** manda agora os pontos guardados. **Batida** é o ponto que alguém marcou.

Fez há menos de 5 minutos? O Kiosk pergunta se você quer mesmo.

![A pergunta de sincronizar de novo](sync-confirm.png)

## O que é o Sync total?

Ele **apaga** todos os rostos do aparelho e busca tudo de novo. Use só se o normal não resolveu.

> **Cuidado!** Até ele terminar, o Kiosk **não reconhece ninguém**. Precisa de internet boa.

O **Sync total** só aparece para quem usou o código. Ele pode ser feito a cada **10 minutos**.

## Os pontos já foram enviados?

Depois de **Sincronizar batidas**, aparece um aviso:

- **Batidas enviadas ao servidor:** foi tudo.
- **Nenhuma batida pendente:** não tinha nada para enviar.
- **…ainda não foi ao servidor:** algum ponto ficou. O aviso diz o motivo, como a falta de internet.

![O aviso de que um ponto ainda não foi enviado](sync-pending.png)

> **Cuidado!** Um ponto guardado por mais de **30 dias** não é mais enviado. Conecte o aparelho à internet antes disso.

## Não deu certo? Confira

- **Não foi possível sincronizar:** o aparelho está sem internet. Confira e tente de novo.
- **Sincronização cancelada:** alguém tocou em **Cancelar**. O que já chegou fica. Faça de novo para trazer o resto.
- **Sincronizou, mas a pessoa não é reconhecida:** o rosto dela está cadastrado? Ela está em um **grupo** deste Kiosk? Quem vê isso é o RH, no **Admin Web** ou no **App Admin**.
