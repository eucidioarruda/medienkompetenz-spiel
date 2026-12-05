# Baue dein Dorf! – Noch eine Runde?

Jogo educativo em alemão para Medienkompetenz, 3. e 4. Klasse. A cidade cresce com casas, fazendas, serviços, energia e transporte. Pontos, estrelas, desbloqueios e convites curtos permitem discutir em sala: **Warum fällt das Aufhören manchmal schwer?**

- Jogo publicado: https://baue-dein-dorf.baue-dein-dorf.workers.dev/jogar
- Administração: https://baue-dein-dorf.baue-dein-dorf.workers.dev/administracao, com acesso administrativo separado.
- Código: https://github.com/eucidioarruda/medienkompetenz-spiel

O jogo de demonstração está público por escolha do proprietário; a administração exige senha. A visibilidade do código no GitHub e o acesso à hospedagem são configurações separadas. O banco com jogadores, cidades e credenciais não faz parte deste repositório.

## Construção e visual

- Mapa de 64×64 células, expansível para 96×96 após 2.000 habitantes.
- Toque para construir imediatamente, sem botão de confirmação. Prévia do espaço, bloqueio de sobreposição e rotação da construção.
- Arrastar ruas para pintar trajetos contínuos; ferramenta **Karte** para mover a câmera. Zoom por botões, roda ou dois dedos.
- Câmera com rotação de 360°, controlada por botões ou controle de ângulo. O terreno e as posições são reprojetados e os prédios permanecem em pé; é uma renderização 2,5D, sem motor 3D.
- Casas com fundações no terreno, fachadas e entradas orientadas automaticamente para ruas adjacentes. A orientação é revista ao construir ou mover vias e edifícios.
- Remoção pela ferramenta de trator: casas perdem até 100 pontos; outros objetos, até 10, sem ficar negativo. Desfazer restaura a remoção e os pontos; desfazer uma construção devolve seu custo de energia. Desbloqueios conquistados permanecem.
- Desenhos originais feitos em código: fachadas, telhados, janelas, escolas, veículos, personagens, animais, parques e equipamentos de brincar. Crianças pequenas brincam no Spielplatz e no pátio da escola com percursos variados. Pessoas e animais se movimentam mais depressa, com pausas e mudanças de direção.
- Ordenação por profundidade entre edifícios e atores móveis. Sem paleta manual de cores das casas.

| Habitação | Células | Capacidade |
| --- | ---: | ---: |
| Casa pequena | 1 | 40 |
| Casa geminada | 2 | 100 |
| Prédio pequeno (2×2) | 4 | 150 |
| Conjunto residencial | 4 | 300 |
| Prédio alto | 6 | 600 |
| Torre residencial | 9 | 1.200 |

Prédios altos são liberados acima de 5.000 habitantes, a partir de 5.001. A capacidade não equivale a moradores imediatos: as famílias chegam em ciclos quando há acesso por rua, comida e energia disponível.

## Uma reserva para o funcionamento da cidade

A pedido do usuário, dinheiro e eletricidade foram reunidos na **Stadtenergie**, a energia da cidade. Não se trata de uma simulação física de unidades elétricas: é uma reserva de jogo que reúne capacidade produtiva e orçamento.

A cada **5 segundos de jogo ativo**, a reserva recebe impostos dos moradores, renda dos negócios efetivamente abastecidos e com funcionários, e geração das usinas. Dela saem consumo, manutenção e pessoal dos serviços públicos. A população, a educação e as colheitas continuam avançando em ciclos de 20 segundos; esses ciclos não cobram nem pagam a economia novamente.

