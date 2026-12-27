// As doze primeiras posições são as aulas de montagem já salvas no navegador.
const assemblyCount=lessons.length
const courses=[]
function course(name,summary){
 courses.push({name,summary,ids:[]})
}
function workshop(title,materials,intro,steps,check,question,answer,b,c){
 const group=courses.at(-1)
 const id=lessons.length
 group.ids.push(id)
 lessons.push([title,0,false,'Estudar o passo a passo',intro,check,question,answer,b,c,{group,materials,steps}])
}

course('Como escolher o tecido','Compare tecidos, entenda o caimento e prepare a metragem.')
workshop('Tecido plano ou malha?',
'Uma camiseta de malha, uma camisa de tecido plano e uma régua.',
'Algodão é uma fibra. Tanto a camiseta quanto a camisa podem ser de algodão e se comportar de formas bem diferentes. Vamos investigar como os fios se unem e por que isso muda o ajuste da roupa.',
[
'Olhe de perto, contra a luz. Na tricoline da camisa, fios se cruzam como uma pequena grade. Na malha da camiseta, procure colunas de laçadas. Essas voltinhas podem se abrir quando você veste a peça.',
'Segure uma faixa de 10 cm na largura, longe da costura. Estique com suavidade e solte. Faça o mesmo no comprimento. Se 10 cm chegam a 12 cm, a amostra alongou 20% nessa direção. Veja se volta à medida inicial.',
'Consulte a indicação do molde. Uma camiseta justa pode depender desse alongamento para passar pela cabeça. Para uma primeira fronha, escolha um tecido plano estável, que se desloca pouco ao marcar e dobrar.'
],
'Confira a estrutura e a recuperação da amostra. Um tecido plano com elastano também pode esticar. Se o molde exige 30% de alongamento, uma faixa de 10 cm precisa chegar a 13 cm na direção indicada.',
'Um molde exige 30% de alongamento. Qual amostra de 10 cm atende à exigência e recupera a forma?',
'Chega a 13 cm e volta a 10 cm','Chega a 11 cm e volta a 10 cm','Chega a 13 cm e fica com 12 cm')
workshop('Caimento e transparência',
'Dois retalhos do mesmo tamanho, um copo e uma folha com letras escuras.',
'Imagine duas saias feitas com o mesmo molde. Uma abre como um sino e a outra acompanha as pernas. O caimento descreve como o tecido se dobra sob o próprio peso. Vamos prever a silhueta antes de comprar.',
[
'Centralize cada retalho sobre o fundo de um copo virado. Compare as pregas que se formam. Dobras largas que ficam afastadas do copo indicam mais estrutura. Dobras que descem rente ao copo sugerem fluidez.',
'Para um babado solto, experimente uma viscose fluida. Para uma bolsa que deve ficar em pé, teste uma sarja encorpada. Compare as amostras reais, pois espessura e acabamento variam mesmo entre tecidos com o mesmo nome.',
'Coloque a folha sob uma camada e observe sob luz natural. Repita com duas. Se as letras aparecem e a peça precisa de cobertura, teste um forro junto com o tecido sobre o copo. O conjunto pode mudar o movimento.'
],
'Segure a amostra na altura em que vai usar a peça e caminhe diante do espelho. Se o forro prender o movimento, experimente outro mais leve e confira de novo a transparência.',
'Como prever se o forro vai alterar o movimento de uma saia fluida?',
'Testar o caimento das duas camadas juntas','Comparar apenas a cor dos tecidos','Medir só a espessura do forro')
workshop('Metragem e encolhimento',
'Molde com margens, fita métrica, fita adesiva e uma amostra lavável.',
'A loja vende o comprimento do tecido, mas a largura útil determina quantas partes cabem lado a lado. Vamos simular a compra e descobrir quanto reservar para a primeira lavagem.',
[
'Marque na mesa a largura disponível entre as ourelas, as bordas acabadas do tecido. Se o plano de corte pede tecido dobrado, represente metade da largura e identifique a dobra.',
'Distribua todas as partes, inclusive cós e bolsos. Respeite o sentido do fio e as quantidades. Numa estampa com figuras em pé, mantenha os topos na mesma direção. Meça o comprimento ocupado.',
'Marque 20 cm na amostra, lave e seque conforme a etiqueta. Se restarem 19 cm, ela perdeu 5% nessa direção. Para obter 1,90 m depois da lavagem, divida 1,90 por 0,95. Você precisará de 2 m antes de lavar.'
],
'Meça também a largura após a lavagem. Se duas partes deixarem de caber lado a lado, refaça o encaixe antes da compra. Reserve tecido extra se precisar casar desenhos.',
'O encaixe ocupa 1,90 m e o tecido encolhe 5% no comprimento. Qual o mínimo antes de lavar?',
'2,00 m','1,90 m','1,80 m')

