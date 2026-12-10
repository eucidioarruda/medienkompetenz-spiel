# Baue dein Dorf! – Noch eine Runde?

Jogo educativo em alemão para Medienkompetenz, 3. e 4. Klasse, com construção direta, cidades persistentes e administração do professor.

- Jogo: https://baue-dein-dorf.baue-dein-dorf.workers.dev/jogar
- Administração: https://baue-dein-dorf.baue-dein-dorf.workers.dev/administracao
- Código: https://github.com/eucidioarruda/medienkompetenz-spiel

O jogo está público por escolha do proprietário; a administração exige autenticação. Banco, cidades, credenciais e configurações particulares de hospedagem não fazem parte do repositório público. O endereço anterior mostra um aviso de mudança em alemão.

## Começar e organizar a cidade

A entrada pede o **nome da cidade**, sem limite próprio de caracteres. O identificador interno continua sendo o mesmo campo de retomada, portanto nomes usados anteriormente, incluindo maiúsculas e acentos, reabrem as mesmas cidades. O nome da cidade é um identificador, não uma senha pessoal; a listagem de cidades exige acesso administrativo.

Cidades novas começam com **128×128 células (16.384 quadradinhos)**, uma pequena rua e nenhuma população fictícia. O começo guiado recomenda:

1. Construir uma instalação eólica ou solar.
2. Conectar o gerador à rua com Stromleitung.
3. Construir três casas na rede abastecida.
4. Construir uma fazenda.
5. Criar o primeiro negócio.

Antes da ligação inicial, o catálogo permite as ferramentas de infraestrutura necessárias. Uma marcação orienta a localização, um traçado pontilhado sugere a ligação elétrica e terrenos apropriados junto à rede recebem destaque temporário. **Nächster Schritt** escolhe a ferramenta relevante; **Zeigen** localiza o problema. As casas continuam sendo escolhidas e colocadas diretamente; não é necessário pintar zonas.

Nas cidades anteriores, o começo guiado é reconhecido como concluído e o abastecimento das construções existentes é preservado. Seus mapas de 64×64 ou 96×96 permanecem com o tamanho anterior até o jogador escolher **Mehr Bauland · 128×128**. A expansão não move construções ou a câmera.

## Infraestrutura, população e economia

Novas construções precisam de ligação elétrica para funcionar. Um cabo ativo do gerador energiza a rede contínua de ruas à qual está ligado; pequenos postes e luzes mostram o abastecimento. Ruas isoladas precisam de conexão própria. A ligação não depende de primeiro construir uma casa. As ligações anteriores são preservadas na leitura dos salvamentos antigos.

Dinheiro e eletricidade continuam reunidos na reserva **Stadtenergie**. A cada cinco segundos ativos entram impostos, receitas dos negócios e geração; saem consumo, manutenção e pessoal. Pontos, estrelas e comida permanecem separados. O balanço discrimina as parcelas. O jogador pode ajustar impostos entre 0% e 15%, com padrão de 7%; taxas baixas favorecem crescimento e taxas altas o desaceleram.

A reserva inicial é 2.500. Existe apoio temporário nos primeiros vinte minutos, prêmios reais de energia nas nove missões e uma ajuda de recuperação única. Não há progressão offline; páginas ocultas e diálogos pausam os relógios, reformas e incidentes.

A população cresce em ciclos ativos de vinte segundos, quando há alimento, acesso e abastecimento. As moradias mantêm as capacidades de 40/100/150/300 pessoas, com prédios altos de 600 e 1.200 disponíveis a partir de 5.001 habitantes. Água próxima, serviços e ambiente favorecem a qualidade visual; uma melhoria nunca amplia o lote sobre seus vizinhos.

A torre de água atende a vizinhança quando tem acesso viário. O painel da moradia mostra água, valor do terreno e qualidade do entorno. Não há tubulações subterrâneas nesta versão.

## Empregos, ampliações e reformas

30% dos moradores são crianças. 60% dos adultos procuram trabalho, aproximadamente 42% da população total. As vagas incluem empresas, fazendas e serviços públicos; uma pessoa não ocupa mais de uma vaga. Vagas qualificadas dependem da formação disponível. Educação e saúde recebem prioridade de pessoal para evitar um bloqueio causado por empresas consumindo todos os trabalhadores.

Fábricas começam com **100 vagas** e tecnologia com **150**. Negócios e serviços acompanham a população num raio de doze células a partir de uma referência individual. Um crescimento de 50% pode iniciar uma ampliação de 50%, em etapas até quatro vezes a capacidade inicial. A ampliação automática preserva pelo menos 500 de Stadtenergie na reserva. O painel **Ansehen → Ausbauen** também permite iniciar o investimento.

- Uma ampliação normal dura vinte segundos ativos.
- O lote, o identificador, a orientação e a posição permanecem iguais.
- Andaimes, trabalhadores e uma barra mostram a reforma.
- A capacidade ampliada é liberada ao terminar a obra.
- Escolas e saúde mantêm atendimento reduzido durante a reforma.
- O edifício ganha pavimentos ou um modelo revisto, sem ficar mais largo.
- Mais capacidade exige mais funcionários e aumenta produção, receitas, consumo e manutenção proporcionalmente.
- Obras em andamento são salvas e continuam ao reabrir a cidade.

Grundschule começa com 300 matrículas e Gymnasium com 600. Há uma vaga docente e uma vaga de apoio para cada trinta alunos. Clínicas atendem até cinquenta pacientes e hospitais até quinhentos; há um médico por cinquenta, uma vaga de enfermagem por vinte e cinco, e apoio equivalente ao dobro da soma das duas equipes. As capacidades aumentam com as reformas.

