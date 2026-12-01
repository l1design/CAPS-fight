# CAPS FIGHT — V1.1

Primeira versão com seis lutadores e dois modos singleplayer. Arena ENUMP. Node.js 18+; sem dependências externas.

## Rodar no Windows
1. Extraia o ZIP inteiro e entre na pasta `caps-fight`.
2. Digite `cmd` na barra de endereço do Explorador e pressione Enter.
3. Execute `npm start` e abra http://localhost:3000. Ou abra `INICIAR.bat`. Para parar: Ctrl+C.

## Modos
- Luta Livre: escolha seu lutador, um dos outros cinco adversários e a dificuldade.
- Escalada: enfrente todos os outros cinco lutadores em ordem sorteada, dificuldades fácil, fácil, normal, difícil, difícil. Cada combate é melhor de três; a vida/energia reiniciam na próxima luta. Uma derrota permite tentar a etapa novamente.

## Controles
WASD/setas: movimentação, pulo e agachamento; J soco; K chute; L defesa; S+L guarda baixa; Espaço especial com energia cheia; ESC pausa; F2 debug. Os golpes também funcionam no ar e agachados. Energia permanece entre rounds da mesma partida.

## Especiais (balanceamento inicial)
- Seven: veneno 7 HP por segundo durante 7 segundos, 49 HP no total.
- Jon: bola de vôlei flamejante, 35 HP diretos.
- Langa: clone veloz, 36 HP, lettering SOLTA O ESPECIAL! ao disparar.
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