course('Linhas, fios e agulhas','Combine a linha, a agulha e o material antes de costurar.')
workshop('Linha comum ou de pesponto?',
'Um retalho dobrado, carretel de uso geral e uma calça jeans.',
'Olhe a lateral da calça. A costura de união segura as partes. Já o pesponto é uma fileira visível que pode destacar ou assentar a borda. Essa diferença orienta a escolha da linha.',
[
'Para unir duas camadas de tricoline, comece com linha de poliéster de uso geral. Desenrole um trecho e deite um único fio sobre o tecido à luz do dia. A massa de linha no carretel engana na comparação da cor.',
'Compare com o pesponto do jeans. Uma linha mais encorpada dá destaque, mas precisa passar livremente pelo olho da agulha. Confira no manual se a máquina aceita essa espessura e qual linha usar na bobina.',
'Costure duas amostras com as mesmas camadas da peça. Marque no retalho a combinação usada. Compare a aparência pelo direito e verifique se há laços ou pontos falhados no avesso.'
],
'Se a linha desfia perto da agulha, confira a passagem, a condição da agulha e o tamanho do olho antes de mexer na tensão. Uma linha grossa pode sofrer atrito em um olho pequeno.',
'Como escolher a cor de uma costura discreta?',
'Comparar um fio solto sobre a peça','Julgar apenas pelo carretel cheio','Usar sempre um tom contrastante')
workshop('Fio de overloque e linha de agulha',
'Uma camiseta pelo avesso, uma lupa e, se tiver, o esquema de passagem da overloque.',
'Veja a lateral da camiseta. Há fios que atravessam o pano e outros que abraçam a borda. Entender esse caminho ajuda a escolher o cone certo e a localizar um defeito.',
[
'Abra a margem com os dedos. Localize as fileiras que perfuram o tecido. São as linhas das agulhas. Depois acompanhe as laçadas que cobrem a borda. Elas são formadas pelos laçadores, também chamados de loopers.',
'Compare uma linha lisa e torcida com um fio texturizado, mais volumoso e macio quando relaxado. Em aplicações compatíveis, esse fio nos laçadores cobre a borda com suavidade. Para as agulhas, use a linha recomendada pelo fabricante.',
'Com a máquina desligada, identifique no diagrama o trajeto de cada cone. Siga a ordem do seu modelo. Se tiver a máquina, faça uma amostra com cores diferentes para reconhecer cada caminho depois de costurar.'
],
'As laçadas devem envolver a extremidade da malha. Se sobra uma corrente solta ao lado do pano, confira a passagem e a largura de corte indicada no manual antes de alterar várias tensões.',
'Onde costuma entrar o fio texturizado para cobrir a borda em uma overloque compatível?',
'Nos laçadores','Na bobina de uma reta','No eixo que prende a agulha')
workshop('Agulha para cada pano',
'Embalagens de agulhas, manual da máquina e retalhos de malha e tecido plano.',
'Uma ponta inadequada pode deixar furos ou falhas mesmo com a linha bem passada. Primeiro confira o sistema de agulha aceito pela máquina. Depois escolha a ponta e a espessura.',
[
'Leia a embalagem. Em 80/12, os números são duas escalas para o mesmo tamanho. Uma 90/14 é mais grossa. Comece com a menor espessura que conduz a linha e atravessa as camadas sem esforço.',
'Em tricoline média, experimente uma universal 80/12. Para uma malha de camiseta, teste uma jersey de ponta bola. Para uma malha muito elástica, experimente stretch. Em jeans grosso, procure uma agulha própria para denim.',
'Desligue a máquina da tomada. Instale a agulha até o batente, na orientação do manual, e aperte a fixação. Teste em duas camadas iguais às da peça. Observe a malha contra a luz após esticar levemente.'
],
'Se houver pontos saltados, confirme o encaixe e teste uma agulha nova adequada à estrutura. Furos permanentes pedem outra combinação de ponta e espessura.',
'Uma malha com muito elastano apresenta pontos saltados. Que agulha vale testar?',
'Stretch compatível com a máquina','Jeans grossa','Agulha de couro')
course('Máquinas de costura','Reconheça os pontos e aprenda a preparar e regular a máquina.')
workshop('Reta, doméstica, overloque e galoneira',
'Uma camisa, uma camiseta e uma calça pelo avesso.',
'Vamos identificar cada máquina pelo trabalho que ela faz. Observe uma costura de união, a borda interna e a barra. Uma mesma roupa pode passar por várias máquinas.',
[
'A doméstica multiponto costuma oferecer reta, zigue-zague e casas de botão. É versátil para consertos variados. A reta industrial de ponto fixo é especializada em fileiras retas repetidas, como a montagem de camisas.',
'Na lateral da camiseta, procure laçadas envolvendo a borda. A overloque pode aparar a sobra com facas e cobrir o corte na mesma passagem. Uma configuração apropriada também permite unir malhas.',
'Na bainha, procure duas ou três linhas paralelas pelo direito e uma trama cobrindo a dobra pelo avesso. É um uso típico da galoneira. Uma agulha dupla na doméstica compatível produz aparência parecida na frente, com outro desenho atrás.'
],
'Vire as peças antes de decidir. A aparência pelo direito pode enganar. Se você costuma pregar zíperes, fazer casas e remendar, confira esses recursos na doméstica. Se precisa aparar e envolver bordas, procure a função da overloque.',
'Qual máquina pode aparar e envolver a borda em uma passagem?',
'Overloque com faca ativa','Reta industrial de ponto fixo','Galoneira comum')
workshop('Preparar a máquina doméstica',
'Manual do modelo, bobina compatível, linha e dois retalhos de algodão plano.',
'A doméstica de ponto fixo entrelaça a linha de cima com a da bobina. Vamos conferir os dois trajetos antes de pisar no pedal.',
[
'Com a máquina desligada, levante o calcador para abrir os discos de tensão. Leve a agulha à posição alta seguindo o manual. Passe a linha pelos guias e pelo tira-fio, a alavanca que sobe e desce a cada ponto.',
'Enfie a agulha no sentido indicado. Coloque a bobina cheia por igual, conferindo o sentido de desenrolamento e a passagem pela fenda. Alguns modelos exigem trazer a linha de baixo para cima. Veja o desenho da sua máquina.',
'Selecione a reta com o calcador apropriado. Posicione o retalho dobrado, abaixe o calcador e deixe as pontas para trás conforme o manual. Ligue e faça dez centímetros em baixa velocidade, guiando pelas laterais.'
],
'Se a linha fizer um ninho embaixo, pare. Levante o calcador e refaça primeiro o caminho superior, incluindo o tira-fio. A linha que aparece embolada por baixo pode ter vindo de cima.',
'Por que levantar o calcador ao passar a linha superior?',
'Para a linha entrar entre os discos de tensão','Para encher a bobina','Para aumentar o comprimento do ponto')
workshop('Regular o ponto no retalho',
'Duas camadas da peça, linhas de cores diferentes da mesma espessura e lápis.',
'Faça uma pequena ficha de regulagem. Quando mudamos comprimento, tensão e agulha ao mesmo tempo, fica difícil descobrir qual ajuste resolveu o problema.',
[
'Use uma cor na agulha e outra na bobina. Comece com a tensão indicada no manual e ponto reto de cerca de 2,5 mm em algodão médio. Anote os valores ao lado da primeira fileira.',
'Observe os dois lados. O encontro das linhas deve ficar entre as camadas. Se a linha superior forma laçadas embaixo, refaça a passagem. Se a inferior sobe para o direito, confira a bobina e se a tensão superior está alta.',
'Mantenha a passagem correta e altere apenas um ajuste por vez, em pequenos passos. Faça outra fileira. Para comparar o comprimento, costure também com 3 mm e conte os pontos em 3 cm.'
],
'Com 3 mm você espera aproximadamente dez pontos em 3 cm. Escolha a amostra que fica plana e firme. Anote tecido, agulha, linha e regulagem para repetir depois.',
'Após mudar três regulagens, como descobrir qual corrige o defeito?',
'Voltar à referência e testar uma por vez','Levar a tensão ao máximo','Puxar o pano para alongar o ponto')

