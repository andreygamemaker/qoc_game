# QOC — Quica ou Cai

Jogo 3D de arena para celular (e PC), feito em um único arquivo HTML com Three.js.
Cada jogador tem a sua própria plataforma de grama. Existe **uma bola**. Se ela tocar o chão da **sua** plataforma, você cai. O último que sobrar vence.

---

## 1. Conceito

- Arena limpa: só as plataformas quadradas de grama (com linhas vermelhas delimitando cada área), a bola e os personagens.
- Cada participante defende a própria plataforma e tenta fazer a bola cair na plataforma dos adversários.
- Você segura a bola, mira com a câmera e arremessa. Quando a bola vem na sua direção, você a rebate de volta antes que ela toque o seu chão.
- Partidas rápidas contra bots, de 2 a 8 participantes, ou em **times** (2×2, 3×3, 4×4).
- Existe um **Super** que enche conforme você joga e só pode ser usado no ar.

## 2. Como jogar (regras)

1. A partida começa com uma contagem 3-2-1. A bola é entregue a um jogador sorteado.
2. Quem está com a bola tem pouco tempo para arremessar. O jogador humano tem 4,5 s; se o tempo acabar, o arremesso sai sozinho. Os bots têm tempos próprios.
3. **Se a bola tocar o chão da plataforma de alguém, essa pessoa é eliminada** e a plataforma afunda. Isso vale também para quem arremessa a própria bola na própria plataforma.
4. Você só consegue rebater a bola quando ela está **sobre a sua plataforma** (há uma pequena folga na borda) e **na sua frente**: é preciso estar olhando para ela (cerca de 55° para cada lado). Se a bola está ao alcance mas você não está olhando, aparece o aviso "Vire a câmera para a bola!".
5. A bola quica nas paredes invisíveis da arena e nos corpos dos jogadores. Quem acabou de arremessar não a rebate por um instante, para não bloquear o próprio arremesso.
6. Se a bola cair numa plataforma sem dono (em partidas com número ímpar de jogadores sobram plataformas vazias), ela quica. Depois de alguns quiques sem resultado, a bola é sacada de novo. Se a bola sair da arena, ela também é sacada de novo.
7. Modo solo: se **você** for eliminado, você assiste ao resto da partida (em velocidade maior) até sobrar um vencedor; a tela final mostra "ELIMINADO" e quem venceu. Se for o último de pé, você vence.
8. Modo times: o time vence quando todos os adversários caem. Se você cair, a câmera passa a acompanhar um aliado vivo até o fim da partida. Veja a seção 8.

## 3. Controles

### Celular (horizontal)

| Ação | Como |
|---|---|
| Mover | Joystick: toque em qualquer ponto da **metade esquerda** da tela. O joystick aparece onde você tocou. Movimento gradual (zona morta + curva de resposta). |
| Olhar / mirar | Arraste o dedo na **metade direita** da tela (horizontal e vertical). |
| ARREMESSAR | Botão grande no canto inferior direito. Toque para arremessar; **segure** para carregar a força (o anel dourado enche) e solte para lançar. |
| PULAR | Botão azul logo acima e à esquerda do botão de arremesso. |
| SUPER ⚡ | Botão laranja acima do botão de arremesso. Só funciona no ar. |
| 🔒 | Liga e desliga o shiftlock (topo da tela). |
| ❚❚ | Pausa. |

O botão ARREMESSAR fica apagado quando não há nada ao alcance e **brilha e pulsa** quando você pode arremessar ou rebater. Os tamanhos dos botões são proporcionais à altura da tela e respeitam as áreas seguras do aparelho.

### PC

| Ação | Tecla |
|---|---|
| Mover | W A S D ou setas |
| Olhar | Arrastar com o mouse |
| Pular | Espaço |
| Arremessar | F, Enter ou J (segure para carregar a força) |
| Super | E |
| Pausar | Esc |

### Personalizar controles
Em **Opções → 🎛 Editar controles** dá para mover, redimensionar e mudar a opacidade do joystick e dos botões Pular, Arremessar e Super. Toque num controle para selecioná-lo (contorno tracejado), arraste para mover e use os controles de **Tamanho** (0,6× a 1,6×) e **Opacidade** (20% a 100%). Os controles nunca saem da área segura da tela (respeitam notch e barras) nem cobrem a faixa do topo. **Redefinir** volta ao layout padrão e **Concluído** salva. A configuração fica gravada no aparelho.