O catálogo inclui também **Universität** (1.500 habitantes), **Forschungszentrum** (2.500), **Bibliothek**, **Berufsschule**, **Rathaus**, **Wochenmarkt** e **Recyclinghof**. Formação aumenta a qualificação; pesquisa cria empregos e receita; reciclagem ajuda a reduzir a poluição simulada.

## Serviços, alertas e incêndios

Polícia e bombeiros priorizam cobertura e funcionamento, em lugar de cobrar uma unidade a cada pequeno aumento populacional. Uma polícia básica atende até quatro mil moradores em aproximadamente 24 células; bombeiros cobrem aproximadamente vinte células. Ampliações aumentam alcance e capacidade. Acesso, eletricidade e funcionários são necessários.

O conselheiro apresenta uma orientação estável por vez. Problemas comuns aguardam trinta segundos antes de aparecer. Necessidades resolvidas recebem intervalo de noventa segundos antes de serem sugeridas novamente. Falta de pessoal não é apresentada simplesmente como falta de outro prédio; reformas em andamento também são consideradas. Incêndios interrompem as dicas comuns e apontam a construção exata.

Cidades novas têm cinco minutos de proteção contra incêndios aleatórios. Depois disso há pelo menos três minutos entre ocorrências aleatórias, e boa cobertura reduz sua frequência. Bombeiros precisam alcançar o imóvel por uma rua conectada.

Um incêndio sem atendimento por quarenta segundos pode deixar **ruínas persistentes**. O prédio perde capacidade e ocupação; não são representadas mortes. **Ansehen → Wiederaufbauen** recupera o mesmo imóvel em vinte segundos ativos, por 30% do custo original. Os moradores voltam pelo crescimento normal. Reconstruções e ampliações não concedem novamente prêmios de primeira construção.

## Trens, ônibus, bondes e trânsito

Eisenbahngleis, **Hauptbahnhof (Hbf)** e **Bahnhof** são liberados ao alcançar mil moradores. Pelo menos duas estações abastecidas precisam tocar a mesma linha contínua de trilhos. Não é mais necessário alcançar a borda do mapa.

Os trens são composições visíveis, com locomotiva e vagões, que percorrem os trilhos, param nas estações e retornam por trajetos conectados. A estação central é priorizada como referência da linha. Cada rede básica oferece 150 lugares por partida. Paradas próximas de ônibus ou Straßenbahn precisam fazer parte de linhas em funcionamento e ter acesso à estação para aumentar a capacidade ferroviária.

Ônibus amarelos oferecem cinquenta lugares por veículo e param em terminais e paradas. A frota cresce com a demanda, até três veículos por parada. Bondes vermelhos oferecem cem lugares por rede ativa. Transporte atendido reduz a demanda de carros e o congestionamento; sem ele aparecem mais veículos e velocidades menores. Semáforos interrompem carros no vermelho. O modelo usa percursos e capacidade agregados, não uma simulação individual completa de cada passageiro.

## Visual e controles

Casas pequenas têm telhados, entrada coberta, caminhos e jardins. Moradias coletivas têm pavimentos, varandas e entradas de apartamentos. Prédios maiores crescem em altura com volumes mais estreitos. Escolas incluem pátio, relógio, bicicletas, brinquedos e crianças circulando; instituições têm modelos próprios. Animais menores permanecem visíveis no pasto das fazendas, separado das plantações. A fazenda ocupa dezesseis células e alterna milho, soja e tomate.

O terreno é desenhado por região visível, para evitar redesenhar todos os quadradinhos do mapa maior a cada quadro. A apresentação continua em 2,5D, com câmera giratória de 360°, sem motor 3D.

- Toque curto: construir.
- Rua, cabo ou trilho selecionado: arrastar a prévia e soltar para concluir.
- Recuar o dedo: encurtar o percurso; rotas inválidas são rejeitadas inteiras.
- Manter pressionado antes de arrastar: mover a câmera.
- Dois dedos: zoom e deslocamento ancorados.
- Construções não são substituídas por ruas, e células repetidas não são cobradas novamente.
- **Mehr Karte** recolhe menus; minimapa e botões ajudam a navegar.

## Salvamento e administração

O banco central D1, as sessões e as revisões continuam os mesmos. A atualização não executa uma regravação geral dos jogos. A leitura de dados antigos acrescenta padrões compatíveis em uma cópia; mudanças ficam salvas quando o jogador continua sua partida.

A proteção de revisão impede gravações antigas de substituir silenciosamente uma sessão mais recente. Um salvamento ilegível gera erro explícito e **nunca é substituído automaticamente por uma cidade vazia**. Há indicação real de salvando, salvo e falha.

O professor configura dez a 120 minutos, pausa, retoma ou encerra a atividade e recupera os nomes exatos das cidades. A ação padrão ao acabar o tempo continua sendo pausar. A senha administrativa e a configuração da aula não são alteradas pela atualização. Recuperação por e-mail depende de um serviço de envio ainda não configurado.

Credenciais administrativas são armazenadas por hash PBKDF2; sessões usam tokens aleatórios com cookies HttpOnly, SameSite=Strict e Secure em HTTPS. Listagem administrativa, configurações e troca de senha exigem autenticação. Há verificação de origem e limites de tentativas.

## Desenvolvimento e publicação

Node 24; dependências travadas em `pnpm-lock.yaml`.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm run build
```

Prévia local: `pnpm run server` e `pnpm dev`. É possível usar `CITY_DB_PATH` para escolher um banco de teste separado. Interface em `http://127.0.0.1:5176`, API em `http://127.0.0.1:8788`.

