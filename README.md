# CAPS FIGHT — V1.5

Primeira versão com oito lutadores e dois modos singleplayer. Arena ENUMP. Node.js 18+; sem dependências externas.

## Rodar no Windows
1. Extraia o ZIP inteiro e entre na pasta `caps-fight`.
2. Digite `cmd` na barra de endereço do Explorador e pressione Enter.
3. Execute `npm start` e abra http://localhost:3000. Ou abra `INICIAR.bat`. Para parar: Ctrl+C.

## Modos
- Luta Livre: escolha seu lutador, um dos outros sete adversários e a dificuldade.
- Escalada: enfrente todos os outros sete lutadores em ordem sorteada, dificuldades fácil, normal e difícil em progressão. Cada combate é melhor de três; a vida/energia reiniciam na próxima luta. Uma derrota permite tentar a etapa novamente.

## Controles
WASD/setas: movimentação, pulo e agachamento; J soco; K chute; L defesa; S+L guarda baixa; Espaço especial com energia cheia; ESC pausa; F2 debug. Os golpes também funcionam no ar e agachados. Energia permanece entre rounds da mesma partida.

## Especiais (balanceamento inicial)
- Seven: veneno 7 HP por segundo durante 7 segundos, 49 HP no total.
- Jon: bola de vôlei flamejante, 35 HP diretos.
- Langa: clone veloz, 36 HP, áudio e balão SOLTA O ESPECIAL! ao disparar.
- MILItante: invocação cômica do Lula, rouba carteira fictícia e sai, 34 HP.
- Santa Yasmin: aura, 27 HP e recupera até 12 HP se acertar sem bloqueio.
- MT Delas: duas invocações, 24 HP cada. Uma sorteada continua e sai pelo lado do alvo com anel; a outra volta, atinge o MT e sai pelo lado dele, causando metade do dano efetivamente causado ao inimigo (24 HP se ambos acertarem completamente; arredondado ao inteiro). Dano de retorno não pode ser bloqueado. 
Os valores dos novos especiais são provisórios para testes.

## Celular
Computador e celular na mesma rede Wi-Fi. No PC, rode `ipconfig` e anote o IPv4; no celular abra `http://IP_DO_PC:3000`. Se necessário permita Node.js no firewall em rede privada. Jogue na horizontal; a tela vertical pede para girar. O navegador pode não permitir travar orientação. Não exponha este servidor local na internet.

## Correções V1.0
- Novos recortes e transparência dos sprites (inclusive Seven); efeitos luminosos separados do corpo.
- Música em 20% por padrão, redução durante narrador, volumes independentes persistidos localmente.
- HUD em fonte de alta legibilidade, com Sora/Arial como fallback.
- Preparação do especial de 0,48 s para 0,30 s; projéteis antigos cerca de 40% mais rápidos.
- Resultado integrado à arena, sem escurecimento nem texto de vitória duplicado.
- Gritos femininos apenas em personagens femininas.

## Limitações e testes
Sprites extraídos das fichas de conceito: ainda podem ter imperfeições de contorno/pose e animações de invocações simplificadas. Efeitos específicos de áudio são provisórios e o narrador ainda precisa de conferência auditiva. Fontes comerciais não são redistribuídas; se instaladas localmente, o jogo as utiliza; senão recorre às alternativas. `npm test` verifica física, energia, ataques, IA, habilidades e presença dos sprites. Servidor HTTP testado; interface e fluxo testados em Chromium com recursos locais incorporados em memória (navegação direta bloqueada pelo ambiente de teste). Teste em aparelhos físicos ainda pendente.

## Publicação futura
GitHub + Render: Web Service, build command vazio ou `npm install`, start command `npm start`; PORT configurável. Antes de publicar publicamente, confira consentimento das pessoas retratadas e licenças dos áudios/fontes para distribuição. Também pode ser servido como site estático. Nenhuma publicação realizada.

## V1.1
- Menu inicial centralizado, sem confronto fixo.
- Seleção arcade: escolha na grade e confirme P1, depois CPU (somente Luta Livre); clique nas etiquetas laterais para alterar a escolha. Escalada confirma apenas P1.
- Revisão dos contornos e transparência dos sprites e invocações; retratos Seven/Jon com fundo mais neutro.
- Especial MILItante: aproximação, agarrão de 0,8 s em acerto sem bloqueio, roubo, dano e fuga. Dano base preservado em 34 HP.
- Santa Yasmin: escala de 80% aplicada ao sprite, corpo de colisão e altura dos golpes/especial.