## 4. Câmera e mira

- Câmera 3D orbital em todas as direções: horizontal e vertical, com limites verticais para evitar inversão (de -0,7 a 1,3 rad).
- Sensibilidade ajustável (0,4 a 2,2) e opção de inverter o eixo vertical.
- A câmera segue o personagem com suavidade e nunca entra no chão: ao olhar para cima perto do solo, ela sobe o olhar em vez de afundar.
- **Shiftlock** (ligado por padrão): o personagem sempre olha para onde a câmera olha, a câmera fica sobre o ombro e aparece uma mira no centro da tela. Com ele desligado, o corpo gira para a direção do movimento e só vira para a mira quando você segura ou arremessa a bola.
- O arremesso vai **exatamente para onde você está olhando**. Não existe mira automática.
- Uma seta amarela na borda da tela aponta para a bola quando ela está fora da sua visão.

## 5. Arremesso e física da bola

- **Direção:** horizontal = direção da câmera/personagem. **Altura:** vem da inclinação da câmera (olhar para cima faz um lançamento mais alto; olhar para baixo faz um lançamento mais reto).
- **Força:** de 16,5 (toque rápido) até 21 (carga completa em cerca de 0,6 s).
- **Prévia da trajetória:** enquanto você segura a bola ou carrega o arremesso, bolinhas mostram o caminho que a bola vai fazer.
- **Animação ligada à bola:** a bola fica entre as mãos do personagem e acompanha o braço. Ela é solta no meio do movimento do braço, e sai de onde está, sem teleportar.
- **Buffer de toque:** se você apertar o botão um instante antes da bola chegar ao alcance (até 0,3 s), o arremesso não se perde.
- **Arremesso com pulo:** se você pular e a bola estiver bem perto do seu corpo e na sua frente, ela é rebatida automaticamente. Isso não acontece com a bola distante, nem logo no primeiro instante do pulo (para dar tempo de usar o Super).
- **Física:** a bola é simulada em dois passos por quadro (não atravessa chão nem jogadores), quica nas paredes com perda de energia e bate nos corpos dos jogadores.

## 6. Super ⚡

**Como enche** (a barra fica no centro, embaixo da tela):

| Ação | Quanto enche |
|---|---|
| Arremessar | +10 |
| Rebater a bola | +16 |
| Bloquear a bola com o corpo | +8 |
| Eliminar um adversário | +45 |

Os bots enchem a barra mais devagar. Quando enche, aparece um aviso e um som, e o botão ⚡ acende.

**Como usar (jogador humano):**

1. Pule.
2. No ar, toque em ⚡ (ou tecla E) quando a bola estiver vindo na sua direção. No chão nada acontece e a barra continua cheia.
3. Você **não fica parado no ar**: só cai mais devagar por até 1,1 s. Assim que a bola chega perto (sobre a sua área, sem precisar olhar para ela), sai sozinha a **super palmada**: a bola vai para onde a **mira (bolinha)** aponta, bem mais rápida (cerca de 23 na horizontal), com fogo, onda de choque, pausa de impacto e "soco" de câmera. Não precisa tocar em ARREMESSAR.
4. Com a bola na mão, pular e tocar ⚡ lança um super arremesso. As bolinhas de mira aparecem só para você.

**Detalhes:**

- Discreto para os outros até a palmada. Para você, a tela ganha uma moldura laranja enquanto o Super está ativo e o botão ⚡ mostra a carga em anel.
- A bola do Super não é bloqueada pelos corpos e pode eliminar até duas plataformas seguidas (na Quadra tira 1 vida). Dá para defendê-la rebatendo.
- Se a bola não chegar em 1,1 s, o Super é guardado e a barra volta para 70%.
- Os bots usam o Super sem aviso.
- **Mira do Super (v11):** a bola cai no ponto do chão onde a bolinha da mira aponta. Se você olha para o horizonte, ela segue reta para longe (antes saía num arco altíssimo). Se o limite da arena corta o ponto, a direção é mantida. Se a mira passa perto do corpo de um adversário, a bola vai na plataforma dele (mira assistida). As bolinhas de prévia agora mostram o voo inteiro até o chão. Vale também para jogadores online.

## 7. Movimentação