- `src/city.ts`: regras, redes, serviços, progressão e compatibilidade de dados.
- `src/economy.ts`: receitas e despesas a cada cinco segundos.
- `src/guidance.ts`: orientação estável e intervalos dos avisos.
- `src/world.ts`: construções, personagens, veículos, gestos e câmera.
- `src/art.ts`: ícones e mascotes originais em SVG.
- `src/main.ts`: interface, nome da cidade e administração.
- `server/api.ts`: sessões, persistência e administração.
- `drizzle/`: esquema do banco. Esta atualização não requer recriar tabelas.

A publicação do jogo usa Cloudflare Workers e o banco D1 existente. A configuração particular de publicação permanece fora do repositório. `scripts/build-moved-site.mjs` serve apenas para gerar o aviso no endereço aposentado; não deve ser usado para atualizar o jogo na Cloudflare. GitHub Pages isoladamente não oferece o banco ou a autenticação necessários.

## Verificação e limites

Os resultados atuais acompanham o código em `evidence/testes-expansao.txt`. Há testes de conexão inicial, emprego sem duplicação, ampliação proporcional, reformas salvas, destruição e reconstrução, cobertura, linhas ferroviárias, integração de transportes, orientação, conflitos entre salvamentos e proteção contra substituição de cidades ilegíveis.

A compatibilidade foi conferida em cópias privadas de 101 cidades existentes, com 25.198 objetos: posições, identificadores, moradores, recursos, pontos, missões, câmera e tempo foram preservados, sem escrever no banco de produção. Nenhum dado individual dessas cidades acompanha o repositório.

Uma simulação de regras de vinte minutos continua disponível com `node --import tsx scripts/economy-playthrough.mjs`. Ela respeita construção paga, conexão inicial, população, trabalho, alimentos e desbloqueios. Não representa o tempo de leitura ou o comportamento de uma criança.

A calibração requer acompanhamento em sala. Safari/iPad físico, pinça real, carga de turma e sessões longas em aparelhos antigos ainda precisam de ensaio. A simulação econômica e de transporte é educativa e agregada; o servidor valida estrutura, sessão e revisão, mas não é um sistema competitivo com validação autoritativa de cada ação. A reflexão final não coleta respostas individuais.

## Expansão da cidade — dezembro de 2026

- Menu com categorias e subabas: saúde, educação, segurança, limpeza, moradia, indústria, comércio, água, energia e modos de transporte. Montessori-Schule, Kita e Hochschule têm modelos próprios.
- Todas as cidades existentes abrem em 128 × 128 campos sem mover construções. A tela de entrada escolhe o terreno apenas para cidades novas. Cidades existentes também podem trocar o terreno pelo botão **Gelände ändern**, com prévia e preservação dos edifícios. O rio procura um corredor livre; se um terreno não couber sem afetar construções, a operação é recusada sem modificar a cidade.
- Água começa no reservatório ou torre e chega à rua diretamente ou por tubulação. As ruas distribuem água ao bairro. Edificações antigas mantêm a compatibilidade de abastecimento; novas moradias precisam de água.
- A capacidade de energia é distribuída por proximidade à fonte; prédios sem atendimento ficam escurecidos e sinalizados.
- Demografia: 7% Kita, 8% Grundschule, 15% ensino secundário, 10% ensino superior, 50% procuram emprego e 10% são demais moradores. Arredondamentos preservam o total. Alta tecnologia requer universidade ou Hochschule, sem remover empresas já salvas.
- Passeios e pedestres separados das faixas de veículos, travessias e verificação de passagem de pedestres. Veículos mais detalhados, ônibus articulados e formações ferroviárias ampliadas por melhorias locais.
- Pontes de viga, arco e suspensão mantêm o nível da rua. Trilhos e infraestrutura podem cruzar sobre pontes. Portos liberam barcos de passageiros, alimentos e resíduos com rotas reais sobre a água. A logística marítima é agregada por rodada.
- Reformas mantêm o mesmo lote e alteram os modelos. O estádio percorre quatro etapas até arquibancadas, cobertura e estacionamento. Mais capacidade para moradia, ensino, segurança, prisão e transporte.
- Vidro e lixo são estoques reais; coleta, reciclagem e retorno de garrafas os reduzem. A cidade mostra motivos de insatisfação, pressão de transporte e sugestões acionáveis.
- Objetivos contínuos após as nove missões: população, ensino, passageiros, áreas verdes e empregos. Cada meta fica salva, paga uma vez e abre a seguinte. Não há aumento artificial dos estoques por ausência do jogador.
- Administração mostra o tempo ativo acumulado; pausas, janelas ocultas e novas rodadas não zeram o total. Para cidades antigas, o histórico acumulado da simulação é o ponto inicial.

Verificação: 126 testes automatizados, compatibilidade de todas as 101 cidades na cópia privada do banco, simulação de 20 minutos (tarefas iniciais concluídas em aproximadamente 14 minutos) e pranchas renderizadas com os mesmos métodos gráficos do jogo. As pranchas não são capturas de navegador. A ferramenta de teste em navegador não está disponível nesta sessão; o ensaio visual no Safari/iPad físico continua pendente. Nenhum dado individual das cidades foi incluído nos artefatos públicos.

## Modelos matemáticos e terrenos em cidades existentes

As famílias HOU, APT, SCH e KITA do jogo Meine Mathe-Stadt foram adaptadas em cópias independentes em `src/visual-kit/`. O jogo original executa a mesma geometria com projeção própria, câmera de 360 graus e entradas orientadas para a rua. O projeto matemático não foi alterado. As ilustrações originais desse kit são creditadas a Meine Mathe-Stadt / Eucidio Arruda, sob CC BY 4.0; a adaptação mantém essa licença para as ilustrações.

Cada aumento de capacidade seleciona outra arquitetura completa, com cinco modelos para casas, escolas e kitas e três modelos por tipo de edifício residencial. A qualidade do bairro e contadores antigos de reparos não ocultam as etapas de ampliação. Casas novas podem chegar a 3× a capacidade inicial e prédios residenciais a 2×; capacidades maiores já conquistadas nos jogos salvos são preservadas. A janela do edifício mostra o desenho atual e o próximo.