- Reserva inicial: 2.500 unidades. Construir usa a mesma reserva.
- Renda máxima por 5 segundos: fazenda 10, café 6, açougue/padaria 8, roupas 16, supermercado 35, centro comercial 90, fábrica 110 e tecnologia 200. Vagas vazias e falta de energia reduzem a receita.
- Impostos residenciais aumentam com moradores, qualidade das casas e satisfação. Escolas, saúde, segurança, lazer e transporte favorecem o bem-estar; educação também permite preencher empregos qualificados.
- Serviços públicos têm despesas de funcionamento e pessoal, mostradas separadamente no balanço. Sua contribuição para satisfação e produtividade ajuda os impostos.
- Apoio inicial por pagamento: 15 nos primeiros 5 minutos, 10 até 10 minutos, 5 até 20 minutos; depois zero. Esse relógio acumulado não reinicia com uma nova aula.
- Uma ajuda de recuperação de 800 unidades pode ocorrer uma única vez por cidade quando a reserva fica abaixo de 300 e o saldo recorrente é inferior a 40.
- Cada missão concluída também paga Stadtenergie real: 400, 500, 650, 800, 1.000, 1.200, 1.600, 2.000 e 2.500, uma única vez. Pontos e estrelas continuam separados.
- O cabeçalho mostra entrada e saída por 5 segundos; o balanço discrimina impostos, negócios, usinas, apoio e despesas.

Comida é um estoque próprio. O consumo cresce com a população. Não há mortes nem punição por encerrar a atividade.

## Fazendas, trabalho e serviços

O Bauernhof ocupa 4×4 células. Animais aparecem automaticamente na propriedade; não são construídos individualmente. As plantações passam por estágios de crescimento e alternam **milho → soja → tomate**. Uma fazenda conectada à rua, com energia e vagas preenchidas entrega 120 alimentos a cada três ciclos; vagas vazias reduzem a colheita proporcionalmente. A rotação agrícola é intencionalmente simplificada e acelerada.

Fazendas, comércio, fábricas, empresas de tecnologia e serviços oferecem vagas. Crianças representam 30% da população; 60% dos adultos integram a força de trabalho simulada. Escolas e oficinas de formação aumentam a qualificação ao longo dos ciclos. Vagas qualificadas não são preenchidas sem pessoas formadas.

Desemprego alto pode gerar uma manifestação pacífica e redução temporária das receitas de algumas atividades, nunca destruição ou bloqueio da construção. A cidade mostra orientações para corrigir o desequilíbrio. Parques, árvores e Spielplätze melhoram a satisfação; a poluição a reduz.

A polícia tem função mensurável: quando conectada à rua e com energia, atende casas num raio de doze células e melhora a satisfação da cidade. Não há violência ou associação de pobreza com criminalidade.

| População alcançada | Desbloqueios principais |
| ---: | --- |
| 100 | Escola, casa geminada, lago |
| 200 | Comércio, ônibus e paradas |
| 300 | Prédio pequeno, indústria, carvão |
| 500 | Polícia e bombeiros |
| 700 | Conjunto residencial, Straßenbahn e suas paradas |
| 800 | Formação e empresa de tecnologia |
| 1.000 | Estádio de futebol |
| 1.500 | Ferrovia e estação de trem |
| 2.000 | Expansão da cidade para 96×96 |
| 5.001 | Prédios altos |

Os desbloqueios consideram o maior número de habitantes já alcançado; remover uma casa não bloqueia novamente o catálogo. As regras e números são próprios deste jogo; não são uma cópia de SimCity.

## Ruas e transporte

- Asfalto com pintura branca contínua, adaptada automaticamente a retas, curvas e cruzamentos; estrada de terra separada.
- Carros surgem automaticamente em uma rede com pelo menos oito células de rua e duas casas atendidas. Seguem percursos variados por células conectadas, sem atravessar o terreno ou se teletransportar no retorno.
- Ônibus: terminal e pelo menos duas paradas na mesma rede contínua; 50 passageiros por partida.
- Straßenbahn: depósito e pelo menos duas paradas na mesma rede contínua de trilhos; 100 passageiros por partida.
- Os trilhos do bonde podem compartilhar uma célula com uma rua existente. Trilhos acompanham curvas.
- Trem regional: estação ligada por trilhos até a borda do mapa; usa a animação de veículo coletivo nesta versão.
- Passageiros efetivamente embarcados são limitados à capacidade disponível e à demanda simulada. A visão da cidade mostra embarques da última partida e o acumulado. Transporte atendido contribui para a satisfação.