- Velocidade de corrida de 7,6, com aceleração e desaceleração suaves (mais controle no chão do que no ar).
- Pulo com tempo de tolerância ao sair da borda (coyote time) e buffer de pulo, subida e queda com pesos diferentes.
- O corpo gira suavemente; não há rotações bruscas.

## 8. Modos de jogo

### Todos contra todos
De 2 a 8 participantes (você + bots). Cada um tem a sua cor.

### Times
Escolha 2×2, 3×3 ou 4×4. Você joga no time azul; aliados e adversários são bots.

- Os times ficam em fileiras opostas da arena. Azul de um lado, vermelho do outro, com tons diferentes por jogador.
- Os bots só miram nos adversários.
- **Passe:** uma bola arremessada por um aliado que cai na plataforma de outro aliado **só quica** e não elimina ninguém. Use isso para passar a bola. Se você mesmo jogar a bola na sua própria plataforma, continua caindo.
- O contador do topo mostra os vivos de cada lado (azul × vermelho).

### Quadra (times unidos)
Cada time divide **uma quadra grande** (2×2, 3×3 ou 4×4). Ninguém é eliminado: cada time tem **3 vidas** (♥ no topo). Se a bola tocar o chão da quadra do seu time, mesmo por erro de um aliado, o time perde 1 vida, a quadra ganha uma cratera e o time que perdeu fica com a bola. Quem zerar as vidas perde. Os bots dividem faixas da quadra e só o mais próximo corre atrás da bola.

## 9. Bots (inteligência artificial)

- Quatro personalidades: **agressivo**, **defensivo**, **equilibrado** e **estratégico**. Cada uma tem seu tempo de reação, erro de mira, velocidade e tempo de segurar a bola.
- Os bots não trapaceiam: reagem com atraso, erram a previsão de onde a bola vai cair, têm distrações ocasionais e usam o mesmo alcance que o jogador (exceto que não precisam olhar para a bola).
- **Dificuldade** em Opções: fácil, normal (padrão) ou difícil. Ela muda o tempo de reação, o erro de mira, a velocidade e a frequência de distração.
- Nomes: Rex, Luna, Bolt, Nina, Zeca, Kiko e Mara.

## 10. Gráficos

- **Plataformas:** grama com textura gerada por código (listras de corte e fios de grama), tufos em 3D, laterais de terra, linhas vermelhas de delimitação e um anel na cor do dono no chão.
- **Personagens:** corpo, cabeça com boné na cor do time, olhos, braços com cotovelos, mãos, pernas com joelhos e tênis, nome flutuando acima da cabeça.
- **Bola:** textura listrada amarela, vermelha e branca, com sombra no chão que ajuda a julgar a altura.
- **Cena:** céu em degradê, névoa suave, luz de sol e luz de ambiente, sombras reais ou sombras simples conforme a qualidade escolhida.
- **Partículas:** faíscas nas batidas, poeira na aterrissagem, confete nas eliminações e fogo no Super.
- **Qualidade gráfica:** fixa no nível máximo (não há mais opção). Sombras em 4096, tone mapping ACES, geometrias mais finas, texturas de grama em 512 com filtragem anisotrópica máxima, pixel ratio até 2,5, luz de contorno azulada, ilhas flutuantes ao fundo e personagens com orelhas, bochechas e boca expressiva. A resolução dinâmica foi removida.
- **v7:** cenário aleatório (dia, entardecer ou noite) com céu em shader, sol, estrelas e nuvens em movimento; ilhas flutuantes com meio-fio e postes de luz na cor do dono, flores e grama repetida; partículas em um único desenho (aditivas, com brilho), ondas de choque, brilho e rastro na bola; personagens com olhos, sobrancelhas, boca, luvas, tênis e boné com botão; menu, HUD e botões redesenhados.

## 11. Animações

Parado, caminhada, corrida (joelhos dobrando, braços alternados, inclinação do corpo), andar de costas, mudança de direção, pulo (subida e queda), aterrissagem com amortecimento, segurar a bola, preparação do arremesso (braços para trás, tronco gira), execução (chicote do braço e passo à frente), pose do Super no ar, reação ao levar a bola, cabeça acompanhando a bola, eliminação (jogado para trás com braços e pernas balançando) e comemoração dos vencedores no fim (veja a seção 17).

## 12. Interface