## V1.2 — Mobile e logo
- Logo oficial completo restaurado (o PNG anterior estava cortado), com ajuste responsivo sem deformação.
- Joystick virtual esquerdo: arraste para os lados para andar e para baixo para agachar; solte para parar. O botão de pulo fica à direita, junto com soco, chute, defesa e poder. Suporte a múltiplos dedos (movimento e ataque ao mesmo tempo), inclusive guarda baixa.
- Tentativa de tela cheia ao tocar em Jogar/Lutar em aparelho touch, além do botão ⛶ na barra da partida e da opção em Configurações. O bloqueio horizontal é tentado quando suportado; em retrato, o jogo pede para girar e pausa a luta. Em navegadores sem fullscreen, mantém a interface adaptada. No iPhone, adicionar o site à tela inicial pode ampliar a área disponível.
- Arena preserva a proporção 16:9 sem cortar HUD; as faixas laterais em telas mais largas são aproveitadas para os controles. Respeita as áreas seguras do celular e a altura dinâmica do navegador.
- Controles liberados ao perder foco, cancelar toque, mudar de tela ou pausar, evitando movimento preso. Teclado continua funcionando.
- Testes: `npm test` verifica também direções do joystick, múltiplas entradas e limpeza de estado. Interface e toques simultâneos verificados no Chromium simulado (844×390, 667×375, 568×320); aviso vertical e teclado desktop verificados. Navegação direta no ambiente de teste bloqueada, portanto recursos carregados em memória; fullscreen real e celulares físicos ainda precisam ser validados.

## V1.3 — Câmera fixa no mobile
- Bloqueio de zoom por pinça, toque duplo e deslocamento do navegador durante a luta; fora da luta, restaura o viewport normal. A arena mantém 960×540 e proporção 16:9.
- Removidos os botões manuais de tela cheia no menu/configurações, aviso de rotação e combate mobile. A tentativa automática ao iniciar continua; se o navegador negar, o jogo usa a área disponível. Desktop mantém botão de fullscreen se suportado.
- Joystick e botões continuam independentes, com multitouch. O bloqueio real de gestos e fullscreen precisa ser conferido em aparelhos físicos.

## Atualizar repositório existente (V1.4 → V1.5)
Extraia o pacote de atualização diretamente dentro da pasta `caps-fight` já conectada ao GitHub, substituindo arquivos quando solicitado. Não apague a pasta oculta `.git`. No CMD dessa mesma pasta:
```
git add .
git commit -m "CAPS FIGHT V1.5"
git push
```
Se o Auto Deploy estiver ativo, o Render atualizará o serviço após o push.

## V1.4 — Roney e Thalitchinha
- Roney de Sapatênis: turbo por 6 s, velocidade +55%, dano dos chutes +75% (chute normal 8 → 14 HP), queda e stun de 0,9 s ao acabar. Valores provisórios.
- Thalitchinha: invoca Josué, que fala “Ei Talitchinha!”, avança e dá 35 HP de dano base, retorna, repete a fala e sai pelo lado da invocação. Pode errar/ser defendido. Josué não é selecionável.
- Áudio original fornecido pelo usuário convertido de MP4 para MP3; balão de fala sincronizado com a duração de 1,6 s. Sistema reutilizável `say(actor,words,soundId,duration)` para falas futuras; gritos genéricos sem balão.
- Oito lutadores na seleção e sete adversários na Escalada; grade 4×2 adaptada ao mobile.
- Sprites recortados das fichas aprovadas, com efeitos separados. Animações e balanceamento ainda provisórios.

## V1.5 — Sapatênis e fala do Langa
- Roney: calçados originais editados apenas na região dos pés (cinza, sola marrom, largura maior), contorno dourado em cada frame durante o turbo; duração reduzida para 4 s. Bônus e stun preservados.
- Langa: áudio enviado pelo usuário e balão sincronizados no disparo, substituindo o lettering anterior. Dano de 36 HP preservado.
