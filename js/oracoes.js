/*
 * Vita Orationis — textos das orações
 *
 * Cada oração tem uma lista de "versos". Cada verso tem três linhas:
 *   pt → português
 *   la → latim (aparece em amarelo)
 *   (a pronúncia vem do dicionário js/pronuncia.js, palavra por palavra)
 *   liga → posições das palavras ligadas por ‿ na pronúncia
 *
 * Na pronúncia:
 *   - o acento agudo (´) marca a sílaba tônica: "nóster", "tchélis"
 *   - \n quebra a linha (usado nos hinos)
 *   - vr: "V" ou "R" marca versículo (℣) e resposta (℟)
 *   - { rubrica: "…" } é uma indicação, não rezada em três línguas
 *   - { secao: "…", secaoLatim: "…" } é um subtítulo dentro da oração
 *   - { intencao: true } mostra a intenção do mês atual (ver js/intencoes.js)
 *   - { incluir: "id" } repete aqui outra oração inteira (vezes: "10 vezes" opcional)
 *   - { misterio: "título", ordem: "1º Mistério Gozoso" } é uma dezena do Rosário
 *   - { rotulo: "…" } pequeno título (ex.: "Nas contas grandes")
 *   - { rubrica: "(10 vezes)", vezes: true } indicação de repetição
 *   - { texto: "…" } parágrafo explicativo só em português
 *   - meditacao (dentro de uma dezena) é lida só em português
 *   - referencia / evangelho / oracaoMeditacao (dentro de uma dezena): meditação recolhida, só em português
 *   - nota: frase opcional sob o título (origem da oração)
 *   - o sinal ‿ junta palavras que se dizem numa emissão só: "kui‿és"
 *
 * Regras de pronúncia usadas (latim eclesiástico, à italiana):
 *   c antes de e, i, ae, oe → "tch"   (caeli → tchéli)
 *   g antes de e, i         → "dj"    (regina → redjína)
 *   sc antes de e, i        → "ch"    (descendit → dechéndit)
 *   gn                      → "nh"    (regnum → rénhum)
 *   qu                      → "ku"    (qui → kui)
 *   ti + vogal              → "tsi"   (gratia → grátsia)
 *   h                       → mudo    (hodie → ódie)
 *   ae, oe                  → "é"     (nostrae → nóstre)
 *   s entre vogais          → "z"     (Iesus → Iézus)
 */