- **Menu principal:** logo, escolha entre "Todos contra todos" e "Times", número de participantes ou tamanho dos times, botão JOGAR, Opções e contador de vitórias.
- **Contagem regressiva** animada (3, 2, 1, JÁ!).
- **HUD:** jogadores vivos (ou placar dos times), nomes na cor de cada um, barra do Super, dicas na tela, avisos de eliminação, mira do shiftlock e seta da bola.
- **Pausa:** continuar ou voltar ao menu. O jogo também pausa sozinho se você sair da aba.
- **Tela final:** "VITÓRIA!", "ELIMINADO" ou "DERROTA", com sua colocação (no solo), eliminações e tempo de partida.
- **Opções (em abas):** 🎮 Partida (dificuldade dos bots, marcador de queda, câmera lenta), 📷 Câmera (sensibilidade, inverter vertical, shiftlock, tremor), 🕹 Controles (editar controles, vibração) e 🔊 Áudio (som e volume). Também abre pela pausa.
- **Como jogar:** tela própria no menu, em abas (Básico, Controles, Super e orbes, Modos).
- Se o aparelho estiver na vertical, aparece um aviso para girar para o modo horizontal. Ao iniciar, o jogo tenta entrar em tela cheia e travar na horizontal.

## 13. Extras

- Câmera lenta curta em cada eliminação e tremor de câmera.
- Vibração no celular ao arremessar, ser atingido ou eliminar (dá para desligar).
- Som gerado por código (sem arquivos de áudio).
- As configurações e o contador de vitórias ficam salvos no aparelho.

**Mecânicas v8**

- **Orbes** (a cada 9–14 s, até 2 na arena, somem em 14 s): azul = velocidade +40% por 6 s, verde = escudo (a próxima bola que cairia na sua plataforma quica em vez de te eliminar), laranja = +50 de Super. Bots também pegam orbes na própria área.
- **Combo:** cada rebatida seguida aumenta o combo (aparece a partir de ×3). Do 3º hit em diante cada rebatida enche um pouco mais o Super. A tela final mostra o maior combo.
- **Marcador de queda:** anel vermelho no ponto onde a bola vai tocar a sua plataforma (dá para desligar em Opções).
- Poeira nos passos, anel ao pular, trilha azul com velocidade e chuva de confete na vitória.

## 14. Arquivos e como executar

```
qoc_game/
  qoc.html              ← o jogo inteiro (HTML + CSS + JavaScript + imagens embutidas)
  sw.js                 ← service worker (cache e uso offline)
  manifest.webmanifest  ← dados do app instalável (nome, ícones, tela cheia, horizontal)
  icon-192.png          ← ícone do app
  icon-512.png          ← ícone do app
  README.md             ← este arquivo
```

- Abra o `qoc.html` no Chrome (de preferência no Chrome para Android, na horizontal). Publicado no GitHub Pages, o navegador oferece **Instalar app / Adicionar à tela inicial**.
- O jogo carrega o Three.js (r128) do cdnjs. Depois da primeira abertura o service worker guarda tudo em cache e o jogo abre offline (o modo Online sempre precisa de internet).
- A página é buscada **primeiro na rede** (pega atualizações) e, sem internet, vem do cache. Ao publicar uma versão nova, aumente o número em `const V='qoc-v6'` no `sw.js` para forçar a limpeza do cache antigo.
- O modo Online usa o PeerJS (nunca vai para o cache).

## 15. Notas técnicas

- Um único arquivo, sem build e sem dependências além do Three.js.
- Humanos e bots controlam o personagem pela mesma estrutura de entrada (`p.inp`), o que deixa o código pronto para um futuro modo multiplayer.
- Organização do código por seções (o arquivo tem poucas linhas bem longas, com as imagens em base64 na linha 137): renderização, personagem, partículas, som, estado e construção da arena, arremesso, jogador, bola, bots, entrada, animação, loop e interface.
- Otimizações: geometria compartilhada, texturas pequenas geradas por canvas, tufos de grama instanciados, sombras opcionais, pixel ratio limitado e resolução dinâmica.
- Os testes automáticos antigos foram feitos em simulação sem tela. O jogo é conferido no celular real pelo autor; FPS, conforto dos controles e visual dependem do aparelho.

## 16. Histórico de versões