## Recompensas, relógios e reflexão

Há nove missões verificadas pelo estado real da cidade, da geração inicial de energia até um prédio alto. Cada missão anuncia pontos, estrela e a próxima descoberta. Marcos de população concedem recompensas uma vez; a cada cinco novas colocações válidas há 60 pontos e uma estrela.

O painel mantém a próxima recompensa visível. Mascotes próprios — um fazendeiro mirim e um cachorro — aparecem em cartões curtos e coloridos. Não há chat, IA generativa, publicidade, compras ou benefícios externos fictícios.

Prazos por dificuldade variam de 90 a 360 segundos; podem ser desligados pelo professor. A primeira expiração pode interromper a construção e oferecer continuação com pontos dobrados na próxima missão. A primeira tentativa de sair também pode usar essa oferta, mas o limite é compartilhado: **no máximo uma oferta experimental por sessão**, sem contagem regressiva no convite, ameaça de perda ou opções de saída escondidas.

O professor configura 10, 15, 20, 30, 40, 45, 60, 90 ou 120 minutos e escolhe o que acontece ao atingir esse tempo: pausar (padrão) ou encerrar e abrir a reflexão. A pausa automática congela a cidade e o relógio, preserva a tarefa e permite continuar a mesma cidade com um novo período da duração configurada. O painel também oferece Pausar para todos, Retomar atividade e Encerrar para todos. A pausa coletiva só é liberada pelo professor; retomar preserva o tempo já usado. Encerrar abre a reflexão sem oferta de recompensa. Uma nova aula reinicia relógios e preserva as cidades. Os clientes recebem alterações em aproximadamente cinco segundos, enquanto a página está ativa e conectada.

A reflexão usa cinco perguntas curtas e respostas com ícones, permite pular tudo e não salva nem classifica respostas individuais. O tempo fica pausado em diálogos e com a página oculta; não há progressão offline.

## Salvamento central e administração

O jogador entra com um nome, sem limite próprio de caracteres. O mesmo nome, com as mesmas maiúsculas e acentos, reabre a mesma cidade em outro aparelho. Um apelido basta; não se pede nome completo nem e-mail da criança.

O nome é um identificador de retomada, **não uma senha pessoal**. A lista de nomes não é pública: ela exige autenticação administrativa. O jogo está público por escolha do proprietário; a administração permanece protegida.

O salvamento usa banco central D1, sessão de jogador e controle de revisão. Uma gravação antiga não sobrescreve silenciosamente uma cidade modificada em outro aparelho. O estado inclui edifícios, moradores, economia, prêmios, missões, câmera e tempo. O indicador diferencia salvando, salvo e falha; não há falso salvamento local como substituto do servidor.

Administração em `/administracao`:

- Login do professor e pesquisa dos nomes exatos cadastrados.
- Consulta de horário do salvamento, quantidade de construções e habitantes da cidade; sem avaliação individual de autocontrole.
- Troca de senha exigindo a senha atual; invalidação das sessões antigas.
- Controle de duração, ação ao atingir o tempo, pausa, retomada e encerramento coletivo.
- Senha inicial fornecida pelo usuário configurada apenas no ambiente do servidor, por hash; nenhuma senha real está no código ou no histórico deste repositório.
- Sessões com tokens aleatórios de 256 bits, armazenados por hash; cookies HttpOnly, SameSite=Strict e Secure em HTTPS. Limite de tentativas administrativas e verificação de origem nas alterações.

**Recuperação por e-mail:** o fluxo está preparado, mas o serviço de envio ainda não foi conectado. Nesse caso a interface informa que nenhuma mensagem foi enviada. As variáveis opcionais para um provedor compatível são `MAIL_API_KEY` e `MAIL_FROM`; não devem ser incluídas no repositório.

