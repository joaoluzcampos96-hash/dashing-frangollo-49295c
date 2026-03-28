export interface Book {
  id: string;
  title: string;
  category: 
    | 'História do Brasil' 
    | 'História Mundial' 
    | 'História Militar'
    | 'Geopolítica'
    | 'Religião'
    | 'Psicologia'
    | 'Filosofia'
    | 'Ciência Militar'
    | 'Literatura Americana'
    | 'Literatura Portuguesa'
    | 'Literatura Inglesa'
    | 'Literatura Brasileira'
    | 'Biografia';
  summary: string;
  coverUrl: string;
}

export const books: Book[] = [
  // História do Brasil
  {
    id: 'hb-1',
    title: 'A força expedicionária brasileira e a segunda guerra mundial',
    category: 'História do Brasil',
    summary: 'Esta obra oferece uma análise profunda e detalhada da participação da Força Expedicionária Brasileira (FEB) na Campanha da Itália durante a Segunda Guerra Mundial. O livro explora minuciosamente desde a complexa mobilização e o treinamento das tropas em solo brasileiro até os intensos e decisivos combates em território europeu. São detalhadas as estratégias e o heroísmo demonstrado em batalhas icônicas como Monte Castello, Castelnuovo e Montese, onde os "Pracinhas" enfrentaram não apenas o inimigo, mas também condições climáticas extremas e desafios logísticos severos. A narrativa destaca o legado diplomático e militar dessa missão, que consolidou a inserção do Brasil no cenário internacional pós-guerra e forjou uma nova identidade para o Exército Brasileiro, sendo uma leitura essencial para compreender o papel do país no maior conflito da humanidade.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-m2b5-D1L._SY445_SX342_.jpg'
  },
  {
    id: 'hb-2',
    title: 'O império da boa sociedade',
    category: 'História do Brasil',
    summary: 'Esta obra mergulha nas complexas dinâmicas sociais, políticas e culturais do Brasil durante o Segundo Reinado, sob o governo de D. Pedro II. O autor analisa com maestria como a elite carioca e as famílias influentes das províncias construíram uma "boa sociedade" que servia de base sólida para a sustentação e legitimação do regime monárquico. O livro explora temas fascinantes como o rigoroso cerimonial da corte, a profunda influência da cultura europeia nos costumes locais, as intrincadas relações de poder tecidas nos salões aristocráticos e como essa estrutura social rígida moldou a identidade nacional brasileira. É um estudo indispensável para entender a estabilidade política do Império, as tensões entre tradição e modernidade, e as raízes da desigualdade social que persistiram mesmo após a proclamação da República.',
    coverUrl: 'https://m.media-amazon.com/images/I/51p6-z8-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hb-3',
    title: 'Pelotão de fronteira',
    category: 'História do Brasil',
    summary: 'Um estudo fascinante e realista sobre a vida e a missão estratégica dos militares brasileiros destacados para os Pelotões de Fronteira em regiões remotas e inóspitas, com foco especial na vasta Amazônia. O livro descreve com detalhes a rotina de isolamento extremo, os desafios constantes de sobrevivência na selva fechada e a importância vital dessas unidades para a manutenção da soberania nacional em áreas de difícil acesso. Além do aspecto puramente militar de vigilância e defesa, a obra aborda o papel social fundamental desses pelotões na integração e assistência a comunidades indígenas e ribeirinhas. Atuando como a face visível do Estado brasileiro em locais onde a infraestrutura civil é quase inexistente, esses militares desempenham funções que vão desde a saúde básica até a educação, garantindo a presença nacional em cada quilômetro da fronteira.',
    coverUrl: 'https://m.media-amazon.com/images/I/41K-v-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hb-4',
    title: 'No exército do meu tempo',
    category: 'História do Brasil',
    summary: 'Nesta obra memorialista de grande valor histórico, um oficial veterano relata com honestidade sua trajetória pessoal e as profundas transformações vividas pelo Exército Brasileiro ao longo de meados do século XX. O autor oferece uma visão privilegiada e muitas vezes crítica dos bastidores da caserna, detalhando as mudanças na doutrina militar, o impacto direto de eventos políticos nacionais tumultuados na instituição e a rápida evolução tecnológica dos armamentos e equipamentos. O livro é um registro precioso sobre a cultura militar brasileira, a formação ética de lideranças e o cotidiano de quem dedicou a vida à carreira das armas em um período de transição entre o Brasil agrário e o urbano. É uma leitura que humaniza a farda e ajuda a compreender a evolução do pensamento militar brasileiro frente aos desafios da modernidade.',
    coverUrl: 'https://m.media-amazon.com/images/I/41-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hb-5',
    title: 'Capelães da feb',
    category: 'História do Brasil',
    summary: 'Este livro resgata a história heroica, espiritual e profundamente humana dos capelães militares que acompanharam a Força Expedicionária Brasileira (FEB) nos campos de batalha da Itália durante a Segunda Guerra Mundial. A narrativa detalha como padres e pastores atuaram diretamente na linha de frente, oferecendo não apenas conforto religioso através de missas e cultos, mas também suporte psicológico e moral indispensável aos soldados em meio ao horror e ao trauma dos combates. A obra aborda o ecumenismo prático vivido nas trincheiras, onde a fé superava divisões denominacionais, o auxílio incansável aos feridos nos hospitais de sangue e o acompanhamento dos moribundos em seus últimos momentos. É um tributo à coragem desses homens que, sem portar armas, enfrentaram os mesmos perigos mortais que as tropas combatentes para levar uma mensagem de paz e esperança ao front.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hb-6',
    title: 'Pequena história da descoberta do Brasil',
    category: 'História do Brasil',
    summary: 'Uma obra clássica e didática que revisita os eventos cruciais que levaram à chegada da esquadra de Pedro Álvares Cabral ao litoral brasileiro em abril de 1500. Com uma linguagem clara e rigorosamente baseada em documentos históricos fundamentais, como a famosa Carta de Pero Vaz de Caminha, o livro explora o contexto macro das Grandes Navegações portuguesas e as motivações econômicas, políticas e religiosas da expansão ultramarina lusitana. A narrativa detalha os primeiros e complexos contatos entre os navegadores europeus e os diversos povos indígenas que habitavam a costa, analisando o choque cultural e as primeiras impressões sobre a terra "descoberta". É uma síntese essencial para qualquer leitor que deseje compreender as raízes profundas da formação do Brasil, desmistificando lendas e focando na realidade histórica daquele encontro de mundos.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hb-7',
    title: 'Diário do exército',
    category: 'História do Brasil',
    summary: 'Uma compilação rica e diversificada de registros que documentam a longa evolução do Exército Brasileiro através de diferentes épocas e regimes. O livro reúne de forma organizada ordens do dia, relatos detalhados de campanhas militares, trechos de diários pessoais de oficiais e documentos administrativos que revelam a rotina operacional, as crônicas dificuldades logísticas e os momentos de glória da instituição. A obra oferece ao leitor uma visão documental e autêntica sobre como a força terrestre se organizou, se profissionalizou e atuou em momentos críticos da história nacional, desde o período colonial e as lutas pela independência até a consolidação da República contemporânea. É uma fonte primária valiosa para pesquisadores e entusiastas da história militar que buscam entender a alma e a estrutura da força armada brasileira.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hb-8',
    title: 'Médicos brasileiros na grande guerra',
    category: 'História do Brasil',
    summary: 'Este livro documenta com rigor histórico a importante e muitas vezes esquecida atuação da Missão Médica Brasileira enviada à França durante a Primeira Guerra Mundial. O autor detalha o pioneirismo e a dedicação dos médicos, enfermeiros e farmacêuticos brasileiros que operaram em hospitais de sangue europeus, enfrentando não apenas os ferimentos terríveis causados pelas novas tecnologias de guerra, mas também epidemias devastadoras como a gripe espanhola. A obra destaca o alto nível técnico demonstrado pela equipe brasileira, o reconhecimento internacional recebido pela missão e como essa experiência traumática, porém enriquecedora, contribuiu decisivamente para a modernização da medicina militar e das políticas de saúde pública no Brasil nas décadas seguintes. É um registro de bravura científica e humanitária em meio ao caos da Grande Guerra.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hb-9',
    title: 'Uma missão de paz na África',
    category: 'História do Brasil',
    summary: 'Um relato detalhado, técnico e emocionante sobre a participação de contingentes militares brasileiros em missões de manutenção da paz da Organização das Nações Unidas (ONU) no continente africano, com foco especial nas operações em Angola e Moçambique. O livro aborda com profundidade os imensos desafios logísticos de operar em territórios devastados por longas guerras civis, a complexidade das negociações diplomáticas em ambientes hostis e o impacto humanitário direto das ações brasileiras. A narrativa destaca a reconhecida capacidade de adaptação e a empatia do soldado brasileiro, características que se tornaram marcas registradas do país nessas missões. A obra analisa como esse "soft power" militar foi fundamental para a construção de uma imagem positiva e respeitada do Brasil no cenário internacional, consolidando sua vocação para a mediação de conflitos.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hb-10',
    title: 'Independência ou morte',
    category: 'História do Brasil',
    summary: 'Uma análise minuciosa e envolvente dos processos políticos, sociais e econômicos que culminaram no rompimento definitivo entre Brasil e Portugal em 1822. O livro explora as crescentes tensões na Corte do Rio de Janeiro, a influência das ideias liberais iluministas e o papel decisivo de figuras históricas como José Bonifácio de Andrada e Silva e a Imperatriz Leopoldina. A obra vai além do icônico Grito do Ipiranga, detalhando as articulações diplomáticas e as lutas militares necessárias para a consolidação da independência em diversas províncias que resistiam ao novo regime. O autor oferece uma visão ampla e crítica de como nasceu a nação brasileira soberana, analisando os desafios de manter a unidade territorial e construir as bases de um novo Império em um continente marcado por fragmentações e repúblicas instáveis.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // História Mundial
  {
    id: 'hm-1',
    title: 'Antologia em verso e prosa',
    category: 'História Mundial',
    summary: 'Esta antologia rica e cuidadosamente selecionada reúne poemas, contos e ensaios de diversos autores fundamentais da literatura mundial. A obra funciona como um vibrante mosaico cultural, permitindo ao leitor viajar por diferentes geografias, idiomas e tempos históricos através da sensibilidade literária universal. Os textos selecionados oferecem reflexões profundas sobre a condição humana, explorando temas como a busca pela beleza, a superação da dor, o amor e as grandes transformações sociais que moldaram a modernidade. Ao unir a estética refinada da palavra ao registro da memória coletiva da humanidade, este livro proporciona uma experiência de leitura que transcende fronteiras, mostrando como a literatura é capaz de capturar a essência de cada época e povo, mantendo-se relevante para as gerações futuras.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hm-2',
    title: 'Os iranianos',
    category: 'História Mundial',
    summary: 'Este estudo abrangente e fascinante mergulha profundamente na alma e na história do Irã, explorando sua trajetória milenar desde os tempos gloriosos do Império Persa de Ciro e Dario até a complexa realidade da moderna República Islâmica. O autor analisa com detalhe a rica tapeçaria cultural iraniana, destacando sua influência duradoura na arte, na arquitetura, na ciência e na religião mundial. A obra também aborda as tensões políticas internas, a Revolução de 1979 e os desafios geopolíticos contemporâneos que colocam o país no centro das atenções globais. É uma leitura essencial para quem deseja compreender as raízes de uma das nações mais influentes, sofisticadas e, muitas vezes, incompreendidas do Oriente Médio, oferecendo uma visão que vai muito além das manchetes de jornais e foca na identidade e resiliência do povo iraniano.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hm-3',
    title: 'A estrutura de defesa do hemisfério ocidental',
    category: 'História Mundial',
    summary: 'O livro analisa com profundidade os complexos mecanismos de cooperação militar e as estratégias de segurança coletiva adotadas pelos países das Américas ao longo do século XX e início do XXI. O autor explora a evolução histórica dos tratados de defesa mútua, como o TIAR, o papel da Organização dos Estados Americanos (OEA) e a influência preponderante dos Estados Unidos na arquitetura de segurança regional. A obra discute como a estrutura de defesa do hemisfério se adaptou às ameaças ideológicas da Guerra Fria e como, na era contemporânea, ela busca enfrentar novos e voláteis desafios, como o crime organizado transnacional, o narcotráfico, o terrorismo e as crescentes ameaças cibernéticas. É uma análise técnica e política essencial para compreender a estabilidade e os pontos de tensão no continente americano.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hm-4',
    title: 'A era das revelações',
    category: 'História Mundial',
    summary: 'Uma jornada fascinante e erudita pelos grandes marcos do conhecimento humano que definiram o progresso da civilização. O livro explora as diversas "eras de revelações" que mudaram radicalmente o curso da história: desde as grandes navegações que revelaram novos continentes e culturas até as revoluções científicas que desvendaram as leis fundamentais da física, da astronomia e da biologia. O autor argumenta de forma convincente que cada grande descoberta ou "revelação" não apenas expandiu o mapa físico do mundo, mas também provocou uma transformação profunda na própria consciência humana sobre seu lugar e propósito no universo. Através de uma narrativa envolvente, a obra conecta avanços tecnológicos a mudanças filosóficas, mostrando como a curiosidade humana é o motor perpétuo da nossa evolução histórica.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hm-5',
    title: 'Alemanha da divisão à reunificação',
    category: 'História Mundial',
    summary: 'Este livro narra com detalhes e sensibilidade a dramática e complexa trajetória da Alemanha no século XX, um período marcado por extremos. Começando com a devastação total do pós-Segunda Guerra e a divisão traumática do país em duas nações com sistemas ideológicos e econômicos diametralmente opostos, a obra detalha a vida cotidiana sob a sombra do Muro de Berlim e as tensões constantes da Guerra Fria. O autor analisa minuciosamente o milagroso e pacífico processo de reunificação após a queda do muro em 1989, explorando os desafios políticos, sociais e econômicos de integrar duas sociedades que viveram separadas por quatro décadas. É uma análise profunda sobre a resiliência do povo alemão, a reconstrução da identidade nacional e o papel da Alemanha como pilar de estabilidade na Europa contemporânea.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hm-6',
    title: 'Os Bálcãs',
    category: 'História Mundial',
    summary: 'Uma análise profunda, histórica e sociológica sobre uma das regiões mais complexas, ricas e historicamente voláteis da Europa. O livro explora as raízes seculares das tensões étnicas, linguísticas e religiosas nos Bálcãs, remontando aos séculos de domínio dos impérios Otomano e Austroungárico. A obra dedica atenção especial às sangrentas guerras de desintegração da antiga Iugoslávia nos anos 90, analisando as causas do conflito e o papel da comunidade internacional. O autor busca desmistificar preconceitos ocidentais sobre a região, mostrando a vibrante diversidade cultural, a hospitalidade dos povos balcânicos e os esforços contemporâneos para a estabilização política, a reconstrução econômica e a integração definitiva ao projeto da União Europeia.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hm-7',
    title: 'Historia de la artilleria Argentina',
    category: 'História Mundial',
    summary: 'Um registro técnico, histórico e institucional detalhado sobre a evolução da arma de artilharia na Argentina, desde os primórdios da nação até a atualidade. A obra descreve com precisão o desenvolvimento dos armamentos e equipamentos, partindo dos canhões de bronze coloniais até os modernos sistemas de mísseis e radares de direção de tiro. O autor analisa a participação decisiva da artilharia em conflitos chave da história argentina, com um capítulo dedicado e emocionante sobre a atuação técnica e heroica nas baterias durante a Guerra das Malvinas em 1982. Além do aspecto operacional, o livro aborda a formação acadêmica dos oficiais artilheiros, a evolução da doutrina de fogo e a importância vital da inovação tecnológica e da indústria de defesa nacional para a soberania argentina.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hm-8',
    title: 'União soviética',
    category: 'História Mundial',
    summary: 'Este livro oferece um panorama completo, crítico e fascinante da ascensão, apogeu e queda da União Soviética, o maior experimento socialista da história. O autor analisa detalhadamente a Revolução Russa de 1917, a consolidação brutal do poder sob Stalin, o papel titânico da URSS na vitória sobre o nazismo na Segunda Guerra Mundial e a longa disputa global por hegemonia com os Estados Unidos durante a Guerra Fria. A obra mergulha nas falhas estruturais do sistema econômico centralizado, na repressão política e nas tentativas tardias de reforma de Mikhail Gorbachev (Glasnost e Perestroika) que, embora buscassem salvar o regime, acabaram acelerando seu colapso final em 1991. É um estudo essencial para compreender como a herança soviética ainda molda a política russa e as relações internacionais no século XXI.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'hm-9',
    title: 'A defesa de alcazar',
    category: 'História Mundial',
    summary: 'Um relato épico, detalhado e carregado de simbolismo sobre um dos episódios mais famosos e controversos da Guerra Civil Espanhola: o cerco ao Alcázar de Toledo em 1936. O livro descreve a resistência desesperada de um grupo de militares, cadetes e civis nacionalistas que se refugiaram na antiga fortaleza contra os ataques incessantes das forças republicanas. Através de diários, cartas e testemunhos de sobreviventes, a obra explora os profundos dilemas morais, o sofrimento extremo causado pela fome e pelos bombardeios, e a carga ideológica que este evento adquiriu para ambos os lados do conflito. O autor analisa como a defesa do Alcázar tornou-se um mito de heroísmo para o regime franquista e uma tragédia para os sitiantes, oferecendo uma visão crua da polarização que devastou a Espanha no século XX.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // História Militar
  {
    id: 'mil-1',
    title: 'Construtores da estratégia moderna',
    category: 'História Militar',
    summary: 'Uma obra fundamental e erudita para compreender a gênese e a evolução do pensamento estratégico militar contemporâneo. O livro analisa as ideias revolucionárias de grandes teóricos como Clausewitz, Jomini, Mahan, Douhet e outros, explorando como suas visões sobre a guerra terrestre, o poder naval e a supremacia aérea influenciaram os grandes conflitos mundiais e as doutrinas atuais. O autor conecta de forma brilhante a evolução da tecnologia militar com as mudanças profundas na filosofia política e na organização social, mostrando como a estratégia deixou de ser apenas uma arte de campo de batalha para se tornar uma ciência complexa e multidisciplinar que envolve toda a estrutura do Estado moderno. É uma leitura indispensável para oficiais, acadêmicos e qualquer pessoa interessada na lógica do poder e do conflito em larga escala.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'mil-2',
    title: 'A necessidade de adaptação ao combate',
    category: 'História Militar',
    summary: 'Este livro discute a imperativa e urgente necessidade de evolução das forças armadas diante das novas e complexas realidades do combate moderno no século XXI. O autor aborda com profundidade a transição das guerras convencionais para os conflitos assimétricos, a ascensão da guerra híbrida e o impacto revolucionário das tecnologias disruptivas, como drones autônomos, inteligência artificial e guerra cibernética. A obra defende vigorosamente que a flexibilidade mental, a agilidade organizacional e a capacidade de inovação tática são hoje tão cruciais para o sucesso quanto o poder de fogo tradicional. Oferece diretrizes estratégicas para que as instituições militares se mantenham eficazes e resilientes em um ambiente global marcado por ameaças constantes, imprevisíveis e multidimensionais, sendo um guia essencial para o pensamento militar do futuro.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'mil-3',
    title: 'A evolução da arte da guerra',
    category: 'História Militar',
    summary: 'Um panorama histórico magistral e detalhado que traça a fascinante trajetória da arte da guerra desde a antiguidade clássica até os conflitos tecnológicos dos dias atuais. O livro explora as grandes revoluções militares que mudaram o mundo: da falange macedônica de Alexandre às legiões romanas, da supremacia da cavalaria medieval à revolução da pólvora, e das massivas guerras napoleônicas aos conflitos nucleares da era moderna. O autor analisa minuciosamente como as mudanças profundas na sociedade, na economia e na tecnologia forçaram a evolução constante das táticas, da logística e da organização militar. A obra demonstra que a guerra é um fenômeno social dinâmico e em constante mutação, refletindo sempre o estágio de desenvolvimento da civilização que a pratica.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'mil-4',
    title: 'Sob fogo',
    category: 'História Militar',
    summary: 'Uma narrativa visceral, realista e profundamente humana sobre a experiência direta do soldado no front de batalha. O livro mergulha sem filtros nos aspectos psicológicos e físicos do combate: o medo paralisante, a descarga de adrenalina, a dor da perda de companheiros e a estranha e indestrutível camaradagem que nasce sob o fogo inimigo. Através de relatos impactantes de diferentes conflitos históricos, a obra humaniza a figura do combatente, mostrando que, para além das estratégias abstratas e dos mapas de estado-maior, a guerra é feita de carne, osso, suor e emoções extremas. É um estudo poderoso sobre a resiliência humana e as marcas indeléveis, visíveis e invisíveis, que o combate deixa naqueles que têm o destino de sobreviver a ele.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'mil-5',
    title: 'A paz territorial',
    category: 'História Militar',
    summary: 'Este livro explora a complexa e vital relação entre o controle efetivo do território e a manutenção da paz e da estabilidade internacional. O autor analisa como a definição clara de fronteiras, o exercício pleno da soberania nacional e a existência de uma capacidade de defesa territorial crível influenciam diretamente a geopolítica regional e global. A obra discute diversos casos históricos de disputas territoriais sangrentas e como a diplomacia preventiva, quando apoiada por um poder militar dissuasório e respeitado, pode evitar a escalada para conflitos abertos. É uma leitura essencial para estrategistas e formuladores de políticas que buscam entender a importância perene do espaço geográfico e da integridade territorial na arquitetura de segurança de qualquer nação soberana.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'mil-6',
    title: 'Diário do exército campanha do Paraguai 1869-1870',
    category: 'História Militar',
    summary: 'Um registro histórico de valor inestimável que documenta com precisão as operações do Exército Brasileiro durante as fases decisivas e mais cruentas da Guerra da Tríplice Aliança. O livro traz relatos detalhados e muitas vezes dramáticos sobre as marchas exaustivas, os cercos prolongados e as batalhas finais em território paraguaio, descrevendo as condições precárias de saúde das tropas, a escassez crônica de suprimentos e a incrível resiliência dos soldados sob o comando firme do Duque de Caxias e, posteriormente, do Conde d\'Eu. É uma fonte primária essencial para compreender os imensos custos humanos, financeiros e militares do maior conflito armado da história da América do Sul, oferecendo uma visão sem retoques da realidade da campanha.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'mil-7',
    title: 'Combinação das armas a guerra do século xx',
    category: 'História Militar',
    summary: 'Este estudo analisa a maior revolução tática do século XX: a integração coordenada e sinérgica de diferentes ramos das forças armadas no campo de batalha. O livro detalha como a cooperação íntima entre infantaria, unidades blindadas, artilharia de apoio e o crescente poder aéreo (a chamada "guerra de armas combinadas") tornou-se o padrão ouro para a vitória em conflitos modernos de alta intensidade. Através de análises técnicas da Segunda Guerra Mundial, da Guerra do Vietnã e de diversos conflitos no Oriente Médio, o autor demonstra que a superioridade tecnológica isolada só é verdadeiramente eficaz quando acompanhada de uma doutrina de integração perfeita e de comunicações ágeis entre todos os elementos combatentes.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'mil-8',
    title: 'A pedem unida na evolução da doutrina militar',
    category: 'História Militar',
    summary: 'Uma análise histórica e sociológica profunda sobre a importância fundamental da disciplina, do treinamento rigoroso e da ordem unida na formação da identidade, da coesão e da eficácia operacional militar. O livro traça a evolução da doutrina de treinamento desde os exércitos prussianos de Frederico, o Grande, até as forças armadas contemporâneas, argumentando que a obediência reflexa e a sincronia de movimentos são os pilares que permitem a execução de manobras complexas sob o estresse extremo do combate. A obra explora como o "pé de guerra" e a rotina da caserna moldam o caráter do soldado, transformando indivíduos em uma unidade de combate coesa e disciplinada, capaz de superar o caos inerente ao campo de batalha.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'mil-9',
    title: 'O caráter dos soldados',
    category: 'História Militar',
    summary: 'Uma reflexão filosófica e psicológica profunda sobre os valores éticos e morais inegociáveis que sustentam a profissão das armas. O autor explora com sensibilidade conceitos como honra, dever, sacrifício pessoal e lealdade incondicional, discutindo como esses valores são forjados no treinamento rigoroso e testados no fogo do campo de batalha. O livro argumenta de forma convincente que o verdadeiro poder e a legitimidade de um exército não residem apenas em seu arsenal tecnológico, mas na integridade moral e na força de caráter de seus soldados. É um estudo essencial sobre a psicologia do combatente e a importância vital da liderança ética e exemplar na condução de homens em situações limite de vida ou morte.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'mil-10',
    title: 'Médicos brasileiro na grande guerra',
    category: 'História Militar',
    summary: 'Este volume foca especificamente na complexa logística hospitalar e nos imensos desafios cirúrgicos, sanitários e humanos enfrentados pela Missão Médica Brasileira na Europa durante a Primeira Guerra Mundial. O livro detalha a organização dos hospitais de campanha, o tratamento pioneiro de ferimentos terríveis causados por novas tecnologias de guerra (como gases venenosos, estilhaços de artilharia pesada e metralhadoras) e a luta heroica contra a pandemia de gripe espanhola que devastou as tropas. É um tributo à competência técnica, à inovação médica e à dedicação humanitária incansável dos profissionais de saúde brasileiros, cujo trabalho salvou inúmeras vidas e elevou o prestígio da medicina nacional em solo europeu durante a Grande Guerra.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // Geopolítica
  {
    id: 'geo-1',
    title: 'NAPOLEÃO E O BRASIL',
    category: 'Geopolítica',
    summary: 'Este livro explora as profundas e decisivas conexões entre a geopolítica das guerras napoleônicas na Europa e o destino histórico do Brasil. O autor analisa como o bloqueio continental imposto por Napoleão Bonaparte forçou a transferência inédita da família real portuguesa para o Rio de Janeiro em 1808, transformando instantaneamente uma colônia periférica na sede administrativa de um império transatlântico. A obra discute como esse evento singular acelerou o processo de independência brasileira, abriu os portos às nações amigas e inseriu o país de forma definitiva e estratégica no tabuleiro de poder das grandes potências mundiais do século XIX, alterando para sempre o curso da nossa história política e econômica.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'geo-2',
    title: 'Geopolítica Princípios, Meios e fins',
    category: 'Geopolítica',
    summary: 'Um tratado clássico e abrangente que define os fundamentos teóricos e práticos da geopolítica moderna. O autor explora os princípios fundamentais que regem a relação intrínseca entre o espaço geográfico e o poder político, analisando como a distribuição de recursos naturais, a posição estratégica no globo e as dinâmicas demográficas determinam o destino e a influência das nações. O livro oferece ferramentas conceituais poderosas para entender os conflitos globais contemporâneos, as estratégias de expansão territorial e as doutrinas de defesa nacional. É uma leitura obrigatória e atemporal para estudantes de relações internacionais, diplomatas e estrategistas militares que buscam decifrar a lógica do poder mundial.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'geo-3',
    title: 'Diálogo América do Sul - Países Árabes',
    category: 'Geopolítica',
    summary: 'Este livro analisa com profundidade as crescentes e estratégicas relações diplomáticas, culturais e econômicas entre as nações da América do Sul e o mundo árabe. O autor explora os pontos de convergência política entre essas regiões em desenvolvimento, como o desejo comum de maior autonomia no cenário internacional e a cooperação institucionalizada em fóruns como a ASPA (Cúpula América do Sul-Países Árabes). A obra discute o vasto potencial de parcerias em setores como energia, agronegócio de exportação e tecnologia de defesa, e como esse diálogo transcontinental fortalece a multipolaridade global, criando novas alternativas de poder fora do eixo tradicional das potências do Norte.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'geo-4',
    title: 'O que é parlamentarismo',
    category: 'Geopolítica',
    summary: 'Uma introdução didática, clara e ao mesmo tempo profunda ao sistema parlamentarista de governo, essencial para entender a organização do poder político. O livro explica detalhadamente a distinção fundamental entre chefe de Estado (representativo) e chefe de governo (executivo), a responsabilidade política direta do gabinete perante o parlamento e os mecanismos democráticos de queda e formação de novos governos. Através de exemplos comparativos de países como Reino Unido, Alemanha, Itália e Japão, o autor discute a flexibilidade, a estabilidade e a capacidade de resposta desse sistema em comparação ao presidencialismo, oferecendo uma visão crítica e informada sobre as diferentes formas de exercício da democracia.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'geo-5',
    title: 'Democracia o governo de muitos',
    category: 'Geopolítica',
    summary: 'Nesta obra reflexiva e atual, o autor mergulha na essência, nas virtudes e nos graves desafios que cercam a democracia moderna. O livro traça a evolução histórica do conceito de "governo do povo" desde suas raízes na Grécia antiga até as complexas democracias liberais contemporâneas. Aborda temas urgentes como a crise global de representatividade política, o impacto disruptivo das redes sociais na formação da opinião pública e a importância vital de instituições sólidas e independentes. É um convite necessário à reflexão sobre como fortalecer a participação popular real, combater o autoritarismo e garantir que a democracia continue sendo, de fato, o governo de muitos, protegendo os direitos de todos contra a tirania de poucos.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'geo-6',
    title: 'Território nacional soberania e domínio do estado',
    category: 'Geopolítica',
    summary: 'Um estudo jurídico, geográfico e político fundamental sobre a relação intrínseca entre o Estado moderno e seu espaço físico vital. O livro explora com rigor os conceitos de soberania territorial, a importância das águas jurisdicionais (Amazônia Azul) e o controle do espaço aéreo, discutindo como o Estado exerce seu domínio legal e garante a integridade inegociável de suas fronteiras. A obra aborda casos complexos de disputas territoriais internacionais e a relevância estratégica do território como base física indispensável para o exercício da autoridade política, a exploração de recursos e a proteção efetiva da sua população contra ameaças externas.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'geo-7',
    title: 'A economia é a arte da controvérsia',
    category: 'Geopolítica',
    summary: 'Este livro instigante e provocativo argumenta que a economia não é uma ciência exata e neutra, mas sim um campo de intensas e permanentes disputas ideológicas, éticas e políticas. O autor analisa as principais controvérsias econômicas que dividem o mundo atual — como o embate entre austeridade fiscal e estímulo estatal, ou entre livre mercado absoluto e protecionismo estratégico — e demonstra como essas teorias abstratas impactam diretamente a vida cotidiana das pessoas e as relações de poder entre as nações. É uma leitura essencial para entender que por trás de números, fórmulas e gráficos complexos existem visões de mundo em conflito e escolhas políticas que moldam o futuro da sociedade global.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // Religião
  {
    id: 'rel-1',
    title: 'O anticristo é a genealogia da moral',
    category: 'Religião',
    summary: 'Este volume fundamental reúne duas das obras mais polêmicas, ácidas e impactantes do filósofo Friedrich Nietzsche, essenciais para compreender sua crítica à civilização ocidental. Em "O Anticristo", Nietzsche lança uma investida feroz contra as instituições e a moral cristã, argumentando que elas inverteram os valores naturais de afirmação da vida em favor de uma "moral de escravos". Em "Genealogia da Moral", ele realiza uma investigação psicológica e histórica sobre a origem dos conceitos de "bem" e "mal", propondo que a moralidade tradicional é fruto do ressentimento dos fracos contra os fortes. É uma leitura densa e desafiadora que busca desconstruir os pilares metafísicos da Europa e propor a transvaloração de todos os valores em direção a uma nova forma de existência soberana.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'rel-2',
    title: 'Desenvolvimento da comunidade',
    category: 'Religião',
    summary: 'Uma obra inspiradora que explora o papel vital e transformador das comunidades locais e das organizações de base no progresso social e humano. O livro discute como o fortalecimento consciente dos laços comunitários, muitas vezes fundamentado em valores éticos, solidários e religiosos, pode gerar soluções criativas e sustentáveis para problemas que o Estado ou o mercado muitas vezes ignoram. O autor oferece ferramentas práticas para a mobilização social, o planejamento participativo e o desenvolvimento de uma liderança comunitária servidora, argumentando de forma convincente que o verdadeiro desenvolvimento humano nasce da base, da cooperação mútua e do empoderamento dos indivíduos em seu contexto local.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'rel-3',
    title: 'O protestantismo, a maçonaria e a questão religiosa no Brasil',
    category: 'Religião',
    summary: 'Este estudo histórico detalhado e fascinante analisa as complexas tensões, os conflitos de poder e os raros diálogos entre o protestantismo em ascensão, a maçonaria influente e a Igreja Católica hegemônica no Brasil do século XIX. O autor explora com rigor a famosa "Questão Religiosa", um conflito diplomático e institucional que abalou os alicerces do Império de D. Pedro II, e analisa como a busca por liberdade de culto e a influência das ideias liberais e das sociedades secretas moldaram o cenário político e social brasileiro rumo à modernidade. É uma obra essencial para entender a gênese da diversidade religiosa no Brasil e as primeiras e difíceis lutas pela separação entre Estado e Igreja e pela construção de uma esfera pública laica.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'rel-4',
    title: 'A igreja e a república',
    category: 'Religião',
    summary: 'O livro analisa com profundidade o impacto sísmico da transição do regime monárquico para o republicano na delicada relação entre a Igreja Católica e o Estado brasileiro no final do século XIX. O autor discute o fim traumático do sistema de Padroado, a proclamação oficial da separação entre Igreja e Estado pela Constituição de 1891 e como a instituição religiosa, perdendo seus privilégios oficiais, precisou se reorganizar internamente para manter sua influência moral e social em uma sociedade que buscava aceleradamente a modernização laica e positivista. A obra oferece uma visão clara e documentada das intensas negociações políticas, dos conflitos ideológicos e das adaptações institucionais que marcaram o nascimento da República no Brasil e a nova face do catolicismo nacional.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'rel-5',
    title: 'Orientação do centro espírita',
    category: 'Religião',
    summary: 'Um guia abrangente, prático e doutrinário sobre os princípios fundamentais e as práticas administrativas e mediúnicas que regem o funcionamento de um centro espírita. O livro aborda com clareza desde a organização de reuniões de estudo das obras de Allan Kardec e sessões mediúnicas sérias até o delicado trabalho de atendimento fraterno e as essenciais atividades de assistência e promoção social. É uma ferramenta indispensável para trabalhadores, médiuns e dirigentes da doutrina, focando sempre na fidelidade rigorosa aos princípios do Espiritismo, na importância do estudo constante, do trabalho voluntário desinteressado e da prática da caridade como caminho para o progresso espiritual e o auxílio ao próximo.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'rel-6',
    title: 'Sentido cristão do casamento',
    category: 'Religião',
    summary: 'Este livro oferece uma profunda e inspiradora reflexão teológica, ética e pastoral sobre o sacramento e a vivência do matrimônio sob a ótica da fé. O autor explora o significado sagrado do amor conjugal, a importância vital da fidelidade mútua e o papel fundamental da família como a "igreja doméstica", onde os valores cristãos são vividos e transmitidos. A obra discute com realismo os desafios complexos da vida a dois na sociedade contemporânea e como a espiritualidade e os ensinamentos de Cristo podem servir de alicerce inabalável para uma união duradoura, resiliente e fecunda, focada no crescimento humano mútuo, na superação de crises e na educação amorosa e cristã dos filhos.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'rel-7',
    title: 'Evangelização fundamental',
    category: 'Religião',
    summary: 'O autor explora com profundidade e clareza os fundamentos essenciais da missão evangelizadora, discutindo como levar a mensagem cristã de forma eficaz, respeitosa e autêntica ao mundo plural e tecnológico de hoje. O livro aborda a importância crucial do testemunho pessoal coerente, o estudo aprofundado das escrituras sagradas e a necessária adaptação da linguagem e dos métodos aos diferentes contextos culturais e sociais. Argumenta de forma convincente que a verdadeira evangelização não se confunde com proselitismo agressivo, mas é um convite amoroso ao encontro pessoal com Deus e com os valores universais de esperança, justiça social, perdão e amor incondicional ao próximo, independentemente de fronteiras.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'rel-8',
    title: 'Bíblia de estudo esperança',
    category: 'Religião',
    summary: 'Uma edição especial e enriquecida das escrituras sagradas que integra o texto bíblico milenar a comentários pastorais, notas de estudo arqueológico e reflexões focadas especificamente na esperança e no consolo espiritual. O livro oferece ferramentas práticas para uma leitura mais profunda e contextualizada, incluindo mapas detalhados, concordâncias temáticas e meditações que ajudam o leitor a aplicar os ensinamentos eternos da Bíblia aos desafios complexos e às angústias do cotidiano moderno. É uma obra pensada para fortalecer a fé individual, oferecer orientação ética segura em momentos de incerteza e servir como uma fonte inesgotável de inspiração para uma vida guiada por propósitos elevados e pela confiança no divino.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // Psicologia
  {
    id: 'psi-1',
    title: 'Inteligência social Daniel goleman',
    category: 'Psicologia',
    summary: 'Nesta obra fundamental, Daniel Goleman, o renomado autor de "Inteligência Emocional", expande suas pesquisas para o campo das relações humanas e da neurociência social. O livro explora a fascinante "biologia das relações", demonstrando com evidências científicas como nossos encontros cotidianos moldam fisicamente nosso cérebro e influenciam nossas células de maneira profunda. Goleman discute a importância vital da empatia, do altruísmo e da compreensão social não apenas para o sucesso pessoal e profissional, mas para a própria saúde coletiva da sociedade. A obra prova que somos biologicamente programados para a conexão e que a qualidade de nossos vínculos sociais é um dos principais determinantes do nosso bem-estar e longevidade.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'psi-2',
    title: 'Gerenciando as mudança ichak Adizes',
    category: 'Psicologia',
    summary: 'Ichak Adizes, um dos maiores especialistas em gestão e consultoria organizacional do mundo, oferece neste livro um método prático e robusto para lidar com as mudanças inevitáveis e aceleradas nas organizações e na vida pessoal. A obra aborda como tomar decisões de alta qualidade em ambientes complexos e como implementá-las de forma eficiente, minimizando os conflitos destrutivos que costumam acompanhar processos de transição. Adizes foca na importância crítica da confiança mútua e do respeito como pilares fundamentais para a adaptação, a integração e o crescimento sustentável. É um guia essencial para líderes que buscam transformar a resistência à mudança em uma vantagem competitiva estratégica e em uma oportunidade de renovação.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'psi-3',
    title: 'Psicologia cognitiva',
    category: 'Psicologia',
    summary: 'Este livro oferece uma introdução completa, rigorosa e atualizada ao estudo científico da mente humana e de seus processos internos. A obra explora com profundidade como percebemos o mundo ao nosso redor, como capturamos, armazenamos e recuperamos memórias complexas, como processamos a linguagem e como resolvemos problemas lógicos e criativos. Através da análise de experimentos clássicos da psicologia e das mais recentes descobertas da neurociência, o autor desvenda os mecanismos invisíveis que governam nosso pensamento, atenção e tomada de decisão no cotidiano. É uma leitura indispensável para estudantes e profissionais que buscam compreender a arquitetura cognitiva que sustenta o comportamento humano e a inteligência.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'psi-4',
    title: 'Criando organizações eficazes',
    category: 'Psicologia',
    summary: 'O autor analisa de forma sistêmica os elementos fundamentais que tornam uma organização verdadeiramente eficaz, resiliente e competitiva no longo prazo. O livro discute a importância vital da cultura organizacional, o design estratégico de processos, a liderança inspiradora e o engajamento genuíno dos colaboradores como motores do sucesso. Através de estudos de caso detalhados e modelos teóricos aplicados, a obra mostra como alinhar os objetivos estratégicos da empresa com as necessidades psicológicas e sociais humanas, criando ambientes de alta performance onde a satisfação pessoal e a produtividade caminham juntas. É um manual para gestores que desejam construir instituições sólidas e humanas.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'psi-5',
    title: 'Sucessos com estilo',
    category: 'Psicologia',
    summary: 'Este livro explora a intrincada e poderosa relação entre a personalidade, o estilo pessoal e a conquista de objetivos ambiciosos na carreira e na vida. O autor argumenta de forma convincente que o sucesso duradouro não depende apenas de competências técnicas (hard skills), mas da capacidade de projetar uma imagem autêntica, confiante e coerente com os próprios valores. A obra oferece orientações práticas sobre comunicação não-verbal, etiqueta contemporânea, marketing pessoal e autoconhecimento profundo, ajudando o leitor a desenvolver um estilo próprio que potencialize sua presença, credibilidade e influência no mercado de trabalho e em todas as suas interações sociais.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'psi-6',
    title: 'Adolescência, vida ou morte',
    category: 'Psicologia',
    summary: 'Uma análise profunda, sensível e clinicamente embasada sobre as crises, os lutos e as transformações radicais que marcam a adolescência. O livro aborda temas urgentes e complexos como a busca frenética por identidade, a renegociação dos vínculos com os pais, os riscos do isolamento social na era digital e a descoberta muitas vezes turbulenta da sexualidade. O autor oferece uma visão psicológica acolhedora sobre como pais, educadores e terapeutas podem apoiar os jovens nessa fase crítica de transição, transformando o que muitas vezes é vivenciado como uma "morte" simbólica da infância em um renascimento vigoroso e saudável para a vida adulta e a autonomia.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'psi-7',
    title: 'A arte da guerra para mulheres',
    category: 'Psicologia',
    summary: 'Este livro adapta com maestria os milenares ensinamentos estratégicos de Sun Tzu para o contexto específico e desafiador das mulheres modernas. A autora demonstra como os princípios de estratégia, inteligência emocional, flexibilidade e paciência podem ser aplicados com sucesso para superar barreiras invisíveis no mundo corporativo, gerir conflitos interpessoais complexos e alcançar a independência financeira e emocional. É um guia de empoderamento psicológico que ensina a vencer batalhas estratégicas sem necessariamente precisar recorrer ao confronto direto, utilizando a sabedoria, a intuição e o planejamento como as principais armas para a conquista de espaço e respeito.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // Filosofia
  {
    id: 'fil-1',
    title: 'João Guimarães rosa primeiras estórias',
    category: 'Filosofia',
    summary: 'Nesta obra-prima da literatura brasileira, João Guimarães Rosa apresenta uma coleção de contos que funcionam como verdadeiras meditações filosóficas sobre a existência humana no sertão. Através de personagens memoráveis e uma linguagem revolucionária que reinventa o português, o autor explora temas universais como a loucura, o amor, a morte, o medo e a busca pela transcendência. Cada história é um convite profundo para o leitor olhar além da superfície do óbvio e descobrir a metafísica e a poesia escondidas no cotidiano mais simples e rústico. Rosa transforma o regional em universal, mostrando que o sertão está dentro de cada um de nós e que a vida é um mistério a ser decifrado através da palavra.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'fil-2',
    title: 'José Cândido carvalho olha para o céu',
    category: 'Filosofia',
    summary: 'O autor utiliza uma narrativa envolvente, marcada pelo humor e pelo regionalismo, para discutir grandes e inquietantes questões existenciais. O livro acompanha personagens que, ao "olharem para o céu" — metáfora para o infinito, o destino, o divino ou o desconhecido —, são confrontados com suas próprias limitações, medos e desejos mais profundos. É uma obra que mistura com habilidade a crônica de costumes brasileira com uma filosofia universal sobre a busca incessante de sentido em um mundo que se apresenta muitas vezes caótico, cômico e imprevisível. A narrativa convida à reflexão sobre a pequenez humana diante da imensidão do universo e a importância da esperança.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'fil-3',
    title: 'Filosofia da educação',
    category: 'Filosofia',
    summary: 'Este livro discute com profundidade os fundamentos teóricos, éticos e políticos que sustentam o ato de educar na sociedade contemporânea. O autor analisa como as diferentes correntes filosóficas ao longo dos séculos — do idealismo platônico ao pragmatismo moderno e às teorias críticas — moldaram os sistemas de ensino e as práticas pedagógicas. A obra questiona de forma provocativa qual deve ser o verdadeiro objetivo da educação: formar cidadãos críticos e autônomos, preparar mão de obra qualificada para o mercado de trabalho ou simplesmente transmitir a herança cultural e científica da humanidade? É uma leitura essencial para educadores que buscam dar um sentido ético e reflexivo à sua prática diária.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'fil-4',
    title: 'Elegia das estradas',
    category: 'Filosofia',
    summary: 'Uma obra poética, melancólica e profundamente reflexiva que utiliza a poderosa metáfora da "estrada" para falar sobre a complexa jornada da existência humana. O autor medita sobre as inevitáveis partidas e chegadas, as escolhas cruciais que fazemos nos cruzamentos da vida e as paisagens interiores da alma que atravessamos ao longo do tempo. É uma filosofia do caminho, que valoriza o processo de viver e a experiência do percurso tanto quanto o destino final. O livro trata com beleza e sensibilidade as marcas que o tempo e as experiências deixam em nós, convidando o leitor a uma caminhada introspectiva sobre sua própria história e os rastros que deixará para trás.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'fil-5',
    title: 'Ovídio as metamorfoses',
    category: 'Filosofia',
    summary: 'O monumental poema épico de Ovídio é uma das obras mais influentes e duradouras da cultura ocidental. Através de centenas de mitos que envolvem transformações físicas e espirituais (metamorfoses), o autor explora a ideia filosófica central de que nada no universo é estático; tudo está em constante fluxo. De deuses que assumem formas animais a humanos que se transformam em plantas ou constelações, a obra é uma profunda reflexão sobre a mudança, o desejo avassalador, a justiça divina e a natureza fluida da identidade e da própria realidade. É um catálogo fascinante da imaginação clássica que continua a inspirar a arte, a literatura e a filosofia até os dias de hoje.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'fil-6',
    title: 'O que é filosofia',
    category: 'Filosofia',
    summary: 'Uma introdução clara, acessível e extremamente instigante ao vasto universo do pensamento filosófico. O livro desmistifica com sucesso a ideia de que a filosofia é uma disciplina abstrata e distante da realidade prática, mostrando como ela nasce naturalmente da curiosidade, do espanto e da dúvida sobre as coisas mais comuns da vida. O autor apresenta os principais ramos da filosofia — como a ética, a lógica, a estética e a metafísica — e convida o leitor a desenvolver seu próprio pensamento crítico e rigoroso sobre o mundo, a sociedade e a si mesmo. É um guia para quem deseja aprender a pensar por conta própria e questionar as verdades estabelecidas.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'fil-7',
    title: 'O Mundo da criança você e sua família',
    category: 'Filosofia',
    summary: 'Este livro aborda a formação integral da criança dentro do contexto fundamental da família sob uma ótica filosófica, ética e humanista. O autor discute a importância crucial do ambiente doméstico na construção do caráter e da personalidade, a responsabilidade ética dos pais como os primeiros e mais influentes educadores e como os valores e afetos transmitidos na infância reverberam por toda a vida adulta. É um guia reflexivo para famílias que buscam criar um ambiente de diálogo aberto, respeito mútuo e crescimento compartilhado, oferecendo uma visão sobre como cultivar a virtude, a empatia e a cidadania desde os primeiros anos de vida no seio do lar.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // Ciência Militar
  {
    id: 'cm-1',
    title: 'Obsessões patrióticas',
    category: 'Ciência Militar',
    summary: 'O autor analisa com profundidade o complexo sentimento de patriotismo e nacionalismo dentro das instituições militares, discutindo como essas "obsessões" patrióticas moldam a identidade do soldado, a coesão das tropas e a própria estratégia de defesa de uma nação. O livro explora a linha tênue e muitas vezes perigosa entre o amor legítimo à pátria e o fanatismo ideológico, analisando como o compromisso absoluto com os símbolos nacionais e a soberania influencia a disposição para o sacrifício pessoal em nome do coletivo. É um estudo sociológico e militar sobre os motores emocionais e ideológicos que sustentam a vida na caserna e as decisões em tempos de crise nacional.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'cm-2',
    title: 'A condução da guerra',
    category: 'Ciência Militar',
    summary: 'Um estudo clássico, técnico e profundo sobre a complexa arte de comandar exércitos e conduzir operações de guerra em larga escala. O livro aborda de forma sistemática todos os níveis da guerra, desde o planejamento estratégico de alto nível e a logística vital até a tática de campo e a liderança psicológica sob pressão extrema. O autor analisa minuciosamente grandes campanhas históricas para extrair lições universais sobre os fatores que levam à vitória ou à derrota, discutindo a importância da iniciativa, da surpresa e da flexibilidade. É uma leitura fundamental e atemporal para oficiais de carreira, historiadores e estudiosos da ciência militar que buscam entender a lógica do comando.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'cm-3',
    title: 'Operation Welcome',
    category: 'Ciência Militar',
    summary: 'Este livro documenta com detalhes a "Operação Acolhida", a maior e mais complexa missão humanitária já realizada pelas Forças Armadas Brasileiras em solo nacional. A obra detalha a gigantesca estrutura logística montada para receber, triar, abrigar e interiorizar milhares de refugiados venezuelanos na fronteira norte do Brasil. O texto destaca o papel multifacetado e essencial do militar moderno no século XXI, que precisa aliar a eficiência operacional e a disciplina logística à sensibilidade humanitária e ao respeito aos direitos humanos em situações de crise migratória aguda. É um registro de como o poder militar pode ser empregado como uma ferramenta poderosa de assistência social e estabilidade regional.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'cm-4',
    title: 'A mulher militar',
    category: 'Ciência Militar',
    summary: 'A obra analisa de forma abrangente a inserção, os desafios e a evolução constante da presença feminina nas Forças Armadas brasileiras e mundiais. O livro aborda desde a trajetória heroica das pioneiras que romperam barreiras históricas até a realidade contemporânea das mulheres ocupando funções estratégicas de comando, inteligência e combate direto. Discute com honestidade os desafios da integração plena, as mudanças institucionais e culturais necessárias e a contribuição única e valiosa que a perspectiva feminina traz para a ciência militar, a diplomacia de defesa e a gestão moderna de conflitos. É um estudo essencial sobre a modernização das instituições militares frente às mudanças sociais do nosso tempo.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'cm-5',
    title: 'Achtung Panzer!',
    category: 'Ciência Militar',
    summary: 'A obra seminal de Heinz Guderian que revolucionou completamente a guerra moderna no século XX. O livro detalha a teoria inovadora da "Blitzkrieg" (guerra relâmpago), focando no uso coordenado, massivo e veloz de divisões blindadas apoiadas por aviação tática para romper as linhas inimigas com surpresa e profundidade. Guderian previu com precisão que o tanque seria a arma decisiva dos conflitos futuros, mudando para sempre a forma como os exércitos se organizam, se movem e combatem. Este texto não é apenas um manual técnico de tanques, mas um tratado sobre a importância da velocidade, da comunicação via rádio e da audácia estratégica no campo de batalha motorizado.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'cm-6',
    title: 'Em busca do poder',
    category: 'Ciência Militar',
    summary: 'Este livro analisa como a busca incessante pelo poder militar e pela supremacia estratégica impulsionou o desenvolvimento tecnológico acelerado e as mudanças sociais profundas ao longo dos séculos. O autor explora a corrida armamentista não apenas como um fenômeno bélico, mas como um motor fundamental de inovação científica e industrial que moldou a estrutura dos Estados modernos. A obra discute como a organização para a guerra forçou a centralização do poder, a criação de sistemas burocráticos complexos e a mobilização de recursos nacionais em escala sem precedentes. É uma análise fascinante sobre como a ciência militar, a economia e a política estão intrinsecamente ligadas na eterna busca pela hegemonia global.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'cm-7',
    title: 'Ciências militares em foco',
    category: 'Ciência Militar',
    summary: 'Uma coletânea abrangente de artigos e ensaios que exploram os diversos e voláteis campos das ciências militares contemporâneas. O livro aborda temas urgentes como a grande estratégia, a logística em ambientes hostis, a inteligência cibernética, a defesa contra ameaças híbridas e a complexidade das operações de paz multidimensionais. Oferece uma visão multidisciplinar e atualizada sobre como o conhecimento militar se adapta aos novos e imprevisíveis desafios de segurança do século XXI, sendo uma referência indispensável para pesquisadores, acadêmicos e profissionais da área de defesa que buscam compreender as novas fronteiras do conflito moderno.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // Literatura Americana
  {
    id: 'la-1',
    title: 'Os sonhos morrem primeiro',
    category: 'Literatura Americana',
    summary: 'Um drama psicológico e social envolvente que explora com crueza o lado sombrio e muitas vezes trágico do "sonho americano". O livro acompanha a trajetória de personagens movidos por uma ambição desenfreada, pela sede de status e pelo desejo de sucesso material a qualquer custo, revelando como a busca obsessiva pelo poder e pelo dinheiro pode corromper os valores humanos mais fundamentais e destruir os vínculos afetivos. É uma crítica social mordaz sobre a vacuidade das conquistas materiais quando desprovidas de propósito ético e a profunda solidão existencial que muitas vezes acompanha aqueles que chegam ao topo da pirâmide social, mostrando que, nesse jogo de aparências, os sonhos mais puros são os primeiros a morrer.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'la-2',
    title: 'Emmeline',
    category: 'Literatura Americana',
    summary: 'A história emocionante, realista e por vezes devastadora de uma jovem que precisa enfrentar as rígidas e hipócritas convenções sociais, além dos brutais desafios econômicos de uma América em plena e caótica transformação industrial. O livro aborda temas universais e atemporais como a perda traumática da inocência, a luta desesperada pela sobrevivência em ambientes urbanos hostis e a busca incansável por autonomia e dignidade em um mundo estruturalmente dominado por homens. É um retrato fiel e comovente da força feminina silenciosa e da resiliência do espírito humano diante das adversidades sistêmicas da vida, mostrando como a esperança pode ser uma ferramenta de resistência em tempos de opressão.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'la-3',
    title: 'Meu adorável capitão',
    category: 'Literatura Americana',
    summary: 'Um romance histórico vibrante e sensível que se passa em meio aos grandes e tumultuados conflitos militares que moldaram a identidade dos Estados Unidos. O livro narra a complexa história de amor entre uma jovem civil resiliente e um oficial do exército dividido entre seus sentimentos e suas obrigações, explorando o conflito perene entre o desejo pessoal de felicidade e o peso do dever patriótico e do sacrifício. Com descrições ricas e imersivas da atmosfera de época, a obra mostra como a guerra impacta profundamente as relações humanas mais íntimas e como a coragem, a lealdade e a ternura podem florescer e sobreviver mesmo nos momentos mais sombrios e incertos da história nacional.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'la-4',
    title: 'O machão',
    category: 'Literatura Americana',
    summary: 'Uma sátira social afiada, irônica e extremamente atual que questiona os estereótipos rígidos de masculinidade e as tóxicas relações de poder entre os gêneros na cultura americana de meados do século XX. O livro utiliza o humor ácido e a observação psicológica para desconstruir a figura caricata do "homem durão" e autossuficiente, revelando as profundas inseguranças, fragilidades e carências escondidas por trás da fachada de força e controle. É uma reflexão importante e provocativa sobre como as expectativas sociais sufocantes moldam o comportamento individual, distorcem as dinâmicas de casal e impedem a expressão de uma vulnerabilidade humana autêntica e necessária.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'la-5',
    title: 'A mão misteriosa',
    category: 'Literatura Americana',
    summary: 'Um clássico do suspense psicológico e do mistério que utiliza uma atmosfera densa de tensão e segredos para prender o leitor do início ao fim. O livro narra a investigação intrincada de um crime aparentemente impossível, onde cada pista descoberta leva a novas e perturbadoras perguntas e a revelações de segredos familiares há muito ocultos. Com uma trama inteligente, reviravoltas surpreendentes e personagens psicologicamente complexos, a obra explora a anatomia do crime, a dualidade da natureza humana e a busca incessante pela verdade em um mundo de aparências enganosas, onde nada é exatamente o que parece ser à primeira vista.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'la-6',
    title: 'Um pressentimento funesto',
    category: 'Literatura Americana',
    summary: 'Nesta obra magistral, Agatha Christie apresenta um mistério sombrio e atmosférico onde presságios inquietantes e intuições funestas servem de pano de fundo para uma série de crimes engenhosos e perturbadores. O livro acompanha a investigação meticulosa de um detetive que precisa separar com habilidade a superstição popular da realidade fria dos fatos para encontrar um assassino astuto e implacável. É uma aula de construção de suspense, ritmo narrativo e análise psicológica profunda, marcas registradas que consagraram a autora como a "Rainha do Crime", explorando como o medo do desconhecido pode ser usado como uma arma de manipulação e ocultamento da verdade.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'la-7',
    title: 'Thurston house',
    category: 'Literatura Americana',
    summary: 'Danielle Steel narra com sua sensibilidade característica a saga épica e multigeracional de uma família e sua imponente e simbólica mansão, a Thurston House. O livro atravessa décadas de história americana, mostrando como a casa se torna o cenário silencioso de grandes amores, tragédias devastadoras, segredos guardados e triunfos inesquecíveis. É uma história poderosa sobre o legado familiar, a força indestrutível dos laços de sangue e como os sonhos, a ambição e a perseverança de um único homem podem moldar o destino, a fortuna e a identidade de seus descendentes por muitas gerações, em um mundo em constante e rápida mudança social e econômica.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'la-8',
    title: 'O pobre homem rico',
    category: 'Literatura Americana',
    summary: 'Uma fábula moderna, profunda e extremamente tocante sobre o verdadeiro e muitas vezes esquecido significado da riqueza e da felicidade. O livro conta a história de um homem que possui todos os bens materiais e o prestígio que o dinheiro pode comprar, mas que sente um vazio existencial paralisante e uma falta de propósito real. Através de encontros inesperados com pessoas simples e lições de vida transformadoras, ele descobre que a verdadeira fortuna não reside no acúmulo de posses, mas na qualidade das relações humanas, na prática da generosidade desinteressada e na conquista da paz de espírito. É uma reflexão poderosa e necessária sobre as prioridades da vida e a busca pela essência do ser.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // Literatura Portuguesa
  {
    id: 'lp-1',
    title: 'Os lusíadas',
    category: 'Literatura Portuguesa',
    summary: 'A obra máxima e imperecível da literatura portuguesa, o poema épico de Luís de Camões celebra com grandiosidade as grandes navegações e a descoberta heroica do caminho marítimo para a Índia por Vasco da Gama. Misturando com maestria a história real das conquistas lusitanas com a rica mitologia clássica greco-romana, Camões exalta a coragem, a fé e a engenhosidade do povo português, cantando a glória de uma nação que, em suas palavras, "deu novos mundos ao mundo". É um monumento linguístico de beleza inigualável e um pilar fundamental da identidade e do orgulho lusitano, refletindo o espírito de aventura e a expansão do conhecimento humano na Renascença.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lp-2',
    title: 'Para sempre teu',
    category: 'Literatura Portuguesa',
    summary: 'Um romance contemporâneo delicado e envolvente que mergulha sem reservas na profundidade dos sentimentos humanos e na persistência misteriosa do amor verdadeiro através do tempo. O livro narra a história de um casal separado pelas circunstâncias adversas da vida e pelas escolhas do passado, mas cujos laços afetivos permanecem inalterados e vibrantes ao longo de muitos anos de distância. É uma exploração sensível e poética sobre a força da memória, a dor doce da saudade e a esperança inabalável de que o que é autêntico e profundo sempre acaba encontrando um caminho de volta, provando que o tempo é incapaz de apagar o que foi escrito com a alma.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lp-3',
    title: 'Amor de salvação',
    category: 'Literatura Portuguesa',
    summary: 'Camilo Castelo Branco, mestre do romantismo, apresenta uma narrativa passional e dramática sobre o amor como uma força avassaladora de redenção, mas também de sacrifício extremo. O livro acompanha personagens intensos que enfrentam barreiras sociais intransponíveis e dilemas morais lancinantes em nome de seus sentimentos mais profundos, mostrando como a paixão pode levar tanto à salvação espiritual quanto à tragédia irremediável. É um exemplo clássico da literatura ultrarromântica portuguesa, repleto de emoções transbordantes, reviravoltas dramáticas e uma linguagem rica que captura a alma atormentada de quem vive o amor como um destino absoluto.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lp-4',
    title: 'A ilustre casa de Ramires',
    category: 'Literatura Portuguesa',
    summary: 'Eça de Queirós mistura com genialidade a sátira social ácida com a reflexão histórica profunda nesta obra fundamental da literatura realista. O livro narra a vida de Gonçalo Ramires, um fidalgo de linhagem antiga e gloriosa, mas de caráter hesitante e oportunista, que tenta escrever um romance sobre as proezas de seus antepassados medievais para recuperar o prestígio e a fortuna da família. Através da figura contraditória de Gonçalo, Eça ironiza com maestria a situação política e moral de Portugal no final do século XIX, a decadência da aristocracia e a busca muitas vezes patética por uma identidade nacional grandiosa em meio a uma realidade medíocre.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lp-5',
    title: 'Memorial de Aires',
    category: 'Literatura Portuguesa',
    summary: 'O último romance publicado em vida pelo mestre Machado de Assis, escrito na forma íntima e reflexiva de um diário pessoal. Através das anotações do diplomata aposentado Conselheiro Aires, a obra reflete com melancolia e sabedoria sobre a velhice, a solidão, a observação dos afetos alheios e as profundas mudanças sociais no Brasil do final do Império e início da República. Com sua ironia característica, ceticismo elegante e uma análise psicológica inigualável, Machado constrói uma narrativa crepuscular e belíssima sobre a passagem inexorável do tempo, a persistência das memórias afetivas e a aceitação serena da finitude humana.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lp-6',
    title: 'A para da gazela',
    category: 'Literatura Portuguesa',
    summary: 'Uma obra poética e simbólica que utiliza a imagem grácil da gazela para explorar temas universais de liberdade, desejo indomável e a intrínseca fragilidade das relações humanas. O livro é uma meditação profunda sobre a beleza efêmera e o perigo constante de viver com intensidade absoluta, usando uma linguagem rica em metáforas e imagens sensoriais para descrever os encontros e desencontros de personagens que buscam desesperadamente seu lugar e sua voz em um mundo que muitas vezes tenta domesticar, rotular e aprisionar o que é essencialmente livre e selvagem na alma humana.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lp-7',
    title: 'Diálogos sobre o comandos',
    category: 'Literatura Portuguesa',
    summary: 'Este livro reúne reflexões profundas, depoimentos e diálogos sobre a experiência de elite nas forças armadas, focando na liderança ética, na resiliência psicológica e na coragem extraordinária necessária para comandar em situações de risco extremo. O autor explora a mística e a doutrina dos "Comandos" e como o treinamento físico e mental rigoroso, aliado a uma fraternidade de armas inquebrável, moldam o caráter e a prontidão do militar para o cumprimento da missão. É um estudo fascinante sobre a excelência operacional, o compromisso absoluto com o dever e os valores que sustentam as unidades de operações especiais em defesa da nação.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // Literatura Inglesa
  {
    id: 'li-1',
    title: 'A inocência e o pecado',
    category: 'Literatura Inglesa',
    summary: 'Um drama clássico e denso que mergulha sem reservas nas complexidades e contradições da moralidade vitoriana britânica. O livro explora a tensão constante entre a fachada pública de respeitabilidade e os desejos, segredos e impulsos ocultos, mostrando como a repressão, o segredo e a culpa podem corroer lentamente a integridade da alma humana. É uma análise psicológica profunda sobre as consequências muitas vezes trágicas de nossas escolhas morais e a linha tênue e perigosa que separa a virtude socialmente aceita do vício privado em uma sociedade marcada por regras rígidas, hipocrisia e julgamentos severos.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'li-2',
    title: 'Sem perdão',
    category: 'Literatura Inglesa',
    summary: 'Uma história poderosa, sombria e envolvente de vingança implacável e busca por uma justiça pessoal, ambientada em uma Inglaterra marcada por profundas e cruéis desigualdades sociais. O livro acompanha a trajetória de um protagonista que, após sofrer uma injustiça devastadora que destruiu sua vida, dedica cada grama de sua energia a acertar as contas com o passado e com aqueles que o traíram. É uma narrativa tensa que questiona os limites da moralidade, a natureza da justiça e se o perdão é realmente uma possibilidade humana diante de atos que ferem a alma de forma imperdoável, explorando o custo psicológico do ódio persistente.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'li-3',
    title: 'A quatro Irmãs',
    category: 'Literatura Inglesa',
    summary: 'O livro acompanha com sensibilidade e detalhismo a trajetória de quatro irmãs, cada uma dotada de uma personalidade vibrante e sonhos distintos, em busca de seu lugar e felicidade em um mundo em mudança. A obra aborda temas universais como a rivalidade fraterna, a lealdade familiar incondicional e os desafios específicos de ser mulher em uma época de transição social e cultural. É um retrato comovente sobre o processo de amadurecimento, as escolhas difíceis de vida, os primeiros amores e a força inquebrável dos laços de sangue que unem e sustentam as pessoas diante das incertezas do destino e das transformações da sociedade.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'li-4',
    title: 'Ston grahan',
    category: 'Literatura Inglesa',
    summary: 'Um romance de época sofisticado que retrata com riqueza de detalhes as tensões sociais, os códigos de honra e os amores proibidos no seio da aristocracia britânica. O livro explora os conflitos lancinantes entre as tradições familiares seculares e os desejos individuais de liberdade e afeto, mostrando como as regras rígidas de classe e as expectativas sociais podem ser cruéis e esmagadoras com aqueles que ousam buscar a felicidade fora dos padrões estabelecidos pela elite. É uma obra cheia de elegância narrativa, diálogos refinados e um profundo drama psicológico sobre o peso da linhagem e o custo da rebeldia emocional em um mundo de privilégios e restrições.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'li-5',
    title: 'Orgulho e preconceito',
    category: 'Literatura Inglesa',
    summary: 'A obra mais famosa, amada e influente de Jane Austen, que narra com ironia e brilhantismo a história de Elizabeth Bennet e seu complicado e fascinante relacionamento com o rico, reservado e orgulhoso Mr. Darcy. O livro é uma sátira social arguta sobre as convenções da época, o mercado do casamento por interesse, a importância da posição social e a necessidade vital de superar os primeiros julgamentos e os preconceitos mútuos para encontrar o verdadeiro amor e o respeito. É um clássico atemporal que combina uma análise psicológica aguçada da natureza humana com uma narrativa romântica que continua a encantar gerações de leitores ao redor do mundo.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'li-6',
    title: 'A vingança de Smiley',
    category: 'Literatura Inglesa',
    summary: 'John le Carré, o mestre supremo da espionagem moderna, traz de volta seu personagem mais icônico e complexo, George Smiley, para um duelo final e definitivo de inteligência contra seu nêmesis soviético, o misterioso Karla. O livro é uma obra-prima da literatura de suspense geopolítico, focando não na ação física frenética, mas no jogo psicológico sutil, na paciência estratégica, na análise fria dos fatos e na exploração das fraquezas humanas. É um retrato realista, desencantado e profundamente melancólico do mundo da inteligência e da traição durante o auge da Guerra Fria, onde a vitória muitas vezes tem um custo moral e pessoal devastador para os envolvidos.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'li-7',
    title: 'Mulheres apaixonadas',
    category: 'Literatura Inglesa',
    summary: 'D.H. Lawrence explora com uma audácia sem precedentes as complexidades do desejo, da sexualidade, do poder e das relações humanas nesta obra polêmica e profundamente inovadora. O livro acompanha a vida entrelaçada de duas irmãs e seus relacionamentos amorosos intensos e muitas vezes destrutivos, servindo como uma crítica feroz à mecanização da vida moderna, à desumanização industrial e à repressão hipócrita dos instintos naturais e vitais. É uma exploração filosófica e sensorial profunda sobre a busca desesperada por uma conexão autêntica, física e espiritual em um mundo em rápida e caótica mudança, onde os valores tradicionais parecem não mais fazer sentido.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'li-8',
    title: 'A jovem perdida',
    category: 'Literatura Inglesa',
    summary: 'Uma narrativa sensível, introspectiva e poderosa sobre a busca por identidade, propósito e o lugar de uma mulher em uma sociedade em profunda e incerta transformação. O livro acompanha a jornada emocional e geográfica de uma jovem que, ao se sentir asfixiada e perdida entre as expectativas rígidas dos outros e seus próprios desejos inconfessáveis, inicia uma corajosa viagem de autodescoberta e libertação. É uma obra que trata com extrema delicadeza e realismo os temas da autonomia feminina, da solidão necessária e da coragem fundamental de seguir o próprio caminho, mesmo quando ele se afasta das trilhas seguras e conhecidas da tradição.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // Literatura Brasileira
  {
    id: 'lb-1',
    title: 'O Ateneu',
    category: 'Literatura Brasileira',
    summary: 'Considerado um dos marcos do Naturalismo no Brasil, "O Ateneu" é uma obra-prima de Raul Pompeia que utiliza a vida em um colégio interno de elite como uma alegoria ácida e impiedosa da própria sociedade brasileira. Através das memórias do narrador Sérgio, o livro descreve um ambiente claustrofóbico de corrupção moral, disputas brutais de poder e a perda traumática da inocência sob a disciplina tirânica do diretor Aristarco. Com um estilo impressionista inovador e uma linguagem densa, a obra mergulha nas profundezas da psicologia humana, revelando como as instituições podem moldar e, por vezes, deformar o caráter daqueles que por elas passam.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lb-2',
    title: 'Iracema',
    category: 'Literatura Brasileira',
    summary: 'Um dos pilares do Indianismo romântico, José de Alencar narra a história de amor trágica e simbólica entre a "virgem dos lábios de mel", a sacerdotisa tabajara Iracema, e o guerreiro português Martim. A obra é uma belíssima alegoria da formação da identidade brasileira, misturando a exuberância poética da natureza nativa com a dor inevitável do encontro entre duas culturas distintas. Com uma linguagem rítmica e repleta de metáforas indígenas, Alencar cria um dos mitos fundadores da nossa literatura, explorando temas de sacrifício, lealdade e o nascimento doloroso de uma nova nação a partir da fusão de mundos opostos.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lb-3',
    title: 'O cortiço',
    category: 'Literatura Brasileira',
    summary: 'Obra fundamental do Naturalismo brasileiro, Aluísio Azevedo constrói um retrato cru, detalhado e implacável da vida em uma habitação coletiva no Rio de Janeiro do final do século XIX. O livro explora de forma determinista como o meio ambiente degradado, a promiscuidade e as condições sociais precárias moldam e corrompem o comportamento humano, abordando temas como a exploração econômica brutal, o desejo animalizado e a luta desesperada pela sobrevivência. É uma análise sociológica em forma de ficção que expõe as profundas feridas sociais, raciais e morais de um Brasil em transição, onde o indivíduo é muitas vezes subjugado pelos instintos e pelo meio.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lb-4',
    title: 'O seminarista',
    category: 'Literatura Brasileira',
    summary: 'Bernardo Guimarães narra o drama lancinante de Eugênio, um jovem sensível que é forçado pelo pai autoritário a seguir a carreira eclesiástica, apesar de seu amor profundo e proibido por Margarida. O livro é uma crítica corajosa e romântica ao celibato imposto e à autoridade patriarcal absoluta, mostrando o sofrimento psicológico e espiritual de quem é obrigado a renunciar aos seus sentimentos mais autênticos em nome de uma vocação inexistente. É uma obra marcante do Romantismo brasileiro que discute a liberdade individual, o conflito entre o dever religioso e o desejo humano, e as consequências trágicas da opressão familiar sobre a alma.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lb-5',
    title: 'Esaú e Jacó',
    category: 'Literatura Brasileira',
    summary: 'Neste romance da fase madura e genial de Machado de Assis, a rivalidade irreconciliável entre os gêmeos Pedro e Paulo serve como uma metáfora brilhante para a transição política do Brasil da Monarquia para a República. Através da disputa incessante dos irmãos pelo amor da enigmática Flora, Machado ironiza com seu ceticismo elegante as divisões ideológicas, a vaidade das convicções humanas e a natureza volúvel do poder. Com uma análise psicológica inigualável e uma narrativa cheia de sutilezas e ambiguidades, a obra reflete sobre a dualidade da alma humana e a eterna repetição dos conflitos históricos sob novas roupagens políticas.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lb-6',
    title: 'Inocência',
    category: 'Literatura Brasileira',
    summary: 'Visconde de Taunay apresenta um dos romances mais belos e populares do Regionalismo brasileiro, ambientado na vastidão isolada do sertão de Mato Grosso. O livro narra o amor proibido e puro entre o médico itinerante Meyer e a jovem Inocência, protegida sob a vigilância severa de um pai que segue à risca os códigos de honra tradicionais. A obra destaca com realismo os costumes rústicos, a hospitalidade sertaneja e a natureza selvagem da região, culminando em um desfecho trágico que questiona as barreiras culturais e sociais que impedem a realização do afeto espontâneo em um mundo regido por regras ancestrais e rígidas.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lb-7',
    title: 'O alquimista',
    category: 'Literatura Brasileira',
    summary: 'Um fenômeno mundial da literatura contemporânea, Paulo Coelho narra a jornada mística e transformadora de Santiago, um jovem pastor andaluz que viaja até o Egito em busca de um tesouro sonhado. O livro é uma fábula filosófica sobre a importância vital de ouvir a voz do coração, reconhecer os sinais do universo e ter a coragem inabalável de seguir sua "Lenda Pessoal". Com uma linguagem simples e simbólica, a obra inspira milhões de leitores a buscarem seu propósito de vida, enfrentando o medo do fracasso e compreendendo que a verdadeira riqueza reside no processo de autodescoberta e na conexão com a Alma do Mundo.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lb-8',
    title: 'Lucíola',
    category: 'Literatura Brasileira',
    summary: 'José de Alencar explora o tema da redenção moral e social através da história de Lúcia, uma cortesã de luxo que domina os salões do Rio de Janeiro imperial. Ao se apaixonar sinceramente pelo jovem e idealista Paulo, ela inicia uma jornada dolorosa para romper com seu passado e buscar uma vida de pureza e dignidade. O livro é uma análise sensível sobre os preconceitos hipócritas da sociedade da época, a força transformadora do amor verdadeiro e a possibilidade de renascimento espiritual mesmo em um ambiente marcado pela degradação e pelo julgamento alheio, sendo um dos perfis femininos mais marcantes de Alencar.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'lb-9',
    title: 'O mulato',
    category: 'Literatura Brasileira',
    summary: 'Considerada a obra que introduziu o Naturalismo no Brasil, Aluísio Azevedo narra a história impactante de Raimundo, um jovem mulato educado na Europa que, ao retornar ao Maranhão, enfrenta o preconceito racial feroz e estrutural da sociedade local. O livro é uma denúncia corajosa e necessária do racismo, da hipocrisia do clero e das barreiras sociais intransponíveis que impedem a realização pessoal e amorosa do protagonista. Através de uma narrativa realista e crítica, Azevedo expõe as vísceras de uma província conservadora e preconceituosa, mostrando como o estigma da cor era usado como ferramenta de exclusão e violência moral no Brasil do século XIX.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },

  // Biografia
  {
    id: 'bio-1',
    title: 'Getúlio 1882–1930',
    category: 'Biografia',
    summary: 'O primeiro volume da monumental e premiada biografia de Getúlio Vargas escrita por Lira Neto, que cobre o período formativo do líder gaúcho. O livro narra com rigor histórico e fluidez narrativa desde o nascimento de Getúlio no interior do Rio Grande do Sul até sua ascensão meteórica ao poder nacional na Revolução de 1930. O autor desvenda a personalidade enigmática, a formação intelectual e a astúcia política de Vargas, mostrando como ele soube ler os sinais de seu tempo para derrubar a República Velha e iniciar uma nova era na história do Brasil. É um mergulho profundo nos bastidores da política e na alma de um dos homens mais influentes do país.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'bio-2',
    title: 'José Lins do Rego – ficção completa',
    category: 'Biografia',
    summary: 'Uma visão abrangente e profunda da vida e da obra de um dos maiores expoentes do regionalismo literário brasileiro. O livro explora as raízes afetivas e sociais de José Lins do Rego no engenho de açúcar paraibano, sua relação complexa com o modernismo e como ele transmutou suas memórias de infância em clássicos imperecíveis como "Menino de Engenho" e "Fogo Morto". A obra imortaliza o ciclo da cana-de-açúcar na nossa literatura, mostrando como a biografia do autor está intrinsecamente ligada à sua ficção, criando um retrato vívido e melancólico da decadência dos antigos engenhos e da força da terra nordestina.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'bio-3',
    title: 'Soldados e marinheiros do Brasil',
    category: 'Biografia',
    summary: 'Este livro reúne perfis biográficos inspiradores de grandes heróis e estrategistas da Marinha e do Exército Brasileiro que moldaram a soberania nacional. O autor destaca as trajetórias heroicas de figuras como o Duque de Caxias e o Almirante Tamandaré, analisando suas atuações decisivas em momentos críticos como a Guerra da Independência, a Guerra do Paraguai e a consolidação das fronteiras. A obra celebra o compromisso ético, a bravura e o espírito de sacrifício desses militares, oferecendo uma visão sobre como suas vidas e decisões foram fundamentais para a manutenção da integridade territorial e da unidade do Brasil ao longo dos séculos.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'bio-4',
    title: 'Luis Carlos Prestes',
    category: 'Biografia',
    summary: 'Uma biografia detalhada, rigorosa e fascinante de Luis Carlos Prestes, o "Cavaleiro da Esperança", que se tornou uma das figuras mais místicas, amadas e controversas da política brasileira no século XX. O livro narra a epopeia incrível da Coluna Prestes, seu exílio transformador na União Soviética, sua prisão brutal durante o Estado Novo e sua longa e resiliente atuação como líder do Partido Comunista Brasileiro. Oferece um retrato complexo e humano do homem por trás da ideologia, explorando suas convicções inabaláveis, seus sacrifícios pessoais e seu impacto duradouro no imaginário político e social do Brasil contemporâneo.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'bio-5',
    title: 'História da guerra entre a Tríplice Aliança e o Paraguai',
    category: 'Biografia',
    summary: 'Uma biografia coletiva e analítica que mergulha nos principais personagens, líderes e nações envolvidas no maior e mais sangrento conflito armado da história da América do Sul. O livro explora as motivações complexas de Solano López, a formação estratégica da Tríplice Aliança e o papel de comando de figuras como Caxias, Mitre e Flores. Oferece uma visão equilibrada e profunda sobre as causas geopolíticas, as batalhas decisivas e as consequências traumáticas e duradouras dessa guerra para o desenvolvimento e as relações entre Brasil, Argentina, Uruguai e Paraguai, analisando o impacto humano e político do conflito.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'bio-6',
    title: 'A bandeira nacional',
    category: 'Biografia',
    summary: 'A "biografia" histórica e simbólica do pavilhão nacional, o símbolo máximo da soberania e da identidade brasileira. O livro detalha minuciosamente a história da criação da bandeira logo após a Proclamação da República, o significado profundo de suas cores, o simbolismo astronômico das estrelas e a influência decisiva do pensamento positivista em seu lema "Ordem e Progresso". É um estudo fascinante sobre como um símbolo visual é construído e ressignificado ao longo do tempo para representar os ideais, a história e as aspirações de um povo, servindo como um pilar da unidade e do orgulho nacional.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  },
  {
    id: 'bio-7',
    title: 'História moderna, contemporânea e do Brasil',
    category: 'Biografia',
    summary: 'Uma obra abrangente que biografa os grandes movimentos sociais, as revoluções políticas e os personagens icônicos que moldaram o mundo moderno e a trajetória do Brasil. O autor traça um panorama histórico rigoroso desde o Renascimento e as Grandes Navegações até os desafios complexos da era contemporânea, destacando como as mudanças econômicas, as inovações tecnológicas e as figuras históricas de destaque influenciaram a formação da sociedade atual. Serve como um guia essencial e reflexivo para entender as raízes do presente através de uma análise profunda do passado, conectando a história global com a realidade brasileira.',
    coverUrl: 'https://m.media-amazon.com/images/I/51-z-z-N1L._SY445_SX342_.jpg'
  }
];