- **v1:** protótipo original (arena, bots, bola, joystick, eliminações).
- **v2:** reformulação de movimentação, câmera livre, arremesso na direção do olhar, controles mobile novos, gráficos, animações, interface e otimização.
- **v3:** shiftlock, rebatida ao pular, só rebate na própria área, bots menos fortes com dificuldade, primeiro Super.
- **v4:** modo Times (2×2, 3×3, 4×4).
- **v5:** precisa olhar para a bola, bola sem teleporte (acompanha as mãos), animações novas.
- **v6:** pulo-hit só com a bola perto, Super refeito (só no ar, flutua, mira com bolinhas, bola mais rápida com fogo), seta da bola, câmera lenta, vibração, estatísticas, correções de áudio e de pausa.
- **v7:** foco no visual; Super reformulado (super palmada automática, sem flutuar); novo modo Quadra (times unidos); marcadores de vida.
- **v8:** orbes (velocidade, escudo, carga do Super), combo, marcador de queda, poeira/anel/confete.
- **v9:** editor de controles na tela (posição, tamanho e opacidade).
- **v10:** opções em abas e tela "Como jogar"; gráfico fixo no máximo; comemoração completa dos vencedores; modo solo continua após você cair.
- **v11:** Super corrigido (vai para onde a mira aponta, sem arco alto), mira assistida em adversários, prévia até o chão, Super online usa a mira de quem lançou; cache do app v7.

## 17. Comemoração (v10)

- Ao fim da partida o jogo congela (sem bola, sem input) e **todos os vencedores comemoram**: o time vencedor inteiro, o bot vencedor ou você. Eles ganham uma **coroa**, olham para a câmera, e a câmera orbita o grupo.
- Cada vencedor faz uma de 4 danças: pulos com braços para o alto, giro de 360° com pulo, dança com balanço e passos, ou pose de músculo alternando com soco no ar. A boca abre, a cabeça balança e o corpo esmaga e estica nos pulos.
- Chuva de confete sobre os vencedores e fogos de artifício no céu.
- Quem perdeu mas continua em pé (modo Quadra) fica cabisbaixo.
- Depois de alguns segundos aparece a tela final, no rodapé, sem esconder a festa.

## 18. Vitórias estilo anime e desempenho (v11)

- **Cinemática de vitória:** ao fim da partida a câmera corta para cada vencedor com um rótulo diagonal (nome, posição e eliminações), linhas de velocidade, flash e texto de onomatopeia. No modo solo aparece só o campeão; nos modos de time, todos os vencedores aparecem em ordem de eliminações (MELHOR DA PARTIDA, 2º DESTAQUE...). Depois vem a festa em grupo e a tela final. O botão **Pular ⏭** encurta tudo.
- **8 animações:** Aura Suprema, Rajada Celeste, Furacão Ninja, Pose Dramática, Mortal Épico, Chuva de Socos, Fênix e Trovão. Bots sorteiam a deles. A sua é escolhida em **Menu → 🏆 Vitórias** (com botão ▶ Ver para testar) ou **🎲 Aleatória**.
- **Desempenho:** pixel ratio limitado (1,5 no Auto), sombras 2048 com filtro mais leve, resolução dinâmica de verdade (no Auto o jogo reduz a resolução sozinho se o FPS cair), menos nuvens, esferas com menos polígonos, só as peças grandes projetam sombra e o HUD só mexe no DOM quando algo muda. Nova opção **Opções → Partida → Gráficos** (Auto / Baixo / Alto).

## 19. Personagem novo (v12)

- **Modelo refeito:** torso com cintura e ombros, camisa com faixa e emblema, short, meias com listra, tênis com sola e biqueira, luvas com polegar e pulseira, pescoço, gola, orelhas, nariz, bochechas, cabelo saindo do boné e cachecol flutuante. Cada jogador tem tom de pele, cabelo e olhos diferentes.
- **Desempenho:** as peças de cada parte do corpo são fundidas em uma malha só (cores por vértice), então são cerca de 16 desenhos por personagem em vez de 38.
- **Animação:** piscadas, sobrancelhas que mudam (bravo ao arremessar/Super, surpreso ao levar a bola, animado na vitória), respiração, torção do tronco ao correr, braços levemente afastados, cachecol que reage à velocidade, pulo e queda.

## 20. Desempenho v13

- Resolução dinâmica em **Auto e Alto** (sobe e desce sozinha conforme o FPS; Baixo fica fixo). Alto agora usa pixel ratio até 1,75; Auto, 1,25.
- Sombras atualizadas a cada 2 quadros; suavização de borda (MSAA) só em telas de baixa densidade; menos nuvens; render pausado na pausa.
- Cada plataforma agora gasta cerca de 12 desenhos em vez de ~30 (decoração fundida, laterais com 3 grupos de material e matrizes estáticas congeladas).