As cidades antigas da versão 0.2 continuam no arquivo local de demonstração anterior (`Baue-dein-Dorf-v2.html`, ignorado pelo Git). Não há migração automática dessas vilas locais para contas online nesta versão.

## Desenvolvimento

Node 24. Dependências principais: Phaser 3.90.0, Vite 7.3.8, TypeScript 5.9.3 e tsx 4.23.15, com versões travadas em `pnpm-lock.yaml`.

```sh
corepack enable
corepack prepare pnpm@11.25.0 --activate
pnpm install --frozen-lockfile
pnpm test
pnpm run build
```

Prévia local: configure `.env` com `ADMIN_USERNAME`, `ADMIN_EMAIL` e os demais nomes descritos em `.env.example`, gere um hash PBKDF2-SHA256 no formato aceito pelo servidor e abra dois terminais:

```sh
pnpm run server
pnpm dev
```

Interface: `http://127.0.0.1:5176`. O serviço central local usa SQLite em `.data/cities.sqlite`, ignorado pelo Git. A hospedagem usa D1; bases local e online são independentes. O arquivo real `.openai/hosting.json` permanece fora da exportação pública; use `.openai/hosting.example.json` como modelo para sua própria conta.

- `src/city.ts`: estado, ocupação, economia, população, transportes e progressão.
- `src/world.ts`: renderização, profundidade, câmera, gestos e animações.
- `src/art.ts`: ilustrações e mascotes originais em SVG.
- `src/main.ts`: jogo, acesso por nome e painel administrativo.
- `server/api.ts`: sessões, persistência, controle de aula e administração.
- `drizzle/`: migração SQL de esquema, sem usuários ou dados reais.
- `scripts/build-worker.mjs`: empacotamento do jogo e servidor para a hospedagem.

Esta versão precisa de servidor; GitHub Pages isoladamente não fornece o banco ou a autenticação. O fluxo do GitHub valida testes e compilação. O endereço da demonstração é fornecido pelo proprietário. Configure sua própria hospedagem para uma implantação independente.

## Ajustes de jogabilidade

O jogo e toda a administração usam alemão, incluindo recuperação de acesso, estados e mensagens. O nome completo aparece na partida e permanece como chave para reabrir a cidade. O campo de nome não tem limite próprio de caracteres; o limite geral de tamanho de requisição do servidor continua em vigor. O nome exato pode ser recuperado na administração protegida.

Casas têm volumes recuados, telhados de duas águas, entradas cobertas, chaminés e pequenos jardins. A escola mantém seu terreno de 3×2 células, com um pátio lateral, brinquedos e crianças. O centro de saúde é liberado com a escola aos 100 moradores. O hospital, com fachada azul envidraçada e símbolo vermelho, é liberado a partir de 1.001 moradores; serviços de saúde com acesso viário e funcionários melhoram a cobertura e a satisfação.

Carros são menores; ônibus verdes são maiores, e bondes vermelhos são ainda mais longos. O terminal de ônibus usa as mesmas 2×2 células, agora com pátio aberto, duas baias, abrigo e trajetos que entram no terminal e param nas plataformas e nas paradas. A capacidade permanece em 50 pessoas por ônibus e 100 por bonde. Gleis pode ser colocado sobre asfalto ou estrada de terra.

Ruas, trilhos e cabos mostram uma prévia durante o gesto. Só são construídos ao soltar; uma rota bloqueada ou sem orçamento é rejeitada inteira. Um gesto é uma ação para desfazer. A Doppelstraße tem duas células de largura e desbloqueia depois de 800 moradores. Ela exige espaço livre; não apaga casas ou substitui ruas automaticamente.