**Gelände ändern** oferece prévia para cidades existentes. A troca conserva identificadores, posições, moradores, dinheiro e progresso. Construções são protegidas por um contorno de terra; o rio é roteado fora delas. Ruas atravessando nova água recebem apoio de ponte sem perder pistas ou ligações. A prévia é revalidada antes da aplicação e a ação pode ser desfeita.

Ruas duplas seguem automaticamente a direção do traçado, incluindo curvas 2×2 com duas pistas, separação central e marcações curvas. O planejamento é atômico, contabiliza apenas pistas novas, permite prolongar uma rua existente e não cobra nem recompensa novamente uma repetição da mesma curva.

Verificação desta revisão: 141 testes passaram; 102 cidades existentes e 25.348 construções preservadas na cópia privada do banco. Simulação econômica de vinte minutos com tarefas iniciais concluídas em aproximadamente quatorze minutos. Pranchas de arquitetura e de curvas foram produzidas pelos métodos gráficos reais; elas não substituem o teste em navegador/iPad físico, que permanece pendente por indisponibilidade da ferramenta nesta sessão.

Correção de abertura: o editor de terrenos foi separado das definições básicas do mapa para eliminar uma dependência circular que impedia a inicialização do jogo e da administração. Foram adicionadas verificações de carga em processos isolados, nas diferentes ordens de importação. Total atual: 145 testes passaram.

## Todas as construções no menu — revisão de dezembro de 2026

Cada um dos 75 tipos possui cinco formas visíveis em sua aba, totalizando 375 modelos. A primeira linha seleciona o tipo; a linha **Bauform wählen** mostra os cinco desenhos nomeados. O modelo escolhido não altera custo, capacidade, terreno ou desbloqueio do tipo. A ampliação muda a arquitetura usando a mesma escolha inicial. Polícia, supermercado, indústria, serviços, energia, parques, vias e barcos agora possuem geometrias diferentes, além das famílias matemáticas de moradia e educação. Menu e mapa consomem a mesma descrição geométrica.

O campo opcional `design` (0–4) é salvo apenas nas novas construções que usam outra forma. A ausência equivale ao modelo inicial; o carregamento não preenche esse campo nas construções antigas. Não há migração de tabelas nem reescrita direta das cidades de produção nesta atualização. Os testes com cidades sintéticas legadas verificam igualdade de todo o estado carregado e conservação de identificadores, posições, moradores, dinheiro e progresso. A exportação integral dos dados de produção foi recusada pela revisão automática; a publicação prosseguiu sem essa exportação. Nenhum dado individual foi copiado para os artefatos desta revisão.

Pessoas nos passeios são ordenadas pela posição dos pés, separando pisos de fachadas. Crianças menores permanecem no parquinho, que acompanha a orientação do prédio. Salas novas não ocupam a área de brincar. Universidades e Hochschulen mostram estudantes adultos nos pátios; bibliotecas mostram visitantes. Ônibus e bondes têm espaçamento inicial por distância percorrida, faixas separadas e filas com intervalo seguro.

Cidades novas começam com um quarteirão de 64 campos de rua e oito prolongamentos nas esquinas, sinalizados enquanto não forem estendidos. Cidades existentes mantêm o traçado anterior.

