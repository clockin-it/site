# Grupo Empresarial

O Grupo Empresarial é a **caixa maior**. Dentro dele ficam as marcas, as empresas e os colaboradores. Veja em [Marca](#brand), [Empresa](#company) e [Colaborador](#employee). Nesta tela você vê os dados dele e escolhe **as regras de ponto mais fortes do sistema**.

> Só quem é **Admin. de RH** usa esta tela. Você é e não achou o botão? Troque o Perfil para **Completo** no [Menu do usuário](#user-menu).

## Como abrir

1. No menu da esquerda, clique em **Cadastro**.
2. Clique em **Grupo Empresarial**.
3. Pronto! A tela abriu.

![O botão Grupo Empresarial, no menu da esquerda](holding-open.png)

## O que tem na tela

1. **Dados:** o nome, o contato e o fuso horário.
2. **Ponto:** as regras de como as pessoas marcam o ponto.
3. **Alterar:** o botão para mudar alguma coisa.

![A tela do Grupo Empresarial, com os números 1, 2 e 3](holding-view-wide.png)

## Como mudar os dados

1. Clique em **Alterar**.
2. Clique no campo que você quer mudar e escreva.
3. Clique em **Salvar**. Sem salvar, nada muda.

O que é cada campo:

- **Nome:** o nome do grupo.
- **Nome, Email e Telefone do Contato:** a pessoa com quem falar.
- **Idioma padrão:** a língua dos e-mails que o sistema manda. Vale quando a empresa e a marca não escolheram outra.
- **Fuso horário:** a hora do lugar onde o grupo fica.
- **CPF do responsável padrão:** o CPF de quem responde pelo que o sistema registra sozinho. Só vale para o Brasil.

> Campo **cinza** não dá para mudar.

![A tela de mudar os dados, com o botão Salvar](holding-data-wide.png)

## Configuração de Ponto: quem manda?

A Configuração de Ponto aparece em **três lugares**. Se cada um estiver de um jeito, vale a configuração que está **mais em cima** nesta lista:

<ol class="ladder">
<li><span><strong>Grupo Empresarial</strong> (esta tela). <strong>Manda em tudo.</strong> O que está configurado aqui vale para todos os colaboradores.</span></li>
<li><span><strong><a href="#employee">Colaborador.</a></strong> Vale só para aquela pessoa, e <strong>ganha do grupo</strong>. É usado no que não está configurado no Grupo Empresarial.</span></li>
<li><span><strong><a href="#employees-group">Grupo de Colaboradores.</a></strong> Vale para as pessoas daquele grupo. É usado no que não está configurado nos dois de cima.</span></li>
</ol>

> Isso vale para **cada opção, uma por uma**. Você pode configurar uma opção aqui e deixar as outras para o Colaborador ou para o grupo.

## Como configurar: seta, certo ou X

- **Seta azul (Herdar):** **não está configurado aqui**. Vale o que está configurado no Colaborador ou no grupo.
- **Certo verde (Ativo):** esta configuração está **ativa**.
- **X vermelho (Inativo):** esta configuração está **desativada**.

Algumas opções têm um **lápis** no lugar do certo e do X. O lápis (Sobrescrever) quer dizer: configurar aqui. Clique nele e escolha a opção logo embaixo.

![A seta azul marcada](holding-inherit.png "Seta azul: não configurado aqui")

![O certo verde marcado](holding-on.png "Certo verde: configuração ativa")

![O X vermelho marcado](holding-off.png "X vermelho: configuração desativada")

## Exemplo: o João pode marcar o ponto pela web?

| Grupo Empresarial | Colaborador (João) | Grupo de Colaboradores | O João pode? |
| --- | --- | --- | --- |
| **✕ Inativo** | ✓ Ativo | ✓ Ativo | **Não.** O Grupo Empresarial manda em tudo. |
| ↓ Herdar | **✓ Ativo** | ✕ Inativo | **Sim.** O João ganha do grupo. |
| ↓ Herdar | ↓ Herdar | **✓ Ativo** | **Sim.** Valeu o grupo do João. |
| ↓ Herdar | ↓ Herdar | ↓ Herdar | **Não.** Não está configurado em nenhum lugar. |

> **Cuidado!** Um certo ou um X aqui passa por cima do que está no cadastro de cada pessoa. Use só quando a regra for **igual para todo mundo**. Ficou na dúvida? **Não mude nada.** Trocar um certo verde pela seta azul pode desligar o ponto de **todo mundo**, se ela não estiver configurada no Colaborador nem no grupo.

## As partes da Configuração de Ponto

1. **Cercas Virtuais:** os lugares onde pode marcar o ponto.
2. **Ponto Web:** marcar pelo navegador da internet.
3. **Ponto Coletor Individual:** marcar pelo aplicativo, no celular da própria pessoa.
4. **Ponto Kiosk:** marcar em um aparelho que todos usam.
5. **Salvar:** guarda tudo o que você mudou.

![A Configuração de Ponto, com os números de 1 a 5](holding-punch-wide.png)

## Como mudar uma regra

1. Clique em **Ponto** e depois em **Alterar**.
2. Ache a opção e clique na **seta**, no **certo**, no **X** ou no **lápis**.
3. Clicou no lápis? Escolha a opção embaixo dele.
4. Clique em **Salvar**.

> Não entendeu uma opção? Passe o mouse no **?** ao lado do nome dela: aparece uma explicação.

## Modo de localização

Diz se o aplicativo olha **onde a pessoa está** na hora de marcar o ponto. A [Cerca Virtual](#geofence) é o círculo no mapa que mostra a área de marcação de ponto.

- **Desligada:** a pessoa marca o ponto em qualquer lugar. O sistema **não sabe** onde ela estava.
- **Registrar a localização:** a pessoa marca o ponto em qualquer lugar. O sistema **guarda** onde ela estava, e não confere a cerca.
- **Avisar fora da cerca:** dentro da cerca, marca normal. Fora dela, aparece o aviso **Fora da área permitida**, e a pessoa **escolhe**: **Registrar mesmo assim** ou **Cancelar**.
- **Bloquear fora da cerca:** dentro da cerca, marca normal. Fora dela, o ponto **não é marcado**. A pessoa precisa ir até a área de marcação de ponto.

Em **Avisar** e **Bloquear**, o sistema também guarda onde a pessoa estava quando o ponto foi marcado.

> **Avisar** e **Bloquear** precisam de uma cerca configurada, em **Cercas Virtuais**. Se lá estiver tudo em **Herdar**, não tem cerca para conferir, e a pessoa marca em qualquer lugar.

> No Kiosk a opção se chama **Geolocalização** e só tem sim ou não: guardar o lugar ou não guardar.

![As opções do Modo de localização](holding-location.png)

## Cercas Virtuais

A [Cerca Virtual](#geofence) é um **círculo no mapa**: dentro dele, pode marcar o ponto. Ela só funciona com o Modo de localização em **Avisar** ou **Bloquear fora da cerca**.

- **Herdar:** não está configurado aqui. Valem as cercas do Colaborador ou do grupo.
- **Nenhuma cerca:** nenhum lugar é permitido.
- **Cercas selecionadas:** só valem os lugares que você marcar.

> **Cuidado!** "Nenhuma cerca" **não** quer dizer "pode em qualquer lugar". Com **Bloquear fora da cerca**, ninguém consegue marcar o ponto! Para deixar marcar em qualquer lugar, mude o Modo de localização para **Registrar a localização** ou **Desligada**.

![As opções das Cercas Virtuais](holding-fences-wide.png)

## FaceAId: reconhecer o rosto

- **Não tem reconhecimento:** não confere o rosto.
- **Pontuação:** confere o rosto e guarda só uma nota, que diz o quanto ele parece com a pessoa.
- **Pontuação + biometria:** confere o rosto e guarda a nota e os dados do rosto.

![As opções do FaceAId](holding-face.png)

## Tipos de Evento

- **Automático:** aparece **um botão** só, para marcar o ponto.
- **Entrada/Saída:** aparecem **dois botões**, um para entrar e um para sair.

> Se marcar os dois tipos, aparecem os **dois botões**.

![A opção Tipos de Evento](holding-events.png)

## Armazenamento de Fotos

Diz por **quantos dias** a foto da pessoa fica guardada. Use o **+** e o **-** para escolher.

> Com **0**, a foto não é guardada.

![A opção Armazenamento de Fotos, com 30 dias](holding-photos.png)

## Relatório de fraude

Fraude é tentar enganar o sistema, como usar a foto de outra pessoa. O aplicativo **sempre impede** a fraude. Esta opção só diz se ele **avisa** o sistema.

- **Desligado:** impede e não avisa.
- **Ligado:** impede e avisa.
- **Ligado, com a posição:** impede, avisa e diz também o lugar.

No Kiosk, depois do Grupo Empresarial vale a configuração do **próprio aparelho** (na tela [Kiosk](#kiosk)), e não a do Colaborador.

> Para ver os avisos, abra [Fraude de Ponto](#punching-fraud) no menu da esquerda.

![As opções do Relatório de fraude](holding-fraud.png)