O Wasserturm substitui a cerca no catálogo. Cercas já salvas tornam-se torres de água na mesma célula, preservando o restante da cidade. Stromleitung pode passar sobre terrenos e construções; uma cadeia contínua desde um gerador até uma casa abastece os postes pequenos e a iluminação de sua rede viária. A reserva única de Stadtenergie continua responsável pela economia; o traçado elétrico acrescenta conexão e iluminação, sem transformar dinheiro em uma segunda moeda. O Wasserturm não introduz uma simulação de tubulações.

Ao congelar pelo professor ou pelo tempo, o cliente solicita salvamento imediato e informa se foi concluído ou se houve falha. A aula continua com o tempo escolhido pelo professor, até 120 minutos. Alterações coletivas são recebidas em aproximadamente cinco segundos por páginas ativas e conectadas.

## População, serviços e trânsito

A primeira missão exige um gerador. Dinheiro disponível não substitui a necessidade de geração para o crescimento; não aparecem pedestres nem carros antes dos primeiros moradores. O mapa começa com 4.096 células e cresce para 9.216. Cidades antigas de 48×48 ganham a área de 64×64 preservando posições. Casas novas do tipo Wohnhaus ocupam 2×2; antigas casas em linha passam para 2×2 somente se não houver colisão, preservando o formato anterior quando necessário.

30% dos moradores são crianças: um terço precisa de Grundschule, dois terços de Gymnasium. Capacidades: 300 e 600; uma vaga docente e uma vaga de apoio para cada 30 crianças. Metade da equipe é docente, metade cuida de limpeza e apoio. A informação do prédio mostra matrículas e pessoal disponível. Até 10% da população precisa de atendimento por dia simulado: clínica para 50, hospital para 500; uma vaga médica por 50 pacientes e uma de enfermagem por 25. A equipe de apoio tem o dobro da soma de médicos e enfermagem: clínica completa tem 9 vagas e hospital completo tem 90. Fábricas oferecem 100 vagas e tecnologia 150. Falta de energia ou de pessoal reduz o atendimento. As vagas e a qualificação continuam sendo uma simulação agregada, não pessoas identificadas individualmente.

60% dos adultos procuram emprego. O catálogo Handel reúne café (1 célula, 3 empregos), açougue (1, 4), padaria (1, 4), roupas (2, 8), supermercado (4, 20) e centro comercial (8, 55). Há mensagens adicionais para insuficiência de vagas escolares, saúde, trabalho, polícia, bombeiros e transporte. Uma polícia por 1.000 moradores; bombeiros por 500. Desemprego aumenta a pressão de segurança em um ponto percentual por turno, mitigada pela polícia. Acima de 5% de moradores sob custódia surge a demanda por prisão. Incêndios visuais ocasionais começam a partir de 500 habitantes, acionam os bombeiros e não destroem casas.

A frota de ônibus cresce com os moradores da rede, até três veículos por ponto e 50 lugares por ônibus. Pontos perto de escolas e trabalho são incentivados. Ônibus verdes e menores entram no terminal e permanecem visíveis sobre o pátio; paradas têm tempo de permanência. Maior demanda não atendida aumenta os carros e a congestão. Semáforos alternados em cruzamentos interrompem a passagem de veículos no vermelho. Ruas de duas pistas paralelas têm canteiro central e capacidade maior; seu canteiro não é contado como um cruzamento.

A interface fica compacta e o botão **Mehr Karte** recolhe os menus. Toque curto constrói; manter pressionado e arrastar move a câmera. Dois dedos fazem zoom ancorado e deslocamento. Com ruas, trilhos ou cabos selecionados, arraste diretamente e solte para construir o percurso; **Strecke** continua disponível. Recuar corta a prévia. Pinça, pressão longa antes do arraste e cancelamento não constroem; construções existentes são protegidas e células repetidas não são cobradas novamente.