O máximo de pessoas em prisão é `floor(população × 0,02)`. O índice educativo de segurança considera cobertura efetiva de polícia (55%), bombeiros (15%) e educação (30%), com pessoal e conexão. Melhores serviços reduzem gradualmente a pressão de segurança e a quantidade dentro do limite. Esses pesos e o teto de 2% são regras próprias do jogo. A inspiração é a lógica de cobertura local e efeitos da educação dos [manuais oficiais de SimCity](https://eaassets-a.akamaihd.net/eahelp/manuals/simcity-manuals_PC.pdf), sem reproduzir suas fórmulas.

Bibliotecas exibem estoque inicial de 5.000 livros, ampliado proporcionalmente ao edifício, e atendimento de até 1.000 visitas por dia de jogo. A demanda educativa agregada corresponde a 20% dos moradores por dia. Ruas, distância, energia e pessoal determinam o atendimento; o sistema pede outra biblioteca quando a rede lota e indica problemas de operação quando as instalações disponíveis não funcionam. Ampliar o acervo não remove o teto diário de visitantes.

Verificação: **177 testes passaram**, incluindo inicialização isolada, 375 modelos distintos por coordenadas (sem depender de cores), seleção no menu, persistência de formas, preservação de dados legados, ônibus, pátios, estudantes, limite de detenção e bibliotecas. As imagens em `evidence/varianten/` são pranchas renderizadas com a geometria real, não capturas de navegador. A simulação econômica de vinte minutos continua concluindo as missões iniciais em cerca de quatorze minutos. Teste visual no navegador/iPad físico permanece pendente porque a ferramenta não está disponível nesta sessão.


## Troca de modelo em construções existentes

A ferramenta **Ansehen** abre a janela de qualquer construção, com a seção **Aussehen ändern** e cinco desenhos no nível de capacidade atual. A escolha é imediata, gratuita e salva pelo fluxo normal de nuvem. A troca altera somente o campo opcional `design`, conservando o identificador, terreno, moradores, capacidade, qualidade, dinheiro, pontos, contadores, danos e tempo restante de reformas. Funciona em cidades existentes e novas, sem migração ou alteração direta do banco. **Zurück** também restaura o modelo anterior sem perder moradores ou progresso posterior. Testes cobrem os 75 tipos, salvamento e reabertura, reformas e ruínas, opções inválidas e retorno ao desenho original. Total: 182 testes passaram. Verificação visual em navegador/iPad permanece pendente.


## Mapa prioritário e desempenho

O menu de construções agora usa duas faixas compactas com rolagem horizontal: categorias e itens/subcategorias. Os cinco modelos abrem somente pelo botão **Bauformen · 5**, em um painel temporário. A barra lateral deixou de cobrir o mapa; a tarefa fica recolhida e os controles de câmera, minimapa e terreno abrem em **Ansicht**. **Mehr Karte** continua ocultando os controles de construção.

Construções estacionárias passam a usar imagens transparentes preparadas com a mesma geometria do jogo, em resolução de 1,5×. Construções idênticas compartilham a imagem; tipo/modelo, orientação, dimensão, estágio de colheita e ângulo da câmera fazem parte da chave, para impedir desenhos desatualizados. Pisos permanecem na camada de chão, pessoas e veículos continuam animados e ordenados por profundidade, e a falta de energia continua reduzindo a iluminação. Imagens que deixam de ser usadas são liberadas após o redesenho; o cache tem teto de oito milhões de pixels e usa o desenho vetorial original se atingir o limite. As miniaturas do menu são imagens SVG, evitando milhares de elementos individuais no documento. A troca de modelo, ampliações, ruínas e giro atualizam o desenho. Animações fora da área visível deixam de gerar comandos gráficos, sem congelar o avanço dos veículos. A busca de terrenos sugeridos é reutilizada durante o movimento do ponteiro, em vez de refeita a cada movimento.

Esta revisão não altera o formato dos jogos salvos nem escreve diretamente no banco. O comparativo nativo Canvas em `evidence/render-cache-performance.json` mede apenas o desenho estático, sem representar FPS no navegador ou no iPad. As quatro arquiteturas comparadas levam aproximadamente 14–36 vezes menos tempo para repintar a imagem preparada. A prancha `evidence/render-cache-comparison.png` compara o mesmo desenho antes e depois. A conferência em navegador/iPad continua pendente por indisponibilidade da ferramenta nesta sessão.

Verificação desta revisão: **188 testes passaram**, incluindo reutilização e limites do cache, atualização da aparência, rotação, pisos, falta de energia e os testes anteriores de cidades salvas.

## Cidades grandes — 32 mil habitantes

O aviso de falta de conexão elétrica calculava a rede inteira dentro do filtro de cada construção. A rede agora é calculada uma única vez para localizar todos os prédios. Estatísticas, distribuição de serviços, água e transporte compartilham resultados apenas durante uma atualização síncrona de leitura; o escopo é descartado antes da próxima atualização, inclusive após erros. Não existe cache persistente que possa atrasar mudanças de moradores, capacidade ou energia.

O sentido das entradas consulta os quadrados da borda no índice de ocupação, em vez de percorrer todas as ruas para cada casa. Ônibus de uma mesma linha compartilham o trajeto preparado, com relógios individuais. Um índice temporário permite localizar veículos no trajeto por busca binária, conservando paradas, retorno, direção e distância. Os índices são substituídos no redesenho quando a cidade muda.

Ruas, pisos e terreno usam uma imagem limitada à área visível com margem de 96 pixels. Ela é reaproveitada em pequenos deslocamentos e substituída em construções, giros, zoom ou deslocamentos maiores; a imagem anterior é liberada. O tamanho depende da tela, não dos 128×128 campos da cidade. Construções, postes e rótulos fora da visão deixam de ser desenhados e reaparecem ao mover o mapa. A hierarquia entre chão, fachadas e pessoas permanece a mesma.

Verificação: **195 testes passaram**. Uma cidade inteiramente sintética de 32.000 habitantes, 800 casas e 5.781 itens produziu os mesmos resultados antes e depois, sem alteração de dados. Na máquina desta sessão, o conjunto de leituras comparado caiu de 4.513 ms para 88 ms; a orientação de casas, de 180 ms para 1,5 ms; 10.000 posições de transporte, de 61 ms para 0,8 ms. Esses valores medem processamento, não FPS no navegador ou no iPad. Os relatórios estão em `evidence/large-city-performance.json` e `evidence/floor-cache-verification.json`. O chão foi comparado com o processador Canvas real do Phaser em três situações de deslocamento/zoom; a diferença média ficou abaixo de 0,01 em canais de 0–255. A conferência física no aparelho do usuário permanece pendente. Nenhuma cidade privada foi lida ou exportada; não há migração nem escrita direta no banco nesta correção.


## Circulação de ônibus e cruzamentos

A frota visual deixou de reproduzir todos os veículos calculados para a capacidade de passageiros em uma única rua. Cada rede mostra até oito ônibus representativos, com um limite adicional pelo comprimento único do trajeto (inclusive evitando contar duas vezes o mesmo trecho de ida e volta). A capacidade, os passageiros transportados, os edifícios e os jogos salvos permanecem iguais. As partidas mantêm espaçamento ao longo do percurso.

O semáforo agora retém veículos antes da entrada do cruzamento. Quem já entrou pode liberá-lo mesmo após a mudança do sinal e tem prioridade sobre a fila que ainda está esperando para entrar; continua respeitando o veículo à frente na mesma faixa. A espera por carros deixa de depender de relógios de trajetos diferentes. Pedestres seguindo paralelamente pela calçada não freiam os ônibus; travessias em frente ao veículo continuam sendo respeitadas.

Verificação: **200 testes passaram**. A simulação de três minutos com oito ônibus em duas linhas que se cruzam confirma progresso de todos os veículos e ausência do bloqueio permanente observado antes da correção. A cobertura inclui semáforos, prioridade de saída, fila na mesma faixa, pedestres e uma cidade sintética de 32 mil habitantes com capacidade e dados preservados. O relatório está em `evidence/transit-flow-verification.json`. A conferência visual em navegador/iPad físico continua pendente; nenhuma cidade privada foi lida ou alterada diretamente nesta atualização.


## Linhas pelos bairros, carros locais e controles de vista

Os ônibus agora são distribuídos em linhas locais por grupos de duas a quatro paradas. Cada parada é associada ao terminal servido mais próximo pela distância real da rede; as linhas agrupam paradas próximas e usam caminhos conectados, em vez de todos os ônibus visitarem todas as paradas na ordem em que foram construídas. Terminais diferentes participam do atendimento, paradas isoladas ficam fora e todas as paradas conectadas são cobertas. Trechos comuns permanecem quando o traçado da cidade exige uma ligação compartilhada. A frota visual é distribuída entre as linhas e mantém o espaçamento; as capacidades de passageiros são preservadas.

O Straßenbahn usa linhas locais pelos seus trilhos e para nas estações. Seu trajeto começa e termina na via, sem o desvio pelo interior do terminal usado por ônibus. Ele pode operar com moradias em outra parte da cidade, sem exigir casas diretamente encostadas nos trilhos. Trilhos sobre ruas são suportados. Energia, depósito e pelo menos duas paradas conectadas continuam necessários. As janelas das paradas e terminais mostram os identificadores das linhas B/T que os atendem.

O tráfego de automóveis mantém uma quantidade básica de viagens locais mesmo quando o transporte coletivo cobre todos os deslocamentos calculados; antes podia sobrar um único carro na cidade inteira. Os trajetos começam próximos às áreas habitadas, em vez de ruas arbitrárias de uma rede extensa. Isso não altera população, impostos, capacidade ou progresso.

**Ansicht** foi colocado depois de **Handel** na faixa inferior. Um painel independente abre para cima, fora do recorte da faixa de rolagem, com minimapa, centro da cidade, giro contínuo e terreno. Clicar no mapa ou pressionar Escape fecha o painel. O botão de vista tem controle próprio, separado das categorias de construção. Giro para esquerda/direita e **✋ Karte** permanecem visíveis diretamente no mapa, inclusive no modo **Mehr Karte**; Karte ativa o arraste imediato por mouse ou dedo. O zoom com dois dedos continua disponível.

Verificação: **209 testes passaram**, incluindo abertura/fechamento do painel, arraste, bairros a leste/oeste atendidos por linhas distintas, uso de vários terminais, pontos isolados, bondes sobre trilhos e ruas, carros com transporte coletivo completo e preservação de dados. Na cidade sintética de 32 mil habitantes e 5.781 itens, o planejamento produziu oito trajetos diferentes, usando três terminais para atender vinte paradas, sem alterar a capacidade de 3.000 passageiros. O relatório `evidence/neighborhood-transport-verification.json` mede apenas o planejamento em dados sintéticos; não é uma medição de FPS. A conferência em navegador/iPad físico permanece pendente; nenhum jogo privado foi lido, exportado ou alterado diretamente.


## Pausa diária da cidade

O jogo original aplica uma pausa diária a partir das 19h no fuso **Europe/Berlin**, respeitando as mudanças de horário de verão. A janela de retorno é determinada apenas no servidor e não aparece nas mensagens aos jogadores. O aviso alemão informa somente que o jogo está pausado por hoje e que o progresso permanece salvo; não há botão para continuar durante essa pausa.

O servidor bloqueia abertura e criação de cidades no período fechado. Abas com a versão atual recebem um prazo de fechamento baseado no relógio do servidor, acompanham-no por tempo decorrido e pausam mesmo sem uma nova resposta de rede. Ao voltar à aba, a política é conferida novamente. O último salvamento autenticado continua permitido durante a pausa para conservar o trabalho realizado antes do fechamento. A retomada da janela diária não apaga pausas manuais, encerramentos da professora ou limites de aula. A administração permanece acessível. Os controles da raposa e o campo de pausa manual compartilhado com outros projetos não são alterados.

Não há migração nem alteração direta de cidades salvas. Os testes cobrem limites exatos, inverno/verão, as duas transições de horário de verão, abas abertas, bloqueio no servidor, último salvamento, preservação da cidade, acesso administrativo e independência da pausa manual. A conferência em navegador/iPad físico permanece pendente.

## Infraestrutura obrigatória: energia

A água deixou de ser requisito para o jogo original, tanto em cidades novas quanto nas já salvas. O guia segue de geração e conexão elétrica diretamente para casas, fazenda e trabalho. Falta de água não impede a entrada de moradores, não limita a qualidade das casas e não reduz a satisfação. A lista de necessidades, as sugestões e os detalhes residenciais não solicitam abastecimento de água.

Energia e ligação à rua continuam sendo necessárias; alimentação, emprego e serviços mantêm suas regras anteriores. Reservatórios, torres e tubulações existentes permanecem no mapa e no salvamento, com os mesmos modelos e melhorias, como construções opcionais. Rios, ilhas, pontes, portos e barcos continuam usando a água do terreno normalmente. Os campos legados de abastecimento continuam aceitos no formato salvo, sem migração nem alteração direta do banco.

Verificação: **221 testes passaram**, incluindo crescimento com energia e sem água nas duas formas de cidade, satisfação sem penalidade hídrica, qualidade residencial, guia inicial e preservação de construções opcionais e progresso. A prévia no navegador foi conferida com uma cidade sintética mantida apenas em memória: após conectar a energia, a orientação exibida foi **3 · Die ersten Familien**. A imagem local está em `evidence/energia-sem-agua.jpg`. Nenhuma cidade real foi lida ou exportada nessa conferência.


## Construção livre, ideias opcionais e barcos de passageiros

Reservatórios, torres de água e tubulações saíram do catálogo. Os objetos antigos continuam nos mapas e nos salvamentos, com modelos, capacidades e progresso preservados; não consomem energia nem manutenção e não iniciam ampliações automáticas. Nenhuma migração ou alteração direta do banco foi necessária.

O início orienta somente geração elétrica e ligação à rua. Depois disso, não há bloqueios de construção por população, missão ou universidade. Custos, terreno, conexão elétrica e funcionamento dos serviços continuam sendo simulados. A operação ferroviária depende da rede e de estações conectadas, sem o antigo limite de mil habitantes.

“Nächste Schritte” é um botão discreto que abre ideias voluntárias. As ideias se renovam mesmo quando ignoradas; não abrem automaticamente painéis, não interrompem a partida com prêmios e não encerram uma atividade por tempo esgotado. A opção administrativa de tempo das ideias mostra apenas o tempo decorrido. O limite de aula, os controles da professora e a pausa diária permanecem.

Verkehr → Boote & Fähren oferece Kleines Personenboot (10 passageiros), Katamaran (100) e Personenfähre (400). Melhorias multiplicam essas capacidades. Os barcos precisam de água navegável e porto conectado; os modelos e melhorias de barcos já salvos permanecem válidos. O barco pequeno tem cinco desenhos próprios e escala visual menor.

Verificação: **226 testes passaram** e a compilação TypeScript e de produção foi concluída. Testes cobrem preservação exata dos objetos legados, liberdade após eletricidade, capacidades e rotas dos barcos, melhorias antigas e rotação das ideias sem modificar o salvamento. A conferência em navegador usou apenas uma cidade sintética em memória: catálogo sem água, ferramenta elétrica correta, ideias recolhidas e três opções de barcos com capacidades visíveis. Evidência local: `evidence/livre-barcos.jpg`. Nenhuma cidade privada foi lida ou exportada; iPad físico não foi testado.


## Viagens entre portos e traçado automático da Doppelstraße

Os barcos têm identidade individual no desenho: somente o barco que está numa rota deixa de aparecer estacionado. Barcos de passageiros navegam automaticamente entre dois portos operacionais ligados pelo mesmo corpo de água, param por quatro segundos nos cais e retornam. A animação mostra pequenos passageiros a bordo e movimento de embarque/desembarque junto ao cais. As saídas são espaçadas; barcos de um mesmo porto alternam destinos alcançáveis quando existem vários portos. Com apenas um porto, os barcos podem fazer um passeio visível, mas não geram passageiros transportados.

Portos precisam de energia e acesso à rua. A busca navega apenas por água dentro do mapa e não atravessa terrenos ou construções; pontes mantêm a passagem navegável. A busca é compartilhada entre barcos de um mesmo porto para evitar repetir o trabalho por embarcação. A oferta de barcos atende a demanda restante depois de ônibus, bondes e trens e contribui para o total de passageiros. Informações dos portos e barcos explicam se existe uma conexão e a necessidade do segundo porto. Não é uma simulação de moradores individuais: embarque e desembarque são representações visuais da capacidade de transporte, como nos ônibus.

A Doppelstraße determina seu eixo pelo traçado do dedo/mouse, independentemente do giro selecionado. É possível prolongar ambas as extremidades começando por qualquer pista; o traçado encaixa na origem da rua existente. Cliques sucessivos continuam o eixo da rua vizinha sem precisar girar manualmente. Desvios laterais de um quadrado durante o arraste são suavizados para evitar zigue-zagues menores que a largura da pista. Curvas deliberadas permanecem; casas e outros obstáculos continuam protegidos, com prévia e cobrança somente ao soltar.

Verificação: **235 testes passaram**, compilação TypeScript e produção concluídas. Os testes cobrem viagens com paradas nos dois portos, retorno, água desconectada, portos danificados, demanda e contagem acumulada, vários destinos, identidade dos barcos, quatro direções da rua dupla, ambos os extremos e pistas, continuação por clique e suavização de movimento. Na prévia de navegador, uma cidade sintética em memória mostrou barcos em posições diferentes entre dois portos; duas operações de arraste construíram os dois eixos com curva automática, sem girar a ferramenta. Evidência local: `evidence/barcos-rua-dupla.jpg`. As cidades salvas não foram lidas, exportadas ou migradas e nenhum dado de progresso foi alterado diretamente. iPad físico não testado.


## Integração dos portos, Regiobus, pontes ferroviárias e animais — 10/12/2026

Cada porto mostra no mapa quantos passageiros ficaram sem atendimento e quantos são atendidos por rodada. Ao inspecionar, aparecem espera, atendidos, demanda estimada, capacidade por rodada e conexões ativas com Bus, Straßenbahn e Zug. São números da simulação de transporte por rodada de vinte segundos, não uma contagem instantânea de pessoas individuais no convés. A demanda é distribuída entre os portos considerando moradias e viagens de retorno. Conexões operacionais a até oito campos trazem mais demanda e reduzem as paradas/aumentam a velocidade das viagens. Uma viagem de ônibus até a balsa é um trecho distinto: ônibus completos não anulam mais a demanda de barcos. Barcos mantêm 10/100/400 lugares por viagem; o orçamento de capacidade de uma rodada é dividido entre as duas margens.

Além das linhas locais, ônibus ganham até duas ligações Regiobus por rede, ligando paradas afastadas em eixos diferentes. Uma parada próxima a porto ou estação pode entrar no trajeto como ponto de transferência. As rotas usam ruas existentes, terminais e paradas reais; não se altera a capacidade econômica do transporte nem são gravadas linhas artificiais sobre o salvamento. A representação visual de frota continua limitada e espaçada para evitar sobreposição.

O ganho bruto de Stadtenergie mantém os primeiros vinte minutos e recebe a primeira redução aos trinta minutos ativos acumulados. Aos trinta minutos: fator 0,98; quarenta: 0,98²; cinquenta: 0,98³, e assim por diante. Tempo pausado não conta e trocar a duração de uma aula não reinicia esse histórico. A redução se aplica aos ganhos futuros, sem retirar saldo acumulado nem multiplicar despesas. O painel da cidade discrimina a redução em relação aos componentes brutos.

Tramgleise continuam permitidos sobre todas as pontes rodoviárias, com travessia de água condicionada à existência do tabuleiro. Verkehr → Bahn oferece Eisenbahnbrücke, que constrói ponte e trilho em conjunto por 24 Stadtenergie por campo, com cobrança e colocação atômicas. Pontes ferroviárias novas usam uma marca opcional railOnly, deixando os automóveis fora da rede ferroviária. São guardadas como os tipos já existentes bridge + rail; pontes antigas permanecem sem alterações e podem receber trilhos. A validação aceita a marca apenas em pontes. O lastro não cobre mais o tabuleiro quando o trilho está sobre uma ponte.

A fazenda usa quatro silhuetas pixeladas distintas: galinha, vaca, cavalo e porco. O movimento alterna caminhada, descanso e pastar/ciscar; pernas só alternam ao caminhar e a direção acompanha o deslocamento e o giro do mapa. As posições permanecem no pátio da fazenda, seguindo a orientação da construção, com profundidade calculada por animal. Essa animação não altera produção, animais ou construções salvas.

Verificação: **240 testes passaram**, TypeScript e compilação de produção concluídos. Cobertura inclui limites de tempo e saldo preservado, demanda dos portos com ônibus ativos, conservação de demanda/atendimento/espera, partidas mais frequentes, trem cruzando ponte sem automóveis, tram sobre ponte rodoviária, colocação atômica e salvamento compatível, linhas locais e regionais e movimento animal limitado/contínuo com repouso. A cidade sintética mantida em memória foi inspecionada no navegador: painel Hafen com contadores e conexão Bus, três barcos navegando, vários ônibus, animais pixelados e seleção Eisenbahnbrücke com custo completo. Evidências locais: evidence/porto-passageiros.jpg e evidence/mobilidade-animais-portos.jpg. Nenhum jogo privado foi lido, exportado ou migrado diretamente. iPad físico não testado.


## Consulta de veículos, linhas e bairros; gestão de cidades — 10/12/2026

Um toque em ônibus e barcos visíveis abre uma consulta pequena e não modal com linha, passageiros a bordo/capacidade, estado em movimento ou parada e lista de bairros, paradas ou portos. O trajeto é destacado em azul; paradas e portos recebem marcadores, e regiões atendidas são contornadas no mapa. A cidade continua rodando. O toque respeita arraste, zoom, modos de mover/demolir e a cobertura visual de construções em primeiro plano. Veículos escondidos atrás de fachadas não recebem cliques através delas.

Linienkarte mostra todas as linhas B/S com cores distintas e rótulos dos bairros atendidos. Selecionar uma linha enquadra seu trajeto; clicar em um bairro permite aproximar aquela região. Identificadores Viertel A1 até H8 correspondem a regiões fixas de 16×16 campos. O atendimento considera paradas/portos e moradias no alcance de oito campos, sem marcar bairros remotos apenas porque uma via passa por eles. Os nomes são referências visuais automáticas, sem criar ou alterar objetos no salvamento.

A ocupação por veículo é uma simulação de sua viagem atual: embarques dependem das moradias atendidas e da quantidade de veículos representados, desembarques acontecem nas paradas e a capacidade do modelo é respeitada. Ônibus começam vazios no terminal; barcos de carga e passeios com um porto não inventam passageiros. Essa leitura não é o total acumulado da cidade e não muda a contabilidade de transporte, capacidade, renda ou progresso. Rotas, áreas, seleção e ocupação são estado derivado em memória.

Na administração, cada cidade tem Umbenennen e Löschen. Renomear preserva o ID e os bytes exatos do jogo salvo, incluindo alterações recém-salvas por uma partida aberta. O nome é validado pelas mesmas regras do acesso ao jogo e não pode colidir com outra cidade. O novo nome passa a ser o nome de acesso; páginas antigas precisam ser recarregadas, e sua revisão antiga não pode sobrescrever o salvamento.

Excluir exige selecionar a cidade e digitar exatamente o nome completo. O aviso informa que a operação é definitiva. Apenas uma sessão administrativa autenticada pode executar a ação; a remoção da cidade e de suas sessões de jogador é atômica. As outras cidades e a sessão administrativa permanecem. A verificação usa ID e nome, protegendo contra uma seleção que tenha sido renomeada por outra pessoa, sem impedir a operação por causa de um salvamento automático recente. Cidades com dados ilegíveis continuam listáveis e gerenciáveis, sem substituir seus dados por uma cidade nova. Não há migração de banco.

Verificação: **250 testes passaram**, TypeScript e compilação de produção concluídos. Cobertura de cliques e zoom, ocupação por trecho, capacidades, distritos atendidos, proteção de sessão/origem, nomes duplicados/inválidos, renomeação com salvamento concorrente, preservação byte a byte, exclusão de sessões somente da cidade selecionada e dados ilegíveis. Prévia em navegador com conta e cidade sintéticas apenas em memória: ônibus com 15/50 e 6/50 passageiros, catamarã com 2/100 e 6/100, mapa destacado, lista B1/B2/B3/S1/S2/S3, mudança de nome preservando 55 construções/140 habitantes e confirmação de exclusão desabilitada até digitar o nome completo. A exclusão final foi conferida nos testes de API em memória; não foi executada pelo navegador. Evidências locais: evidence/linhas-passageiros-bairros.jpg e evidence/administracao-nome-exclusao.jpg. Nenhuma cidade real foi lida, renomeada ou excluída durante essa conferência. iPad físico não testado.