course('Pequenos consertos','Pregue um botão, feche uma costura e reforce um rasgo.')
workshop('Pregar um botão de quatro furos',
'Camisa, botão do mesmo tamanho, agulha de mão, linha, palito e tesoura.',
'Se o botão ficar colado à camisa, a camada da casa vai repuxar. Vamos criar uma pequena haste de linha sob o botão para acomodar essa espessura.',
[
'Feche os botões vizinhos e alinhe as duas frentes. Marque pelo centro da casa horizontalmente alinhada com o botão perdido, conferindo o espaçamento. Abra a camisa e prenda a linha pelo avesso apenas na frente que recebe o botão.',
'Suba por um furo e desça pelo vizinho, passando sobre um palito apoiado no botão. Repita três ou quatro vezes por par, seguindo o desenho dos outros botões. O palito reserva espaço para a haste.',
'Retire o palito. Saia com a agulha entre o pano e o botão. Enrole a linha algumas vezes ao redor dos fios que sustentam o botão. Volte ao avesso, faça dois pequenos pontos de arremate e corte a sobra.'
],
'Abotoe a camisa sobre a mesa. As duas frentes devem ficar alinhadas. Se formar uma estrela de rugas ao redor do botão, confira a altura da haste e a posição da marca.',
'Para que serve o palito durante a costura do botão?',
'Reservar folga para a espessura da casa','Aumentar o diâmetro do botão','Alargar os furos')
workshop('Fechar uma costura aberta',
'Peça de tecido plano, agulha de mão, linha da cor da peça e prendedores.',
'Vire a roupa pelo avesso e abra a área com cuidado. Se apenas a linha partiu e as duas margens estão inteiras, podemos reconstruir a costura com ponto atrás. Se o pano se desfez, ele precisa de reforço.',
[
'Alinhe os lados direitos e prenda as margens. Procure os furinhos da costura antiga. Comece cerca de 1 cm antes da abertura, em um trecho firme, para unir a costura nova à antiga.',
'Traga a agulha à superfície. Volte cerca de 2 mm, entre no tecido e saia 2 mm à frente do ponto de partida. Agora volte ao fim do último ponto e saia novamente à frente. A fileira fica contínua.',
'Siga as marcas até ultrapassar a abertura em cerca de 1 cm. Arremate com pequenos pontos no mesmo lugar. Abra as margens como estavam originalmente e vire a peça para o direito.'
],
'Puxe de leve os dois lados da união. Se aparecer um vão nas pontas, prolongue a sobreposição. Se houver um vinco no conserto, confira se seguiu a linha original sem apertar demais.',
'Por que começar um pouco antes da parte aberta?',
'Para ancorar o reparo na costura firme','Para diminuir a largura da roupa','Para criar uma prega')
workshop('Reforçar um rasgo com remendo',
'Calça de tecido plano, retalho de peso semelhante, linha e agulha.',
'Em um joelho gasto, o tecido ao redor do buraco também pode estar fraco. Um remendo interno distribui o esforço por uma área maior e ajuda a manter a forma da perna.',
[
'Olhe a área contra a luz para localizar o limite do desgaste. Corte um retalho que avance cerca de 2 cm sobre pano firme em todos os lados. Arredonde os cantos e dê acabamento às bordas se desfiarem.',
'Coloque o reforço pelo avesso seguindo a direção dos fios da calça. Aproxime as bordas do rasgo sem sobrepor nem franzir. Alinhave do centro para fora com pontos compridos temporários, isolando a outra face da perna.',
'Prenda o contorno com pontos pequenos. Atravesse a área gasta com fileiras próximas de pontos unindo o tecido ao reforço. Varie o fim das fileiras para suavizar a transição. Retire o alinhavo.'
],
'Dobre o joelho ao provar. Se a área ficou rígida, experimente um retalho mais leve ou fileiras menos apertadas. Para malha, o reforço também precisa acompanhar a elasticidade.',
'Até onde deve chegar o reforço de um joelho gasto?',
'Até o tecido firme ao redor do desgaste','Apenas até o limite do buraco','Somente até a borda desfiada')
course('Bainhas e barras','Marque o comprimento e escolha o acabamento para cada peça.')
workshop('Bainha dupla em calça reta',
'Calça de tecido plano, sapato de uso, giz, régua, linha e ferro adequado à etiqueta.',
'Vamos ajustar uma perna reta com duas dobras. A primeira esconde a borda que desfia. A segunda define a altura da bainha. Marque o comprimento final antes de decidir onde cortar.',
[
'Prove com o sapato que vai usar. Dobre para dentro e marque a altura final nas duas pernas. Tire a calça, desfaça a barra antiga se necessário e confira a marca em toda a volta. Alinhave e prove de novo.',
'Para uma primeira dobra de 1 cm e uma segunda de 2 cm, reserve 3 cm abaixo da marca final. Se a calça precisa encurtar 5 cm a partir da borda crua, retire só 2 cm. Se faltar tecido, escolha uma dobra menor.',
'Vire 1 cm para o avesso e assente. Vire mais 2 cm, confira com a régua e alinhave. Costure junto à dobra interna, a cerca de 2 mm dela. Gire a perna aberta para não prender as duas faces.'
],
'Confira pelo direito se a fileira acompanha a barra e pelo avesso se pegou a dobra inteira. A distância entre a marca do comprimento final e o corte é a soma das duas dobras.',
'Para dobras de 1 cm e 2 cm, quanto deve sobrar abaixo do comprimento final?',
'3 cm','2 cm','1 cm')
workshop('Bainha invisível à mão',
'Retalho de alfaiataria, linha fina da mesma cor, agulha de mão e régua.',
'Uma bainha discreta depende de quanto pano a agulha pega pelo direito. Faça uma pequena amostra e olhe a frente a cada três pontos para acertar a profundidade.',
[
'Faça o acabamento da borda crua, dobre a margem para o avesso e alinhave. Prenda a linha dentro da dobra para esconder o nó. Trabalhe com a borda interna da bainha voltada para você.',
'Logo acima da borda, pegue apenas um ou dois fios da superfície do avesso da peça. Em seguida, avance cerca de meio centímetro por dentro da dobra da bainha e saia perto da borda.',
'Repita alternando uma pequena mordida no corpo da peça e um trecho escondido na dobra. Deixe a linha repousar sem apertar. Arremate dentro da margem e retire o alinhavo.'
],
'Passe a mão pelo direito sob luz lateral. Pontinhos grandes indicam que você pegou muitos fios. Se aparecem pequenas covas, solte a tensão e refaça esse trecho.',
'Que ajuste ajuda quando aparecem pequenas covas na frente da bainha?',
'Deixar a linha menos apertada','Puxar cada ponto com mais força','Aumentar a espessura da linha')
workshop('Barra de camiseta sem ondular',
'Retalho da mesma malha, agulha apropriada, linha e máquina doméstica.',
'A abertura da camiseta precisa ceder ao vestir. Uma costura rígida pode estourar mesmo que pareça perfeita sobre a mesa. Vamos comparar o acabamento em repouso e em movimento.',
[
'Marque uma dobra simples de 2 cm no avesso da amostra. Apoie todo o pano na mesa. Se a peça ficar pendurada, o próprio peso pode alongar a malha enquanto você costura.',
'Teste um zigue-zague estreito ou um ponto elástico recomendado no manual. Guie a dobra sem esticar. Se usar agulha dupla, confirme a compatibilidade, a largura permitida e a configuração de ponto indicada pelo fabricante.',
'Deixe a amostra descansar e estique na direção da largura como faria ao vestir. Se ondular, repita sem tração e teste menor pressão do calcador, se houver regulagem. Se os pontos romperem, teste um ponto com mais elasticidade.'
],
'Costure a peça depois que a amostra voltar à forma sem ondular nem romper. Na galoneira, o transporte diferencial pode ajudar a compensar o alongamento. Teste a regulagem em retalho.',
'Como verificar se a barra vai resistir ao vestir?',
'Esticar a amostra na direção de uso e soltar','Olhar somente a cor da linha','Puxar a malha durante a costura')
courses.push({name:'Corte e montagem',summary:'Pratique na máquina e na tesoura, da costura reta ao vestido de festa.',ids:Array.from({length:assemblyCount},(_,i)=>i)})