## 21. Multijogador online (v14)

- **Menu → 🌐 Online:** *Criar sala* gera um código de 4 letras; os amigos usam *Entrar* e digitam o código. O host escolhe o modo no menu antes (Todos contra todos, Times ou Quadra) e aperta *Iniciar*; vagas vazias viram bots. Se alguém sair no meio, vira bot.
- **Como funciona:** conexão direta entre celulares (WebRTC) usando o servidor gratuito do PeerJS só para o encontro. O host roda a partida inteira e manda o estado 20x/s; os outros mandam só os controles e suavizam o movimento.
- **Limites:** se o host sair, a partida acaba. Algumas redes 4G/5G bloqueiam conexão direta; nesse caso é preciso um servidor TURN (ex.: Open Relay grátis). Coloque as credenciais em `cfg.turn` (lista de `{urls,username,credential}`) no armazenamento local do jogo.

## 22. Online mais justo (v15)

- **Previsão local no cliente:** o seu personagem se move na hora (mesma física do host) e é corrigido suavemente pelo estado do host, usando o ping medido. O ping aparece no canto da tela do cliente (📶).
- **Rede mais leve:** canal separado sem ordem para estado e controles (sem engasgos de fila), estado do host em formato binário a 30x/s e controles enviados a cada quadro. Pacotes velhos são descartados.

## 23. Menu, vitórias e arte em IA (v16)

- **Menu atual:** modos *Todos contra todos*, *Times* e *Quadra*, escolha de participantes ou tamanho dos times, **JOGAR**, **Opções**, **Como jogar**, **Vitórias**, **Online** e o contador "Vitórias: X em Y partidas".
- **Vitórias:** tela para escolher (ou deixar aleatória) a animação que toca quando VOCÊ vence; cada uma tem botão **Ver** para testar.
- **Online:** campo "Seu nome", **Criar sala** (modo atual do menu, até 8 vagas) e **Entrar numa sala** com código de 4 letras.
- **Arte feita por IA e embutida** no `qoc.html` (objeto `AS`, linha 137). Cada imagem tem plano B: se não carregar, o jogo usa o visual procedural antigo.

| Chave | Tamanho | Uso |
|---|---|---|
| `cover` | 1280×720 | Fundo do menu principal |
| `grass` | 512×512 | Textura da grama (repete sem emendas) |
| `dirt` | 512×512 | Laterais de terra das plataformas |
| `ball` | 1024×512 | Textura da bola (mapa equiretangular) |
| `sky` | 1024×512 | Céu (panorama equiretangular) |
| `clouds` | 1024×128 | 4 nuvens lado a lado, usadas em sprites |
| `faces` | 1024×1024 | 16 expressões do rosto, grade 4×4 (256 px cada) |
| `ic_ball`, `ic_shoe`, `ic_star` | 128×128 | Ícones dos botões ARREMESSAR, PULAR e SUPER |
| `ic_speed`, `ic_shield`, `ic_star` | 128×128 | Ícones dos orbes (velocidade, escudo, super) |
| `ic_crown`, `ic_glove`, `ic_trophy` | 128×128 | Coroa, luva e troféu |

## 24. Controles sem bugs, câmera simultânea e autosave (v16)

**Bug corrigido: botões fora do lugar depois de fechar o jogo.**
- *Causa:* a posição dos botões é guardada como fração da tela. A cada redimensionamento (entrar em tela cheia, girar o aparelho, barras do navegador aparecendo ou sumindo) o jogo "encaixava" a posição na área segura e **sobrescrevia o valor salvo**. Uma abertura em tamanho de tela diferente (por exemplo na vertical) estragava o layout para sempre.
- *Correção:* o valor salvo agora **nunca é alterado** por resize ou rotação; o encaixe na área segura vale só para o que aparece na tela. Só quando você arrasta ou muda o tamanho no editor a nova posição é gravada. Na vertical os ajustes não são aplicados. Layouts salvos inválidos (NaN, fora da tela, tamanho absurdo) são descartados e o controle volta ao padrão. Se algum layout antigo já estiver estragado, use **Opções → Controles → Editar controles → Redefinir**.

