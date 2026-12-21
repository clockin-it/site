# Site do clockin.it: regras do manual

O manual fica em `manual/`. O **Admin Web** (`manual/admin/`) está pronto e é **o modelo**: todo manual novo segue o mesmo
ritmo, as mesmas partes, o mesmo tom e o mesmo código. Não invente outro formato.

**Antes de escrever qualquer aba**, leia `manual/admin/content/pt/punching-fraud.md` e `manual/admin/content/pt/kiosk.md`.
Se a aba existe nos dois (Kiosk, Ponto), leia também a do Admin Web e use as mesmas palavras para as mesmas coisas.

## Ordem dos manuais

1. Admin Web (`admin/`): pronto.
2. App Admin (`app-admin/`): o aplicativo do RH e do gestor, no **celular** e no **navegador** (`appadmin.clockin.it`).
3. App clockin.it: cada pessoa marca o próprio ponto (`app.clockin.it`). Não confunda com o App Admin.
4. Kiosk.

## O texto

- Uma criança de 6 anos entende. Frase curta, uma ideia por frase, palavra do dia a dia. Palavra difícil que está na tela
  é explicada na hora ("Isso se chama **parear**").
- Sempre em **PT, EN e ES**, com as mesmas partes, os mesmos passos e as mesmas imagens. O espanhol trata por "usted", também
  quando a tela trata por "tú" (o nome do botão fica como na tela).
- Nome de botão, campo e aviso **igual ao da tela**, em negrito. Copie dos textos do aplicativo; não traduza de cabeça.
- Descreva só o que está **publicado**, e confira cada frase no código antes de escrever. O que não deu para confirmar não
  entra: vai para o "em aberto" do relatório.
- Aviso (`> **Cuidado!**`) só quando evita um erro de verdade. Na dúvida, sem aviso.
- Não entram: a Integração do ponto, o que é só do suporte do clockin.it (diga como pedir) e termo técnico sem explicação.

## As partes de uma aba

Nesta ordem, pulando o que não existe na tela:

1. `# Nome`, com uma frase que diz o que é, e um quadro (`>`) com **quem pode usar**.
2. `## Como abrir`, em passos numerados, com a imagem do botão.
3. A lista, item por item, com os números da figura.
4. Como criar · a tela do registro · como mudar · como apagar (e o que impede).
5. O que cada situação quer dizer (lista, não tabela).
6. `## … não funciona? Confira`, com os motivos reais.
7. "Quem manda?" em escada, quando houver herança.

Links para as outras abas com `[Nome](#id)`, na ida e na volta, com o nome **inteiro**, igual ao da lista de telas
("Cerca Virtual", e não "cerca"). Tabela: no máximo 2 colunas (corta no celular).

### Aplicativo que existe no celular e no navegador

Toda aba explica **os dois**, sem ponta solta:

- O passo a passo é um só. O que muda vai na hora, com **No celular:** e **No computador:**.
- Se a parte só existe em um deles, a primeira frase diz isso e diz o que usar no outro.
- Imagem dos dois quando a tela é diferente; uma só quando é igual. A tela inteira termina em `-phone.png` (celular) ou
  `-wide.png` (computador); um pedaço da tela, ou uma janela, não leva final.
- Se o papel muda o que aparece (o **gestor** vê menos que o RH), diga na aba em que muda.
- A aba só é publicada (`ready: true`) com os dois lados prontos.

### Empresa com integração (WFS ou SuccessFactors)

O Admin Web tem **três versões do mesmo texto**: só o sistema (`system`, a padrão), WFS (`wfs`) e SuccessFactors
(`successfactors`). A holding do link (`?holding=<código>`, guardada no navegador) escolhe a versão.

- **Um arquivo só por aba.** Só o que muda vai entre marcas, cada uma sozinha na linha: `<!-- only: wfs successfactors -->` …
  `<!-- end -->`. Uma marca nova fecha a anterior. O que está fora vale para todos. `{provider}` vira o nome da integração.
- Empresa nova com integração: **uma linha** no `HOLDINGS` de `manual/integrations.js`. Quem não está lá vê a versão padrão.
- As imagens de uma versão levam o nome dela: `company-wfs-edit-wide.png`.
- Mudou uma frase dentro de uma marca? Confira se as outras versões precisam da mesma mudança.
- Nunca escreva o nome do cliente no texto nem na imagem: só "WFS" e "SuccessFactors".

## As imagens

- **Nunca** aparece "STAGING", "DEV", "DEBUG" nem dado real. Só dados fictícios: Ana Souza, 12345, ana.souza@empresa.com,
  empresa. Rosto é desenho, nunca a foto de alguém.
- Quem aparece logado nos manuais do RH é sempre um **Admin. de RH** (`hrAdmin`). O que o RH ou o gestor vê de diferente
  vai no texto.
- **Nunca** clique em Salvar, Enviar, Gerar, Confirmar, Excluir, Baixar ou Exportar durante a captura. Toda leitura é
  respondida com dado fictício, e todo o resto é recusado. Janela de confirmação se mostra sem confirmar.
- Tema escuro. Um jogo de imagens **por idioma**, com datas e horas no formato dele.
- Número verde ao lado do campo, sem cobrir texto. Cada imagem recomeça do 1, na ordem da lista do texto.
- Toda imagem tem descrição no texto (`![A tela de…](…)`). As `-wide.png` ocupam a largura toda e abrem em tamanho real
  com um toque; as outras ficam ao lado do texto.

## Os arquivos

- `manual/manual.js`: o motor, um só para todos os manuais. Não copie: cada manual só o chama (veja `manual/admin/admin.js`).
- `manual/<app>/sections.js`: as abas, na ordem; `content/<pt|en|es>/<id>.md`: o texto; `images/<pt|en|es>/<id>-….png`.
- `manual/apps.js`: os aplicativos, com o nome e o desenho. São os cartões da primeira página e a faixa verde no topo de cada
  manual, que diz onde a pessoa está. O cartão ganha `href` com a primeira aba publicada; as que faltam aparecem
  como "Em breve".
- Manual novo: entra também no `MANUALS` de `tests/manual/manuals.test.mjs`.
- O kit de captura fica fora do git, na pasta `manual-capture`, ao lado deste repositório. Leia o `FLUXO.md` dela antes de
  tirar o primeiro print, e anote lá a lição que custou tempo.

## O ritmo

Uma aba por vez, do código ao commit local, **sem parar para pedir confirmação no meio**:
código → dados fictícios → prints em português → olhar cada imagem → inglês e espanhol → textos → publicar → verificar →
commit. Só se para quando uma regra impede o próximo passo. Uma linha curta por etapa.

## Antes do commit

1. `node --test tests/` passa inteiro.
2. Os roteiros `shoot` e `clicks` do kit de captura passam.
3. Você **olhou** a aba no computador e no celular, nos três idiomas.

## Git

- Commit local por aba, em inglês (`Add <Tela> guide to the <app> manual`), só com caminhos do manual. Nunca `.vscode/`.
- Push e PR só com ordem da pessoa. Nunca direto na `main`.
- Este arquivo é público, como o resto do site: nada de senha, conta, endereço interno ou dado de cliente aqui.