Animais ficam num pasto dentro dos 4×4 da fazenda, sobre a camada do terreno. Há mais moradores circulando, com pausas para conversa, e movimento de clientes nos comércios. Casas evoluem da obra para o prédio e de um entorno simples para jardim e luxo conforme os serviços próximos. Carvão é a geração mais cara e limita a qualidade de moradias próximas; eólicas perdem potência com casas num raio de sete células. Tecnologia, comércio, polícia e bombeiros têm desenhos próprios.

## Validação e limites

A suíte atual tem 85 testes aprovados, incluindo limite com pausa ou encerramento e controles separados de pausa e retomada. A execução atual está em `evidence/testes-economia.txt`; os resultados anteriores ficam em `evidence/testes-v3.txt`. Os testes incluem as versões anteriores e novas verificações de:

- ocupação e rotação de construções com múltiplas células;
- capacidades 40/100/150/300 e desbloqueios por população;
- reserva única, impostos, geração, consumo e manutenção;
- colheita e formação profissional;
- redes de ônibus/bonde, cobertura policial e percursos de trânsito;
- projeção e seleção de coordenadas durante uma volta completa de câmera;
- orientação das casas para ruas adjacentes;
- login administrativo, troca de senha, sessão, origem e limite de tentativas;
- nome exato, salvamento central e conflitos entre gravações;
- pausa, retomada e encerramento coletivo, limite automático e configuração de uma hora.

Foi verificado na hospedagem real: serviço respondendo, cidade gravada e reaberta em uma segunda sessão, e nome recuperável no painel administrativo. A conta fictícia `Vorschau-Stadt` foi usada nesse teste, sem dados de estudantes. Dados do banco e credenciais não são publicados no GitHub.

O navegador foi usado para conferir construção imediata, fazenda, animais automáticos, crescimento de moradores, escola liberada, painel administrativo e rotação da vista. O relatório de execução acompanha o código. As capturas da prévia são mantidas localmente e não são publicadas no GitHub. Foram conferidos os ângulos de 0°, 90°, 180° e 270°, a construção após girar a vista e a centralização após uma rotação. A centralização redesenha terreno e edifícios no novo ângulo para evitar deslocamentos de camadas.

Limites atuais: Safari/iPad físico, pinça real, carga de uma turma inteira, sessão contínua de uma hora e aparelhos antigos ainda precisam de ensaio. A calibração é inicial e deve ser ajustada em uso piloto; não se garante um tempo de atenção. O modelo econômico é uma simplificação educativa, sem filas individuais completas de passageiros ou simulação de cada morador. O servidor valida estrutura, sessão e revisão dos salvamentos; não é um sistema competitivo com validação autoritativa de cada ação. A resposta de reflexão não é coletada.

## Calibração dos primeiros 20 minutos

O botão alemão **Zeigen** aponta o problema no mapa, centraliza a câmera e destaca os locais; incêndios têm prioridade e indicam a construção exata. O minimapa também mostra esses pontos.

A simulação reproduzível `node --import tsx scripts/economy-playthrough.mjs` faz construções pagas e respeita desbloqueios, vagas, comida e crescimento. Em `evidence/economia-20-minutos.json`, a mesma estratégia teve 19 construções em 20 minutos com a economia anterior e 57 com a nova. A nova concluiu as nove missões e a sequência planejada em 12min24s, sem espera por saldo. É uma simulação de regras, sem tempo de leitura de diálogos ou comportamento de uma criança; precisa de validação em sala.

## Hospedagem Cloudflare

A cidade foi transferida para Cloudflare Workers com banco D1 na conta do proprietário. O endereço anterior recebe um aviso em alemão com links para o jogo e a administração. A compilação normal continua gerando o jogo completo; `scripts/build-moved-site.mjs` gera somente o aviso para a hospedagem aposentada e não deve ser usado para atualizar o jogo na Cloudflare.

A migração preserva nomes exatos, cidades, revisões e configurações da aula, além do hash da senha administrativa. As sessões temporárias não são transferidas; jogadores e professor entram novamente. Exportações, configurações de conta e arquivos de autorização ficam fora do repositório público.