**Autosave:** todas as configurações, o layout dos controles, o modo escolhido, o número de participantes, a escolha da animação de vitória e o contador de vitórias são salvos na hora em que mudam, a cada 10 s, ao esconder a aba, ao fechar a página (`pagehide`/`beforeunload`) e ao ficar em segundo plano. Há uma **cópia de segurança** (`qoc_bak`): se o salvamento principal vier corrompido, o jogo carrega a cópia. O jogo também pede ao navegador armazenamento persistente para o Android não apagar os dados. (Uma partida em andamento não é salva; ao voltar, você cai no menu.)

**Câmera ao mesmo tempo que os botões:** o dedo que está em ARREMESSAR, PULAR ou SUPER também gira a câmera se você arrastar. Um pequeno limite de 9 px evita que um simples toque mexa a câmera. Se outro dedo já estiver mirando, o botão funciona normalmente. Dá para mover com o joystick, mirar com um dedo e apertar botões com outro, tudo junto.

## 25. Histórico (continuação)

- **v11:** vitórias estilo anime e desempenho. **v12:** personagem novo. **v13:** desempenho. **v14:** online. **v15:** online mais justo.
- **v16:** correção dos controles desproporcionais, autosave com cópia de segurança, câmera simultânea com os botões, service worker `qoc-v6`, README atualizado e guia de arte novo (`PROMPT_IMAGENS.md`, só com imagens ainda inexistentes).
- Personalização de personagem (roupas, pele, acessórios) **não existe** e foi adiada de propósito.

## 26. Arte nova da interface e do cenário (v17)

Todas as imagens novas foram recortadas das folhas geradas por IA, reduzidas e embutidas no `qoc.html` como WebP (chaves `n_*` no objeto `AS`, logo abaixo da linha das imagens antigas, ~460 KB no total). O jogo ganhou a classe `art` no `<html>`: todo o CSS novo vive em `html.art ...`, então, se a classe for removida, volta o visual antigo.

| Onde aparece | Imagem usada |
|---|---|
| Menu principal | Logo QOC com "QUICA OU CAI" (substitui o texto) |
| Botões `.b` | vermelho (principal), cinza (secundário), versões apertadas ao tocar |
| Abas, opções de grupo e modos selecionados | cinza-escuro (normal) e amarelo (selecionado) |
| Chaves liga/desliga | `sw_off` e `sw_on` |
| Joystick | base e bolinha |
| ARREMESSAR, PULAR e SUPER | botão redondo neutro pintado por CSS (multiplicado pela cor de cada botão) + ícones que já existiam |
| Barra do Super | moldura e preenchimento (o preenchimento cresce com a barra) |
| Pausa e shiftlock | ícones de vidro (o cadeado fica cinza quando desligado) |
| Vidas da Quadra | corações cheio e vazio (o time azul usa o coração girado de cor) |
| Menu e Opções | ícones de Jogar, Opções, Como jogar, Vitórias, Online e das 4 abas |
| Modos de jogo | miniatura de cada modo dentro do botão |
| Vitórias | ícone de cada animação e do dado |
| Contagem | números 3, 2, 1 e "JÁ!" |
| Fim da partida | faixas VITÓRIA!, DERROTA e ELIMINADO |
| Cenário | cratera da bola, ilhas distantes (sprites que escurecem à noite), postes de canto (a luz continua na cor do dono) e flores |
| App | novos `icon-192.png` e `icon-512.png` |

**Entregues e usados depois (v18):** meio-fio, rede e folha de efeitos (seção 27). Continuam sem uso: `ui_btn_round_ring`, as linhas de velocidade e a chama/pena/raio fora das vitórias Aura, Fênix e Trovão.

**v17:** arte nova aplicada, service worker `qoc-v6`.

## 27. Partículas com arte, meio-fio, rede e emotes (v18)

**Partículas com sprites.** O sistema de partículas continua sendo um único `THREE.Points` (1 draw call, 1400 partículas), mas agora cada partícula tem um tipo (`ty`) e uma rotação (`rot`). Tipo 0 é o brilho redondo antigo; os outros sorteiam uma célula do atlas `n_fx` (512×512, grade 4×4 de 128 px):

| `ty` | Sprite | Onde é usado |
|---|---|---|
| 1 | faísca de 4 pontas | acertos, explosões, fogos da vitória (metade das partículas de `burst`) |
| 2 | fumaça/poeira | terra do impacto da bola (cor `0x8a5a30`) e poeira dos passos |
| 3 a 6 | confete (retângulo, estrela, círculo, fita) | chuva de confete da vitória |
| 7 | pena | vitória Fênix |
| 8 | raio | vitória Trovão |
| 9 | chama | vitória Aura Suprema e Fênix |