const practiceNotes=[
 'Dobre um retalho de tricoline em duas camadas. Marque uma linha a 1 cm da borda e costure sobre ela. Depois repita sem riscar, alinhando a borda à marca de 1 cm da chapa da máquina. Meça em três lugares. Se a margem variar, reduza a velocidade e olhe um pouco mais à frente.',
 'Desenhe um arco largo com um prato no retalho. Faça primeiro a parte reta e reduza o ritmo antes de entrar no arco. Para mudar a direção, pare com a agulha no tecido, levante o calcador, gire um pouco e abaixe o calcador. Se a curva parecer uma sequência de cantos, faça giros menores.',
 'Encontre a ourela, a borda acabada que acompanha o comprimento do tecido. Prenda uma ponta da seta de fio do molde e meça até a ourela. Gire o molde até a outra ponta ficar à mesma distância. Prenda o restante sem esticar. Uma tira cortada fora do fio pode torcer depois de lavada.',
 'Estenda o pano sem deixar o peso cair da mesa. Localize cintura e barra no molde. Antes de riscar a lateral, confira se o centímetro de margem está incluído. Corte sem erguer o tecido e compare os dois lados sobre a mesa. Se uma lateral cedeu, confira o molde antes de aparar.',
 'Marque cintura, quadril e barra nas duas partes. Junte direito com direito e prenda primeiro essas referências. Alinhave e prove antes da costura definitiva. Costure as laterais no mesmo sentido e assente as margens com o ferro adequado ao tecido. A lateral deve cair sem girar para a frente.',
 'Pendure a saia para que os trechos em viés se acomodem antes de marcar a altura. Confira a distância ao chão em vários pontos. Treine uma dobra estreita em um retalho curvo. Se houver excesso na borda interna, distribua-o antes de pespontar. Uma dobra larga aumenta a diferença entre as duas circunferências.',
 'Identifique a cava da frente e a das costas antes de retirar o molde. Transfira os piques com giz, mantendo cada marca dentro da margem. Gire a tesoura aos poucos na região mais fechada. Ao terminar, sobreponha o molde ao tecido sem esticá-lo e confira as curvas e as referências.',
 'Marque o topo da manga, a frente e as costas. Faça duas fileiras de alinhavo na margem da cabeça da manga. Prenda o topo ao ombro e combine os piques. Puxe delicadamente os fios do alinhavo para distribuir a folga. Vire para o direito antes de costurar e desfaça qualquer prega localizada.',
 'Experimente numa sobra a diferença entre uma tira reta e outra cortada a 45 graus. Molde a tira em viés sobre a curva sem puxar a peça. Prenda uma borda, costure e envolva a margem com a outra. Alinhave antes de pespontar. Se o decote ficar ondulado, confira se foi esticado durante a aplicação.',
 'Separe o painel central e o lateral. Identifique o busto e a cintura em ambos. A diferença entre as curvas cria volume quando as peças são unidas. Transfira os piques antes de cortar. Para conferir o encaixe, coloque a fita métrica de pé sobre a linha de costura e compare cada intervalo entre marcas.',
 'Prenda primeiro os piques e depois os pontos médios entre eles. Trabalhe em trechos curtos, conferindo a camada de baixo. Alinhave e apoie a união sobre uma toalha enrolada para ver o volume do busto. Se houver uma prega, desfaça apenas a região entre os dois piques vizinhos e redistribua.',
 'Una o revel ao decote com os direitos juntos. Vire as margens para o revel e afaste a parte externa da roupa. Costure sobre o revel bem perto da união, prendendo as margens por baixo. Vire para dentro e assente. Pelo direito, confira se a borda interna e a nova fileira de pontos ficaram escondidas.'
]