const ORACOES = [
  {
    "id": "sinal-da-cruz",
    "titulo": "Pelo Sinal da Santa Cruz",
    "tituloLatim": "Per Signum Crucis",
    "versos": [
      {
        "pt": "Pelo sinal da Santa Cruz,",
        "la": "Per signum Crucis"
      },
      {
        "pt": "livrai-nos, Deus, Nosso Senhor, dos nossos inimigos.",
        "la": "de inimicis nostris libera nos, Deus noster.",
        "liga": [
          0
        ]
      },
      {
        "pt": "Em nome do Pai e do Filho e do Espírito Santo.",
        "la": "In nomine Patris, et Filii, et Spiritus Sancti."
      },
      {
        "pt": "Amém.",
        "la": "Amen."
      }
    ]
  },
  {
    "id": "pai-nosso",
    "titulo": "Pai Nosso",
    "tituloLatim": "Pater Noster",
    "versos": [
      {
        "pt": "Pai nosso, que estais nos céus,",
        "la": "Pater noster, qui es in caelis,",
        "liga": [
          2
        ]
      },
      {
        "pt": "santificado seja o vosso nome;",
        "la": "sanctificetur nomen tuum."
      },
      {
        "pt": "venha a nós o vosso reino;",
        "la": "Adveniat regnum tuum."
      },
      {
        "pt": "seja feita a vossa vontade,",
        "la": "Fiat voluntas tua,"
      },
      {
        "pt": "assim na terra como no céu.",
        "la": "sicut in caelo et in terra.",
        "liga": [
          0,
          2,
          3
        ]
      },
      {
        "pt": "O pão nosso de cada dia nos dai hoje;",
        "la": "Panem nostrum quotidianum da nobis hodie;"
      },
      {
        "pt": "perdoai-nos as nossas ofensas,",
        "la": "et dimitte nobis debita nostra,"
      },
      {
        "pt": "assim como nós perdoamos a quem nos tem ofendido;",
        "la": "sicut et nos dimittimus debitoribus nostris;",
        "liga": [
          0
        ]
      },
      {
        "pt": "e não nos deixeis cair em tentação,",
        "la": "et ne nos inducas in tentationem,",
        "liga": [
          3
        ]
      },
      {
        "pt": "mas livrai-nos do mal.",
        "la": "sed libera nos a malo.",
        "liga": [
          2
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen."
      }
    ]
  },
  {
    "id": "ave-maria",
    "titulo": "Ave Maria",
    "tituloLatim": "Ave Maria",
    "versos": [
      {
        "pt": "Ave Maria, cheia de graça,",
        "la": "Ave Maria, gratia plena,"
      },
      {
        "pt": "o Senhor é convosco;",
        "la": "Dominus tecum."
      },
      {
        "pt": "bendita sois vós entre as mulheres,",
        "la": "Benedicta tu in mulieribus,",
        "liga": [
          1
        ]
      },
      {
        "pt": "e bendito é o fruto do vosso ventre, Jesus.",
        "la": "et benedictus fructus ventris tui, Iesus."
      },
      {
        "pt": "Santa Maria, Mãe de Deus,",
        "la": "Sancta Maria, Mater Dei,"
      },
      {
        "pt": "rogai por nós, pecadores,",
        "la": "ora pro nobis peccatoribus,"
      },
      {
        "pt": "agora e na hora da nossa morte.",
        "la": "nunc et in hora mortis nostrae.",
        "liga": [
          0,
          1
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen."
      }
    ]
  },
  {
    "id": "gloria",
    "titulo": "Glória ao Pai",
    "tituloLatim": "Gloria Patri",
    "versos": [
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto."
      },
      {
        "pt": "Como era no princípio, agora e sempre,",
        "la": "Sicut erat in principio, et nunc, et semper,",
        "liga": [
          0,
          1
        ]
      },
      {
        "pt": "pelos séculos dos séculos. Amém.",
        "la": "et in saecula saeculorum. Amen.",
        "liga": [
          0
        ]
      }
    ]
  },
  {
    "id": "credo",
    "titulo": "Credo",
    "tituloLatim": "Symbolum Apostolorum",
    "versos": [
      {
        "pt": "Creio em Deus Pai todo-poderoso,",
        "la": "Credo in Deum Patrem omnipotentem,",
        "liga": [
          0
        ]
      },
      {
        "pt": "criador do céu e da terra;",
        "la": "Creatorem caeli et terrae.",
        "liga": [
          1
        ]
      },
      {
        "pt": "e em Jesus Cristo, seu único Filho, nosso Senhor;",
        "la": "Et in Iesum Christum, Filium eius unicum, Dominum nostrum,",
        "liga": [
          0
        ]
      },
      {
        "pt": "que foi concebido pelo poder do Espírito Santo;",
        "la": "qui conceptus est de Spiritu Sancto,",
        "liga": [
          1
        ]
      },
      {
        "pt": "nasceu da Virgem Maria;",
        "la": "natus ex Maria Virgine,",
        "liga": [
          0
        ]
      },
      {
        "pt": "padeceu sob Pôncio Pilatos,",
        "la": "passus sub Pontio Pilato,"
      },
      {
        "pt": "foi crucificado, morto e sepultado;",
        "la": "crucifixus, mortuus, et sepultus,"
      },
      {
        "pt": "desceu à mansão dos mortos;",
        "la": "descendit ad inferos,",
        "liga": [
          1
        ]
      },
      {
        "pt": "ressuscitou ao terceiro dia;",
        "la": "tertia die resurrexit a mortuis,",
        "liga": [
          2
        ]
      },
      {
        "pt": "subiu aos céus;",
        "la": "ascendit ad caelos,"
      },
      {
        "pt": "está sentado à direita de Deus Pai todo-poderoso,",
        "la": "sedet ad dexteram Dei Patris omnipotentis,"
      },
      {
        "pt": "donde há de vir a julgar os vivos e os mortos.",
        "la": "inde venturus est iudicare vivos et mortuos.",
        "liga": [
          1
        ]
      },
      {
        "pt": "Creio no Espírito Santo,",
        "la": "Credo in Spiritum Sanctum,",
        "liga": [
          0
        ]
      },
      {
        "pt": "na santa Igreja católica,",
        "la": "sanctam Ecclesiam catholicam,"
      },
      {
        "pt": "na comunhão dos santos,",
        "la": "sanctorum communionem,"
      },
      {
        "pt": "na remissão dos pecados,",
        "la": "remissionem peccatorum,"
      },
      {
        "pt": "na ressurreição da carne,",
        "la": "carnis resurrectionem,"
      },
      {
        "pt": "na vida eterna. Amém.",
        "la": "vitam aeternam. Amen."
      }
    ]
  },
  {
    "id": "salve-rainha",
    "titulo": "Salve Rainha",
    "tituloLatim": "Salve Regina",
    "versos": [
      {
        "pt": "Salve, Rainha, Mãe de misericórdia,",
        "la": "Salve, Regina, Mater misericordiae,"
      },
      {
        "pt": "vida, doçura e esperança nossa, salve!",
        "la": "vita, dulcedo, et spes nostra, salve."
      },
      {
        "pt": "A vós bradamos, os degredados filhos de Eva.",
        "la": "Ad te clamamus, exsules filii Hevae.",
        "liga": [
          0
        ]
      },
      {
        "pt": "A vós suspiramos, gemendo e chorando neste vale de lágrimas.",
        "la": "Ad te suspiramus, gementes et flentes in hac lacrimarum valle.",
        "liga": [
          0,
          6
        ]
      },
      {
        "pt": "Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei.",
        "la": "Eia, ergo, advocata nostra, illos tuos misericordes oculos ad nos converte."
      },
      {
        "pt": "E depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre.",
        "la": "Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende.",
        "liga": [
          7
        ]
      },
      {
        "pt": "Ó clemente, ó piedosa, ó doce sempre Virgem Maria.",
        "la": "O clemens, O pia, O dulcis Virgo Maria."
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "vr": "R"
      }
    ]
  },
  {
    "id": "angelus",
    "titulo": "Angelus",
    "tituloLatim": "Angelus Domini",
    "versos": [
      {
        "pt": "O Anjo do Senhor anunciou a Maria.",
        "la": "Angelus Domini nuntiavit Mariae.",
        "vr": "V"
      },
      {
        "pt": "E ela concebeu do Espírito Santo.",
        "la": "Et concepit de Spiritu Sancto.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Eis aqui a serva do Senhor.",
        "la": "Ecce ancilla Domini.",
        "vr": "V",
        "liga": [
          0
        ]
      },
      {
        "pt": "Faça-se em mim segundo a vossa palavra.",
        "la": "Fiat mihi secundum verbum tuum.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "E o Verbo se fez carne.",
        "la": "Et Verbum caro factum est.",
        "vr": "V",
        "liga": [
          3
        ]
      },
      {
        "pt": "E habitou entre nós.",
        "la": "Et habitavit in nobis.",
        "vr": "R",
        "liga": [
          0,
          1
        ]
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus."
      },
      {
        "pt": "Infundi, Senhor, como vos pedimos, a vossa graça em nossas almas,",
        "la": "Gratiam tuam, quaesumus, Domine, mentibus nostris infunde;"
      },
      {
        "pt": "para que nós, que pela anunciação do Anjo conhecemos a encarnação de Jesus Cristo, vosso Filho,",
        "la": "ut qui, Angelo nuntiante, Christi Filii tui incarnationem cognovimus,"
      },
      {
        "pt": "por sua paixão e morte na cruz sejamos conduzidos à glória da ressurreição.",
        "la": "per passionem eius et crucem ad resurrectionis gloriam perducamur."
      },
      {
        "pt": "Pelo mesmo Cristo, Senhor nosso. Amém.",
        "la": "Per eundem Christum Dominum nostrum. Amen."
      }
    ]
  },
  {
    "id": "ave-estrela",
    "titulo": "Ave Estrela",
    "tituloLatim": "Ave Maris Stella",
    "versos": [
      {
        "pt": "Ave, Estrela do mar,\nsanta Mãe de Deus,",
        "la": "Ave maris stella,\nDei Mater alma,"
      },
      {
        "pt": "e sempre Virgem,\nfeliz porta do céu.",
        "la": "atque semper Virgo,\nfelix caeli porta."
      },
      {
        "pt": "Recebendo aquele Ave\nda boca de Gabriel,",
        "la": "Sumens illud Ave\nGabrielis ore,"
      },
      {
        "pt": "firma-nos na paz,\nmudando o nome de Eva.",
        "la": "funda nos in pace,\nmutans Evae nomen.",
        "liga": [
          1
        ]
      },
      {
        "pt": "Rompe as cadeias dos réus,\ndá luz aos cegos,",
        "la": "Solve vincla reis,\nprofer lumen caecis,"
      },
      {
        "pt": "afasta os nossos males,\npede para nós todo bem.",
        "la": "mala nostra pelle,\nbona cuncta posce."
      },
      {
        "pt": "Mostra que és mãe:\nreceba por ti as preces",
        "la": "Monstra te esse matrem,\nsumat per te preces,",
        "liga": [
          1
        ]
      },
      {
        "pt": "aquele que, por nós nascido,\nquis ser teu Filho.",
        "la": "qui pro nobis natus\ntulit esse tuus."
      },
      {
        "pt": "Virgem singular,\nmansa entre todas,",
        "la": "Virgo singularis,\ninter omnes mitis,"
      },
      {
        "pt": "a nós, livres das culpas,\nfaze-nos mansos e castos.",
        "la": "nos culpis solutos\nmites fac et castos.",
        "liga": [
          4
        ]
      },
      {
        "pt": "Dá-nos vida pura,\nprepara caminho seguro,",
        "la": "Vitam praesta puram,\niter para tutum,"
      },
      {
        "pt": "para que, vendo Jesus,\nsempre nos alegremos juntos.",
        "la": "ut videntes Iesum\nsemper collaetemur."
      },
      {
        "pt": "Louvor a Deus Pai,\nglória ao Cristo altíssimo,",
        "la": "Sit laus Deo Patri,\nsummo Christo decus,"
      },
      {
        "pt": "e ao Espírito Santo:\naos três, uma só honra. Amém.",
        "la": "Spiritui Sancto,\ntribus honor unus. Amen."
      }
    ]
  },
  {
    "id": "ladainha",
    "titulo": "Ladainha de Nossa Senhora",
    "tituloLatim": "Litaniae Lauretanae",
    "versos": [
      {
        "pt": "Senhor, tende piedade de nós.",
        "la": "Kyrie, eleison."
      },
      {
        "pt": "Cristo, tende piedade de nós.",
        "la": "Christe, eleison."
      },
      {
        "pt": "Senhor, tende piedade de nós.",
        "la": "Kyrie, eleison."
      },
      {
        "pt": "Cristo, ouvi-nos.",
        "la": "Christe, audi nos."
      },
      {
        "pt": "Cristo, atendei-nos.",
        "la": "Christe, exaudi nos."
      },
      {
        "pt": "Deus Pai do céu, tende piedade de nós.",
        "la": "Pater de caelis, Deus, miserere nobis."
      },
      {
        "pt": "Deus Filho, Redentor do mundo, tende piedade de nós.",
        "la": "Fili, Redemptor mundi, Deus, miserere nobis."
      },
      {
        "pt": "Deus Espírito Santo, tende piedade de nós.",
        "la": "Spiritus Sancte, Deus, miserere nobis."
      },
      {
        "pt": "Santíssima Trindade, que sois um só Deus, tende piedade de nós.",
        "la": "Sancta Trinitas, unus Deus, miserere nobis."
      },
      {
        "pt": "Santa Maria, rogai por nós.",
        "la": "Sancta Maria, ora pro nobis."
      },
      {
        "pt": "Santa Mãe de Deus, rogai por nós.",
        "la": "Sancta Dei Genetrix, ora pro nobis."
      },
      {
        "pt": "Santa Virgem das virgens, rogai por nós.",
        "la": "Sancta Virgo virginum, ora pro nobis."
      },
      {
        "pt": "Mãe de Cristo, rogai por nós.",
        "la": "Mater Christi, ora pro nobis."
      },
      {
        "pt": "Mãe da Igreja, rogai por nós.",
        "la": "Mater Ecclesiae, ora pro nobis."
      },
      {
        "pt": "Mãe de misericórdia, rogai por nós.",
        "la": "Mater misericordiae, ora pro nobis."
      },
      {
        "pt": "Mãe da divina graça, rogai por nós.",
        "la": "Mater divinae gratiae, ora pro nobis."
      },
      {
        "pt": "Mãe da esperança, rogai por nós.",
        "la": "Mater spei, ora pro nobis."
      },
      {
        "pt": "Mãe puríssima, rogai por nós.",
        "la": "Mater purissima, ora pro nobis."
      },
      {
        "pt": "Mãe castíssima, rogai por nós.",
        "la": "Mater castissima, ora pro nobis."
      },
      {
        "pt": "Mãe sempre virgem, rogai por nós.",
        "la": "Mater inviolata, ora pro nobis."
      },
      {
        "pt": "Mãe imaculada, rogai por nós.",
        "la": "Mater intemerata, ora pro nobis."
      },
      {
        "pt": "Mãe amável, rogai por nós.",
        "la": "Mater amabilis, ora pro nobis."
      },
      {
        "pt": "Mãe admirável, rogai por nós.",
        "la": "Mater admirabilis, ora pro nobis."
      },
      {
        "pt": "Mãe do bom conselho, rogai por nós.",
        "la": "Mater boni consilii, ora pro nobis."
      },
      {
        "pt": "Mãe do Criador, rogai por nós.",
        "la": "Mater Creatoris, ora pro nobis."
      },
      {
        "pt": "Mãe do Salvador, rogai por nós.",
        "la": "Mater Salvatoris, ora pro nobis."
      },
      {
        "pt": "Virgem prudentíssima, rogai por nós.",
        "la": "Virgo prudentissima, ora pro nobis."
      },
      {
        "pt": "Virgem venerável, rogai por nós.",
        "la": "Virgo veneranda, ora pro nobis."
      },
      {
        "pt": "Virgem louvável, rogai por nós.",
        "la": "Virgo praedicanda, ora pro nobis."
      },
      {
        "pt": "Virgem poderosa, rogai por nós.",
        "la": "Virgo potens, ora pro nobis."
      },
      {
        "pt": "Virgem clemente, rogai por nós.",
        "la": "Virgo clemens, ora pro nobis."
      },
      {
        "pt": "Virgem fiel, rogai por nós.",
        "la": "Virgo fidelis, ora pro nobis."
      },
      {
        "pt": "Espelho de justiça, rogai por nós.",
        "la": "Speculum iustitiae, ora pro nobis."
      },
      {
        "pt": "Sede da sabedoria, rogai por nós.",
        "la": "Sedes sapientiae, ora pro nobis."
      },
      {
        "pt": "Causa da nossa alegria, rogai por nós.",
        "la": "Causa nostrae laetitiae, ora pro nobis."
      },
      {
        "pt": "Vaso espiritual, rogai por nós.",
        "la": "Vas spirituale, ora pro nobis."
      },
      {
        "pt": "Vaso honorífico, rogai por nós.",
        "la": "Vas honorabile, ora pro nobis."
      },
      {
        "pt": "Vaso insigne de devoção, rogai por nós.",
        "la": "Vas insigne devotionis, ora pro nobis."
      },
      {
        "pt": "Rosa mística, rogai por nós.",
        "la": "Rosa mystica, ora pro nobis."
      },
      {
        "pt": "Torre de Davi, rogai por nós.",
        "la": "Turris Davidica, ora pro nobis."
      },
      {
        "pt": "Torre de marfim, rogai por nós.",
        "la": "Turris eburnea, ora pro nobis."
      },
      {
        "pt": "Casa de ouro, rogai por nós.",
        "la": "Domus aurea, ora pro nobis."
      },
      {
        "pt": "Arca da aliança, rogai por nós.",
        "la": "Foederis arca, ora pro nobis."
      },
      {
        "pt": "Porta do céu, rogai por nós.",
        "la": "Ianua caeli, ora pro nobis."
      },
      {
        "pt": "Estrela da manhã, rogai por nós.",
        "la": "Stella matutina, ora pro nobis."
      },
      {
        "pt": "Saúde dos enfermos, rogai por nós.",
        "la": "Salus infirmorum, ora pro nobis."
      },
      {
        "pt": "Refúgio dos pecadores, rogai por nós.",
        "la": "Refugium peccatorum, ora pro nobis."
      },
      {
        "pt": "Conforto dos migrantes, rogai por nós.",
        "la": "Solacium migrantium, ora pro nobis."
      },
      {
        "pt": "Consoladora dos aflitos, rogai por nós.",
        "la": "Consolatrix afflictorum, ora pro nobis."
      },
      {
        "pt": "Auxílio dos cristãos, rogai por nós.",
        "la": "Auxilium Christianorum, ora pro nobis."
      },
      {
        "pt": "Rainha dos Anjos, rogai por nós.",
        "la": "Regina Angelorum, ora pro nobis."
      },
      {
        "pt": "Rainha dos Patriarcas, rogai por nós.",
        "la": "Regina Patriarcharum, ora pro nobis."
      },
      {
        "pt": "Rainha dos Profetas, rogai por nós.",
        "la": "Regina Prophetarum, ora pro nobis."
      },
      {
        "pt": "Rainha dos Apóstolos, rogai por nós.",
        "la": "Regina Apostolorum, ora pro nobis."
      },
      {
        "pt": "Rainha dos Mártires, rogai por nós.",
        "la": "Regina Martyrum, ora pro nobis."
      },
      {
        "pt": "Rainha dos Confessores, rogai por nós.",
        "la": "Regina Confessorum, ora pro nobis."
      },
      {
        "pt": "Rainha das Virgens, rogai por nós.",
        "la": "Regina Virginum, ora pro nobis."
      },
      {
        "pt": "Rainha de todos os Santos, rogai por nós.",
        "la": "Regina Sanctorum omnium, ora pro nobis."
      },
      {
        "pt": "Rainha concebida sem pecado original, rogai por nós.",
        "la": "Regina sine labe originali concepta, ora pro nobis."
      },
      {
        "pt": "Rainha assunta ao céu, rogai por nós.",
        "la": "Regina in caelum assumpta, ora pro nobis."
      },
      {
        "pt": "Rainha do sacratíssimo Rosário, rogai por nós.",
        "la": "Regina sacratissimi Rosarii, ora pro nobis."
      },
      {
        "pt": "Rainha da família, rogai por nós.",
        "la": "Regina familiae, ora pro nobis."
      },
      {
        "pt": "Rainha da paz, rogai por nós.",
        "la": "Regina pacis, ora pro nobis."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, perdoai-nos, Senhor.",
        "la": "Agnus Dei, qui tollis peccata mundi, parce nobis, Domine."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, ouvi-nos, Senhor.",
        "la": "Agnus Dei, qui tollis peccata mundi, exaudi nos, Domine."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade de nós.",
        "la": "Agnus Dei, qui tollis peccata mundi, miserere nobis."
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus."
      },
      {
        "pt": "Concedei a vossos servos, nós vos pedimos, Senhor Deus, perpétua saúde de alma e de corpo;",
        "la": "Concede nos famulos tuos, quaesumus, Domine Deus, perpetua mentis et corporis sanitate gaudere:"
      },
      {
        "pt": "e, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria,",
        "la": "et gloriosa beatae Mariae semper Virginis intercessione,"
      },
      {
        "pt": "livrai-nos da presente tristeza e dai-nos gozar da eterna alegria.",
        "la": "a praesenti liberari tristitia, et aeterna perfrui laetitia."
      },
      {
        "pt": "Por Cristo, Senhor nosso. Amém.",
        "la": "Per Christum Dominum nostrum. Amen."
      }
    ]
  },
  {
    "id": "coroinha",
    "titulo": "Coroinha de Nossa Senhora",
    "tituloLatim": "Corona Parva B. M. V.",
    "nota": "Do Tratado da Verdadeira Devoção à Santíssima Virgem, de São Luís Maria Grignion de Montfort",
    "versos": [
      {
        "pt": "Concedei-me que Vos louve, Virgem Sagrada.",
        "la": "Dignare me laudare te, Virgo sacrata.",
        "vr": "V"
      },
      {
        "pt": "Dai-me valor contra os vossos inimigos.",
        "la": "Da mihi virtutem contra hostes tuos.",
        "vr": "R"
      },
      {
        "rubrica": "Credo…"
      },
      {
        "secao": "I · Coroa de Excelência",
        "secaoLatim": "Corona Excellentiae"
      },
      {
        "rubrica": "Pai Nosso…"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Sois Bem-aventurada, Virgem Maria, que levastes em vosso seio o Senhor, Criador do mundo; destes à luz a Quem Vos formou, e sois Virgem perpétua.",
        "la": "Beata es, Virgo Maria, quae Dominum portasti, Creatorem mundi; genuisti qui te fecit, et in aeternum permanes Virgo.",
        "liga": [
          0,
          13
        ]
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Ó Santa e imaculada virgindade, não sei com que louvores Vos possa exaltar; pois quem os céus não puderam conter, Vós O levastes em vosso seio.",
        "la": "O sancta et immaculata virginitas, quibus te laudibus efferam nescio: quia quem caeli capere non poterant, tuo gremio contulisti.",
        "liga": [
          1
        ]
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Sois toda formosa, Virgem Maria, e não há mancha original em vós.",
        "la": "Tota pulchra es, Virgo Maria, et macula originalis non est in te.",
        "liga": [
          1,
          8,
          9
        ]
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Possuís, ó Virgem Maria, tantos privilégios, quantas são as estrelas no céu.",
        "la": "Plura habes, o Virgo, privilegia quam sidera caelum.",
        "liga": [
          0
        ]
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Glória ao Pai…"
      },
      {
        "secao": "II · Coroa de Poder",
        "secaoLatim": "Corona Potentiae"
      },
      {
        "rubrica": "Pai Nosso…"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, imperatriz do céu, conduzi-nos convosco aos gozos do paraíso.",
        "la": "Gloria tibi, imperatrix caelorum: duc nos tecum ad gaudia paradisi."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, tesoureira das graças do Senhor, dai-nos parte no vosso tesouro.",
        "la": "Gloria tibi, thesauraria gratiarum Domini: fac nos participes thesauri tui."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, medianeira entre Deus e os homens, tornai-nos propício o Todo-poderoso.",
        "la": "Gloria tibi, mediatrix inter Deum et hominem: fac nobis propitium Omnipotentem.",
        "liga": [
          5
        ]
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, que esmagais as heresias e o demônio: sede nossa guia piedosa.",
        "la": "Gloria tibi, quae haereses et daemones conteris: esto nobis pia dux."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Glória ao Pai…"
      },
      {
        "secao": "III · Coroa de Bondade",
        "secaoLatim": "Corona Bonitatis"
      },
      {
        "rubrica": "Pai Nosso…"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, refúgio dos pecadores; intercedei por nós junto do Senhor.",
        "la": "Gloria tibi, refugium peccatorum: intercede pro nobis ad Dominum."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, Mãe dos órfãos; fazei que nos seja propício o Pai Todo-Poderoso.",
        "la": "Gloria tibi, orphanorum mater: fac nobis propitium Patrem omnipotentem."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, alegria dos justos; conduzi-nos convosco às alegrias do céu.",
        "la": "Gloria tibi, laetitia iustorum: duc nos tecum ad gaudia caeli."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, nossa auxiliadora mui prestimosa na vida e na morte; conduzi-nos convosco para o reino do céu.",
        "la": "Gloria tibi, in vita et in morte promptissima adiutrix: duc nos tecum ad regnum caeli.",
        "liga": [
          3,
          4
        ]
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "vr": "R"
      },
      {
        "rubrica": "Glória ao Pai…"
      },
      {
        "secao": "Oração final",
        "secaoLatim": "Oratio"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus."
      },
      {
        "pt": "Ave, Maria, Filha de Deus Pai;\nAve, Maria, Mãe de Deus Filho;",
        "la": "Ave, Maria, Filia Dei Patris;\nAve, Maria, Mater Dei Filii;"
      },
      {
        "pt": "Ave, Maria, Esposa do Espírito Santo;\nAve, Maria, templo da Santíssima Trindade;",
        "la": "Ave, Maria, Sponsa Spiritus Sancti;\nAve, Maria, Templum totius Trinitatis;"
      },
      {
        "pt": "Ave, Maria, Senhora minha, meu bem, meu amor, Rainha do meu coração,",
        "la": "Ave, Maria, Domina mea, bonum meum, dilectio mea, regina cordis mei,"
      },
      {
        "pt": "Mãe, vida, doçura e esperança minha mui querida, meu coração e minha alma.",
        "la": "mater, vita, dulcedo et spes mea carissima, cor meum et anima mea!",
        "liga": [
          2,
          9
        ]
      },
      {
        "pt": "Sou todo vosso, e tudo o que possuo é vosso, ó Virgem sobre todos bendita.",
        "la": "Sum totus tuus, et omnia mea tua sunt, o Virgo super omnia benedicta.",
        "liga": [
          3
        ]
      },
      {
        "pt": "Esteja, pois, em mim a vossa alma para engrandecer o Senhor;",
        "la": "Sit ergo in me anima tua ut magnificet Dominum;",
        "liga": [
          0,
          1
        ]
      },
      {
        "pt": "esteja em mim vosso espírito para rejubilar em Deus.",
        "la": "sit in me spiritus tuus ut exsultet in Deo.",
        "liga": [
          0,
          6
        ]
      },
      {
        "pt": "Colocai-Vos, ó Virgem fiel, como selo sobre o meu coração,",
        "la": "Pone te, o Virgo fidelis, ut signaculum super cor meum,"
      },
      {
        "pt": "para que, em Vós e por Vós, seja eu achado fiel a Deus.",
        "la": "ut in te et per te Deo fidelis inveniar.",
        "liga": [
          0,
          2
        ]
      },
      {
        "pt": "Concedei, ó Mãe de misericórdia, que me encontre no número daqueles",
        "la": "Da, o Mater misericordiae, ut inter illos numerer",
        "liga": [
          4
        ]
      },
      {
        "pt": "que amais, ensinais, guiais, sustentais e protegeis como filhos.",
        "la": "quos tamquam filios amas, doces, dirigis, foves et protegis."
      },
      {
        "pt": "Fazei que, por vosso amor, despreze todas as consolações da terra e aspire só às celestes;",
        "la": "Fac ut amore tui despiciam omnes terrenas consolationes et solis caelestibus inhaeream,",
        "liga": [
          1
        ]
      },
      {
        "pt": "até que, para glória do Pai, Jesus Cristo, vosso Filho, seja formado em mim, pelo Espírito Santo, vosso Esposo fidelíssimo, e por Vós, sua Esposa mui fiel.",
        "la": "donec per Spiritum Sanctum, fidelissimum Sponsum tuum, et per te, fidelissimam ipsius sponsam, formetur in me Iesus Christus ad gloriam Patris.",
        "liga": [
          13
        ]
      },
      {
        "pt": "Assim seja.",
        "la": "Amen."
      },
      {
        "secao": "À vossa proteção",
        "secaoLatim": "Sub tuum praesidium"
      },
      {
        "pt": "À vossa proteção recorremos, santa Mãe de Deus;",
        "la": "Sub tuum praesidium confugimus, sancta Dei Genetrix;"
      },
      {
        "pt": "não desprezeis as nossas súplicas em nossas necessidades;",
        "la": "nostras deprecationes ne despicias in necessitatibus nostris;",
        "liga": [
          3
        ]
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Amém.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta. Amen.",
        "liga": [
          0,
          8
        ]
      }
    ]
  },
  {
    "id": "oficio-imaculada",
    "titulo": "Ofício da Imaculada Conceição",
    "tituloLatim": "Officium Parvum de Immaculata Conceptione",
    "versos": [
      {
        "rubrica": "Pelo Sinal da Santa Cruz…"
      },
      {
        "pt": "Deus vos salve, filha de Deus Pai!\nDeus vos salve, mãe de Deus Filho!\nDeus vos salve, esposa do Espírito Santo!\nDeus vos salve, sacrário da Santíssima Trindade!",
        "la": "Ave, Filia Dei Patris!\nAve, Mater Dei Filii!\nAve, Sponsa Spiritus Sancti!\nAve, Sacrarium totius Trinitatis!"
      },
      {
        "secao": "Matinas",
        "secaoLatim": "Ad Matutinum"
      },
      {
        "pt": "Eia, meus lábios, anunciai agora os louvores e os elogios da bem-aventurada Virgem.",
        "la": "Eia, mea labia, nunc annuntiate laudes et praeconia Virginis beatae.",
        "liga": [
          3
        ]
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "vr": "V",
        "liga": [
          1
        ]
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "vr": "R",
        "liga": [
          0,
          1,
          8
        ]
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Senhora do mundo,\nRainha dos céus;\nsalve, Virgem das virgens,\nestrela da manhã.",
        "la": "Salve, mundi Domina,\ncaelorum Regina:\nSalve, Virgo virginum,\nstella matutina."
      },
      {
        "pt": "Salve, cheia de graça,\nclara de luz divina;\nem auxílio do mundo,\nSenhora, apressai-vos.",
        "la": "Salve, plena gratia,\nclara luce divina.\nMundi in auxilium,\nDomina, festina.",
        "liga": [
          6,
          7
        ]
      },
      {
        "pt": "Desde a eternidade o Senhor\nvos predestinou\npara Mãe do Verbo unigênito,\npelo qual criou",
        "la": "Ab aeterno Dominus\nte praeordinavit\nmatrem unigeniti\nVerbi, quo creavit",
        "liga": [
          0
        ]
      },
      {
        "pt": "a terra, o mar e os céus;\ne vos adornou, formosa,\ncomo sua Esposa, vós que\nem Adão não pecastes.\nAmém.",
        "la": "terram, pontum, aethera,\nte pulchram ornavit\nsibi Sponsam, quae\nin Adam non peccavit.\nAmen.",
        "liga": [
          9
        ]
      },
      {
        "pt": "Deus a escolheu e a predestinou.",
        "la": "Elegit eam Deus, et praeelegit eam.",
        "vr": "V",
        "liga": [
          0,
          4
        ]
      },
      {
        "pt": "Fê-la habitar em seu tabernáculo.",
        "la": "In tabernaculo suo habitare fecit eam.",
        "vr": "R",
        "liga": [
          4
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "liga": [
          6
        ]
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "liga": [
          5,
          8,
          11
        ]
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "liga": [
          11
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "vr": "V",
        "liga": [
          5
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "vr": "R"
      },
      {
        "secao": "Prima (Laudes)",
        "secaoLatim": "Ad Primam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "vr": "V",
        "liga": [
          1
        ]
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "vr": "R",
        "liga": [
          0,
          1,
          8
        ]
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem sábia,\ncasa consagrada a Deus,\nadornada com a coluna de sete partes\ne com a mesa.",
        "la": "Salve, Virgo sapiens,\ndomus Deo dicata,\ncolumna septemplici\nmensaque exornata.",
        "liga": [
          8
        ]
      },
      {
        "pt": "Preservada de todo\no contágio do mundo;\nsanta desde sempre no seio\nda mãe de quem nascestes.",
        "la": "Ab omni contagio\nmundi praeservata.\nSemper sancta in utero\nmatris, ex qua nata.",
        "liga": [
          0,
          6,
          7
        ]
      },
      {
        "pt": "Vós sois a Mãe dos viventes\ne a porta dos santos,\nnova estrela de Jacó,\nSenhora dos anjos.",
        "la": "Tu Mater viventium,\net porta es sanctorum.\nNova stella Iacob,\nDomina angelorum.",
        "liga": [
          4
        ]
      },
      {
        "pt": "Terrível ao demônio\ncomo exército em ordem de batalha,\nsede o porto e o refúgio\ndos cristãos.\nAmém.",
        "la": "Zabulo terribilis\nacies castrorum.\nPortus et refugium\nsis Christianorum.\nAmen."
      },
      {
        "pt": "Ele mesmo a criou no Espírito Santo.",
        "la": "Ipse creavit illam in Spiritu Sancto.",
        "vr": "V"
      },
      {
        "pt": "E a derramou sobre todas as suas obras.",
        "la": "Et effudit illam super omnia opera sua.",
        "vr": "R",
        "liga": [
          0
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "liga": [
          6
        ]
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "liga": [
          5,
          8,
          11
        ]
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "liga": [
          11
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "vr": "V",
        "liga": [
          5
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "vr": "R"
      },
      {
        "secao": "Terça",
        "secaoLatim": "Ad Tertiam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "vr": "V",
        "liga": [
          1
        ]
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "vr": "R",
        "liga": [
          0,
          1,
          8
        ]
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, arca da aliança,\ntrono de Salomão,\nbelo arco-íris do céu,\nsarça da visão.",
        "la": "Salve, arca foederis,\nthronus Salomonis,\narcus pulcher aetheris,\nrubus visionis."
      },
      {
        "pt": "Vara que floresce do rebento,\nvelo de Gedeão,\nporta fechada da divindade\ne favo de Sansão.",
        "la": "Virga frondens germinis,\nvellus Gedeonis,\nporta clausa numinis,\nfavusque Samsonis."
      },
      {
        "pt": "Convinha que um Filho tão nobre\npreservasse\nda mancha original\nda mãe Eva",
        "la": "Decebat tam nobilem\nnatum praecavere\nab originali\nlabe matris Evae.",
        "liga": [
          5
        ]
      },
      {
        "pt": "a Mãe santa que verdadeiramente\nescolhera para si,\nnão permitindo de modo algum\nque estivesse sujeita a culpa alguma.\nAmém.",
        "la": "Almam, quam elegerat,\nGenetricem vere,\nnulli prorsus sinens\nculpae subiacere.\nAmen.",
        "liga": [
          1
        ]
      },
      {
        "pt": "Eu habito nas alturas.",
        "la": "Ego in altissimis habito.",
        "vr": "V",
        "liga": [
          0,
          1
        ]
      },
      {
        "pt": "E o meu trono está numa coluna de nuvem.",
        "la": "Et thronus meus in columna nubis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "liga": [
          6
        ]
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "liga": [
          5,
          8,
          11
        ]
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "liga": [
          11
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "vr": "V",
        "liga": [
          5
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "vr": "R"
      },
      {
        "secao": "Sexta",
        "secaoLatim": "Ad Sextam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "vr": "V",
        "liga": [
          1
        ]
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "vr": "R",
        "liga": [
          0,
          1,
          8
        ]
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem Mãe,\ntemplo da Trindade,\nalegria dos anjos,\nmorada da pureza.",
        "la": "Salve, Virgo puerpera,\ntemplum Trinitatis,\nangelorum gaudium,\ncella puritatis."
      },
      {
        "pt": "Consolo dos aflitos,\njardim de delícias,\npalmeira da paciência,\ncedro da castidade.",
        "la": "Solamen moerentium,\nhortus voluptatis,\npalma patientiae,\ncedrus castitatis."
      },
      {
        "pt": "Sois terra bendita\ne sacerdotal,\nsanta e isenta\nda culpa original.",
        "la": "Terra es benedicta\net sacerdotalis,\nsancta et immunis\nculpae originalis.",
        "liga": [
          0,
          5
        ]
      },
      {
        "pt": "Cidade do Altíssimo,\nporta oriental:\nem vós está toda a graça,\nó Virgem singular.\nAmém.",
        "la": "Civitas Altissimi,\nporta orientalis:\nin te est omnis gratia,\nVirgo singularis.\nAmen.",
        "liga": [
          2,
          5
        ]
      },
      {
        "pt": "Como o lírio entre os espinhos,",
        "la": "Sicut lilium inter spinas,",
        "vr": "V"
      },
      {
        "pt": "assim é a minha amiga entre as filhas de Adão.",
        "la": "sic amica mea inter filias Adae.",
        "vr": "R",
        "liga": [
          0
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "liga": [
          6
        ]
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "liga": [
          5,
          8,
          11
        ]
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "liga": [
          11
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "vr": "V",
        "liga": [
          5
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "vr": "R"
      },
      {
        "secao": "Noa",
        "secaoLatim": "Ad Nonam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "vr": "V",
        "liga": [
          1
        ]
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "vr": "R",
        "liga": [
          0,
          1,
          8
        ]
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, cidade de refúgio,\ntorre de Davi\nfortificada com baluartes\ne ornada de armas.",
        "la": "Salve, urbs refugii,\nturrisque munita\nDavid, propugnaculis\narmisque insignita.",
        "liga": [
          7
        ]
      },
      {
        "pt": "Na vossa conceição,\nabrasada de caridade,\no poder do dragão\nfoi por vós esmagado.",
        "la": "In conceptione\ncaritate ignita\ndraconis potestas\nest a te contrita.",
        "liga": [
          2,
          6
        ]
      },
      {
        "pt": "Ó mulher forte\ne Judite invencível!\nBela virgem Abisag,\nque aqueceis o verdadeiro Davi!",
        "la": "O mulier fortis,\net invicta Iudith!\nPulchra Abisag virgo\nverum fovens David!",
        "liga": [
          3,
          6
        ]
      },
      {
        "pt": "Raquel trouxe em seu seio\no salvador do Egito;\no Salvador do mundo\nMaria o trouxe.\nAmém.",
        "la": "Rachel curatorem\nAegypti gestavit:\nSalvatorem mundi\nMaria portavit.\nAmen."
      },
      {
        "pt": "Sois toda formosa, minha amiga.",
        "la": "Tota pulchra es, amica mea.",
        "vr": "V",
        "liga": [
          1
        ]
      },
      {
        "pt": "E a mancha original nunca esteve em vós.",
        "la": "Et macula originalis numquam fuit in te.",
        "vr": "R",
        "liga": [
          4
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "liga": [
          6
        ]
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "liga": [
          5,
          8,
          11
        ]
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "liga": [
          11
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "vr": "V",
        "liga": [
          5
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "vr": "R"
      },
      {
        "secao": "Vésperas",
        "secaoLatim": "Ad Vesperas"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "vr": "V",
        "liga": [
          1
        ]
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "vr": "R",
        "liga": [
          0,
          1,
          8
        ]
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, relógio\nno qual o sol retrocedeu\ndez linhas:\no Verbo se encarna.",
        "la": "Salve, horologium,\nquo retrogradiatur\nsol in decem lineis;\nVerbum incarnatur."
      },
      {
        "pt": "Para que o homem seja elevado\ndos abismos às alturas,\no Imenso se faz\num pouco menor que os anjos.",
        "la": "Homo ut ab inferis\nad summa attollatur,\nimmensus ab angelis\npaulo minoratur.",
        "liga": [
          0,
          1,
          2,
          5,
          8
        ]
      },
      {
        "pt": "Com os raios deste Sol\nMaria resplandece;\naurora que se levanta,\nbrilha em sua conceição.",
        "la": "Solis huius radiis\nMaria coruscat;\nconsurgens aurora\nin conceptu micat."
      },
      {
        "pt": "Lírio entre os espinhos,\nque esmaga a cabeça\nda serpente; bela como a lua,\nilumina os que andam errantes.\nAmém.",
        "la": "Lilium inter spinas,\nquae serpentis conterit\ncaput: pulchra ut luna\nerrantes collustrat.\nAmen.",
        "liga": [
          7
        ]
      },
      {
        "pt": "Eu fiz nascer nos céus uma luz que não se apaga.",
        "la": "Ego feci in caelis ut oriretur lumen indeficiens.",
        "vr": "V",
        "liga": [
          1,
          4
        ]
      },
      {
        "pt": "E como uma névoa cobri toda a terra.",
        "la": "Et quasi nebula texi omnem terram.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "liga": [
          6
        ]
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "liga": [
          5,
          8,
          11
        ]
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "liga": [
          11
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "vr": "V",
        "liga": [
          5
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "vr": "R"
      },
      {
        "secao": "Completas",
        "secaoLatim": "Ad Completorium"
      },
      {
        "pt": "Converta-nos, Senhora, Jesus Cristo, vosso Filho, aplacado por vossas preces.",
        "la": "Convertat nos, Domina, tuis precibus placatus Iesus Christus Filius tuus.",
        "vr": "V"
      },
      {
        "pt": "E afaste de nós a sua ira.",
        "la": "Et avertat iram suam a nobis.",
        "vr": "R",
        "liga": [
          0
        ]
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "vr": "V",
        "liga": [
          1
        ]
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "vr": "R",
        "liga": [
          0,
          1,
          8
        ]
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem florescente,\nMãe sem mancha,\nRainha de clemência,\ncoroada de estrelas.",
        "la": "Salve, Virgo florens,\nMater illibata,\nRegina clementiae,\nstellis coronata."
      },
      {
        "pt": "Acima de todos os anjos,\npura e imaculada,\nestais à direita do Rei,\ncom veste de ouro.",
        "la": "Super omnes angelos\npura, immaculata,\natque ad regis dexteram\nstans veste deaurata.",
        "liga": [
          5
        ]
      },
      {
        "pt": "Por vós, Mãe da graça,\ndoce esperança dos culpados,\nrefulgente estrela do mar,\nporto dos náufragos,",
        "la": "Per te, Mater gratiae,\ndulcis spes reorum,\nfulgens stella maris,\nportus naufragorum."
      },
      {
        "pt": "porta do céu aberta,\nsaúde dos enfermos,\npossamos ver o Rei\nna corte dos santos.\nAmém.",
        "la": "Patens caeli ianua,\nsalus infirmorum,\nvideamus Regem\nin aula sanctorum.\nAmen.",
        "liga": [
          7
        ]
      },
      {
        "pt": "Óleo derramado é o vosso nome, Maria.",
        "la": "Oleum effusum, Maria, nomen tuum.",
        "vr": "V"
      },
      {
        "pt": "Os vossos servos vos amaram muito.",
        "la": "Servi tui dilexerunt te nimis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "liga": [
          6
        ]
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "liga": [
          5,
          8,
          11
        ]
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "liga": [
          11
        ]
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "vr": "V",
        "liga": [
          5
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "vr": "R"
      },
      {
        "secao": "Oferecimento",
        "secaoLatim": "Ad Commendationem"
      },
      {
        "pt": "Suplicantes vos oferecemos,\nó Virgem piedosa,\nestes louvores:\nfazei que no caminho\nnos conduzais com feliz percurso,\ne na agonia\nnos assistais,\nó doce Maria. Amém.",
        "la": "Supplices offerimus\ntibi, Virgo pia,\nhaec laudum praeconia:\nfac nos ut in via\nducas cursu prospero,\net in agonia\ntu nobis assiste,\nO dulcis Maria. Amen.",
        "liga": [
          10,
          16,
          17
        ]
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "vr": "R"
      },
      {
        "pt": "Esta é a vara na qual não houve nem o nó da culpa original, nem a casca da culpa atual.",
        "la": "Haec est virga in qua nec nodus originalis, nec cortex actualis culpae fuit.",
        "liga": [
          0,
          2
        ]
      },
      {
        "pt": "Na vossa Conceição, ó Virgem, fostes imaculada.",
        "la": "In conceptione tua, Virgo, immaculata fuisti.",
        "vr": "V"
      },
      {
        "pt": "Rogai por nós ao Pai, cujo Filho destes à luz.",
        "la": "Ora pro nobis Patrem, cuius Filium peperisti.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus."
      },
      {
        "pt": "Ó Deus, que pela Imaculada Conceição da Virgem preparastes uma digna morada para o vosso Filho,",
        "la": "Deus, qui per immaculatam Virginis Conceptionem dignum Filio tuo habitaculum praeparasti:"
      },
      {
        "pt": "nós vos pedimos: vós que, pela morte prevista desse mesmo Filho, a preservastes de toda mancha,",
        "la": "quaesumus, ut qui ex morte eiusdem Filii tui praevisa eam ab omni labe praeservasti,",
        "liga": [
          8,
          10
        ]
      },
      {
        "pt": "concedei-nos também, por sua intercessão, chegar até vós purificados. Pelo mesmo Cristo, Senhor nosso. Amém.",
        "la": "nos quoque mundos eius intercessione ad te pervenire concedas. Per eundem Christum Dominum nostrum. Amen."
      }
    ],
    "nota": "O português é tradução fiel do latim do Officium Parvum."
  },
  {
    "id": "stabat-mater",
    "titulo": "Stabat Mater",
    "tituloLatim": "Stabat Mater Dolorosa",
    "nota": "Frei Jacopone de Todi (séc. XIII)",
    "versos": [
      {
        "pt": "Estava a mãe dolorosa\nchorando junto à cruz\nda qual seu Filho pendia.",
        "la": "Stabat Mater dolorosa\niuxta crucem lacrimosa,\ndum pendebat Filius."
      },
      {
        "pt": "Sua alma soluçante,\ninconsolável e angustiada\nera atravessada por um punhal.",
        "la": "Cuius animam gementem,\ncontristatam et dolentem\npertransivit gladius."
      },
      {
        "pt": "Ó, quão triste e aflita\nestava a bendita mãe\ndo Filho Unigênito!",
        "la": "O quam tristis et afflicta\nfuit illa benedicta\nMater Unigeniti!",
        "liga": [
          3
        ]
      },
      {
        "pt": "Transpassada de dor,\nchorava, vendo\no tormento do seu Filho.",
        "la": "Quae maerebat et dolebat\net tremebat, cum videbat\nNati poenas incliti."
      },
      {
        "pt": "Quem poderia não se entristecer\nao contemplar a Mãe de Cristo\nsofrendo tanto suplício?",
        "la": "Quis est homo qui non fleret,\nMatrem Christi si videret\nin tanto supplicio?",
        "liga": [
          0,
          1
        ]
      },
      {
        "pt": "Quem poderia conter as lágrimas\nvendo a mãe de Cristo\ndolorida junto ao seu Filho?",
        "la": "Quis non posset contristari\npiam Matrem contemplari\ndolentem cum Filio?"
      },
      {
        "pt": "Pelos pecados do seu povo\nEla viu Jesus no tormento,\nflagelado por seus súditos.",
        "la": "Pro peccatis suae gentis\nIesum vidit in tormentis\net flagellis subditum."
      },
      {
        "pt": "Viu seu doce Filho\nmorrendo desolado\nao entregar seu espírito.",
        "la": "Vidit suum dulcem Natum\nmorientem desolatum,\ndum emisit spiritum.",
        "liga": [
          6
        ]
      },
      {
        "pt": "Ó mãe, fonte de amor,\nfaz-me sentir toda a tua dor\npara que eu chore contigo.",
        "la": "Eia, Mater, fons amoris,\nme sentire vim doloris\nfac, ut tecum lugeam."
      },
      {
        "pt": "Faz com que meu coração arda\nno amor a Cristo Senhor\npara que possa consolá-lo.",
        "la": "Fac, ut ardeat cor meum\nin amando Christum Deum,\nut sibi complaceam.",
        "liga": [
          5
        ]
      },
      {
        "pt": "Mãe Santa, marca profundamente\nno meu coração\nas chagas do teu Filho crucificado.",
        "la": "Sancta Mater, istud agas,\nCrucifixi fige plagas\ncordi meo valide.",
        "liga": [
          2
        ]
      },
      {
        "pt": "Por mim, teu Filho coberto de chagas\nquis sofrer seus tormentos,\nquero compartilhá-los.",
        "la": "Tui Nati vulnerati,\ntam dignati pro me pati,\npoenas mecum divide."
      },
      {
        "pt": "Faz com que eu chore\ne que carregue com Ele a sua cruz\nenquanto dure a minha existência.",
        "la": "Fac me vere tecum flere,\nCrucifixo condolere,\ndonec ego vixero.",
        "liga": [
          7
        ]
      },
      {
        "pt": "Quero estar em pé\nao teu lado, junto à cruz\nchorando junto a ti.",
        "la": "Iuxta crucem tecum stare,\nte libenter sociare\nin planctu desidero."
      },
      {
        "pt": "Virgem das virgens notável,\nnão sejas rigorosa comigo,\ndeixa-me chorar junto a ti.",
        "la": "Virgo virginum praeclara,\nmihi iam non sis amara,\nfac me tecum plangere.",
        "liga": [
          6
        ]
      },
      {
        "pt": "Faz com que eu compartilhe a morte de Cristo\nque participe da sua paixão\ne que rememore suas chagas.",
        "la": "Fac, ut portem Christi mortem,\npassionis eius sortem,\net plagas recolere."
      },
      {
        "pt": "Faz com que me firam suas feridas,\nque sofra o padecimento da cruz\npelo amor do teu Filho.",
        "la": "Fac me plagis vulnerari,\ncruce hac inebriari\nob amorem Filii.",
        "liga": [
          4,
          5,
          7
        ]
      },
      {
        "pt": "Inflamado e elevado pelas chamas,\nseja defendido por ti, ó Virgem,\nno dia do Juízo Final.",
        "la": "Inflammatus et accensus,\nper te, Virgo, sim defensus\nin die iudicii.",
        "liga": [
          1
        ]
      },
      {
        "pt": "Faz com que eu seja custodiado pela cruz,\nfortalecido pela morte de Cristo\ne confortado pela graça.",
        "la": "Fac me cruce custodiri,\nmorte Christi praemuniri,\nconfoveri gratia."
      },
      {
        "pt": "Quando o corpo morrer,\nfaz com que minha alma alcance\na glória do Paraíso. Amém.",
        "la": "Quando corpus morietur,\nfac, ut animae donetur\nparadisi gloria. Amen.",
        "liga": [
          4
        ]
      }
    ]
  },
  {
    "id": "te-deum",
    "titulo": "Te Deum",
    "tituloLatim": "Te Deum Laudamus",
    "nota": "A vós, ó Deus, louvamos",
    "versos": [
      {
        "pt": "A vós, ó Deus, louvamos,\na vós, Senhor, cantamos.\nA vós, Eterno Pai,\nadora toda a terra.",
        "la": "Te Deum laudamus:\nte Dominum confitemur.\nTe aeternum Patrem\nomnis terra veneratur."
      },
      {
        "pt": "A vós cantam os anjos,\nos céus e seus poderes:\nSois Santo, Santo, Santo,\nSenhor, Deus do universo!",
        "la": "Tibi omnes angeli,\ntibi caeli et universae potestates:\ntibi cherubim et seraphim\nincessabili voce proclamant:\nSanctus, Sanctus, Sanctus\nDominus Deus Sabaoth.",
        "liga": [
          4,
          5
        ]
      },
      {
        "pt": "Proclamam céus e terra\na vossa imensa glória.\nA vós celebra o coro\nglorioso dos Apóstolos,",
        "la": "Pleni sunt caeli et terra\nmaiestatis gloriae tuae.\nTe gloriosus\nApostolorum chorus,",
        "liga": [
          2
        ]
      },
      {
        "pt": "vos louva dos Profetas\na nobre multidão\ne o luminoso exército\ndos vossos santos Mártires.",
        "la": "te prophetarum\nlaudabilis numerus,\nte martyrum candidatus\nlaudat exercitus."
      },
      {
        "pt": "A vós por toda a terra\nproclama a Santa Igreja,\nó Pai onipotente,\nde imensa majestade,",
        "la": "Te per orbem terrarum\nsancta confitetur Ecclesia,\nPatrem\nimmensae maiestatis;"
      },
      {
        "pt": "e adora juntamente\no vosso Filho único,\nDeus vivo e verdadeiro,\ne ao vosso Santo Espírito.",
        "la": "venerandum tuum verum\net unicum Filium;\nSanctum quoque\nParaclitum Spiritum.",
        "liga": [
          3
        ]
      },
      {
        "pt": "Ó Cristo, Rei da glória,\ndo Pai eterno Filho,\nnascestes duma Virgem,\na fim de nos salvar.",
        "la": "Tu rex gloriae,\nChriste.\nTu Patris\nsempiternus es Filius.\nTu, ad liberandum suscepturus hominem,\nnon horruisti Virginis uterum."
      },
      {
        "pt": "Sofrendo vós a morte,\nda morte triunfastes,\nabrindo aos que têm fé\ndos céus o reino eterno.",
        "la": "Tu, devicto mortis aculeo,\naperuisti credentibus regna caelorum."
      },
      {
        "pt": "Sentastes à direita\nde Deus, do Pai na glória.\nNós cremos que de novo\nvireis como juiz.",
        "la": "Tu ad dexteram Dei sedes,\nin gloria Patris.\nIudex crederis\nesse venturus."
      },
      {
        "pt": "Portanto, vos pedimos:\nsalvai os vossos servos,\nque vós, Senhor, remistes\ncom sangue precioso.",
        "la": "Te ergo quaesumus, tuis famulis subveni,\nquos pretioso sanguine redemisti.",
        "liga": [
          0
        ]
      },
      {
        "pt": "Fazei-nos ser contados,\nSenhor, vos suplicamos,\nem meio a vossos santos\nna vossa eterna glória.",
        "la": "Aeterna fac cum sanctis tuis\nin gloria numerari."
      },
      {
        "pt": "Salvai o vosso povo.\nSenhor, abençoai-o.\nRegei-nos e guardai-nos\naté a vida eterna.",
        "la": "Salvum fac populum tuum, Domine,\net benedic hereditati tuae.\nEt rege eos,\net extolle illos usque in aeternum.",
        "liga": [
          10,
          12,
          15,
          16
        ]
      },
      {
        "pt": "Senhor, em cada dia,\nfiéis, vos bendizemos,\nlouvamos vosso nome\nagora e pelos séculos.",
        "la": "Per singulos dies\nbenedicimus te;\net laudamus nomen tuum in saeculum,\net in saeculum saeculi.",
        "liga": [
          11
        ]
      },
      {
        "pt": "Dignai-vos, neste dia,\nguardar-nos do pecado.\nSenhor, tende piedade\nde nós, que a vós clamamos.",
        "la": "Dignare, Domine, die isto\nsine peccato nos custodire.\nMiserere nostri, Domine,\nmiserere nostri."
      },
      {
        "pt": "Que desça sobre nós,\nSenhor, a vossa graça,\nporque em vós pusemos\na nossa confiança.",
        "la": "Fiat misericordia tua, Domine, super nos,\nquemadmodum speravimus in te."
      },
      {
        "pt": "Fazei que eu, para sempre,\nnão seja envergonhado:\nEm vós, Senhor, confio,\nsois vós minha esperança!",
        "la": "In te, Domine, speravi:\nnon confundar in aeternum.",
        "liga": [
          6
        ]
      }
    ]
  },
  {
    "id": "veni-creator",
    "titulo": "Vem, Espírito Criador",
    "tituloLatim": "Veni Creator Spiritus",
    "versos": [
      {
        "pt": "Ó, vinde, Espírito Criador,\nas nossas almas visitai\ne enchei os nossos corações\ncom vossos dons celestiais.",
        "la": "Veni, Creator Spiritus,\nmentes tuorum visita,\nimple superna gratia,\nquae tu creasti pectora."
      },
      {
        "pt": "Vós sois chamado o Intercessor,\ndo Deus excelso o dom sem par,\na fonte viva, o fogo, o amor,\na unção divina e salutar.",
        "la": "Qui diceris Paraclitus,\ndonum Dei altissimi,\nfons vivus, ignis, caritas,\net spiritalis unctio."
      },
      {
        "pt": "Sois doador dos sete dons\ne sois poder na mão do Pai,\npor Ele prometido a nós,\npor nós seus feitos proclamai.",
        "la": "Tu septiformis munere,\ndextrae Dei tu digitus,\ntu rite promissum Patris,\nsermone ditans guttura."
      },
      {
        "pt": "A nossa mente iluminai,\nos corações enchei de amor,\nnossa fraqueza encorajai,\nqual força eterna e protetor.",
        "la": "Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.",
        "liga": [
          3
        ]
      },
      {
        "pt": "Nosso inimigo repeli,\ne concedei-nos vossa paz;\nse pela graça nos guiais,\no mal deixamos para trás.",
        "la": "Hostem repellas longius,\npacemque dones protinus;\nductore sic te praevio\nvitemus omne noxium."
      },
      {
        "pt": "Ao Pai e ao Filho Salvador\npor vós possamos conhecer;\nque procedeis do seu amor\nfazei-nos sempre firmes crer.",
        "la": "Per te sciamus da Patrem,\nnoscamus atque Filium,\nte utriusque Spiritum\ncredamus omni tempore."
      },
      {
        "pt": "Glorifiquemos a Deus Pai,\ne ao Filho que ressuscitou,\ne ao Santo Espírito de Deus,\npor infinitos séculos.\nAmém.",
        "la": "Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula.\nAmen.",
        "liga": [
          6
        ]
      }
    ]
  },
  {
    "id": "regina-caeli",
    "titulo": "Rainha do Céu",
    "tituloLatim": "Regina Caeli",
    "nota": "Reza-se no Tempo Pascal, no lugar do Angelus",
    "versos": [
      {
        "pt": "Rainha do Céu, alegrai-Vos, aleluia.",
        "la": "Regina caeli, laetare, alleluia.",
        "vr": "V"
      },
      {
        "pt": "Porque Aquele que merecestes trazer em vosso seio, aleluia,",
        "la": "Quia quem meruisti portare, alleluia,",
        "vr": "R"
      },
      {
        "pt": "ressuscitou como disse, aleluia.",
        "la": "Resurrexit, sicut dixit, alleluia.",
        "vr": "V"
      },
      {
        "pt": "Rogai por nós a Deus, aleluia.",
        "la": "Ora pro nobis Deum, alleluia.",
        "vr": "R"
      },
      {
        "pt": "Exultai e alegrai-Vos, ó Virgem Maria, aleluia.",
        "la": "Gaude et laetare, Virgo Maria, alleluia.",
        "vr": "V",
        "liga": [
          0
        ]
      },
      {
        "pt": "Pois o Senhor ressuscitou verdadeiramente, aleluia.",
        "la": "Quia surrexit Dominus vere, alleluia.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus."
      },
      {
        "pt": "Ó Deus, que Vos dignastes alegrar o mundo com a Ressurreição do Vosso Filho, Nosso Senhor Jesus Cristo,",
        "la": "Deus, qui per resurrectionem Filii tui Domini nostri Iesu Christi mundum laetificare dignatus es:"
      },
      {
        "pt": "concedei-nos, Vos suplicamos, a graça de alcançarmos pela proteção da Virgem Maria, Sua Mãe, as alegrias da vida eterna.",
        "la": "praesta, quaesumus, ut, per eius Genitricem Virginem Mariam, perpetuae capiamus gaudia vitae."
      },
      {
        "pt": "Pelo mesmo Cristo Nosso Senhor. Amém.",
        "la": "Per eundem Christum Dominum nostrum. Amen."
      },
      {
        "pt": "Glória ao Pai, ao Filho e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "vr": "R",
        "liga": [
          0,
          1,
          8
        ]
      },
      {
        "rubrica": "(3 vezes)"
      }
    ]
  },
  {
    "id": "pange-lingua",
    "titulo": "Pange Lingua",
    "tituloLatim": "Pange Lingua Gloriosi",
    "nota": "Santo Tomás de Aquino. As duas últimas estrofes formam o Tantum Ergo",
    "versos": [
      {
        "pt": "Canta, ó língua, o mistério\ndo Corpo glorioso,\ne do Sangue precioso\nque derramou, para a redenção do mundo,\no fruto do ventre bendito,\no rei de todas as nações.",
        "la": "Pange, lingua, gloriosi\ncorporis mysterium,\nsanguinisque pretiosi,\nquem in mundi pretium\nfructus ventris generosi\nRex effudit gentium.",
        "liga": [
          7
        ]
      },
      {
        "pt": "Dado a nós, nascido para nós,\nde uma Virgem Imaculada,\npassou sua vida neste mundo\nsemeando a Palavra (Boa Nova)\ne selou o tempo deste exílio\ncom entrega admirável.",
        "la": "Nobis datus, nobis natus\nex intacta Virgine,\net in mundo conversatus,\nsparso verbi semine,\nsui moras incolatus\nmiro clausit ordine.",
        "liga": [
          4,
          7
        ]
      },
      {
        "pt": "Na noite da Última Ceia,\nreunido aos seus escolhidos,\ncumprindo toda a Lei,\nconforme o que foi prescrito,\ndeu-se, por suas próprias mãos,\ncomo alimento para todos eles.",
        "la": "In supremae nocte cenae\nrecumbens cum fratribus,\nobservata lege plene\ncibis in legalibus,\ncibum turbae duodenae\nse dat suis manibus."
      },
      {
        "pt": "O Verbo é feito Carne no pão verdadeiro,\nconvertido pela Palavra,\ne o vinho puro se faz Sangue de Cristo.\nE se falha a razão (para reconhecer este mistério)\nbasta apenas a fé\npara confirmar (este mistério) num coração sincero.",
        "la": "Verbum caro panem verum\nverbo carnem efficit,\nfitque sanguis Christi merum,\net, si sensus deficit,\nad firmandum cor sincerum\nsola fides sufficit."
      },
      {
        "secao": "Tantum Ergo",
        "secaoLatim": "Tantum ergo Sacramentum"
      },
      {
        "pt": "Tão sublime Sacramento\nveneramos prostrados:\ne que a antiga lei\nceda lugar ao novo rito;\na fé venha suprir\na fraqueza dos sentidos.",
        "la": "Tantum ergo Sacramentum\nveneremur cernui,\net antiquum documentum\nnovo cedat ritui;\npraestet fides supplementum\nsensuum defectui.",
        "liga": [
          0,
          5
        ]
      },
      {
        "pt": "Ao Pai e ao Filho\nlouvor e glória,\nsaudação, honra, virtude\nassim como a bênção.\nAo que de ambos procede (Espírito Santo)\nsejam dados os mesmos louvores.\nAmém.",
        "la": "Genitori Genitoque\nlaus et iubilatio,\nsalus, honor, virtus quoque\nsit et benedictio;\nprocedenti ab utroque\ncompar sit laudatio.\nAmen.",
        "liga": [
          12,
          13
        ]
      }
    ]
  },
  {
    "id": "oferecimento-diario",
    "titulo": "Oferecimento Diário por Meio de Maria",
    "tituloLatim": "Oblatio Quotidiana per Mariam",
    "nota": "Oração própria. O latim é tradução do português.",
    "versos": [
      {
        "pt": "Deus, nosso Pai, eu Vos ofereço todo o dia de hoje:",
        "la": "Deus, Pater noster, offero tibi totum hunc diem:"
      },
      {
        "pt": "minhas orações e obras, meus pensamentos e palavras, minhas alegrias e sofrimentos;",
        "la": "orationes et opera mea, cogitationes et verba mea, gaudia et dolores meos;",
        "liga": [
          1,
          8
        ]
      },
      {
        "pt": "todo o meu coração, com seus afetos e afeições;",
        "la": "totum cor meum cum suis affectibus et amoribus;",
        "liga": [
          6
        ]
      },
      {
        "pt": "toda a minha alma e meu entendimento;",
        "la": "totam animam meam et intellectum meum;",
        "liga": [
          3
        ]
      },
      {
        "pt": "todas as minhas penitências, sacrifícios e todo o meu amor.",
        "la": "omnes paenitentias, sacrificia et omnem amorem meum.",
        "liga": [
          2
        ]
      },
      {
        "pt": "Ofereço-Vos tudo isso por meio das mãos maternais de Maria, minha querida Mãe,",
        "la": "Haec omnia tibi offero per maternas manus Mariae, carissimae Matris meae,",
        "liga": [
          0
        ]
      },
      {
        "pt": "pois sou inteiramente dela e pertenço a Jesus por suas mãos.",
        "la": "quia totus eius sum et per manus eius ad Iesum pertineo."
      },
      {
        "pt": "Recebei este oferecimento em reparação de nossas ofensas",
        "la": "Suscipe hanc oblationem in reparationem offensionum nostrarum",
        "liga": [
          0
        ]
      },
      {
        "pt": "e em união com o Coração de Vosso Filho, meu Amado Jesus Cristo,",
        "la": "et in unione cum Corde Filii tui, dilecti mei Iesu Christi,",
        "liga": [
          0
        ]
      },
      {
        "pt": "que continua a oferecer-Se a Vós na Eucaristia pela salvação do mundo.",
        "la": "qui in Eucharistia pro mundi salute tibi se offerre non desinit.",
        "liga": [
          0
        ]
      },
      {
        "pt": "Confio à Santíssima Virgem a disposição dos frutos espirituais das minhas boas obras,",
        "la": "Beatissimae Virgini committo dispositionem fructuum spiritualium bonorum operum meorum,"
      },
      {
        "pt": "para que sejam aplicados segundo a Vossa santa vontade e para a Vossa maior glória.",
        "la": "ut secundum sanctam voluntatem tuam et ad maiorem gloriam tuam applicentur.",
        "liga": [
          5
        ]
      },
      {
        "pt": "Espírito Santo, meu íntimo Amigo, que guiastes Jesus em sua missão terrena,",
        "la": "Spiritus Sancte, intime Amice mi, qui Iesum in terrena eius missione duxisti,"
      },
      {
        "pt": "sede meu guia, minha luz e meu amparo neste dia.",
        "la": "esto dux meus, lux mea et praesidium meum hodie.",
        "liga": [
          4
        ]
      },
      {
        "pt": "Ensinai-me a escutar Vossa voz, a corresponder às Vossas inspirações",
        "la": "Doce me vocem tuam audire, inspirationibus tuis respondere"
      },
      {
        "pt": "e a ser testemunha do amor do Pai, seguindo os passos de Jesus.",
        "la": "et amoris Patris testem esse, vestigia Iesu sequendo.",
        "liga": [
          0
        ]
      },
      {
        "pt": "Com Maria, Mãe de Jesus, Mãe da Igreja e minha preciosa Mãe,",
        "la": "Cum Maria, Matre Iesu, Matre Ecclesiae et pretiosa Matre mea,",
        "liga": [
          5
        ]
      },
      {
        "pt": "uni-me à missão de Vosso Filho e rezo especialmente pelas intenções que o Santo Padre confia à Igreja neste mês:",
        "la": "coniunge me missioni Filii tui, et praesertim oro pro intentionibus quas Summus Pontifex hoc mense Ecclesiae committit:"
      },
      {
        "intencao": true
      },
      {
        "rubrica": "Pai Nosso… Ave Maria… Glória ao Pai…"
      }
    ]
  },
  {
    "id": "rosario",
    "titulo": "Rosário",
    "tituloLatim": "Rosarium Beatae Mariae Virginis",
    "nota": "Rosário completo: os vinte mistérios.",
    "dezena": [
      {
        "incluir": "pai-nosso"
      },
      {
        "incluir": "ave-maria",
        "vezes": "10 vezes"
      },
      {
        "incluir": "gloria"
      },
      {
        "rotulo": "Ó meu Jesus"
      },
      {
        "pt": "Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno; levai as almas todas para o céu e socorrei principalmente as que mais precisarem da vossa misericórdia.",
        "la": "O mi Iesu, dimitte nobis debita nostra, libera nos ab igne inferni, conduc in caelum omnes animas, praesertim illas, quae maxime indigent misericordia tua.",
        "liga": [12]
      }
    ],
    "versos": [
      {
        "secao": "Início",
        "secaoLatim": "Initium"
      },
      {
        "incluir": "sinal-da-cruz"
      },
      {
        "incluir": "credo"
      },
      {
        "incluir": "pai-nosso"
      },
      {
        "incluir": "ave-maria",
        "vezes": "3 vezes — pela fé, pela esperança e pela caridade"
      },
      {
        "incluir": "gloria"
      },
      {
        "secao": "Mistérios Gozosos",
        "secaoLatim": "Mysteria Gaudiosa"
      },
      {
        "misterio": "A Anunciação do Anjo Gabriel a Nossa Senhora",
        "ordem": "1º Mistério Gozoso"
      },
      {
        "misterio": "A Visitação de Nossa Senhora a sua prima Santa Isabel",
        "ordem": "2º Mistério Gozoso"
      },
      {
        "misterio": "O Nascimento de Jesus em Belém",
        "ordem": "3º Mistério Gozoso"
      },
      {
        "misterio": "A Apresentação do Menino Jesus no Templo",
        "ordem": "4º Mistério Gozoso"
      },
      {
        "misterio": "A Perda e o Encontro do Menino Jesus no Templo",
        "ordem": "5º Mistério Gozoso"
      },
      {
        "secao": "Mistérios Luminosos",
        "secaoLatim": "Mysteria Luminosa"
      },
      {
        "misterio": "O Batismo de Jesus no Rio Jordão",
        "ordem": "1º Mistério Luminoso"
      },
      {
        "misterio": "A Autorrevelação de Jesus nas Bodas de Caná",
        "ordem": "2º Mistério Luminoso"
      },
      {
        "misterio": "O Anúncio do Reino de Deus e o convite à conversão",
        "ordem": "3º Mistério Luminoso"
      },
      {
        "misterio": "A Transfiguração de Jesus",
        "ordem": "4º Mistério Luminoso"
      },
      {
        "misterio": "A Instituição da Eucaristia",
        "ordem": "5º Mistério Luminoso"
      },
      {
        "secao": "Mistérios Dolorosos",
        "secaoLatim": "Mysteria Dolorosa"
      },
      {
        "misterio": "A Agonia de Jesus no Horto das Oliveiras",
        "ordem": "1º Mistério Doloroso"
      },
      {
        "misterio": "A Flagelação de Jesus",
        "ordem": "2º Mistério Doloroso"
      },
      {
        "misterio": "A Coroação de Espinhos",
        "ordem": "3º Mistério Doloroso"
      },
      {
        "misterio": "Jesus carregando a Cruz a caminho do Calvário",
        "ordem": "4º Mistério Doloroso"
      },
      {
        "misterio": "A Crucifixão e Morte de Jesus",
        "ordem": "5º Mistério Doloroso"
      },
      {
        "secao": "Mistérios Gloriosos",
        "secaoLatim": "Mysteria Gloriosa"
      },
      {
        "misterio": "A Ressurreição de Jesus",
        "ordem": "1º Mistério Glorioso"
      },
      {
        "misterio": "A Ascensão de Jesus ao Céu",
        "ordem": "2º Mistério Glorioso"
      },
      {
        "misterio": "A Descida do Espírito Santo sobre Nossa Senhora e os Apóstolos",
        "ordem": "3º Mistério Glorioso"
      },
      {
        "misterio": "A Assunção de Nossa Senhora ao Céu",
        "ordem": "4º Mistério Glorioso"
      },
      {
        "misterio": "A Coroação de Nossa Senhora como Rainha do Céu e da Terra",
        "ordem": "5º Mistério Glorioso"
      },
      {
        "secao": "Encerramento",
        "secaoLatim": "Conclusio"
      },
      {
        "incluir": "salve-rainha"
      }
    ]
  },
  {
    "id": "terco-misericordia",
    "titulo": "Terço da Misericórdia",
    "tituloLatim": "Coronula Divinae Misericordiae",
    "nota": "Ensinado por Jesus a Santa Faustina (Diário, 476).",
    "versos": [
      {
        "secao": "Início",
        "secaoLatim": "Initium"
      },
      {
        "incluir": "sinal-da-cruz"
      },
      {
        "incluir": "pai-nosso"
      },
      {
        "incluir": "ave-maria"
      },
      {
        "incluir": "credo"
      },
      {
        "secao": "Dezenas",
        "secaoLatim": "Decades"
      },
      {
        "misterio": "",
        "ordem": "1ª dezena"
      },
      {
        "misterio": "",
        "ordem": "2ª dezena"
      },
      {
        "misterio": "",
        "ordem": "3ª dezena"
      },
      {
        "misterio": "",
        "ordem": "4ª dezena"
      },
      {
        "misterio": "",
        "ordem": "5ª dezena"
      },
      {
        "secao": "Encerramento",
        "secaoLatim": "Conclusio"
      },
      {
        "pt": "Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.",
        "la": "Sanctus Deus, Sanctus Fortis, Sanctus Immortalis, miserere nobis et totius mundi."
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "pt": "Ó Sangue e Água que jorrastes do Coração de Jesus como fonte de misericórdia para nós, eu confio em Vós!",
        "la": "O Sanguis et Aqua, qui ex Corde Iesu ut fons misericordiae pro nobis scaturisti, confido in te!",
        "liga": [
          2,
          14
        ]
      }
    ],
    "dezena": [
      {
        "pt": "Eterno Pai, eu Vos ofereço o Corpo e Sangue, Alma e Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.",
        "la": "Pater aeterne, offero tibi Corpus et Sanguinem, Animam et Divinitatem dilectissimi Filii tui, Domini nostri Iesu Christi, in propitiationem pro peccatis nostris et totius mundi."
      },
      {
        "pt": "Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.",
        "la": "Pro dolorosa eius passione, miserere nobis et totius mundi."
      },
      {
        "rubrica": "(10 vezes)",
        "vezes": true
      }
    ]
  },
  {
    "id": "coroa-lagrimas",
    "titulo": "Coroa das Lágrimas",
    "tituloLatim": "Corona Lacrimarum B. M. V.",
    "nota": "Nossa Senhora das Lágrimas — ensinada por Jesus à Irmã Amália de Jesus Flagelado (Campinas, 1929). O latim é tradução do português.",
    "versos": [
      {
        "secao": "Início",
        "secaoLatim": "Initium"
      },
      {
        "pt": "Ó Jesus crucificado! Prostrados aos vossos pés, nós vos oferecemos as lágrimas daquela que, com amor tão compassivo, vos acompanhou no caminho doloroso do Calvário.",
        "la": "O Iesu crucifixe! Ad pedes tuos provoluti, offerimus tibi lacrimas illius quae, tam compatienti amore, te in via dolorosa Calvariae comitata est.",
        "liga": [
          15,
          20
        ]
      },
      {
        "pt": "Fazei, ó bom Mestre, que nós saibamos aproveitar as lições que elas nos dão,",
        "la": "Fac, o bone Magister, ut lectiones quas ipsae nobis praebent in fructum convertere sciamus,"
      },
      {
        "pt": "para que, na terra, realizando a vossa santíssima vontade, possamos um dia, no céu, vos louvar por toda a eternidade. Amém.",
        "la": "ut, in terra sanctissimam voluntatem tuam implentes, te in caelo per omnem aeternitatem laudare aliquando possimus. Amen.",
        "liga": [
          7,
          13
        ]
      },
      {
        "secao": "Sete grupos",
        "secaoLatim": "Septem series"
      },
      {
        "rubrica": "Reza-se 7 vezes, uma em cada grupo de contas."
      },
      {
        "rotulo": "Nas contas grandes"
      },
      {
        "pt": "Ó Jesus, olhai para as lágrimas daquela que mais vos amou na terra, e mais vos ama no céu.",
        "la": "O Iesu, respice lacrimas illius quae te maxime in terra dilexit, et maxime in caelo diligit.",
        "liga": [
          7,
          12
        ]
      },
      {
        "rotulo": "Nas contas pequenas"
      },
      {
        "pt": "Ó Jesus, atendei às nossas súplicas, pelas lágrimas de vossa Mãe Santíssima.",
        "la": "O Iesu, exaudi preces nostras per lacrimas sanctissimae Matris tuae."
      },
      {
        "rubrica": "(7 vezes)",
        "vezes": true
      },
      {
        "secao": "Encerramento",
        "secaoLatim": "Conclusio"
      },
      {
        "rotulo": "Nas três contas finais"
      },
      {
        "pt": "Ó Jesus, olhai para as lágrimas daquela que mais vos amou na terra, e mais vos ama no céu.",
        "la": "O Iesu, respice lacrimas illius quae te maxime in terra dilexit, et maxime in caelo diligit.",
        "liga": [
          7,
          12
        ]
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "rubrica": "Oração final"
      },
      {
        "pt": "Ó Maria, Mãe do amor, das dores e da misericórdia, nós vos suplicamos: uni as vossas súplicas às nossas,",
        "la": "O Maria, Mater amoris, dolorum et misericordiae, te supplices rogamus: preces tuas nostris adiunge,"
      },
      {
        "pt": "a fim de que Jesus, vosso divino Filho, a quem nos dirigimos em nome de vossas lágrimas maternas, atenda as nossas preces",
        "la": "ut Iesus, divinus Filius tuus, ad quem in nomine maternarum lacrimarum tuarum confugimus, preces nostras exaudiat,",
        "liga": [
          6
        ]
      },
      {
        "pt": "e se digne conceder-nos, com as graças que lhe pedimos, a coroa da vida eterna. Amém.",
        "la": "et cum gratiis quas ab eo petimus, coronam vitae aeternae nobis largiri dignetur. Amen.",
        "liga": [
          4
        ]
      }
    ]
  },
  {
    "id": "magnificat",
    "titulo": "Magnificat",
    "tituloLatim": "Canticum Beatae Mariae Virginis",
    "nota": "Lc 1,46-55",
    "versos": [
      {
        "pt": "A minh'alma engrandece o Senhor\ne se alegrou o meu espírito em Deus, meu Salvador;",
        "la": "Magnificat\nanima mea Dominum,\net exsultavit spiritus meus\nin Deo salvatore meo,",
        "liga": [
          4
        ]
      },
      {
        "pt": "pois ele viu a pequenez de sua serva,\ndesde agora as gerações hão de chamar-me de bendita.",
        "la": "quia respexit humilitatem ancillae suae.\nEcce enim ex hoc beatam me dicent omnes generationes,",
        "liga": [
          5,
          7
        ]
      },
      {
        "pt": "O Poderoso fez em mim maravilhas\ne Santo é o seu nome!",
        "la": "quia fecit mihi magna, qui potens est,\net sanctum nomen eius,"
      },
      {
        "pt": "Seu amor, de geração em geração,\nchega a todos que o respeitam;",
        "la": "et misericordia eius in progenies et progenies\ntimentibus eum.",
        "liga": [
          1
        ]
      },
      {
        "pt": "Demonstrou o poder de seu braço,\ndispersou os orgulhosos.",
        "la": "Fecit potentiam in brachio suo,\ndispersit superbos mente cordis sui;"
      },
      {
        "pt": "Derrubou os poderosos de seus tronos\ne os humildes exaltou.",
        "la": "deposuit potentes de sede\net exaltavit humiles;",
        "liga": [
          4
        ]
      },
      {
        "pt": "De bens saciou os famintos,\ne despediu, sem nada, os ricos.",
        "la": "esurientes implevit bonis\net divites dimisit inanes."
      },
      {
        "pt": "Acolheu Israel, seu servidor,\nfiel ao seu amor,",
        "la": "Suscepit Israel puerum suum,\nrecordatus misericordiae,"
      },
      {
        "pt": "como havia prometido aos nossos pais,\nem favor de Abraão e de seus filhos para sempre.",
        "la": "sicut locutus est ad patres nostros,\nAbraham et semini eius in saecula.",
        "liga": [
          1,
          8
        ]
      },
      {
        "pt": "Glória ao Pai e ao Filho e ao Espírito Santo.\nComo era no princípio, agora e sempre. Amém.",
        "la": "Gloria Patri et Filio\net Spiritui Sancto.\nSicut erat in principio, et nunc et semper,\net in saecula saeculorum. Amen.",
        "liga": [
          1,
          7,
          8,
          12,
          15
        ]
      }
    ]
  },
  {
    "id": "invocacao-espirito-santo",
    "titulo": "Invocação ao Espírito Santo",
    "tituloLatim": "Invocatio Spiritus Sancti",
    "versos": [
      {
        "secao": "Vinde, Espírito Santo",
        "secaoLatim": "Veni, Sancte Spiritus"
      },
      {
        "pt": "Vinde, Espírito Santo,\nenchei os corações dos vossos fiéis\ne acendei neles o fogo do Vosso Amor.",
        "la": "Veni, Sancte Spiritus,\nreple tuorum corda fidelium,\net tui amoris in eis ignem accende.",
        "liga": [
          10
        ]
      },
      {
        "pt": "Enviai o Vosso Espírito e tudo será criado.",
        "la": "Emitte Spiritum tuum et creabuntur.",
        "vr": "V"
      },
      {
        "pt": "E renovareis a face da terra.",
        "la": "Et renovabis faciem terrae.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus."
      },
      {
        "pt": "Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo,",
        "la": "Deus, qui corda fidelium Sancti Spiritus illustratione docuisti,"
      },
      {
        "pt": "fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos da sua consolação.",
        "la": "da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere.",
        "liga": [
          2,
          8
        ]
      },
      {
        "pt": "Por Cristo Senhor Nosso. Amém.",
        "la": "Per Christum Dominum nostrum. Amen."
      },
      {
        "secao": "Vinde, Espírito Criador",
        "secaoLatim": "Veni, Creator Spiritus"
      },
      {
        "pt": "Vinde, Espírito Criador,\nvisitai as almas dos Vossos,\nenchei de graça celestial\nos corações que criastes.",
        "la": "Veni, Creator Spiritus,\nmentes tuorum visita,\nimple superna gratia,\nquae tu creasti pectora."
      },
      {
        "pt": "Sois o Divino Consolador,\no dom do Deus Altíssimo,\nfonte viva, o fogo, a caridade,\na unção dos espirituais.",
        "la": "Qui diceris Paraclitus,\ndonum Dei altissimi,\nfons vivus, ignis, caritas,\net spiritalis unctio."
      },
      {
        "pt": "Com os Vossos sete dons,\nsois o dedo da direita de Deus,\nsolene promessa do Pai,\ninspirando nossas palavras.",
        "la": "Tu septiformis munere,\ndextrae Dei tu digitus,\ntu rite promissum Patris,\nsermone ditans guttura."
      },
      {
        "pt": "Acendei a luz nos sentidos;\ninsuflai o amor nos corações,\namparai na constante virtude\na nossa carne enfraquecida.",
        "la": "Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.",
        "liga": [
          3
        ]
      },
      {
        "pt": "Afastai para longe o inimigo,\ntrazei-nos prontamente a paz;\nassim guiados por Vós\nevitaremos todo o mal.",
        "la": "Hostem repellas longius,\npacemque dones protinus;\nductore sic te praevio\nvitemus omne noxium."
      },
      {
        "pt": "Por Vós explicar-se-á o Pai,\ne conheceremos o Filho;\ndai-nos crer sempre em Vós,\nEspírito do Pai e do Filho.",
        "la": "Per te sciamus da Patrem,\nnoscamus atque Filium,\nteque utriusque Spiritum\ncredamus omni tempore."
      },
      {
        "pt": "Glória ao Pai, Senhor,\nao Filho que ressuscitou,\nassim como ao Consolador,\npor todos os séculos. Amém.",
        "la": "Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula.\nAmen.",
        "liga": [
          6
        ]
      },
      {
        "pt": "Enviai, Senhor, o vosso Espírito e tudo será criado.",
        "la": "Emitte Spiritum tuum et creabuntur.",
        "vr": "V"
      },
      {
        "pt": "E renovareis a face da terra.",
        "la": "Et renovabis faciem terrae.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus."
      },
      {
        "pt": "Ó Deus, que ilustrastes os corações dos fiéis com as luzes do Espírito Santo,",
        "la": "Deus, qui corda fidelium Sancti Spiritus illustratione docuisti,"
      },
      {
        "pt": "dai-nos, pelo mesmo Espírito, procurar o que é reto, e nos alegrarmos sempre com a sua consolação.",
        "la": "da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere.",
        "liga": [
          2,
          8
        ]
      },
      {
        "pt": "Por Jesus Cristo Nosso Senhor. Amém.",
        "la": "Per Christum Dominum nostrum. Amen."
      }
    ]
  },
  {
    "id": "alma-de-maria",
    "curta": true,
    "titulo": "Alma de Maria",
    "tituloLatim": "Anima Mariae",
    "nota": "Oração à Santíssima Virgem. O latim é tradução do português.",
    "versos": [
      {
        "pt": "Alma de Maria, santificai-me.",
        "la": "Anima Mariae, sanctifica me."
      },
      {
        "pt": "Coração de Maria, inflamai-me.",
        "la": "Cor Mariae, inflamma me."
      },
      {
        "pt": "Mãos de Maria, amparai-me.",
        "la": "Manus Mariae, sustenta me."
      },
      {
        "pt": "Olhos imaculados de Maria, olhai-me.",
        "la": "Oculi immaculati Mariae, respicite me.",
        "liga": [
          0
        ]
      },
      {
        "pt": "Lábios de Maria, falai-me.",
        "la": "Labia Mariae, loquimini mihi."
      },
      {
        "pt": "Dores de Maria, fortalecei-me.",
        "la": "Dolores Mariae, confortate me."
      },
      {
        "pt": "Ó doce Maria, atendei-me.",
        "la": "O dulcis Maria, exaudi me."
      },
      {
        "pt": "No coração de Jesus, escondei-me.",
        "la": "In Corde Iesu absconde me."
      },
      {
        "pt": "Não permitais que de vós me afaste.",
        "la": "Ne permittas me a te separari.",
        "liga": [
          2
        ]
      },
      {
        "pt": "Dos meus inimigos, defendei-me.",
        "la": "Ab inimicis meis defende me.",
        "liga": [
          0
        ]
      },
      {
        "pt": "Na hora da morte, chamai-me",
        "la": "In hora mortis meae voca me"
      },
      {
        "pt": "e levai-me para o meu querido Jesus,",
        "la": "et duc me ad dilectum meum Iesum,"
      },
      {
        "pt": "para convosco O amar e louvar",
        "la": "ut tecum eum amem et laudem"
      },
      {
        "pt": "por todos os séculos dos séculos.",
        "la": "in saecula saeculorum."
      },
      {
        "pt": "Amém.",
        "la": "Amen."
      }
    ]
  },
  {
    "id": "alma-de-cristo",
    "curta": true,
    "titulo": "Alma de Cristo",
    "tituloLatim": "Anima Christi",
    "nota": "Santo Inácio de Loyola",
    "versos": [
      {
        "pt": "Alma de Cristo, santificai-me.",
        "la": "Anima Christi, sanctifica me."
      },
      {
        "pt": "Corpo de Cristo, salvai-me.",
        "la": "Corpus Christi, salva me."
      },
      {
        "pt": "Sangue de Cristo, inebriai-me.",
        "la": "Sanguis Christi, inebria me."
      },
      {
        "pt": "Água do lado de Cristo, lavai-me.",
        "la": "Aqua lateris Christi, lava me."
      },
      {
        "pt": "Paixão de Cristo, confortai-me.",
        "la": "Passio Christi, conforta me."
      },
      {
        "pt": "Ó bom Jesus, ouvi-me.",
        "la": "O bone Iesu, exaudi me."
      },
      {
        "pt": "Dentro de Vossas chagas, escondei-me.",
        "la": "Intra tua vulnera absconde me."
      },
      {
        "pt": "Não permitais que me separe de Vós.",
        "la": "Ne permittas me separari a te.",
        "liga": [
          3
        ]
      },
      {
        "pt": "Do espírito maligno, defendei-me.",
        "la": "Ab hoste maligno defende me.",
        "liga": [
          0
        ]
      },
      {
        "pt": "Na hora da morte, chamai-me",
        "la": "In hora mortis meae voca me."
      },
      {
        "pt": "e mandai-me ir para Vós,",
        "la": "Et iube me venire ad te,",
        "liga": [
          3
        ]
      },
      {
        "pt": "para que com os vossos Santos Vos louve",
        "la": "ut cum Sanctis tuis laudem te"
      },
      {
        "pt": "por todos os séculos dos séculos.",
        "la": "in saecula saeculorum."
      },
      {
        "pt": "Amém.",
        "la": "Amen."
      }
    ]
  },
  {
    "id": "adoro-te",
    "titulo": "Adoro te devote",
    "tituloLatim": "Adoro te devote, latens Deitas",
    "nota": "Santo Tomás de Aquino",
    "versos": [
      {
        "pt": "Eu vos adoro devotamente, ó Divindade escondida,\nque verdadeiramente oculta-se sob estas aparências.\nA Vós, meu coração submete-se todo por inteiro,\nporque, vos contemplando, tudo desfalece.",
        "la": "Adoro te devote, latens Deitas,\nquae sub his figuris vere latitas:\ntibi se cor meum totum subiicit,\nquia te contemplans totum deficit."
      },
      {
        "pt": "A vista, o tato, o gosto falham com relação a Vós,\nmas, somente em vos ouvir, em tudo creio.\nCreio em tudo aquilo que disse o Filho de Deus,\nnada mais verdadeiro que esta Palavra de Verdade.",
        "la": "Visus, tactus, gustus in te fallitur,\nsed auditu solo tuto creditur;\ncredo quidquid dixit Dei Filius:\nnil hoc verbo veritatis verius."
      },
      {
        "pt": "Na cruz, estava oculta somente a vossa Divindade,\nmas aqui, oculta-se também a vossa Humanidade.\nEu, contudo, crendo e professando ambas,\npeço aquilo que pediu o ladrão arrependido.",
        "la": "In cruce latebat sola Deitas,\nat hic latet simul et humanitas;\nambo tamen credens atque confitens,\npeto quod petivit latro paenitens."
      },
      {
        "pt": "Não vejo, como Tomé, as vossas chagas;\nentretanto, vos confesso meu Senhor e meu Deus.\nFazei que eu sempre creia mais em Vós,\nem vós esperar e vos amar.",
        "la": "Plagas, sicut Thomas, non intueor;\nDeum tamen meum te confiteor;\nfac me tibi semper magis credere,\nin te spem habere, te diligere."
      },
      {
        "pt": "Ó memorial da morte do Senhor,\nPão vivo que dá vida aos homens,\nfazei que minha alma viva de Vós,\ne que a ela seja sempre doce este saber.",
        "la": "O memoriale mortis Domini!\nPanis vivus, vitam praestans homini,\npraesta meae menti de te vivere\net te illi semper dulce sapere."
      },
      {
        "pt": "Senhor Jesus, bondoso pelicano,\nlava-me, eu que sou imundo, em teu sangue,\npois que uma única gota faz salvar\ntodo o mundo e apagar todo pecado.",
        "la": "Pie pellicane, Iesu Domine,\nme immundum munda tuo sanguine,\ncuius una stilla salvum facere\ntotum mundum quit ab omni scelere.",
        "liga": [
          4,
          17
        ]
      },
      {
        "pt": "Ó Jesus, que velado agora vejo,\npeço que se realize aquilo que tanto desejo:\nque eu veja claramente vossa face revelada,\nque eu seja feliz contemplando a vossa glória.\nAmém.",
        "la": "Iesu, quem velatum nunc aspicio,\noro fiat illud quod tam sitio:\nut te revelata cernens facie,\nvisu sim beatus tuae gloriae.\nAmen.",
        "liga": [
          3
        ]
      }
    ]
  },
  {
    "id": "jesus-crucificado",
    "titulo": "Oração a Jesus Crucificado",
    "tituloLatim": "En ego, o bone et dulcissime Iesu",
    "versos": [
      {
        "pt": "Eis-me aqui, ó bom e dulcíssimo Jesus! De joelhos ante a vossa divina presença eu vos peço e suplico, com todo fervor de minha alma,",
        "la": "En ego, o bone et dulcissime Iesu, ante conspectum tuum genibus me provolvo, ac maximo animi ardore te oro atque obtestor,",
        "liga": [
          0,
          3,
          18
        ]
      },
      {
        "pt": "que vos digneis gravar em meu coração os mais vivos sentimentos de fé, de esperança e de caridade, de verdadeiro arrependimento de meus pecados e vontade firmíssima de me emendar,",
        "la": "ut meum in cor vividos fidei, spei et caritatis sensus, atque veram peccatorum meorum paenitentiam, eaque emendandi firmissimam voluntatem velis imprimere;",
        "liga": [
          6
        ]
      },
      {
        "pt": "enquanto com sincero afeto e íntima dor de coração considero e medito em vossas cinco chagas,",
        "la": "dum magno animi affectu et dolore tua quinque vulnera mecum ipse considero ac mente contemplor,",
        "liga": [
          3,
          11
        ]
      },
      {
        "pt": "tendo bem presentes aquelas palavras que o Profeta Davi já dizia de Vós, ó bom Jesus:",
        "la": "illud prae oculis habens, quod iam in ore ponebat tuo David propheta de te, o bone Iesu:",
        "liga": [
          1,
          6
        ]
      },
      {
        "pt": "“Transpassaram minhas mãos e meus pés, e contaram todos os meus ossos” (cf. Sl 22,16b-17b).",
        "la": "“Foderunt manus meas et pedes meos: dinumeraverunt omnia ossa mea.”"
      }
    ]
  },
  {
    "id": "coroa-franciscana",
    "titulo": "Coroa Franciscana",
    "tituloLatim": "Corona Septem Gaudiorum B. M. V.",
    "nota": "Coroa das Sete Alegrias de Nossa Senhora. O latim do Cântico e do Oferecimento é tradução do português.",
    "dezena": [
      {
        "incluir": "pai-nosso"
      },
      {
        "incluir": "ave-maria",
        "vezes": "10 vezes"
      },
      {
        "incluir": "gloria"
      }
    ],
    "versos": [
      {
        "texto": "A Coroa das Sete Alegrias de Nossa Senhora também é chamada de Rosário Franciscano. A espiritualidade de São Francisco canta os louvores a Deus por tudo de bom que o Senhor nos faz. Na Coroa Franciscana, celebramos as grandes alegrias da Virgem Maria. São sete alegrias, e rezamos um Pai Nosso, dez Ave-Marias e um Glória ao Pai para cada alegria de Nossa Senhora."
      },
      {
        "texto": "Existe uma tradição segundo a qual Nossa Senhora, antes de sua Assunção ao Céu, teria vivido 72 anos nesta terra. Por isso, na Coroa Franciscana rezam-se duas Ave-Marias antes das sete dezenas, completando assim uma Ave-Maria para cada ano de vida de Nossa Senhora."
      },
      {
        "secao": "Início",
        "secaoLatim": "Initium"
      },
      {
        "rotulo": "Cântico"
      },
      {
        "pt": "Virgem santa e imaculada, não há palavras dignas do vosso louvor:\npor vós, recebemos o Salvador do mundo, Jesus Cristo, nosso Senhor.",
        "la": "Sancta et immaculata Virgo, nulla verba laude tua digna sunt:\nper te recepimus Salvatorem mundi, Iesum Christum, Dominum nostrum.",
        "liga": [
          0
        ]
      },
      {
        "rotulo": "Oferecimento"
      },
      {
        "pt": "Ó piedosíssima Virgem Maria, purificai nossos lábios e nossos corações, para que possamos, dignamente, recitar a coroa de vossas alegrias.",
        "la": "O piissima Virgo Maria, munda labia et corda nostra, ut coronam gaudiorum tuorum digne recitare valeamus.",
        "liga": [
          5
        ]
      },
      {
        "pt": "Nós vo-la oferecemos, para gloriar-vos, para implorar vosso auxílio, pelas necessidades da Igreja e de nosso País, para satisfazer em tudo a justiça divina.",
        "la": "Eam tibi offerimus ad te glorificandam, ad auxilium tuum implorandum, pro necessitatibus Ecclesiae et patriae nostrae, et ut divinae iustitiae in omnibus satisfaciamus.",
        "liga": [
          6,
          12,
          19
        ]
      },
      {
        "pt": "Nós nos unimos a todas as intenções do Sagrado Coração de Jesus e do vosso Coração Imaculado.",
        "la": "Omnibus intentionibus Sacri Cordis Iesu et Immaculati Cordis tui nos coniungimus.",
        "liga": [
          4
        ]
      },
      {
        "incluir": "credo"
      },
      {
        "incluir": "pai-nosso"
      },
      {
        "incluir": "ave-maria",
        "vezes": "2 vezes"
      },
      {
        "secao": "As Sete Alegrias",
        "secaoLatim": "Septem Gaudia"
      },
      {
        "rubrica": "Em cada alegria: Pai Nosso, 10 Ave-Marias e Glória ao Pai, sem a jaculatória “Ó meu Jesus…”."
      },
      {
        "misterio": "A Anunciação pelo Anjo Gabriel",
        "ordem": "Primeira Alegria de Maria",
        "meditacao": "Saudamos-te como o Anjo Gabriel: “Ave Maria, cheia de graça, o Senhor está contigo…”. E logo te disse: “…Conceberás em teu seio e darás à luz um filho, a quem porás o nome de Jesus”, seguido da tua aceitação: “Eis aqui a escrava do Senhor, faça-se em mim segundo a vossa palavra”. Assim nos mostraste o caminho a seguir: aceitar a nossa vida como Deus nos apresenta cada dia, vivendo com amor tanto as alegrias como as dificuldades. Como o fez São Francisco, quando aceita docilmente sua missão, respondendo com todo o seu ser ao chamamento de Jesus."
      },
      {
        "misterio": "A Visita a sua prima Isabel",
        "ordem": "Segunda Alegria de Maria",
        "meditacao": "Recordamos contigo quando, em Judá, foste à casa de Zacarias e saudaste Isabel. Ela, ao ouvir-te, ficou cheia do Espírito Santo, e o menino saltou no seu ventre. Recebemos-te como o fez Santa Isabel: “Bendita sois vós entre todas as mulheres e bendito é o fruto de vosso ventre, Jesus”. Rogamos-te que venhas sempre visitar-nos, para nos trazeres Jesus e o seu Santo Espírito. Como Francisco, que te nomeou Advogada da família Franciscana, e para assim realizares vossa missão de tutora, vos pedimos: rogai por nós."
      },
      {
        "misterio": "O Nascimento de Jesus em Belém",
        "ordem": "Terceira Alegria de Maria",
        "meditacao": "Contigo, Maria, e com São José, alegramo-nos por este presente que nos destes, nesta noite de paz e amor. Com os anjos e pastores digamos: “Glória a Deus nas alturas e na terra paz aos homens de boa vontade”. E, como Francisco, revivamos a maravilhosa cena do nascimento de Jesus, enchamos nosso coração de alegria e amor, repartindo-o com todos."
      },
      {
        "misterio": "A Adoração dos Reis Magos",
        "ordem": "Quarta Alegria de Maria",
        "meditacao": "Vemos com alegria que três sábios acreditam e com humildade adoram o Menino Deus, oferecendo-lhe ouro, incenso e mirra, como homenagem e reconhecimento ao Rei, ao Deus e ao homem. Nós, junto aos reis, queremos adorar o vosso Filho Divino e render-lhe homenagem com nossas orações. Como Francisco, queremos estar alegres, jubilosos, e adorar a Deus que se fez carne e habitou entre nós!"
      },
      {
        "misterio": "Maria e José encontram Jesus no Templo",
        "ordem": "Quinta Alegria de Maria",
        "meditacao": "Que alegria sentimos contigo ao encontrar Jesus e poder abraçá-lo, como vós o encontrastes no Templo! Queremos repetir como São Francisco, que, regozijado, dizia: “É isto mesmo que eu buscava, é isto o que deseja meu coração”. Maria, quando nos sentirmos perdidos, longe de Jesus, ajudai-nos a encontrá-lo dentro de nós e em toda a criação, como o refletia Francisco no Cântico das Criaturas."
      },
      {
        "misterio": "Maria vê Jesus Ressuscitado",
        "ordem": "Sexta Alegria de Maria",
        "meditacao": "Contigo, Maria, nos alegramos por Cristo ressuscitado, luz “que ilumina todo homem que vem a este mundo”. Ele é o caminho, a verdade e a vida. Como Francisco, queremos encher-nos de amor por vosso Filho e sempre dizer: “Senhor meu e Deus meu”. “Meu Deus e meu tudo!”"
      },
      {
        "misterio": "A Assunção de Maria e sua Coroação",
        "ordem": "Sétima Alegria de Maria",
        "meditacao": "Que alegria sentimos contigo, Maria, porque, elevada ao céu, estás junto a vosso Filho amado; sois Corredentora, intercessora e auxiliadora nossa. Tu, humilde mortal, agora Rainha dos céus e da terra, mostras-nos o caminho, e vos dizemos: “Ó Maria, Mãe minha, eu vos dou meu coração”. Como Francisco, esperamos receber a coroa da Vida."
      },
      {
        "secao": "Oração final",
        "secaoLatim": "Memorare"
      },
      {
        "pt": "Lembrai-vos, ó puríssima Virgem Maria, que nunca se ouviu dizer que algum daqueles que tenha recorrido à Vossa proteção, implorado a Vossa assistência e reclamado o Vosso socorro, fosse por Vós desamparado.",
        "la": "Memorare, o piissima Virgo Maria, non esse auditum a saeculo, quemquam ad tua currentem praesidia, tua implorantem auxilia, tua petentem suffragia, esse derelictum."
      },
      {
        "pt": "Animado eu, pois, de igual confiança, a Vós, Virgem entre todas singular, como a Mãe recorro, de Vós me valho, e, gemendo sob o peso dos meus pecados, me prostro aos Vossos pés.",
        "la": "Ego tali animatus confidentia, ad te, Virgo virginum, Mater, curro, ad te venio, coram te gemens peccator assisto."
      },
      {
        "pt": "Não desprezeis as minhas súplicas, ó Mãe do Filho de Deus humanado, mas dignai-Vos de as ouvir propícia e de me alcançar o que Vos rogo. Amém.",
        "la": "Noli, Mater Verbi, verba mea despicere, sed audi propitia et exaudi. Amen.",
        "liga": [
          8
        ]
      }
    ]
  },
  {
    "id": "cantico-criaturas",
    "titulo": "Cântico das Criaturas",
    "tituloLatim": "Canticum Fratris Solis",
    "nota": "São Francisco de Assis. O original é em úmbrio (italiano antigo); o latim é tradução.",
    "versos": [
      {
        "pt": "Altíssimo, onipotente, bom Senhor,\nteus são o louvor, a glória, a honra e toda a bênção.\nSomente a ti, Altíssimo, convêm,\ne ninguém mais é digno de te nomear.",
        "la": "Altissime, omnipotens, bone Domine,\ntuae sunt laudes, gloria et honor et omnis benedictio.\nTibi soli, Altissime, conveniunt,\net nullus homo dignus est te nominare.",
        "liga": [
          7,
          10
        ]
      },
      {
        "pt": "Louvado sejas, meu Senhor, com todas as tuas criaturas,\nespecialmente o nobre irmão sol,\nque faz o dia e com ele nos ilumina.\nÉ belo e radiante num grande esplendor:\ncarrega a tua face.",
        "la": "Laudatus sis, mi Domine, cum universis creaturis tuis,\npraesertim domino fratre sole,\nqui dies est, et illuminas nos per ipsum.\nEt ipse pulcher et radians cum magno splendore:\nde te, Altissime, gerit significationem.",
        "liga": [
          15
        ]
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela irmã lua e as estrelas,\nque no céu formaste, claras e preciosas e belas.",
        "la": "Laudatus sis, mi Domine, per sororem lunam et stellas:\nin caelo formasti illas claras et pretiosas et pulchras."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelo irmão vento,\npelo ar nublado e sereno e todo o clima,\ndonde tiram sustento as tuas criaturas.",
        "la": "Laudatus sis, mi Domine, per fratrem ventum\net per aerem et nubilum et serenum et omne tempus,\nper quod creaturis tuis das sustentamentum.",
        "liga": [
          14
        ]
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela irmã água,\nque é muito útil e humilde e preciosa e casta.",
        "la": "Laudatus sis, mi Domine, per sororem aquam,\nquae multum utilis est et humilis et pretiosa et casta.",
        "liga": [
          11,
          14
        ]
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelo irmão fogo,\ncom que a noite se alumia,\npois ele é belo e alegre e vigoroso e forte.",
        "la": "Laudatus sis, mi Domine, per fratrem ignem,\nper quem illuminas noctem:\net ipse pulcher est et iucundus et robustus et fortis."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela nossa irmã mãe terra,\nque nos sustenta e governa\ne produz diversos frutos com flores furta-cores e ervas.",
        "la": "Laudatus sis, mi Domine, per sororem nostram matrem terram,\nquae nos sustentat et gubernat,\net producit diversos fructus cum coloratis floribus et herba.",
        "liga": [
          21
        ]
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelos que perdoam por teu amor\ne suportam doenças e aflições.\nFelizes aqueles que as sustentam em paz,\npois por ti, Altíssimo, serão coroados.",
        "la": "Laudatus sis, mi Domine, per illos qui parcunt propter amorem tuum\net sustinent infirmitatem et tribulationem.\nBeati qui ea sustinebunt in pace,\nquia a te, Altissime, coronabuntur.",
        "liga": [
          17,
          22
        ]
      },
      {
        "pt": "Louvado sejas, meu Senhor, por nossa irmã a morte corporal,\nda qual ninguém que vive pode escapar.\nAi daqueles que morrem em pecados mortais,\nfelizes os que ela achar na tua santíssima vontade,\npois a morte segunda não lhes fará mal.",
        "la": "Laudatus sis, mi Domine, per sororem nostram mortem corporalem,\nquam nullus homo vivens potest effugere:\nvae illis qui morientur in peccatis mortalibus;\nbeati quos inveniet in tuis sanctissimis voluntatibus,\nquia mors secunda non faciet illis malum."
      },
      {
        "pt": "Louvai e bendizei ao meu Senhor,\ne agradecei e servi-o com toda humildade.",
        "la": "Laudate et benedicite Domino meo et gratias agite\net servite ei cum magna humilitate.",
        "liga": [
          0,
          4,
          9
        ]
      }
    ]
  },
  {
    "id": "terco-sete-dores",
    "titulo": "Terço das Sete Dores",
    "tituloLatim": "Corona Septem Dolorum B. M. V.",
    "nota": "Terço das Sete Dores de Nossa Senhora (Kibeho). As meditações ficam só em português; o latim das orações é tradução.",
    "dezena": [
      {
        "incluir": "pai-nosso"
      },
      {
        "incluir": "ave-maria",
        "vezes": "7 vezes"
      },
      {
        "pt": "Mãe Misericordiosa, lembrai-nos sempre as Dores do vosso Filho Jesus.",
        "la": "Mater misericors, semper nobis in memoriam revoca dolores Filii tui Iesu."
      }
    ],
    "versos": [
      {
        "secao": "Início",
        "secaoLatim": "Initium"
      },
      {
        "pt": "Em nome do Pai, do Filho e do Espírito Santo. Amém.",
        "la": "In nomine Patris, et Filii, et Spiritus Sancti. Amen."
      },
      {
        "rotulo": "Oferecimento"
      },
      {
        "pt": "Meu Deus, eu Vos ofereço este Terço para Vossa glória, para honrar a Vossa Santa Mãe, a Virgem Santíssima, para partilhar e meditar o seu sofrimento.",
        "la": "Deus meus, offero tibi hanc coronam ad gloriam tuam, ad honorandam sanctam Matrem tuam, beatissimam Virginem, ut eius dolores participem et mediter."
      },
      {
        "pt": "Humildemente Vos peço que me concedais o verdadeiro arrependimento de todos os meus pecados.",
        "la": "Humiliter te rogo ut mihi veram omnium peccatorum meorum paenitentiam concedas."
      },
      {
        "pt": "Dai-me sabedoria e humildade, para que possa receber todas as indulgências contidas nesta oração.",
        "la": "Da mihi sapientiam et humilitatem, ut omnes indulgentias huic orationi adnexas consequi valeam.",
        "liga": [
          5
        ]
      },
      {
        "rotulo": "Ato de contrição"
      },
      {
        "pt": "Ó meu Deus, estou muito arrependido de Vos ter ofendido e detesto todos os meus pecados,",
        "la": "Deus meus, vehementer me paenitet te offendisse, et omnia peccata mea detestor,",
        "liga": [
          7
        ]
      },
      {
        "pt": "porque temo a perda do Céu e as dores do Inferno, mas sobretudo porque ofendem a Vós, meu Deus, que sois todo bom e merecedor de todo o meu amor.",
        "la": "quia caeli amissionem et inferni poenas timeo, sed praesertim quia te offendunt, Deus meus, qui es omnino bonus et omni amore meo dignus.",
        "liga": [
          3,
          15,
          18
        ]
      },
      {
        "pt": "Resolvo firmemente, com a ajuda da Vossa graça, confessar os meus pecados, fazer penitência e emendar a minha vida. Amém.",
        "la": "Firmiter propono, adiuvante gratia tua, peccata mea confiteri, paenitentiam agere et vitam meam emendare. Amen.",
        "liga": [
          9
        ]
      },
      {
        "incluir": "ave-maria",
        "vezes": "3 vezes"
      },
      {
        "pt": "Mãe Misericordiosa, lembrai-nos sempre as Dores do vosso Filho Jesus.",
        "la": "Mater misericors, semper nobis in memoriam revoca dolores Filii tui Iesu."
      },
      {
        "secao": "As Sete Espadas de Dor",
        "secaoLatim": "Septem Dolores"
      },
      {
        "rubrica": "Em cada espada: Pai Nosso, 7 Ave-Marias e a jaculatória."
      },
      {
        "misterio": "A Profecia de Simeão",
        "ordem": "Primeira Espada de Dor",
        "referencia": "Lucas 2,34-35",
        "evangelho": "Simeão abençoou-os e disse a Maria, sua mãe: “Este menino está aqui para queda e ressurgimento de muitos em Israel e para ser sinal de contradição; uma espada de dor trespassará a tua alma. Assim hão de revelar-se os pensamentos de muitos corações”.",
        "oracaoMeditacao": "Amada Mãe Maria, cujo Coração sofreu muito por nossa causa, ensinai-nos a sofrer convosco e com amor, e a aceitar todos os sofrimentos que Deus julgar necessário enviar-nos. Soframos, e que o nosso sofrimento seja conhecido apenas por Deus, como o vosso e o de Jesus. Não nos deixeis mostrar o nosso sofrimento ao mundo, para que ele tenha mais importância e sirva para expiar os pecados do mundo. Tu, Mãe, que sofreste com o Salvador do mundo, oferecemos-te o nosso sofrimento e o sofrimento do mundo, porque somos teus filhos. Juntai essas dores às vossas e às do Senhor Jesus Cristo e oferecei-as a Deus Pai. Tu és uma Mãe maior do que tudo."
      },
      {
        "misterio": "A fuga para o Egito",
        "ordem": "Segunda Espada de Dor",
        "referencia": "Mateus 2,13-14",
        "evangelho": "Depois de partirem, o anjo do Senhor apareceu em sonhos a José e disse: “Levanta-te, toma o menino e sua mãe, foge para o Egito e fica lá até que eu te avise, pois Herodes procurará o menino para o matar”. José levantou-se durante a noite, tomou o menino e sua mãe e partiu para o Egito.",
        "oracaoMeditacao": "Mãe querida, que tanto sofrestes, dai-nos o vosso coração corajoso. Por favor, rezai para que tenhamos força para sermos corajosos como vós e aceitarmos com amor o sofrimento que Deus nos envia. Ajudai-nos a aceitar também todo o sofrimento que infligimos a nós próprios e o sofrimento que nos é infligido pelos outros. Mãe do Céu, vós, em união com Jesus, purificais o nosso sofrimento para que possamos dar glória a Deus e salvar as nossas almas."
      },
      {
        "misterio": "A perda de Jesus no Templo",
        "ordem": "Terceira Espada de Dor",
        "referencia": "Lucas 2,43-45",
        "evangelho": "Terminados os dias da festa, regressaram para casa e o menino ficou em Jerusalém, sem que os seus pais soubessem. Pensando que ele se encontrava na caravana, fizeram um dia de viagem e começaram a procurá-lo entre os parentes e conhecidos. Não o tendo encontrado, voltaram a Jerusalém, à sua procura.",
        "oracaoMeditacao": "Mãe amada, ensinai-nos a aceitar todos os nossos sofrimentos por causa dos nossos pecados e a expiar os pecados do mundo inteiro."
      },
      {
        "misterio": "Maria encontra Jesus a caminho do Calvário",
        "ordem": "Quarta Espada de Dor",
        "referencia": "Lucas 23,27-29",
        "evangelho": "Seguiam Jesus uma grande multidão de povo e umas mulheres que batiam no peito e se lamentavam por Ele. Jesus voltou-se para elas e disse: “Filhas de Jerusalém, não choreis por mim, chorai antes por vós mesmas e pelos vossos filhos; pois virão dias em que se dirá: Felizes as estéreis, os ventres que não geraram e os peitos que não amamentaram!”",
        "oracaoMeditacao": "Mãe querida, tão atingida pela dor, ajudai-nos a suportar o nosso próprio sofrimento com coragem e amor, para que possamos aliviar o vosso Coração Doloroso e o de Jesus. Ao fazê-lo, damos glória a Deus, que vos deu a vós e a Jesus à humanidade. Ensinai-nos a sofrer em silêncio e com paciência, como vós sofrestes. Concedei-nos a graça de amar a Deus em tudo. Ó Mãe das Dores, a mais aflita de todas as mães, tende piedade dos pecadores do mundo inteiro."
      },
      {
        "misterio": "Maria aos pés da Cruz",
        "ordem": "Quinta Espada de Dor",
        "referencia": "João 19,25-27",
        "evangelho": "Junto à cruz de Jesus estavam, de pé, sua mãe e a irmã de sua mãe, Maria, a mulher de Clopas, e Maria Madalena. Então, Jesus, ao ver ali ao pé a sua mãe e o discípulo que Ele amava, disse à mãe: “Mulher, eis o teu filho”. Depois, disse ao discípulo: “Eis a tua mãe”. E, desde essa hora, o discípulo acolheu-a como sua mãe.",
        "oracaoMeditacao": "Mãe querida, Rainha dos Mártires, dai-nos a coragem que tivestes em todos os vossos sofrimentos, para que possamos unir os nossos sofrimentos aos vossos e dar glória a Deus. Ajudai-nos a seguir todos os Seus mandamentos e os da Igreja, para que o sacrifício de Nosso Senhor não seja em vão e todos os pecadores do mundo sejam salvos."
      },
      {
        "misterio": "Jesus é retirado da Cruz",
        "ordem": "Sexta Espada de Dor",
        "referencia": "João 19,32-34",
        "evangelho": "Os soldados foram e quebraram as pernas ao primeiro e também ao outro que tinha sido crucificado juntamente. Mas, ao chegarem a Jesus, vendo que já estava morto, não lhe quebraram as pernas. Porém, um dos soldados trespassou-lhe o peito com uma lança e logo brotou sangue e água.",
        "oracaoMeditacao": "Agradecemos-vos, Mãe amada, pela vossa coragem quando vos colocastes sob o vosso Filho moribundo para O confortar na Cruz. Quando Nosso Salvador deu o último suspiro, tornastes-vos uma Mãe maravilhosa para todos nós; tornastes-vos a Mãe Santíssima do mundo. Sabemos que nos amas mais do que os nossos próprios pais terrenos. Nós vos suplicamos que sejais a nossa defensora junto do Trono da Misericórdia e da Graça, para que possamos tornar-nos verdadeiramente vossos filhos. Agradecemos por teres dado Jesus, nosso Salvador e Redentor, e agradecemos a Jesus por nos ter dado a ti. Por favor, intercedei por nós, Mãe."
      },
      {
        "misterio": "O sepultamento de Jesus",
        "ordem": "Sétima Espada de Dor",
        "referencia": "João 19,41-42",
        "evangelho": "No lugar em que Ele tinha sido crucificado havia um horto e, no horto, um túmulo novo, onde ainda ninguém tinha sido sepultado. Como para os judeus era o dia da Preparação da Páscoa e o túmulo estava perto, foi ali que puseram Jesus.",
        "oracaoMeditacao": "Mãe Amantíssima, cuja beleza ultrapassa a de todas as mães, Mãe de Misericórdia, Mãe de Jesus e Mãe de todos nós, somos vossos filhos e depositamos em vós toda a nossa confiança. Ensinai-nos a ver Deus em todas as coisas e em todas as situações, mesmo nos nossos sofrimentos. Ajudai-nos a compreender a importância do sofrimento e também a conhecer o objetivo do nosso sofrimento, tal como Deus o quis.\n\nFostes concebida e nascestes sem pecado, fostes preservada do pecado, mas sofrestes mais do que qualquer outra criatura. Aceitastes o sofrimento e a dor com amor e com uma coragem inigualáveis. Estivestes ao lado do vosso Filho desde que Ele foi preso até a Sua morte. Sofrestes com Ele, sentistes todas as Suas dores e tormentos. Realizastes a vontade de Deus Pai e, segundo a Sua vontade, tornastes-vos nossa Mãe.\n\nPedimos-vos, querida Mãe, que nos ensineis a fazer como Jesus fez. Ensinai-nos a aceitar a nossa cruz com coragem. Confiamos em vós, Mãe Misericordiosa, por isso ensinai-nos a sacrificar-nos por todos os pecadores do mundo. Ajudai-nos a seguir as pegadas do vosso Filho, e até a estar dispostos a dar a vida pelos outros."
      },
      {
        "secao": "Oração final",
        "secaoLatim": "Oratio"
      },
      {
        "pt": "Rainha dos Mártires, o vosso coração sofreu muito. Peço-vos, pelos méritos das lágrimas que derramastes nestes tempos terríveis e dolorosos,",
        "la": "Regina Martyrum, cor tuum multum passum est. Rogo te, per merita lacrimarum quas his temporibus terribilibus et dolorosis fudisti,",
        "liga": [
          5
        ]
      },
      {
        "pt": "que me alcanceis, a mim e a todos os pecadores do mundo, a graça da sinceridade e do arrependimento completo. Amém.",
        "la": "ut mihi et omnibus mundi peccatoribus gratiam sinceritatis et plenae paenitentiae impetres. Amen.",
        "liga": [
          1,
          10
        ]
      },
      {
        "pt": "Maria, que foi concebida sem pecado e que sofreu por nós, rogai por nós.",
        "la": "Maria, sine peccato concepta, quae pro nobis passa es, ora pro nobis.",
        "liga": [
          7
        ]
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "pt": "Em nome do Pai, do Filho e do Espírito Santo. Amém.",
        "la": "In nomine Patris, et Filii, et Spiritus Sancti. Amen."
      }
    ]
  },
  {
    "id": "sub-tuum",
    "titulo": "Sub tuum praesidium",
    "tituloLatim": "À vossa proteção",
    "curta": true,
    "versos": [
      {
        "pt": "À vossa proteção recorremos, Santa Mãe de Deus;",
        "la": "Sub tuum praesidium confugimus, sancta Dei Genetrix;"
      },
      {
        "pt": "não desprezeis as nossas súplicas em nossas necessidades;",
        "la": "nostras deprecationes ne despicias in necessitatibus nostris;",
        "liga": [
          3
        ]
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta.",
        "liga": [
          0,
          8
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "vr": "R"
      }
    ]
  },
  {
    "id": "totus-tuus",
    "titulo": "Totus Tuus",
    "tituloLatim": "Iaculatoria",
    "curta": true,
    "nota": "Jaculatória de São Luís Maria Grignion de Montfort, lema de São João Paulo II.",
    "versos": [
      {
        "pt": "Sou todo vosso, e tudo o que é meu é vosso.",
        "la": "Tuus totus ego sum, et omnia mea tua sunt.",
        "liga": [
          1,
          4
        ]
      }
    ]
  },
  {
    "id": "oremus-pontifice",
    "titulo": "Oração pelo Papa",
    "tituloLatim": "Oremus pro Pontifice",
    "versos": [
      {
        "pt": "Oremos pelo nosso Pontífice Leão.",
        "la": "Oremus pro Pontifice nostro Leone.",
        "vr": "V"
      },
      {
        "pt": "Que o Senhor o conserve, lhe dê vida, o faça feliz na terra e não o entregue à vontade de seus inimigos.",
        "la": "Dominus conservet eum, et vivificet eum, et beatum faciat eum in terra, et non tradat eum in animam inimicorum eius.",
        "vr": "R"
      },
      {
        "pt": "Tu és Pedro.",
        "la": "Tu es Petrus.",
        "vr": "V"
      },
      {
        "pt": "E sobre esta pedra edificarei a minha Igreja.",
        "la": "Et super hanc petram aedificabo Ecclesiam meam.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus."
      },
      {
        "pt": "Ó Deus, pastor e guia de todos os fiéis, olhai benignamente para o vosso servo Leão, que quisestes colocar à frente da vossa Igreja como pastor.",
        "la": "Deus, omnium fidelium pastor et rector, famulum tuum Leonem, quem pastorem Ecclesiae tuae praeesse voluisti, propitius respice:"
      },
      {
        "pt": "Concedei-lhe, nós vos pedimos, que, por sua palavra e exemplo, faça progredir na virtude aqueles que lhe foram confiados,",
        "la": "da ei, quaesumus, verbo et exemplo, quibus praeest, proficere:",
        "liga": [
          3
        ]
      },
      {
        "pt": "para que alcance a vida eterna juntamente com o rebanho que lhe foi confiado.",
        "la": "ut ad vitam, una cum grege sibi credito, perveniat sempiternam."
      },
      {
        "pt": "Por Cristo, nosso Senhor.",
        "la": "Per Christum, Dominum nostrum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "vr": "R"
      }
    ]
  },
  {
    "id": "terco-sagrado-coracao",
    "titulo": "Terço do Sagrado Coração de Jesus",
    "tituloLatim": "Corona Sacratissimi Cordis Iesu",
    "nota": "O latim da oração das dezenas e da jaculatória é tradução do português.",
    "dezena": [
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Lembrai-vos, ó misericordiosíssimo Jesus, que sois Pai, bondosíssimo e cheio de ternura para com os vossos filhos.",
        "la": "Memento, o misericordissime Iesu, te Patrem esse benignissimum et erga filios tuos tenerrimum."
      },
      {
        "pt": "Certo de vosso infinito amor, entrego-me ao Vosso coração, com alegria e doce confiança em minhas súplicas, segundo vossas palavras:",
        "la": "Infiniti amoris tui certus, Cordi tuo me trado, cum gaudio et dulci fiducia in precibus meis, secundum verba tua:",
        "liga": [
          9,
          12
        ]
      },
      {
        "pt": "“Pedi e recebereis. Buscai e achareis. Batei e abrir-se-vos-á.”",
        "la": "“Petite, et accipietis; quaerite, et invenietis; pulsate, et aperietur vobis.”"
      },
      {
        "pt": "Eu bato, procuro e peço esta graça que me é tão necessária, pela intenção de Maria, minha Mãe e Senhora.",
        "la": "Ego pulso, quaero et peto hanc gratiam mihi tam necessariam, ad intentionem Mariae, Matris et Dominae meae."
      },
      {
        "pt": "Tudo para maior glória de Deus e bem de vossos filhos. Amém.",
        "la": "Omnia ad maiorem Dei gloriam et filiorum tuorum bonum. Amen."
      },
      {
        "rotulo": "Jaculatória"
      },
      {
        "pt": "Sagrado Coração de Jesus, eu confio em vós.",
        "la": "Sacratissimum Cor Iesu, in te confido."
      },
      {
        "rubrica": "(10 vezes)",
        "vezes": true
      },
      {
        "incluir": "gloria"
      }
    ],
    "versos": [
      {
        "secao": "Início",
        "secaoLatim": "Initium"
      },
      {
        "incluir": "sinal-da-cruz"
      },
      {
        "incluir": "credo"
      },
      {
        "incluir": "pai-nosso"
      },
      {
        "incluir": "ave-maria",
        "vezes": "3 vezes"
      },
      {
        "incluir": "gloria"
      },
      {
        "secao": "Dezenas",
        "secaoLatim": "Decades"
      },
      {
        "misterio": "",
        "ordem": "1ª dezena"
      },
      {
        "misterio": "",
        "ordem": "2ª dezena"
      },
      {
        "misterio": "",
        "ordem": "3ª dezena"
      },
      {
        "misterio": "",
        "ordem": "4ª dezena"
      },
      {
        "misterio": "",
        "ordem": "5ª dezena"
      },
      {
        "secao": "Encerramento",
        "secaoLatim": "Conclusio"
      },
      {
        "incluir": "salve-rainha"
      }
    ]
  },
  {
    "id": "oficio-almas",
    "titulo": "Ofício das Benditas Almas do Purgatório",
    "tituloLatim": "Officium pro Animabus in Purgatorio",
    "nota": "Devoção particular pelos fiéis defuntos. O latim é tradução do português.",
    "versos": [
      {
        "texto": "Intenção: oferecer esta oração em sufrágio pelas almas dos fiéis defuntos, especialmente por aquelas que mais necessitam de nossas orações, pelas almas esquecidas e por aquelas por quem ninguém reza."
      },
      {
        "texto": "Nota: este é um exercício de piedade popular, não uma celebração oficial da Liturgia das Horas. As referências ao fogo e aos tormentos devem ser compreendidas no contexto da linguagem devocional tradicional, e não como definições literais do ensinamento da Igreja."
      },
      {
        "secao": "Matinas",
        "secaoLatim": "Ad Matutinum"
      },
      {
        "pt": "Abrirei meus lábios\nEm tristes assuntos,\nPara sufragar\nAos fiéis defuntos.",
        "la": "Aperiam labia mea\nde rebus lugubribus,\nut suffragari valeam\nfidelibus defunctis."
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Cristo\nEm vossa Paixão,\nRedentor das almas\nDos filhos de Adão.",
        "la": "Salve, Christe,\nin tua Passione,\nRedemptor animarum\nfiliorum Adae."
      },
      {
        "pt": "Por tal benefício\nPúblico e notório,\nSocorrei as almas\nLá no Purgatório.",
        "la": "Per tantum beneficium,\npublicum et notum,\nsubveni animabus\nquae sunt in Purgatorio."
      },
      {
        "pt": "Não entreis com elas,\nSenhor, em juízo,\nPara que não tenham\nTotal prejuízo.",
        "la": "Ne intres cum illis,\nDomine, in iudicium,\nne patiantur\nplenum detrimentum."
      },
      {
        "pt": "Porque na presença\nDo Crucificado,\nNenhum dos viventes\nÉ justificado.",
        "la": "Quia in conspectu\nCrucifixi\nnemo viventium\niustificatur."
      },
      {
        "pt": "Pelo sacrifício\nDa Sagrada Missa,\nNão useis com elas\nDa vossa justiça.",
        "la": "Per sacrificium\nsacrae Missae\nne utaris cum illis\niustitia tua."
      },
      {
        "pt": "Com as tristes almas,\nMeu Senhor, usai\nDas misericórdias\nDe Deus, vosso Pai.",
        "la": "Cum animabus tristibus,\nDomine mi, utere\nmisericordiis\nDei Patris tui."
      },
      {
        "pt": "Vós sois o Cordeiro\nTodo ensanguentado,\nPara o bem das almas\nTão sacrificado.",
        "la": "Tu es Agnus\ntotus cruentatus,\npro bono animarum\ntam immolatus."
      },
      {
        "pt": "Supra o vosso Sangue,\nPrecioso e Santo,\nO dever das almas,\nQue padecem tanto.",
        "la": "Suppleat Sanguis tuus,\npretiosus et sanctus,\ndebitum animarum\nquae tantum patiuntur."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen."
      },
      {
        "secao": "Prima (Laudes)",
        "secaoLatim": "Ad Primam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Excelso\nSenhor compassivo,\nDas almas que penam\nEntre o fogo vivo.",
        "la": "Salve, excelse\nDomine misericors\nanimarum quae puniuntur\nin igne vivo."
      },
      {
        "pt": "Segundo Batismo,\nLhes dai, meu Senhor,\nBatismo de fogo\nPurificador.",
        "la": "Secundum baptisma\nda eis, Domine mi,\nbaptisma ignis\npurificantis."
      },
      {
        "pt": "Como em Babilônia\nOs três inocentes,\nSó de vós se lembram\nNas chamas ardentes.",
        "la": "Sicut in Babylone\ntres innocentes,\ntui solius memores sunt\nin flammis ardentibus."
      },
      {
        "pt": "Só a vossa clemência\nAs pode remir\nDo fogo que arde\nSem as consumir.",
        "la": "Sola clementia tua\neas potest redimere\nab igne qui ardet\nnec eas consumit."
      },
      {
        "pt": "Fogo que formastes\nCom tais predicados\nPara expiação\nDos nossos pecados.",
        "la": "Ignis quem formasti\ntalibus virtutibus\nad expiationem\npeccatorum nostrorum."
      },
      {
        "pt": "Muito mais ativo\nQue o calor do sol,\nPior que uma frágua,\nQue um vivo crisol.",
        "la": "Multo acrior\nquam calor solis,\npeior quam fornax,\nquam ardens crucibulum."
      },
      {
        "pt": "Supra o vosso Sangue,\nQue é tão meritório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\nqui tam meritorius est,\ndebitum animarum\nquae sunt in Purgatorio."
      },
      {
        "pt": "Aplacai das chamas\nTambém o calor,\nDaquele tremendo\nFogo expiador.",
        "la": "Mitiga flammarum\netiam ardorem\nillius tremendi\nignis expiantis."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen."
      },
      {
        "secao": "Terça",
        "secaoLatim": "Ad Tertiam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Pai\nDe misericórdia,\nOnde resplandece\nA paz e a concórdia.",
        "la": "Salve, Pater\nmisericordiae,\nin quo resplendet\npax et concordia."
      },
      {
        "pt": "Por tal excelência\nQue em vós adoramos,\nSocorrei as almas,\nPor quem suplicamos.",
        "la": "Per tantam excellentiam\nquam in te adoramus,\nsubveni animabus\npro quibus supplicamus."
      },
      {
        "pt": "Tão aferrolhadas,\nComo Manassés,\nMover não podem\nSuas mãos nem pés.",
        "la": "Tam vinctae,\nsicut Manasses,\nmovere non possunt\nmanus neque pedes."
      },
      {
        "pt": "Privadas de verem\nAo grande Adonai,\nSeu eterno Rei,\nSeu divino Pai.",
        "la": "Privatae visione\nmagni Adonai,\nRegis sui aeterni,\nPatris sui divini."
      },
      {
        "pt": "Mais penalizadas\nDo que Absalão,\nPor já não gozarem\nDe Deus a visão.",
        "la": "Magis afflictae\nquam Absalom,\nquia nondum fruuntur\nDei visione."
      },
      {
        "pt": "Como o Santo Jó,\nTão amargamente\nLágrimas derramam\nPara Deus somente.",
        "la": "Sicut sanctus Iob,\ntam amare\nlacrimas fundunt\nad Deum solum."
      },
      {
        "pt": "Qual o Rei Profeta,\nSeus olhos aflitos\nEstão já enfermos\nPor falta de espírito.",
        "la": "Sicut Rex Propheta,\noculi earum afflicti\niam languent\nprae defectu spiritus."
      },
      {
        "pt": "Médico divino,\nSó vossa virtude\nPode dar às almas\nEterna saúde.",
        "la": "Medice divine,\nsola virtus tua\npotest animabus dare\naeternam salutem."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen."
      },
      {
        "secao": "Sexta",
        "secaoLatim": "Ad Sextam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, nosso\nDivino Mecenas,\nProtetor das almas\nQue estão entre penas.",
        "la": "Salve, noster\ndivine Maecenas,\nprotector animarum\nquae sunt in poenis."
      },
      {
        "pt": "Vós sois nosso irmão\nPela humanidade,\nNosso advogado\nCom a divindade.",
        "la": "Tu es frater noster\nper humanitatem,\nadvocatus noster\napud divinitatem."
      },
      {
        "pt": "Derramai mil graças\nDessas vossas mãos\nSobre aquelas almas\nDos nossos irmãos.",
        "la": "Effunde mille gratias\nde manibus tuis\nsuper illas animas\nfratrum nostrorum."
      },
      {
        "pt": "Obrai, pois, com elas,\nJá com brevidade,\nUm gasto estupendo\nDe vossa bondade.",
        "la": "Fac ergo cum illis,\niam sine mora,\nstupendam largitionem\nbonitatis tuae."
      },
      {
        "pt": "Apressai as horas,\nChegai os momentos\nDe finalizarem\nSeus grandes tormentos.",
        "la": "Accelera horas,\nappropinqua momenta\nquibus finiantur\nmagna tormenta earum."
      },
      {
        "pt": "Não vos recordeis\nDos tempos passados,\nQuando cometeram\nSeus grandes pecados.",
        "la": "Ne recorderis\ntemporum praeteritorum,\nquando commiserunt\npeccata sua magna."
      },
      {
        "pt": "Supra o vosso Sangue,\nTão satisfatório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\ntam satisfactorius,\ndebitum animarum\nquae sunt in Purgatorio."
      },
      {
        "pt": "Acabai as vossas\nCorreções fraternas,\nPara que já gozem\nDelícias eternas.",
        "la": "Perfice tuas\ncorrectiones fraternas,\nut iam fruantur\ndeliciis aeternis."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen."
      },
      {
        "secao": "Noa",
        "secaoLatim": "Ad Nonam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Cristo,\nPastor piedoso\nDas almas benditas\nDo lago penoso.",
        "la": "Salve, Christe,\nPastor pie\nanimarum benedictarum\nlacus poenalis."
      },
      {
        "pt": "Libertai as almas,\nPastor sempiterno,\nDaquele lugar\nJunto do inferno.",
        "la": "Libera animas,\nPastor sempiterne,\nab illo loco\niuxta infernum."
      },
      {
        "pt": "Qualquer dessas almas,\nQue pena terá!\nPorque no inferno\nQuem vos louvará?",
        "la": "Quaelibet harum animarum\nquam poenam habebit!\nNam in inferno\nquis te laudabit?"
      },
      {
        "pt": "Nestas tristes almas,\nSenhor, acabai\nOs justos castigos\nDe Deus, vosso Pai.",
        "la": "In his animabus tristibus,\nDomine, fini\niusta supplicia\nDei Patris tui."
      },
      {
        "pt": "Supra vosso Sangue,\nTão satisfatório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\ntam satisfactorius,\ndebitum animarum\nquae sunt in Purgatorio."
      },
      {
        "pt": "Quebrai, meu Jesus,\nPoderoso e forte,\nAquelas prisões\nDos laços da morte.",
        "la": "Frange, Iesu mi,\npotens et fortis,\nillos carceres\nvinculorum mortis."
      },
      {
        "pt": "Seja o vosso braço\nO libertador\nDas almas que penam\nEm tanto rigor.",
        "la": "Sit brachium tuum\nliberator\nanimarum quae puniuntur\nin tanto rigore."
      },
      {
        "pt": "Por vós finalize,\nJesus soberano,\nNestas tristes almas\nA pena do dano.",
        "la": "Per te finiatur,\nIesu summe,\nin his animabus tristibus\npoena damni."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen."
      },
      {
        "secao": "Vésperas",
        "secaoLatim": "Ad Vesperas"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Filho\nDo Onipotente,\nCom as tristes almas,\nSempre tão clemente.",
        "la": "Salve, Fili\nOmnipotentis,\ncum animabus tristibus\nsemper tam clemens."
      },
      {
        "pt": "Tende compaixão\nDessas tristes almas,\nQue estão padecendo\nRigorosas chamas.",
        "la": "Miserere\nharum animarum tristium,\nquae patiuntur\nflammas rigorosas."
      },
      {
        "pt": "Bem como as escuras\nDo rico avarento,\nPadecem as almas\nOutro igual tormento.",
        "la": "Sicut in tenebris\ndives avarus,\npatiuntur animae\nsimile tormentum."
      },
      {
        "pt": "Assim como cervos\nDos vales e montes,\nQuando sequiosos\nProcuram as fontes.",
        "la": "Sicut cervi\nvallium et montium,\ncum sitiunt,\nfontes requirunt;"
      },
      {
        "pt": "Assim mesmo as almas\nQuerem excessivas\nSó a vós, meu Deus,\nFontes d’águas vivas.",
        "la": "ita et animae\nvehementer desiderant\nte solum, Deus meus,\nfontem aquae vivae."
      },
      {
        "pt": "Mandai-lhes propício\nAs águas da graça,\nPara melhorarem\nDaquela desgraça.",
        "la": "Mitte eis propitius\naquas gratiae,\nut releventur\nab illa miseria."
      },
      {
        "pt": "O perdão das almas,\nSenhor, alcançai\nDas misericórdias\nDe Deus, vosso Pai.",
        "la": "Veniam animarum,\nDomine, impetra\na misericordiis\nDei Patris tui."
      },
      {
        "pt": "Vosso Sangue seja\nPropiciatório,\nDe Deus para as almas\nLá no Purgatório.",
        "la": "Sanguis tuus sit\npropitiatorium\napud Deum pro animabus\nquae sunt in Purgatorio."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen."
      },
      {
        "secao": "Completas",
        "secaoLatim": "Ad Completorium"
      },
      {
        "pt": "Converta-nos Deus,\nA nós todos juntos,\nPara sufragarmos\nOs fiéis defuntos.",
        "la": "Convertat nos Deus,\nomnes simul,\nut suffragemur\nfidelibus defunctis."
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Esposo\nDas almas fiéis\nQue estão padecendo\nTormentos cruéis.",
        "la": "Salve, Sponse\nanimarum fidelium\nquae patiuntur\ntormenta crudelia."
      },
      {
        "pt": "Olhai compassivo\nPara as fadigas\nDessas que não são\nVossas inimigas.",
        "la": "Respice misericors\nlabores\nharum quae non sunt\ninimicae tuae."
      },
      {
        "pt": "Mesmo assim vos amam\nEm tal padecer,\nSem aqueles toques\nDe doce prazer.",
        "la": "Etiam sic te amant\nin tali passione,\nsine illis tactibus\ndulcis delectationis."
      },
      {
        "pt": "Como as virgens loucas\nForam imprudentes,\nPerdoai as suas\nAções negligentes.",
        "la": "Sicut virgines fatuae\nimprudentes fuerunt,\nignosce earum\nactionibus negligentibus."
      },
      {
        "pt": "Celebrai depressa\nAs núpcias eternas\nCom aquelas almas\nHumildes e ternas.",
        "la": "Celebra cito\nnuptias aeternas\ncum illis animabus\nhumilibus et teneris."
      },
      {
        "pt": "Conduzi-as logo\nÀ feliz herança\nDa vossa suprema\nBem-aventurança.",
        "la": "Duc eas mox\nad felicem hereditatem\ntuae supremae\nbeatitudinis."
      },
      {
        "pt": "Transportai-as já,\nSem mais dilação,\nPara os tabernáculos\nDa santa Sião.",
        "la": "Transfer eas iam,\nsine ulla dilatione,\nin tabernacula\nsanctae Sion."
      },
      {
        "pt": "Por vós gozem elas\nSem maior detença\nOs doces efeitos\nDa vossa presença.",
        "la": "Per te fruantur\nsine longiore mora\ndulcibus effectibus\npraesentiae tuae."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen."
      },
      {
        "secao": "Oferecimento",
        "secaoLatim": "Commendatio"
      },
      {
        "pt": "Nós vos oferecemos,\nÓ bom Deus propício,\nPelas tristes almas,\nEste breve ofício.",
        "la": "Offerimus tibi,\no bone Deus propitie,\npro animabus tristibus\nhoc breve officium."
      },
      {
        "pt": "Vós que sabeis tudo\nQuanto nós pensamos,\nBem sabeis que almas\nHoje sufragamos.",
        "la": "Tu qui scis omnia\nquae cogitamus,\nbene scis pro quibus animabus\nhodie suffragamur."
      },
      {
        "pt": "Participem todas\nPor vossa bondade,\nConforme a justiça\nE a caridade.",
        "la": "Participes sint omnes\nper bonitatem tuam,\nsecundum iustitiam\net caritatem."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nEm paz já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\nin pace iam requiescant\nin aeternum. Amen."
      },
      {
        "secao": "Orações finais",
        "secaoLatim": "Orationes finales"
      },
      {
        "rotulo": "Requiem aeternam"
      },
      {
        "pt": "Dai-lhes, Senhor, o descanso eterno,\ne brilhe para eles a luz perpétua.",
        "la": "Requiem aeternam dona eis, Domine,\net lux perpetua luceat eis.",
        "vr": "V"
      },
      {
        "pt": "Descansem em paz. Amém.",
        "la": "Requiescant in pace. Amen.",
        "vr": "R"
      },
      {
        "rotulo": "Oração de Santa Gertrudes"
      },
      {
        "pt": "Eterno Pai, eu vos ofereço o preciosíssimo Sangue de vosso divino Filho Jesus, em união com todas as Santas Missas celebradas hoje em todo o mundo,",
        "la": "Pater aeterne, offero tibi pretiosissimum Sanguinem divini Filii tui Iesu, in unione cum omnibus sanctis Missis hodie in toto mundo celebratis,"
      },
      {
        "pt": "pelas almas do Purgatório, pelos pecadores em toda parte, pelos pecadores da Igreja universal, pelos de minha casa e pelos meus vizinhos. Amém.",
        "la": "pro animabus in Purgatorio, pro peccatoribus ubique, pro peccatoribus in universali Ecclesia, pro iis qui sunt in domo mea et pro vicinis meis. Amen."
      },
      {
        "rotulo": "Intenção final"
      },
      {
        "pt": "Senhor Deus, recebei estas orações em favor de todos os fiéis defuntos. Lembrai-vos daqueles que partiram desta vida e concedei-lhes, por vossa misericórdia, o perdão, a purificação e a entrada na alegria eterna.",
        "la": "Domine Deus, suscipe has preces pro omnibus fidelibus defunctis. Recordare eorum qui ex hac vita migraverunt, et concede eis, pro tua misericordia, veniam, purificationem et ingressum in gaudium aeternum."
      },
      {
        "pt": "Pela intercessão da Santíssima Virgem Maria, de São José e de todos os santos, acolhei em vosso Reino aqueles que adormeceram na esperança da ressurreição.",
        "la": "Intercedente beatissima Virgine Maria, sancto Ioseph et omnibus Sanctis, suscipe in regnum tuum eos qui in spe resurrectionis obdormierunt."
      },
      {
        "pt": "Que as almas dos fiéis defuntos, pela misericórdia de Deus, descansem em paz. Amém.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace. Amen."
      }
    ]
  },
  {
    "id": "bencao-mesa",
    "titulo": "Bênção da Mesa",
    "tituloLatim": "Benedictio Mensae",
    "curta": true,
    "versos": [
      {
        "pt": "Abençoai.",
        "la": "Benedicite.",
        "vr": "V"
      },
      {
        "pt": "Abençoai.",
        "la": "Benedicite.",
        "vr": "R"
      },
      {
        "pt": "Os olhos de todos esperam em Vós, Senhor.",
        "la": "Oculi omnium in te sperant, Domine.",
        "vr": "V"
      },
      {
        "pt": "E Vós lhes dais o alimento no tempo oportuno.",
        "la": "Et tu das illis escam in tempore opportuno.",
        "vr": "R"
      },
      {
        "pt": "Abri a Vossa mão.",
        "la": "Aperis tu manum tuam.",
        "vr": "V"
      },
      {
        "pt": "E saciai todos os seres vivos com a Vossa bênção.",
        "la": "Et imples omne animal benedictione.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus."
      },
      {
        "pt": "Abençoai, Senhor, a nós e a estes dons que vamos receber de Vossa generosidade. Por Cristo, nosso Senhor.",
        "la": "Benedic, Domine, nos et haec tua dona, quae de tua largitate sumus sumpturi. Per Christum Dominum nostrum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "vr": "R"
      }
    ]
  },
  {
    "id": "acao-gracas-mesa",
    "titulo": "Ação de Graças após as refeições",
    "tituloLatim": "Gratiarum actio post mensam",
    "curta": true,
    "versos": [
      {
        "pt": "Nós Vos damos graças, Deus todo-poderoso, por todos os Vossos benefícios.",
        "la": "Agimus tibi gratias, omnipotens Deus, pro universis beneficiis tuis.",
        "vr": "V"
      },
      {
        "pt": "Vós que viveis e reinais pelos séculos dos séculos. Amém.",
        "la": "Qui vivis et regnas in saecula saeculorum. Amen.",
        "vr": "R"
      }
    ]
  },
  {
    "id": "santo-anjo",
    "titulo": "Santo Anjo do Senhor",
    "tituloLatim": "Angele Dei",
    "curta": true,
    "versos": [
      {
        "pt": "Santo Anjo do Senhor, meu zeloso guardador,",
        "la": "Angele Dei, qui custos es mei,"
      },
      {
        "pt": "se a ti me confiou a piedade divina,",
        "la": "me tibi commissum pietate superna"
      },
      {
        "pt": "sempre me rege, me guarda, me governa e ilumina. Amém.",
        "la": "illumina, custodi, rege et guberna. Amen."
      }
    ]
  },
  {
    "id": "suplica",
    "titulo": "Súplica",
    "tituloLatim": "Supplicatio",
    "nota": "Oração pessoal. O latim é tradução do português.",
    "versos": [
      {
        "pt": "Minha Mãe, Rainha e Senhora, Nossa Senhora das Graças;",
        "la": "Mater mea, Regina et Domina, Domina nostra Gratiarum;"
      },
      {
        "pt": "todos os santos anjos, especialmente o meu santo Anjo da Guarda;",
        "la": "omnes sancti Angeli, praesertim sancte Angele Custos meus;"
      },
      {
        "pt": "todos os santos e santas de Deus, especialmente São Francisco de Assis, Santa Clara de Assis, São Padre Pio, São João da Cruz, Santa Teresa de Ávila, Santa Teresinha do Menino Jesus,",
        "la": "omnes Sancti et Sanctae Dei, praesertim sancte Francisce Assisiensis, sancta Clara Assisiensis, sancte Pie a Pietrelcina, sancte Ioannes a Cruce, sancta Teresia Abulensis, sancta Teresia a Iesu Infante,"
      },
      {
        "pt": "São João Maria Vianney, Santo Antônio de Pádua, São John Henry Newman, São Carlo Acutis, Santa Filomena e Santa Gemma Galgani;",
        "la": "sancte Ioannes Maria Vianney, sancte Antoni Patavine, sancte Ioannes Henrice Neuman, sancte Carole Acutis, sancta Philumena et sancta Gemma Galgani;"
      },
      {
        "pt": "todos os santos mártires, bem como os santos anônimos e desconhecidos, que contemplam a face de Deus;",
        "la": "omnes sancti Martyres, necnon sancti ignoti et incogniti, qui faciem Dei contemplantur;"
      },
      {
        "pt": "São José e todas as santas almas do Purgatório:",
        "la": "sancte Ioseph et omnes sanctae animae in Purgatorio:"
      },
      {
        "pt": "Rogai por mim!",
        "la": "Orate pro me!",
        "destaque": true
      },
      {
        "pt": "Pelas mãos santíssimas da Virgem Maria, apresentai minhas súplicas à Santíssima Trindade: Deus Pai, Filho e Espírito Santo.",
        "la": "Per sanctissimas manus Virginis Mariae, preces meas offerte sanctissimae Trinitati: Deo Patri, Filio et Spiritui Sancto."
      },
      {
        "pt": "Que, apesar de minha miséria, fraqueza e indignidade, pela infinita misericórdia divina, eu alcance a graça de me tornar santo.",
        "la": "Ut, non obstante miseria, infirmitate et indignitate mea, per infinitam misericordiam divinam, gratiam consequar ut sanctus fiam."
      },
      {
        "pt": "Senhor, fazei-me santo, ainda que me custe a vida.",
        "la": "Domine, fac me sanctum, etiam si mihi vita constet.",
        "destaque": true
      },
      {
        "pt": "Que eu não anteponha coisa alguma à vossa vontade, não me aparte jamais de vossa graça e, perseverando até o fim, alcance a santidade para a qual me chamastes.",
        "la": "Ut nihil voluntati tuae anteponam, numquam a gratia tua recedam, et, usque in finem perseverans, sanctitatem consequar ad quam me vocasti."
      },
      {
        "pt": "Amém.",
        "la": "Amen."
      }
    ]
  },
  {
    "id": "antifonas-o",
    "titulo": "Antífonas Ó",
    "tituloLatim": "Antiphonae O",
    "nota": "Rezam-se de 17 a 23 de dezembro, antes e depois do Magnificat das Vésperas, uma por dia. As iniciais dos títulos, lidas do último para o primeiro (Emmanuel, Rex, Oriens, Clavis, Radix, Adonai, Sapientia), formam ERO CRAS: “Amanhã estarei aqui”. Tradução fiel do latim feita para este site.",
    "versos": [
      {
        "secao": "17 de dezembro",
        "secaoLatim": "O Sapientia"
      },
      {
        "pt": "Ó Sabedoria, que saístes da boca do Altíssimo,\natingindo de um extremo ao outro\ne dispondo todas as coisas com força e suavidade:",
        "la": "O Sapientia, quae ex ore Altissimi prodiisti,\nattingens a fine usque ad finem,\nfortiter suaviterque disponens omnia:",
        "liga": [
          3,
          7,
          15
        ]
      },
      {
        "pt": "vinde ensinar-nos o caminho da prudência.",
        "la": "veni ad docendum nos viam prudentiae."
      },
      {
        "secao": "18 de dezembro",
        "secaoLatim": "O Adonai"
      },
      {
        "pt": "Ó Adonai, Guia da casa de Israel,\nque aparecestes a Moisés na chama de fogo da sarça\ne lhe destes a Lei no Sinai:",
        "la": "O Adonai, et Dux domus Israel,\nqui Moysi in igne flammae rubi apparuisti,\net ei in Sina legem dedisti:",
        "liga": [
          4,
          8,
          13
        ]
      },
      {
        "pt": "vinde resgatar-nos com braço estendido.",
        "la": "veni ad redimendum nos in brachio extento.",
        "liga": [
          3
        ]
      },
      {
        "secao": "19 de dezembro",
        "secaoLatim": "O Radix Iesse"
      },
      {
        "pt": "Ó Raiz de Jessé, que vos ergueis como sinal para os povos,\ndiante de quem os reis fecharão a boca\ne a quem as nações suplicarão:",
        "la": "O Radix Iesse, qui stas in signum populorum,\nsuper quem continebunt reges os suum,\nquem Gentes deprecabuntur:",
        "liga": [
          1,
          4,
          11
        ]
      },
      {
        "pt": "vinde libertar-nos, não tardeis mais.",
        "la": "veni ad liberandum nos, iam noli tardare."
      },
      {
        "secao": "20 de dezembro",
        "secaoLatim": "O Clavis David"
      },
      {
        "pt": "Ó Chave de Davi e Cetro da casa de Israel,\nque abris e ninguém fecha,\nfechais e ninguém abre:",
        "la": "O Clavis David, et sceptrum domus Israel;\nqui aperis, et nemo claudit;\nclaudis, et nemo aperit:",
        "liga": [
          5
        ]
      },
      {
        "pt": "vinde e tirai da prisão o cativo,\nsentado nas trevas e na sombra da morte.",
        "la": "veni, et educ vinctum de domo carceris,\nsedentem in tenebris, et umbra mortis.",
        "liga": [
          1,
          7,
          10
        ]
      },
      {
        "secao": "21 de dezembro",
        "secaoLatim": "O Oriens"
      },
      {
        "pt": "Ó Sol nascente, esplendor da luz eterna\ne sol de justiça:",
        "la": "O Oriens, splendor lucis aeternae,\net sol iustitiae:",
        "liga": [
          3
        ]
      },
      {
        "pt": "vinde e iluminai os que estão sentados nas trevas e na sombra da morte.",
        "la": "veni, et illumina sedentes in tenebris, et umbra mortis.",
        "liga": [
          1,
          3,
          6
        ]
      },
      {
        "secao": "22 de dezembro",
        "secaoLatim": "O Rex Gentium"
      },
      {
        "pt": "Ó Rei das nações e Desejado delas,\npedra angular, que de dois fazeis um só:",
        "la": "O Rex Gentium, et desideratus earum,\nlapisque angularis, qui facis utraque unum:",
        "liga": [
          4,
          9
        ]
      },
      {
        "pt": "vinde e salvai o homem, que formastes do barro.",
        "la": "veni, et salva hominem, quem de limo formasti."
      },
      {
        "secao": "23 de dezembro",
        "secaoLatim": "O Emmanuel"
      },
      {
        "pt": "Ó Emanuel, nosso Rei e Legislador,\nesperança das nações e seu Salvador:",
        "la": "O Emmanuel, Rex et legifer noster,\nexspectatio Gentium, et Salvator earum:",
        "liga": [
          2,
          9
        ]
      },
      {
        "pt": "vinde salvar-nos, Senhor nosso Deus.",
        "la": "veni ad salvandum nos, Domine, Deus noster."
      }
    ]
  },
  {
    "id": "declaracao-autentica",
    "titulo": "Declaração Autêntica",
    "tituloLatim": "Protestatio Authentica",
    "nota": "São Francisco de Sales, Introdução à Vida Devota (Filoteia), 1ª parte, cap. XX (texto de 1619). O português é tradução do francês original; o latim é tradução do português.",
    "versos": [
      {
        "rubrica": "Em lugar de N., diga a própria idade."
      },
      {
        "pt": "Eu, abaixo assinado, constituído e posto na presença do Deus eterno e de toda a corte celeste,",
        "la": "Ego infrascriptus, in praesentia Dei aeterni et totius curiae caelestis constitutus et statutus,",
        "liga": [
          5
        ]
      },
      {
        "pt": "tendo considerado a imensa misericórdia de sua divina bondade para comigo, criatura muito indigna e miserável, que ela criou do nada, conservou, sustentou, livrou de tantos perigos e cumulou de tantos benefícios;",
        "la": "considerata immensa misericordia divinae bonitatis suae erga me, creaturam indignissimam et miseram, quam ex nihilo creavit, conservavit, sustentavit, a tot periculis liberavit, et tot beneficiis cumulavit;"
      },
      {
        "pt": "mas sobretudo tendo considerado aquela incompreensível doçura e clemência com que este Deus tão bom me suportou tão benignamente em minhas iniquidades, tantas vezes e tão amavelmente me inspirou, convidando-me a emendar-me, e tão pacientemente me esperou para a penitência e o arrependimento, até este ano N. de minha idade,",
        "la": "sed praesertim considerata incomprehensibili illa dulcedine et clementia, qua hic Deus optimus me tam benigne in iniquitatibus meis toleravit, toties et tam amanter mihi inspiravit, ad emendationem me invitans, et tam patienter ad paenitentiam et resipiscentiam exspectavit, usque ad hunc annum N. aetatis meae,",
        "liga": [
          5,
          14,
          15,
          25,
          37
        ]
      },
      {
        "pt": "não obstante todas as minhas ingratidões, deslealdades e infidelidades, com as quais, adiando minha conversão e desprezando suas graças, tão impudentemente o ofendi;",
        "la": "non obstantibus omnibus ingratitudinibus, perfidiis et infidelitatibus meis, quibus, conversionem meam differens et gratias eius contemnens, eum tam impudenter offendi;",
        "liga": [
          0,
          5
        ]
      },
      {
        "pt": "depois de ter considerado ainda que, no dia do meu sagrado batismo, fui tão feliz e santamente votado e dedicado a meu Deus para ser seu filho,",
        "la": "postquam etiam consideravi quod die sacri baptismatis mei tam feliciter et sancte Deo meo consecratus et dicatus sum, ut filius eius essem,"
      },
      {
        "pt": "e que, contra a profissão então feita em meu nome, tantas e tantas vezes tão miseravelmente e tão detestavelmente profanei e violei meu espírito, aplicando-o e empregando-o contra a divina Majestade;",
        "la": "et quod, contra professionem tunc in nomine meo factam, toties et toties tam misere et detestabiliter spiritum meum profanavi et violavi, eum contra divinam Maiestatem applicans et adhibens;",
        "liga": [
          13,
          18,
          26
        ]
      },
      {
        "pt": "por fim, voltando agora a mim mesmo, prostrado de coração e de espírito diante do trono da justiça divina,",
        "la": "denique, nunc in me ipsum reversus, corde et spiritu ante thronum divinae iustitiae prostratus,",
        "liga": [
          6
        ]
      },
      {
        "pt": "reconheço, admito e confesso ser legitimamente atingido e convicto do crime de lesa-majestade divina e culpado da morte e paixão de Jesus Cristo,",
        "la": "me agnosco, fateor et confiteor legitime deprehensum et convictum criminis laesae maiestatis divinae, ac reum mortis et passionis Iesu Christi,"
      },
      {
        "pt": "por causa dos pecados que cometi, pelos quais Ele morreu e sofreu o tormento da cruz; de modo que sou digno, por conseguinte, de ser para sempre perdido e condenado.",
        "la": "propter peccata quae commisi, pro quibus mortuus est et tormentum crucis sustinuit; ita ut dignus sim qui in aeternum perdar et damner.",
        "liga": [
          7,
          12,
          16,
          17
        ]
      },
      {
        "pt": "Mas voltando-me para o trono da infinita misericórdia deste mesmo Deus eterno, depois de ter detestado de todo o meu coração e com todas as minhas forças as iniquidades de minha vida passada,",
        "la": "Sed ad thronum infinitae misericordiae eiusdem Dei aeterni me convertens, postquam ex toto corde meo et ex omnibus viribus meis iniquitates vitae praeteritae detestatus sum,",
        "liga": [
          0,
          14,
          15,
          16
        ]
      },
      {
        "pt": "peço e requeiro humildemente graça, perdão e misericórdia, com plena absolvição de meu crime, em virtude da morte e paixão deste mesmo Senhor e Redentor de minha alma,",
        "la": "gratiam, veniam et misericordiam, cum plena criminis mei absolutione, humiliter peto et exposco, in virtute mortis et passionis eiusdem Domini et Redemptoris animae meae,",
        "liga": [
          10,
          11,
          19
        ]
      },
      {
        "pt": "nas quais me apoio como no único fundamento de minha esperança,",
        "la": "quibus tamquam unico spei meae fundamento innitens,"
      },
      {
        "pt": "reconheço de novo e renovo a sagrada profissão de fidelidade feita de minha parte a meu Deus em meu batismo,",
        "la": "iterum agnosco et renovo sacram fidelitatis professionem a parte mea Deo meo in baptismo factam,",
        "liga": [
          1,
          11
        ]
      },
      {
        "pt": "renunciando ao demônio, ao mundo e à carne, detestando suas desventuradas sugestões, vaidades e concupiscências, por todo o tempo de minha vida presente e por toda a eternidade.",
        "la": "renuntians diabolo, mundo et carni, detestans infelices eorum suggestiones, vanitates et concupiscentias, toto vitae meae praesentis tempore et in omnem aeternitatem.",
        "liga": [
          2,
          16,
          17,
          18
        ]
      },
      {
        "pt": "E convertendo-me a meu Deus benigno e piedoso, desejo, proponho, delibero e resolvo irrevogavelmente servi-lo e amá-lo agora e eternamente,",
        "la": "Et ad Deum meum benignum et misericordem me convertens, cupio, propono, delibero et irrevocabiliter statuo ipsi servire et ipsum amare, nunc et in aeternum,",
        "liga": [
          0,
          11,
          12,
          16,
          17,
          21,
          22
        ]
      },
      {
        "pt": "dando-lhe, para esses fins, dedicando e consagrando meu espírito com todas as suas faculdades, minha alma com todas as suas potências, meu coração com todas as suas afeições, meu corpo com todos os seus sentidos;",
        "la": "ad hos fines ei dans, dedicans et consecrans spiritum meum cum omnibus facultatibus suis, animam meam cum omnibus potentiis suis, cor meum cum omnibus affectibus suis, corpus meum cum omnibus sensibus suis;"
      },
      {
        "pt": "protestando nunca mais abusar de parte alguma do meu ser contra a sua divina vontade e soberana Majestade,",
        "la": "protestans me numquam amplius abusurum esse ulla parte mei contra divinam eius voluntatem et summam Maiestatem,"
      },
      {
        "pt": "à qual me sacrifico e imolo em espírito, para lhe ser para sempre criatura leal, obediente e fiel, sem jamais querer retratar-me nem arrepender-me disso.",
        "la": "cui me in spiritu offero et immolo, ut ei in aeternum sim fida, oboediens et fidelis creatura, ita ut numquam id revocare aut me eius paenitere velim.",
        "liga": [
          1,
          4,
          5,
          7,
          8,
          9,
          17,
          21
        ]
      },
      {
        "pt": "Mas, ai de mim, se por sugestão do inimigo ou por alguma fraqueza humana me acontecer contrariar em qualquer coisa esta minha resolução e consagração,",
        "la": "Sed heu, si ex suggestione inimici vel ob aliquam humanam infirmitatem mihi contigerit in quavis re huic meo proposito et consecrationi contravenire,",
        "liga": [
          2,
          6,
          7,
          18
        ]
      },
      {
        "pt": "protesto desde agora, e me proponho, mediante a graça do Espírito Santo, levantar-me assim que me aperceber, convertendo-me de novo à misericórdia divina, sem retardamento nem dilação alguma.",
        "la": "protestor iam nunc et mihi propono, adiuvante gratia Spiritus Sancti, statim ac animadvertero resurgere, ad divinam misericordiam denuo me convertens, sine ulla mora aut dilatione.",
        "liga": [
          11,
          22
        ]
      },
      {
        "pt": "Esta é a minha vontade, a minha intenção e a minha resolução inviolável e irrevogável, que reconheço e confirmo sem reserva nem exceção,",
        "la": "Haec est voluntas mea, intentio mea et propositum meum inviolabile et irrevocabile, quod agnosco et confirmo sine ulla reservatione aut exceptione,",
        "liga": [
          5,
          9,
          10,
          13,
          18,
          19
        ]
      },
      {
        "pt": "na mesma sagrada presença de meu Deus e à vista da Igreja militante, minha Mãe, que recebe esta minha declaração na pessoa daquele que, como ministro dela, me escuta neste ato.",
        "la": "in eadem sacra praesentia Dei mei et in conspectu Ecclesiae militantis, Matris meae, quae hanc meam declarationem accipit in persona eius qui, tamquam eiusdem minister, me in hoc actu audit.",
        "liga": [
          0,
          5,
          6,
          25,
          27
        ]
      },
      {
        "pt": "Dignai-vos, ó meu Deus eterno, todo-poderoso e todo bom, Pai, Filho e Espírito Santo, confirmar em mim esta resolução e aceitar este meu sacrifício cordial e interior em odor de suavidade;",
        "la": "Dignare, Deus meus aeterne, omnipotens et summe bone, Pater, Fili et Spiritus Sancte, confirmare in me hoc propositum, et hoc sacrificium meum cordiale et interius in odorem suavitatis accipere;",
        "liga": [
          9,
          13,
          22,
          23,
          25
        ]
      },
      {
        "pt": "e assim como vos aprouve dar-me a inspiração e a vontade de fazê-lo, dai-me também a força e a graça necessária para levá-lo à perfeição.",
        "la": "et sicut tibi placuit mihi inspirationem et voluntatem id faciendi dare, da mihi etiam fortitudinem et gratiam necessariam ad illud perficiendum.",
        "liga": [
          18
        ]
      },
      {
        "pt": "Ó meu Deus, vós sois meu Deus, Deus de meu coração, Deus de minha alma, Deus de meu espírito; assim vos reconheço e adoro agora e por toda a eternidade.",
        "la": "O Deus meus, tu es Deus meus, Deus cordis mei, Deus animae meae, Deus spiritus mei; sic te agnosco et adoro nunc et in omnem aeternitatem.",
        "liga": [
          3,
          18,
          19,
          22,
          23
        ]
      },
      {
        "pt": "Viva Jesus!",
        "la": "Vivat Iesus!"
      }
    ]
  },
  {
    "id": "consagracao-a-jesus-por-maria",
    "titulo": "Consagração a Jesus Cristo por Maria",
    "tituloLatim": "Consecratio Iesu Christo per Mariam",
    "nota": "São Luís Maria Grignion de Montfort, Tratado da Verdadeira Devoção à Santíssima Virgem, nn. 216–225: Consagração de si mesmo a Jesus Cristo, a Sabedoria Encarnada, pelas mãos de Maria. O português é tradução do francês original; o latim é tradução do português.",
    "versos": [
      {
        "rubrica": "Em lugar de N., diga o próprio nome."
      },
      {
        "pt": "Ó Sabedoria eterna e encarnada! Ó amabilíssimo e adorável Jesus, verdadeiro Deus e verdadeiro homem, Filho único do Pai eterno e de Maria, sempre Virgem,",
        "la": "O Sapientia aeterna et incarnata! O amabilissime et adorande Iesu, Deus verus et homo verus, Fili unice Patris aeterni et Mariae semper Virginis,",
        "liga": [
          2,
          3,
          6,
          7,
          18
        ]
      },
      {
        "pt": "adoro-Vos profundamente no seio e nos esplendores de Vosso Pai, durante a eternidade, e no seio virginal de Maria, Vossa digníssima Mãe, no tempo de Vossa encarnação.",
        "la": "te adoro profunde in sinu et splendoribus Patris tui in aeternitate, et in sinu virginali Mariae, dignissimae Matris tuae, in tempore incarnationis tuae.",
        "liga": [
          2,
          4,
          8,
          9,
          11
        ]
      },
      {
        "pt": "Dou-Vos graças por Vos terdes aniquilado a Vós mesmo, tomando a forma de escravo, para me arrancar da cruel escravidão do demônio.",
        "la": "Gratias tibi ago quod temetipsum exinanisti, formam servi accipiens, ut me a crudeli daemonis servitute eriperes.",
        "liga": [
          1,
          10
        ]
      },
      {
        "pt": "Louvo-Vos e glorifico-Vos por Vos terdes dignado submeter-Vos a Maria, Vossa santa Mãe, em todas as coisas, a fim de me tornar, por meio dela, Vosso fiel escravo.",
        "la": "Laudo te et glorifico quod Mariae, sanctae Matri tuae, in omnibus subici voluisti, ut me per eam fidelem servum tuum efficeres.",
        "liga": [
          1,
          9,
          15
        ]
      },
      {
        "pt": "Mas, ai de mim! ingrato e infiel que sou, não Vos guardei as promessas que tão solenemente Vos fiz em meu Batismo.",
        "la": "Sed heu! ingratus et infidelis qui sum, promissa quae in Baptismo meo tam solemniter tibi feci non servavi.",
        "liga": [
          3,
          8
        ]
      },
      {
        "pt": "Não cumpri minhas obrigações; não mereço ser chamado Vosso filho nem Vosso escravo,",
        "la": "Obligationes meas non implevi; non sum dignus qui filius tuus aut servus tuus vocer,",
        "liga": [
          2
        ]
      },
      {
        "pt": "e como não há em mim nada que não mereça Vossa repulsa e Vossa ira, não ouso mais, por mim mesmo, aproximar-me de Vossa santíssima e augusta Majestade.",
        "la": "et cum nihil sit in me quod repulsam tuam et iram tuam non mereatur, non iam audeo per meipsum ad sanctissimam et augustam Maiestatem tuam accedere.",
        "liga": [
          3,
          9,
          14,
          21
        ]
      },
      {
        "pt": "Por isso recorro à intercessão de Vossa santíssima Mãe, que me destes por medianeira junto a Vós;",
        "la": "Quapropter ad intercessionem sanctissimae Matris tuae confugio, quam mihi mediatricem apud te dedisti;",
        "liga": [
          1
        ]
      },
      {
        "pt": "e é por este meio que espero obter de Vós a contrição e o perdão de meus pecados, a aquisição e a conservação da Sabedoria.",
        "la": "et per hoc medium spero me a te obtenturum contritionem et veniam peccatorum meorum, acquisitionem et conservationem Sapientiae.",
        "liga": [
          5
        ]
      },
      {
        "pt": "Eu Vos saúdo, pois, ó Maria Imaculada, tabernáculo vivo da Divindade, onde a Sabedoria eterna, escondida, quer ser adorada pelos Anjos e pelos homens.",
        "la": "Ave igitur, o Maria immaculata, tabernaculum vivum Divinitatis, ubi Sapientia aeterna abscondita ab Angelis et hominibus adorari vult.",
        "liga": [
          11,
          12
        ]
      },
      {
        "pt": "Eu Vos saúdo, ó Rainha do Céu e da terra, a cujo império está submetido tudo o que está abaixo de Deus.",
        "la": "Ave, o Regina caeli et terrae, cuius imperio subiectum est omne quod infra Deum est.",
        "liga": [
          3,
          9
        ]
      },
      {
        "pt": "Eu Vos saúdo, ó refúgio seguro dos pecadores, cuja misericórdia não faltou a ninguém; atendei os desejos que tenho da divina Sabedoria, e recebei para isso os votos e as ofertas que minha baixeza Vos apresenta.",
        "la": "Ave, o refugium certum peccatorum, cuius misericordia nemini defuit; exaudi desideria quae de divina Sapientia habeo, et accipe ad hoc vota et oblationes quas humilitas mea tibi offert.",
        "liga": [
          16,
          17,
          20,
          21
        ]
      },
      {
        "pt": "Eu, N., pecador infiel, renovo e ratifico hoje em Vossas mãos os votos de meu Batismo.",
        "la": "Ego N., peccator infidelis, hodie in manibus tuis vota Baptismi mei renovo et ratifico.",
        "liga": [
          4,
          11
        ]
      },
      {
        "pt": "Renuncio para sempre a Satanás, às suas pompas e às suas obras, e entrego-me inteiramente a Jesus Cristo, a Sabedoria encarnada, para levar minha cruz em seu seguimento todos os dias de minha vida.",
        "la": "Renuntio in aeternum Satanae, pompis eius et operibus eius, et me totum trado Iesu Christo, Sapientiae incarnatae, ut crucem meam post ipsum portem omnibus diebus vitae meae.",
        "liga": [
          0,
          1,
          6
        ]
      },
      {
        "pt": "E para que lhe seja mais fiel do que fui até agora, escolho-Vos hoje, ó Maria, em presença de toda a corte celeste, por minha Mãe e Senhora.",
        "la": "Et ut ei fidelior sim quam hucusque fui, te hodie, o Maria, in praesentia totius curiae caelestis, in Matrem et Dominam meam eligo.",
        "liga": [
          0,
          1
        ]
      },
      {
        "pt": "Entrego-Vos e consagro-Vos, na qualidade de escravo, meu corpo e minha alma, meus bens interiores e exteriores, e o próprio valor de minhas boas obras passadas, presentes e futuras, deixando-Vos pleno e inteiro direito de dispor de mim e de tudo o que me pertence, sem exceção, segundo o Vosso beneplácito, para a maior glória de Deus, no tempo e na eternidade.",
        "la": "Tibi trado et consecro, tamquam servus, corpus meum et animam meam, bona mea interiora et exteriora, et ipsum valorem bonorum operum meorum praeteritorum, praesentium et futurorum, plenum et integrum ius tibi relinquens de me et de omnibus quae ad me pertinent disponendi, sine ulla exceptione, secundum beneplacitum tuum, ad maiorem Dei gloriam, in tempore et in aeternitate.",
        "liga": [
          1,
          8,
          13,
          14,
          16,
          27,
          33,
          37,
          53,
          54,
          55
        ]
      },
      {
        "pt": "Recebei, ó Virgem benigna, esta pequena oferta de minha escravidão, em honra e em união da submissão que a Sabedoria eterna quis ter à Vossa maternidade; em homenagem ao poder que ambos tendes sobre este pequeno verme e miserável pecador; em ação de graças pelos privilégios com que a santa Trindade Vos favoreceu.",
        "la": "Accipe, o Virgo benigna, hanc parvam oblationem servitutis meae, in honorem et unionem subiectionis quam aeterna Sapientia maternitati tuae habere dignata est; in recognitionem potestatis quam ambo habetis in hunc parvum vermiculum et miserum peccatorem; in gratiarum actionem pro privilegiis quibus te sancta Trinitas ornavit.",
        "liga": [
          11,
          20
        ]
      },
      {
        "pt": "Protesto que quero doravante, como Vosso verdadeiro escravo, buscar Vossa honra e obedecer-Vos em todas as coisas.",
        "la": "Protestor me velle deinceps, tamquam verum servum tuum, honorem tuum quaerere et tibi in omnibus oboedire.",
        "liga": [
          10,
          12,
          13
        ]
      },
      {
        "pt": "Ó Mãe admirável, apresentai-me a Vosso querido Filho, na qualidade de escravo eterno, para que, tendo-me resgatado por Vós, Ele me receba por Vós.",
        "la": "O Mater admirabilis, praesenta me dilecto Filio tuo, tamquam servum aeternum, ut, postquam me per te redemit, per te me recipiat."
      },
      {
        "pt": "Ó Mãe de misericórdia, concedei-me a graça de obter a verdadeira Sabedoria de Deus, e para isso colocai-me no número daqueles que amais, que ensinais, que conduzis, que alimentais e protegeis como Vossos filhos e Vossos escravos.",
        "la": "O Mater misericordiae, concede mihi gratiam obtinendi veram Dei Sapientiam, et ad hoc pone me in numero eorum quos amas, quos doces, quos ducis, quos nutris et proteges tamquam filios et servos tuos.",
        "liga": [
          10,
          14
        ]
      },
      {
        "pt": "Ó Virgem fiel, tornai-me em todas as coisas um discípulo, imitador e escravo tão perfeito da Sabedoria encarnada, Jesus Cristo, Vosso Filho, que eu chegue, por Vossa intercessão e a Vosso exemplo, à plenitude de sua idade sobre a terra e de sua glória nos Céus.",
        "la": "O Virgo fidelis, redde me in omnibus tam perfectum discipulum, imitatorem et servum Sapientiae incarnatae, Iesu Christi, Filii tui, ut, intercessione tua et exemplo tuo, perveniam ad plenitudinem aetatis eius in terra et gloriae eius in caelis.",
        "liga": [
          4,
          5,
          21,
          22,
          31
        ]
      },
      {
        "pt": "Amém.",
        "la": "Amen."
      }
    ]
  }
];