As imagens são cinza/branco e recebem a cor da partícula no shader. Emitir com tipo: `emit(pos, cor, vx, vy, vz, vida, tamanho, gravidade, tipo)` ou `burst(pos, cor, n, vel, tamanho, tipo)`. Sem o atlas carregado (`FXT=false`), todas as partículas voltam a ser redondas.

**Meio-fio.** A borda de cada plataforma agora é uma malha com a textura `n_curb` (blocos de pedra com listras vermelhas e brancas, repetindo a cada ~0,95 unidade). As 4 bordas de uma plataforma viram **uma única malha** (1 draw call). As linhas coloridas do dono e os postes continuam por cima.

**Rede (modo Quadra).** Uma rede de 2,3 de altura (textura `n_net`, repetida na largura) mais dois postes é colocada na linha que separa os dois times. É **só visual**: a bola passa sem colisão e as regras não mudaram.

**Emotes online.** Durante partidas online aparece um botão redondo com um rosto, ao lado de pausa e cadeado. Ao tocar, abre uma fileira de 6 expressões: rindo, olhos de estrela, língua de fora, chorando, bravo e atordoado (células 8, 2, 7, 5, 9 e 12 do atlas `faces`). O personagem troca de rosto e aparece um balão com a expressão sobre a cabeça por 2,4 s. Há uma espera de 2,2 s entre emotes.
- *Rede:* o cliente manda `{t:'emo',k}` ao host; o host confere (jogador vivo, partida em andamento), mostra e retransmite `{t:'ev',e:['M',índice,k]}` a todos. Quem enviou ignora o eco e mostra o próprio emote na hora, para não ter atraso.
- Os emotes só existem no online. Offline, o botão fica escondido.
- Para trocar as expressões, edite `EM=[8,2,7,5,9,12]` (índices do atlas `faces`, 0 a 15, contando da esquerda para a direita e de cima para baixo).

## 28. Histórico (continuação)

- **v17:** arte nova de interface, ícones, cenário e ícone do app.
- **v18:** partículas com sprites, meio-fio, rede da Quadra, emotes online, service worker `qoc-v6`.
- **Ideias futuras:** música e efeitos sonoros reais, missões diárias, ranking online, texturas de plataforma novas (gelo, areia, doce) e salvar partida em andamento.

## 29. v19 — Super na mira, combo, tropeços, passes e desempenho

- **Super:** a bola vai para o ponto do chão onde a mira (centro da tela) aponta, mesmo com o shiftlock desligado (a mira só fica invisível). Velocidade ~25% menor que antes (≈23 em vez de ≈31). A prévia de bolinhas mostra o mesmo caminho.
- **Cortada:** arremessar/rebater no ar tem 20% de chance de sair mais para baixo e 12% mais forte.
- **Combo:** a velocidade da bola sobe 4% por rebatida seguida (máx. +45%). Os bots achatam o arco para manter a mira.
- **Tropeço ao rebater:** 5% de cair (fica ~0,85 s no chão) e 15% de ser arrastado para trás. Cada rebatida de combo soma +1% e +5%, até 10% e 35%. Com o Super é sempre 10% e 35%.
- **Passes de time (Times e Quadra):** até 5 passes seguidos entre aliados, com legenda "Passes restantes: N" no topo. Zerou: a próxima bola é forçada para o time inimigo. Um acerto de adversário zera a contagem. Os bots passam de vez em quando (mais os defensivos, menos os agressivos) e nunca com o limite esgotado. Quem joga a bola na própria área ainda se elimina.
- **Desempenho:** a simulação não vira mais câmera lenta quando o FPS cai abaixo de 30 (limite de passo 0,033 → 0,05 s); a resolução dinâmica muda menos e em passos maiores; geometrias e materiais de plataformas/crateras/brilhos são liberados ou compartilhados ao reconstruir a arena.
- **Cenário:** 5 ilhas distantes (antes 12) e 20 nuvens (antes 10).
- **Telas:** menu, Vitórias, Online e Opções cabem em celulares baixos (dvh, áreas seguras, rolagem com folga no fim).
- *Limite online:* tropeço e contador de passes só aparecem para o host.
