/*
 * Vita Orationis — textos das orações
 *
 * Cada oração tem uma lista de "versos". Cada verso tem três linhas:
 *   pt → português
 *   la → latim (aparece em amarelo)
 *   pr → pronúncia do latim eclesiástico (aparece em vermelho)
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
    id: "sinal-da-cruz",
    titulo: "Pelo Sinal da Santa Cruz",
    tituloLatim: "Per Signum Crucis",
    versos: [
      {
        pt: "Pelo sinal da Santa Cruz,",
        la: "Per signum Crucis",
        pr: "pér SÍ-nhum KRU-tchís"
      },
      {
        pt: "livrai-nos, Deus, Nosso Senhor, dos nossos inimigos.",
        la: "de inimicis nostris libera nos, Deus noster.",
        pr: "dé‿í-ní-MÍ-tchís NÓS-trís LÍ-bé-ra nós, DÉ-us NÓS-tér."
      },
      {
        pt: "Em nome do Pai e do Filho e do Espírito Santo.",
        la: "In nomine Patris, et Filii, et Spiritus Sancti.",
        pr: "ín NÓ-mí-né PA-trís, ét FÍ-lí-í, ét SPÍ-rí-tus SANK-tí."
      },
      {
        pt: "Amém.",
        la: "Amen.",
        pr: "A-mén."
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
        "pr": "PA-tér NÓS-tér, küí‿ÉS ín TCHÉ-lís,"
      },
      {
        "pt": "santificado seja o vosso nome;",
        "la": "sanctificetur nomen tuum.",
        "pr": "sank-tí-fí-TCHÉ-tur NÓ-mén TU-um."
      },
      {
        "pt": "venha a nós o vosso reino;",
        "la": "Adveniat regnum tuum.",
        "pr": "ad-VÉ-ní-at RÉ-nhum TU-um."
      },
      {
        "pt": "seja feita a vossa vontade,",
        "la": "Fiat voluntas tua,",
        "pr": "FÍ-at vó-LUN-tas TU-a,"
      },
      {
        "pt": "assim na terra como no céu.",
        "la": "sicut in caelo et in terra.",
        "pr": "SÍ-kut‿ín TCHÉ-ló‿ét‿ín TÉR-ra."
      },
      {
        "pt": "O pão nosso de cada dia nos dai hoje;",
        "la": "Panem nostrum quotidianum da nobis hodie;",
        "pr": "PA-ném NÓS-trum küó-tí-dí-A-num DA NÓ-bís Ó-dí-é;"
      },
      {
        "pt": "perdoai-nos as nossas ofensas,",
        "la": "et dimitte nobis debita nostra,",
        "pr": "ét dí-MÍT-té NÓ-bís DÉ-bí-ta NÓS-tra,"
      },
      {
        "pt": "assim como nós perdoamos a quem nos tem ofendido;",
        "la": "sicut et nos dimittimus debitoribus nostris;",
        "pr": "SÍ-kut‿ét nós dí-MÍT-tí-mus dé-bí-TÓ-rí-bus NÓS-trís;"
      },
      {
        "pt": "e não nos deixeis cair em tentação,",
        "la": "et ne nos inducas in tentationem,",
        "pr": "ét né nós ín-DU-kas‿ín tén-ta-tsí-Ó-ném,"
      },
      {
        "pt": "mas livrai-nos do mal.",
        "la": "sed libera nos a malo.",
        "pr": "séd LÍ-bé-ra nós‿a MA-ló."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén."
      }
    ]
  },
  {
    id: "ave-maria",
    titulo: "Ave Maria",
    tituloLatim: "Ave Maria",
    versos: [
      {
        pt: "Ave Maria, cheia de graça,",
        la: "Ave Maria, gratia plena,",
        pr: "A-vé ma-RÍ-a, GRA-tsí-a PLÉ-na,"
      },
      {
        pt: "o Senhor é convosco;",
        la: "Dominus tecum.",
        pr: "DÓ-mí-nus TÉ-kum."
      },
      {
        pt: "bendita sois vós entre as mulheres,",
        la: "Benedicta tu in mulieribus,",
        pr: "bé-né-DÍK-ta TU‿ín mu-lí-É-rí-bus,"
      },
      {
        pt: "e bendito é o fruto do vosso ventre, Jesus.",
        la: "et benedictus fructus ventris tui, Iesus.",
        pr: "ét bé-né-DÍK-tus FRUK-tus VÉN-trís TU-í, IÉ-zus."
      },
      {
        pt: "Santa Maria, Mãe de Deus,",
        la: "Sancta Maria, Mater Dei,",
        pr: "SANK-ta ma-RÍ-a, MA-tér DÉ-í,"
      },
      {
        pt: "rogai por nós, pecadores,",
        la: "ora pro nobis peccatoribus,",
        pr: "Ó-ra pró NÓ-bís pék-ka-TÓ-rí-bus,"
      },
      {
        pt: "agora e na hora da nossa morte.",
        la: "nunc et in hora mortis nostrae.",
        pr: "nunk‿ét‿ín Ó-ra MÓR-tís NÓS-tré."
      },
      {
        pt: "Amém.",
        la: "Amen.",
        pr: "A-mén."
      }
    ]
  },
  {
    id: "gloria",
    titulo: "Glória ao Pai",
    tituloLatim: "Gloria Patri",
    versos: [
      {
        pt: "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        la: "Gloria Patri, et Filio, et Spiritui Sancto.",
        pr: "GLÓ-rí-a PA-trí, ét FÍ-lí-ó, ét spí-RÍ-tu-í SANK-tó."
      },
      {
        pt: "Como era no princípio, agora e sempre,",
        la: "Sicut erat in principio, et nunc, et semper,",
        pr: "SÍ-cut‿É-rat‿ín prín-TCHÍ-pí-ó, ét nunk, ét SÉM-pér,"
      },
      {
        pt: "pelos séculos dos séculos. Amém.",
        la: "et in saecula saeculorum. Amen.",
        pr: "ét‿ín SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      }
    ]
  },
  {
    id: "credo",
    titulo: "Credo",
    tituloLatim: "Symbolum Apostolorum",
    versos: [
      {
        pt: "Creio em Deus Pai todo-poderoso,",
        la: "Credo in Deum Patrem omnipotentem,",
        pr: "KRÉ-dó‿ín DÉ-um PA-trém óm-ní-pó-TÉN-tém,"
      },
      {
        pt: "criador do céu e da terra;",
        la: "Creatorem caeli et terrae.",
        pr: "kré-a-TÓ-rém TCHÉ-lí‿ét TÉR-ré."
      },
      {
        pt: "e em Jesus Cristo, seu único Filho, nosso Senhor;",
        la: "Et in Iesum Christum, Filium eius unicum, Dominum nostrum,",
        pr: "ét‿ín IÉ-zum KRÍS-tum, FÍ-lí-um É-ius U-ní-kum, DÓ-mí-num NÓS-trum,"
      },
      {
        pt: "que foi concebido pelo poder do Espírito Santo;",
        la: "qui conceptus est de Spiritu Sancto,",
        pr: "küí kón-TCHÉP-tus‿ést dé SPÍ-rí-tu SANK-tó,"
      },
      {
        pt: "nasceu da Virgem Maria;",
        la: "natus ex Maria Virgine,",
        pr: "NA-tus‿éks ma-RÍ-a VÍR-djí-né,"
      },
      {
        pt: "padeceu sob Pôncio Pilatos,",
        la: "passus sub Pontio Pilato,",
        pr: "PAS-sus sub PÓN-tsí-ó pí-LA-tó,"
      },
      {
        pt: "foi crucificado, morto e sepultado;",
        la: "crucifixus, mortuus, et sepultus,",
        pr: "kru-tchí-FÍK-sus, MÓR-tu-us, ét sé-PUL-tus,"
      },
      {
        pt: "desceu à mansão dos mortos;",
        la: "descendit ad inferos,",
        pr: "dé-SHÉN-dít ad‿ÍN-fé-rós,"
      },
      {
        pt: "ressuscitou ao terceiro dia;",
        la: "tertia die resurrexit a mortuis,",
        pr: "TÉR-tsí-a DÍ-é ré-sur-RÉK-sít‿a MÓR-tu-ís,"
      },
      {
        pt: "subiu aos céus;",
        la: "ascendit ad caelos,",
        pr: "a-SHÉN-dít ad TCHÉ-lós,"
      },
      {
        pt: "está sentado à direita de Deus Pai todo-poderoso,",
        la: "sedet ad dexteram Dei Patris omnipotentis,",
        pr: "SÉ-dét ad DÉKS-té-ram DÉ-í PA-trís óm-ní-pó-TÉN-tís,"
      },
      {
        pt: "donde há de vir a julgar os vivos e os mortos.",
        la: "inde venturus est iudicare vivos et mortuos.",
        pr: "ÍN-dé vén-TU-rus‿ést iu-dí-KA-ré VÍ-vós ét MÓR-tu-ós."
      },
      {
        pt: "Creio no Espírito Santo,",
        la: "Credo in Spiritum Sanctum,",
        pr: "KRÉ-dó‿ín SPÍ-rí-tum SANK-tum,"
      },
      {
        pt: "na santa Igreja católica,",
        la: "sanctam Ecclesiam catholicam,",
        pr: "SANK-tam é-KLÉ-zí-am ka-TÓ-lí-kam,"
      },
      {
        pt: "na comunhão dos santos,",
        la: "sanctorum communionem,",
        pr: "sank-TÓ-rum kóm-mu-ní-Ó-ném,"
      },
      {
        pt: "na remissão dos pecados,",
        la: "remissionem peccatorum,",
        pr: "ré-mís-sí-Ó-ném pék-ka-TÓ-rum,"
      },
      {
        pt: "na ressurreição da carne,",
        la: "carnis resurrectionem,",
        pr: "KAR-nís ré-sur-rék-tsí-Ó-ném,"
      },
      {
        pt: "na vida eterna. Amém.",
        la: "vitam aeternam. Amen.",
        pr: "VÍ-tam é-TÉR-nam. A-mén."
      }
    ]
  },
  {
    id: "salve-rainha",
    titulo: "Salve Rainha",
    tituloLatim: "Salve Regina",
    versos: [
      {
        pt: "Salve, Rainha, Mãe de misericórdia,",
        la: "Salve, Regina, Mater misericordiae,",
        pr: "SAL-vé, ré-DJÍ-na, MA-tér mí-zé-rí-KÓR-dí-é,"
      },
      {
        pt: "vida, doçura e esperança nossa, salve!",
        la: "vita, dulcedo, et spes nostra, salve.",
        pr: "VÍ-ta, dul-TCHÉ-dó, ét spés NÓS-tra, SAL-vé."
      },
      {
        pt: "A vós bradamos, os degredados filhos de Eva.",
        la: "Ad te clamamus, exsules filii Hevae.",
        pr: "ad‿té kla-MA-mus, ÉK-su-lés FÍ-lí-í É-vé."
      },
      {
        pt: "A vós suspiramos, gemendo e chorando neste vale de lágrimas.",
        la: "Ad te suspiramus, gementes et flentes in hac lacrimarum valle.",
        pr: "ad‿té sus-pí-RA-mus, djé-MÉN-tés ét FLÉN-tés ín‿AK la-krí-MA-rum VAL-lé."
      },
      {
        pt: "Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei.",
        la: "Eia, ergo, advocata nostra, illos tuos misericordes oculos ad nos converte.",
        pr: "É-ia, ÉR-gó, ad-vó-KA-ta NÓS-tra, ÍL-lós TU-ós mí-zé-rí-KÓR-dés Ó-ku-lós ad nós KÓN-vér-té."
      },
      {
        pt: "E depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre.",
        la: "Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende.",
        pr: "ét IÉ-zum, bé-né-DÍK-tum FRUK-tum VÉN-trís TU-í, NÓ-bís póst‿ÓK ék-SÍ-lí-um ós-TÉN-dé."
      },
      {
        pt: "Ó clemente, ó piedosa, ó doce sempre Virgem Maria.",
        la: "O clemens, O pia, O dulcis Virgo Maria.",
        pr: "ó KLÉ-méns, ó PÍ-a, ó DUL-tchís VÍR-djó ma-RÍ-a."
      },
      {
        pt: "Rogai por nós, santa Mãe de Deus.",
        la: "Ora pro nobis, sancta Dei Genetrix.",
        pr: "Ó-ra pró NÓ-bís, SANK-ta DÉ-í djé-NÉ-tríks.",
        vr: "V"
      },
      {
        pt: "Para que sejamos dignos das promessas de Cristo.",
        la: "Ut digni efficiamur promissionibus Christi.",
        pr: "ut DÍ-nhí éf-fí-tchí-A-mur pró-mís-sí-Ó-ní-bus KRÍS-tí.",
        vr: "R"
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
        "pr": "AN-gé-lus DÓ-mí-ní nun-tsí-A-vít ma-RÍ-é.",
        "vr": "V"
      },
      {
        "pt": "E ela concebeu do Espírito Santo.",
        "la": "Et concepit de Spiritu Sancto.",
        "pr": "ét kón-TCHÉ-pít dé SPÍ-rí-tu SANK-tó.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Eis aqui a serva do Senhor.",
        "la": "Ecce ancilla Domini.",
        "pr": "ÉT-tché‿an-TCHÍL-la DÓ-mí-ní.",
        "vr": "V"
      },
      {
        "pt": "Faça-se em mim segundo a vossa palavra.",
        "la": "Fiat mihi secundum verbum tuum.",
        "pr": "FÍ-at MÍ-kí sé-KUN-dum VÉR-bum TU-um.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "E o Verbo se fez carne.",
        "la": "Et Verbum caro factum est.",
        "pr": "ét VÉR-bum KA-ró FAK-tum‿ést.",
        "vr": "V"
      },
      {
        "pt": "E habitou entre nós.",
        "la": "Et habitavit in nobis.",
        "pr": "ét‿a-bí-TA-vít‿ín NÓ-bís.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "pr": "Ó-ra pró NÓ-bís, SANK-ta DÉ-í djé-NÉ-tríks.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "pr": "ut DÍ-nhí éf-fí-tchí-A-mur pró-mís-sí-Ó-ní-bus KRÍS-tí.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ó-RÉ-mus."
      },
      {
        "pt": "Infundi, Senhor, como vos pedimos, a vossa graça em nossas almas,",
        "la": "Gratiam tuam, quaesumus, Domine, mentibus nostris infunde;",
        "pr": "GRA-tsí-am TU-am, KÜÉ-zu-mus, DÓ-mí-né, MÉN-tí-bus NÓS-trís ín-FUN-dé;"
      },
      {
        "pt": "para que nós, que pela anunciação do Anjo conhecemos a encarnação de Jesus Cristo, vosso Filho,",
        "la": "ut qui, Angelo nuntiante, Christi Filii tui incarnationem cognovimus,",
        "pr": "ut küí, AN-gé-ló nun-tsí-AN-té, KRÍS-tí FÍ-lí-í TU-í ín-kar-na-tsí-Ó-ném kó-NHÓ-ví-mus,"
      },
      {
        "pt": "por sua paixão e morte na cruz sejamos conduzidos à glória da ressurreição.",
        "la": "per passionem eius et crucem ad resurrectionis gloriam perducamur.",
        "pr": "pér pas-sí-Ó-ném É-ius ét KRU-tchém ad ré-sur-rék-tsí-Ó-nís GLÓ-rí-am pér-du-KA-mur."
      },
      {
        "pt": "Pelo mesmo Cristo, Senhor nosso. Amém.",
        "la": "Per eundem Christum Dominum nostrum. Amen.",
        "pr": "pér é-UN-dém KRÍS-tum DÓ-mí-num NÓS-trum. A-mén."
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
        "la": "Ave maris stella,\nDei Mater alma,",
        "pr": "A-vé MA-rís STÉL-la,\nDÉ-í MA-tér AL-ma,"
      },
      {
        "pt": "e sempre Virgem,\nfeliz porta do céu.",
        "la": "atque semper Virgo,\nfelix caeli porta.",
        "pr": "AT-küé SÉM-pér VÍR-djó,\nFÉ-líks TCHÉ-lí PÓR-ta."
      },
      {
        "pt": "Recebendo aquele Ave\nda boca de Gabriel,",
        "la": "Sumens illud Ave\nGabrielis ore,",
        "pr": "SU-méns ÍL-lud A-vé\nga-brí-É-lís Ó-ré,"
      },
      {
        "pt": "firma-nos na paz,\nmudando o nome de Eva.",
        "la": "funda nos in pace,\nmutans Evae nomen.",
        "pr": "FUN-da nós‿ín PA-tché,\nMU-tans É-vé NÓ-mén."
      },
      {
        "pt": "Rompe as cadeias dos réus,\ndá luz aos cegos,",
        "la": "Solve vincla reis,\nprofer lumen caecis,",
        "pr": "SÓL-vé VÍN-kla RÉ-ís,\nPRÓ-fér LU-mén TCHÉ-tchís,"
      },
      {
        "pt": "afasta os nossos males,\npede para nós todo bem.",
        "la": "mala nostra pelle,\nbona cuncta posce.",
        "pr": "MA-la NÓS-tra PÉL-lé,\nBÓ-na KUNK-ta PÓ-shé."
      },
      {
        "pt": "Mostra que és mãe:\nreceba por ti as preces",
        "la": "Monstra te esse matrem,\nsumat per te preces,",
        "pr": "MÓNS-tra té‿ÉS-sé MA-trém,\nSU-mat pér té PRÉ-tchés,"
      },
      {
        "pt": "aquele que, por nós nascido,\nquis ser teu Filho.",
        "la": "qui pro nobis natus\ntulit esse tuus.",
        "pr": "küí pró NÓ-bís NA-tus\nTU-lít ÉS-sé TU-us."
      },
      {
        "pt": "Virgem singular,\nmansa entre todas,",
        "la": "Virgo singularis,\ninter omnes mitis,",
        "pr": "VÍR-djó sín-gu-LA-rís,\nÍN-tér ÓM-nés MÍ-tís,"
      },
      {
        "pt": "a nós, livres das culpas,\nfaze-nos mansos e castos.",
        "la": "nos culpis solutos\nmites fac et castos.",
        "pr": "nós KUL-pís só-LU-tós\nMÍ-tés fak‿ét KAS-tós."
      },
      {
        "pt": "Dá-nos vida pura,\nprepara caminho seguro,",
        "la": "Vitam praesta puram,\niter para tutum,",
        "pr": "VÍ-tam PRÉS-ta PU-ram,\nÍ-tér PA-ra TU-tum,"
      },
      {
        "pt": "para que, vendo Jesus,\nsempre nos alegremos juntos.",
        "la": "ut videntes Iesum\nsemper collaetemur.",
        "pr": "ut ví-DÉN-tés IÉ-zum\nSÉM-pér kól-lé-TÉ-mur."
      },
      {
        "pt": "Louvor a Deus Pai,\nglória ao Cristo altíssimo,",
        "la": "Sit laus Deo Patri,\nsummo Christo decus,",
        "pr": "sít LAUS DÉ-ó PA-trí,\nSUM-mó KRÍS-tó DÉ-kus,"
      },
      {
        "pt": "e ao Espírito Santo:\naos três, uma só honra. Amém.",
        "la": "Spiritui Sancto,\ntribus honor unus. Amen.",
        "pr": "spí-RÍ-tu-í SANK-tó,\nTRÍ-bus Ó-nór U-nus. A-mén."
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
        "la": "Kyrie, eleison.",
        "pr": "KÍ-rí-é, é-LÉ-í-són."
      },
      {
        "pt": "Cristo, tende piedade de nós.",
        "la": "Christe, eleison.",
        "pr": "KRÍS-té, é-LÉ-í-són."
      },
      {
        "pt": "Senhor, tende piedade de nós.",
        "la": "Kyrie, eleison.",
        "pr": "KÍ-rí-é, é-LÉ-í-són."
      },
      {
        "pt": "Cristo, ouvi-nos.",
        "la": "Christe, audi nos.",
        "pr": "KRÍS-té, AU-dí nós."
      },
      {
        "pt": "Cristo, atendei-nos.",
        "la": "Christe, exaudi nos.",
        "pr": "KRÍS-té, ék-SAU-dí nós."
      },
      {
        "pt": "Deus Pai do céu, tende piedade de nós.",
        "la": "Pater de caelis, Deus, miserere nobis.",
        "pr": "PA-tér dé TCHÉ-lís, DÉ-us, mí-zé-RÉ-ré NÓ-bís."
      },
      {
        "pt": "Deus Filho, Redentor do mundo, tende piedade de nós.",
        "la": "Fili, Redemptor mundi, Deus, miserere nobis.",
        "pr": "FÍ-lí, ré-DÉMP-tór MUN-dí, DÉ-us, mí-zé-RÉ-ré NÓ-bís."
      },
      {
        "pt": "Deus Espírito Santo, tende piedade de nós.",
        "la": "Spiritus Sancte, Deus, miserere nobis.",
        "pr": "SPÍ-rí-tus SANK-té, DÉ-us, mí-zé-RÉ-ré NÓ-bís."
      },
      {
        "pt": "Santíssima Trindade, que sois um só Deus, tende piedade de nós.",
        "la": "Sancta Trinitas, unus Deus, miserere nobis.",
        "pr": "SANK-ta TRÍ-ní-tas, U-nus DÉ-us, mí-zé-RÉ-ré NÓ-bís."
      },
      {
        "pt": "Santa Maria, rogai por nós.",
        "la": "Sancta Maria, ora pro nobis.",
        "pr": "SANK-ta ma-RÍ-a, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Santa Mãe de Deus, rogai por nós.",
        "la": "Sancta Dei Genetrix, ora pro nobis.",
        "pr": "SANK-ta DÉ-í djé-NÉ-tríks, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Santa Virgem das virgens, rogai por nós.",
        "la": "Sancta Virgo virginum, ora pro nobis.",
        "pr": "SANK-ta VÍR-djó VÍR-djí-num, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe de Cristo, rogai por nós.",
        "la": "Mater Christi, ora pro nobis.",
        "pr": "MA-tér KRÍS-tí, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe da Igreja, rogai por nós.",
        "la": "Mater Ecclesiae, ora pro nobis.",
        "pr": "MA-tér é-KLÉ-zí-é, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe de misericórdia, rogai por nós.",
        "la": "Mater misericordiae, ora pro nobis.",
        "pr": "MA-tér mí-zé-rí-KÓR-dí-é, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe da divina graça, rogai por nós.",
        "la": "Mater divinae gratiae, ora pro nobis.",
        "pr": "MA-tér dí-VÍ-né GRA-tsí-é, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe da esperança, rogai por nós.",
        "la": "Mater spei, ora pro nobis.",
        "pr": "MA-tér SPÉ-í, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe puríssima, rogai por nós.",
        "la": "Mater purissima, ora pro nobis.",
        "pr": "MA-tér pu-RÍS-sí-ma, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe castíssima, rogai por nós.",
        "la": "Mater castissima, ora pro nobis.",
        "pr": "MA-tér kas-TÍS-sí-ma, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe sempre virgem, rogai por nós.",
        "la": "Mater inviolata, ora pro nobis.",
        "pr": "MA-tér ín-ví-ó-LA-ta, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe imaculada, rogai por nós.",
        "la": "Mater intemerata, ora pro nobis.",
        "pr": "MA-tér ín-té-mé-RA-ta, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe amável, rogai por nós.",
        "la": "Mater amabilis, ora pro nobis.",
        "pr": "MA-tér a-MA-bí-lís, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe admirável, rogai por nós.",
        "la": "Mater admirabilis, ora pro nobis.",
        "pr": "MA-tér ad-mí-RA-bí-lís, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe do bom conselho, rogai por nós.",
        "la": "Mater boni consilii, ora pro nobis.",
        "pr": "MA-tér BÓ-ní kón-SÍ-lí-í, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe do Criador, rogai por nós.",
        "la": "Mater Creatoris, ora pro nobis.",
        "pr": "MA-tér kré-a-TÓ-rís, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Mãe do Salvador, rogai por nós.",
        "la": "Mater Salvatoris, ora pro nobis.",
        "pr": "MA-tér sal-va-TÓ-rís, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Virgem prudentíssima, rogai por nós.",
        "la": "Virgo prudentissima, ora pro nobis.",
        "pr": "VÍR-djó pru-dén-TÍS-sí-ma, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Virgem venerável, rogai por nós.",
        "la": "Virgo veneranda, ora pro nobis.",
        "pr": "VÍR-djó vé-né-RAN-da, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Virgem louvável, rogai por nós.",
        "la": "Virgo praedicanda, ora pro nobis.",
        "pr": "VÍR-djó pré-dí-KAN-da, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Virgem poderosa, rogai por nós.",
        "la": "Virgo potens, ora pro nobis.",
        "pr": "VÍR-djó PÓ-téns, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Virgem clemente, rogai por nós.",
        "la": "Virgo clemens, ora pro nobis.",
        "pr": "VÍR-djó KLÉ-méns, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Virgem fiel, rogai por nós.",
        "la": "Virgo fidelis, ora pro nobis.",
        "pr": "VÍR-djó fí-DÉ-lís, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Espelho de justiça, rogai por nós.",
        "la": "Speculum iustitiae, ora pro nobis.",
        "pr": "SPÉ-ku-lum ius-TÍ-tsí-é, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Sede da sabedoria, rogai por nós.",
        "la": "Sedes sapientiae, ora pro nobis.",
        "pr": "SÉ-dés sa-pí-ÉN-tsí-é, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Causa da nossa alegria, rogai por nós.",
        "la": "Causa nostrae laetitiae, ora pro nobis.",
        "pr": "KAU-za NÓS-tré lé-TÍ-tsí-é, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Vaso espiritual, rogai por nós.",
        "la": "Vas spirituale, ora pro nobis.",
        "pr": "vas spí-rí-tu-A-lé, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Vaso honorífico, rogai por nós.",
        "la": "Vas honorabile, ora pro nobis.",
        "pr": "vas ó-nó-RA-bí-lé, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Vaso insigne de devoção, rogai por nós.",
        "la": "Vas insigne devotionis, ora pro nobis.",
        "pr": "vas ín-SÍ-nhé dé-vó-tsí-Ó-nís, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rosa mística, rogai por nós.",
        "la": "Rosa mystica, ora pro nobis.",
        "pr": "RÓ-za MÍS-tí-ka, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Torre de Davi, rogai por nós.",
        "la": "Turris Davidica, ora pro nobis.",
        "pr": "TUR-rís da-VÍ-dí-ka, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Torre de marfim, rogai por nós.",
        "la": "Turris eburnea, ora pro nobis.",
        "pr": "TUR-rís é-BUR-né-a, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Casa de ouro, rogai por nós.",
        "la": "Domus aurea, ora pro nobis.",
        "pr": "DÓ-mus AU-ré-a, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Arca da aliança, rogai por nós.",
        "la": "Foederis arca, ora pro nobis.",
        "pr": "FÉ-dé-rís AR-ka, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Porta do céu, rogai por nós.",
        "la": "Ianua caeli, ora pro nobis.",
        "pr": "IA-nu-a TCHÉ-lí, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Estrela da manhã, rogai por nós.",
        "la": "Stella matutina, ora pro nobis.",
        "pr": "STÉL-la ma-tu-TÍ-na, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Saúde dos enfermos, rogai por nós.",
        "la": "Salus infirmorum, ora pro nobis.",
        "pr": "SA-lus ín-fír-MÓ-rum, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Refúgio dos pecadores, rogai por nós.",
        "la": "Refugium peccatorum, ora pro nobis.",
        "pr": "ré-FU-djí-um pék-ka-TÓ-rum, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Conforto dos migrantes, rogai por nós.",
        "la": "Solacium migrantium, ora pro nobis.",
        "pr": "só-LA-tsí-um mí-GRAN-tsí-um, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Consoladora dos aflitos, rogai por nós.",
        "la": "Consolatrix afflictorum, ora pro nobis.",
        "pr": "kón-só-LA-tríks a-flík-TÓ-rum, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Auxílio dos cristãos, rogai por nós.",
        "la": "Auxilium Christianorum, ora pro nobis.",
        "pr": "auk-SÍ-lí-um krís-tí-a-NÓ-rum, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha dos Anjos, rogai por nós.",
        "la": "Regina Angelorum, ora pro nobis.",
        "pr": "ré-DJÍ-na an-djé-LÓ-rum, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha dos Patriarcas, rogai por nós.",
        "la": "Regina Patriarcharum, ora pro nobis.",
        "pr": "ré-DJÍ-na pa-trí-ar-KA-rum, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha dos Profetas, rogai por nós.",
        "la": "Regina Prophetarum, ora pro nobis.",
        "pr": "ré-DJÍ-na pró-fé-TA-rum, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha dos Apóstolos, rogai por nós.",
        "la": "Regina Apostolorum, ora pro nobis.",
        "pr": "ré-DJÍ-na a-pós-tó-LÓ-rum, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha dos Mártires, rogai por nós.",
        "la": "Regina Martyrum, ora pro nobis.",
        "pr": "ré-DJÍ-na MAR-tí-rum, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha dos Confessores, rogai por nós.",
        "la": "Regina Confessorum, ora pro nobis.",
        "pr": "ré-DJÍ-na kón-fés-SÓ-rum, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha das Virgens, rogai por nós.",
        "la": "Regina Virginum, ora pro nobis.",
        "pr": "ré-DJÍ-na VÍR-djí-num, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha de todos os Santos, rogai por nós.",
        "la": "Regina Sanctorum omnium, ora pro nobis.",
        "pr": "ré-DJÍ-na sank-TÓ-rum ÓM-ní-um, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha concebida sem pecado original, rogai por nós.",
        "la": "Regina sine labe originali concepta, ora pro nobis.",
        "pr": "ré-DJÍ-na SÍ-né LA-bé ó-rí-djí-NA-lé kón-TCHÉP-ta, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha assunta ao céu, rogai por nós.",
        "la": "Regina in caelum assumpta, ora pro nobis.",
        "pr": "ré-DJÍ-na ín TCHÉ-lum as-SUMP-ta, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha do sacratíssimo Rosário, rogai por nós.",
        "la": "Regina sacratissimi Rosarii, ora pro nobis.",
        "pr": "ré-DJÍ-na sa-kra-TÍS-sí-mí ró-ZA-rí-í, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha da família, rogai por nós.",
        "la": "Regina familiae, ora pro nobis.",
        "pr": "ré-DJÍ-na fa-MÍ-lí-é, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Rainha da paz, rogai por nós.",
        "la": "Regina pacis, ora pro nobis.",
        "pr": "ré-DJÍ-na PA-tchís, Ó-ra pró NÓ-bís."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, perdoai-nos, Senhor.",
        "la": "Agnus Dei, qui tollis peccata mundi, parce nobis, Domine.",
        "pr": "A-nhus DÉ-í, küí TÓL-lís pék-KA-ta MUN-dí, PAR-tché NÓ-bís, DÓ-mí-né."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, ouvi-nos, Senhor.",
        "la": "Agnus Dei, qui tollis peccata mundi, exaudi nos, Domine.",
        "pr": "A-nhus DÉ-í, küí TÓL-lís pék-KA-ta MUN-dí, ék-SAU-dí nós, DÓ-mí-né."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade de nós.",
        "la": "Agnus Dei, qui tollis peccata mundi, miserere nobis.",
        "pr": "A-nhus DÉ-í, küí TÓL-lís pék-KA-ta MUN-dí, mí-zé-RÉ-ré NÓ-bís."
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "pr": "Ó-ra pró NÓ-bís, SANK-ta DÉ-í djé-NÉ-tríks.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "pr": "ut DÍ-nhí éf-fí-tchí-A-mur pró-mís-sí-Ó-ní-bus KRÍS-tí.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ó-RÉ-mus."
      },
      {
        "pt": "Concedei a vossos servos, nós vos pedimos, Senhor Deus, perpétua saúde de alma e de corpo;",
        "la": "Concede nos famulos tuos, quaesumus, Domine Deus, perpetua mentis et corporis sanitate gaudere:",
        "pr": "kón-TCHÉ-dé nós FA-mu-lós TU-ós, KÜÉ-zu-mus, DÓ-mí-né DÉ-us, pér-PÉ-tu-a MÉN-tís ét KÓR-pó-rís sa-ní-TA-té gau-DÉ-ré:"
      },
      {
        "pt": "e, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria,",
        "la": "et gloriosa beatae Mariae semper Virginis intercessione,",
        "pr": "ét gló-rí-Ó-za bé-A-té ma-RÍ-é SÉM-pér VÍR-djí-nís ín-tér-tchés-sí-Ó-né,"
      },
      {
        "pt": "livrai-nos da presente tristeza e dai-nos gozar da eterna alegria.",
        "la": "a praesenti liberari tristitia, et aeterna perfrui laetitia.",
        "pr": "a pré-ZÉN-tí lí-bé-RA-rí trís-TÍ-tsí-a, ét é-TÉR-na PÉR-fru-í lé-TÍ-tsí-a."
      },
      {
        "pt": "Por Cristo, Senhor nosso. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "pér KRÍS-tum DÓ-mí-num NÓS-trum. A-mén."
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
        "pr": "dí-NHA-ré mé lau-DA-ré té, VÍR-djó sa-KRA-ta.",
        "vr": "V"
      },
      {
        "pt": "Dai-me valor contra os vossos inimigos.",
        "la": "Da mihi virtutem contra hostes tuos.",
        "pr": "da MÍ-kí vír-TU-tém KÓN-tra ÓS-tés TU-ós.",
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
        "pr": "bé-A-ta‿és, VÍR-djó ma-RÍ-a, küé DÓ-mí-num pór-TAS-tí, kré-a-TÓ-rém MUN-dí; djé-nu-ÍS-tí küí té FÉ-tchít, ét‿ín é-TÉR-num pér-MA-nés VÍR-djó."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Ó Santa e imaculada virgindade, não sei com que louvores Vos possa exaltar; pois quem os céus não puderam conter, Vós O levastes em vosso seio.",
        "la": "O sancta et immaculata virginitas, quibus te laudibus efferam nescio: quia quem caeli capere non poterant, tuo gremio contulisti.",
        "pr": "ó SANK-ta‿ét ím-ma-ku-LA-ta vír-DJÍ-ní-tas, KÜÍ-bus té LAU-dí-bus ÉF-fé-ram NÉ-shí-ó: KÜÍ-a küém TCHÉ-lí KA-pé-ré nón PÓ-té-rant, TU-ó GRÉ-mí-ó kón-tu-LÍS-tí."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Sois toda formosa, Virgem Maria, e não há mancha original em vós.",
        "la": "Tota pulchra es, Virgo Maria, et macula originalis non est in te.",
        "pr": "TÓ-ta PUL-kra‿és, VÍR-djó ma-RÍ-a, ét MA-ku-la ó-rí-djí-NA-lís nón‿ést‿ín té."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Possuís, ó Virgem Maria, tantos privilégios, quantas são as estrelas no céu.",
        "la": "Plura habes, o Virgo, privilegia quam sidera caelum.",
        "pr": "PLU-ra‿A-bés, ó VÍR-djó, prí-ví-LÉ-djí-a küam SÍ-dé-ra TCHÉ-lum."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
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
        "la": "Gloria tibi, imperatrix caelorum: duc nos tecum ad gaudia paradisi.",
        "pr": "GLÓ-rí-a TÍ-bí, ím-pé-RA-tríks tché-LÓ-rum: duk nós TÉ-kum ad GAU-dí-a pa-ra-DÍ-zí."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, tesoureira das graças do Senhor, dai-nos parte no vosso tesouro.",
        "la": "Gloria tibi, thesauraria gratiarum Domini: fac nos participes thesauri tui.",
        "pr": "GLÓ-rí-a TÍ-bí, té-zau-RA-rí-a gra-tsí-A-rum DÓ-mí-ní: fak nós par-TÍ-tchí-pés té-ZAU-rí TU-í."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, medianeira entre Deus e os homens, tornai-nos propício o Todo-poderoso.",
        "la": "Gloria tibi, mediatrix inter Deum et hominem: fac nobis propitium Omnipotentem.",
        "pr": "GLÓ-rí-a TÍ-bí, mé-dí-A-tríks ÍN-tér DÉ-um ét‿Ó-mí-ném: fak NÓ-bís pró-PÍ-tsí-um óm-ní-pó-TÉN-tém."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, que esmagais as heresias e o demônio: sede nossa guia piedosa.",
        "la": "Gloria tibi, quae haereses et daemones conteris: esto nobis pia dux.",
        "pr": "GLÓ-rí-a TÍ-bí, küé É-ré-zés ét DÉ-mó-nés KÓN-té-rís: ÉS-tó NÓ-bís PÍ-a duks."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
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
        "la": "Gloria tibi, refugium peccatorum: intercede pro nobis ad Dominum.",
        "pr": "GLÓ-rí-a TÍ-bí, ré-FU-djí-um pék-ka-TÓ-rum: ín-tér-TCHÉ-dé pró NÓ-bís ad DÓ-mí-num."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, Mãe dos órfãos; fazei que nos seja propício o Pai Todo-Poderoso.",
        "la": "Gloria tibi, orphanorum mater: fac nobis propitium Patrem omnipotentem.",
        "pr": "GLÓ-rí-a TÍ-bí, ór-fa-NÓ-rum MA-tér: fak NÓ-bís pró-PÍ-tsí-um PA-trém óm-ní-pó-TÉN-tém."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, alegria dos justos; conduzi-nos convosco às alegrias do céu.",
        "la": "Gloria tibi, laetitia iustorum: duc nos tecum ad gaudia caeli.",
        "pr": "GLÓ-rí-a TÍ-bí, lé-TÍ-tsí-a ius-TÓ-rum: duk nós TÉ-kum ad GAU-dí-a TCHÉ-lí."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, nossa auxiliadora mui prestimosa na vida e na morte; conduzi-nos convosco para o reino do céu.",
        "la": "Gloria tibi, in vita et in morte promptissima adiutrix: duc nos tecum ad regnum caeli.",
        "pr": "GLÓ-rí-a TÍ-bí, ín VÍ-ta‿ét‿ín MÓR-té prómp-TÍS-sí-ma ad-IU-tríks: duk nós TÉ-kum ad RÉ-nhum TCHÉ-lí."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GAU-dé, ma-RÍ-a VÍR-djó.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GAU-dé MÍL-lí-és.",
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
        "la": "Oremus.",
        "pr": "ó-RÉ-mus."
      },
      {
        "pt": "Ave, Maria, Filha de Deus Pai;\nAve, Maria, Mãe de Deus Filho;",
        "la": "Ave, Maria, Filia Dei Patris;\nAve, Maria, Mater Dei Filii;",
        "pr": "A-vé, ma-RÍ-a, FÍ-lí-a DÉ-í PA-trís;\nA-vé, ma-RÍ-a, MA-tér DÉ-í FÍ-lí-í;"
      },
      {
        "pt": "Ave, Maria, Esposa do Espírito Santo;\nAve, Maria, templo da Santíssima Trindade;",
        "la": "Ave, Maria, Sponsa Spiritus Sancti;\nAve, Maria, Templum totius Trinitatis;",
        "pr": "A-vé, ma-RÍ-a, SPÓN-sa SPÍ-rí-tus SANK-tí;\nA-vé, ma-RÍ-a, TÉM-plum tó-TÍ-us trí-ní-TA-tís;"
      },
      {
        "pt": "Ave, Maria, Senhora minha, meu bem, meu amor, Rainha do meu coração,",
        "la": "Ave, Maria, Domina mea, bonum meum, dilectio mea, regina cordis mei,",
        "pr": "A-vé, ma-RÍ-a, DÓ-mí-na MÉ-a, BÓ-num MÉ-um, dí-LÉK-tsí-ó MÉ-a, ré-DJÍ-na KÓR-dís MÉ-í,"
      },
      {
        "pt": "Mãe, vida, doçura e esperança minha mui querida, meu coração e minha alma.",
        "la": "mater, vita, dulcedo et spes mea carissima, cor meum et anima mea!",
        "pr": "MA-tér, VÍ-ta, dul-TCHÉ-dó‿ét spés MÉ-a ka-RÍS-sí-ma, kór MÉ-um ét‿A-ní-ma MÉ-a!"
      },
      {
        "pt": "Sou todo vosso, e tudo o que possuo é vosso, ó Virgem sobre todos bendita.",
        "la": "Sum totus tuus, et omnia mea tua sunt, o Virgo super omnia benedicta.",
        "pr": "sum TÓ-tus TU-us, ét‿ÓM-ní-a MÉ-a TU-a sunt, ó VÍR-djó SU-pér ÓM-ní-a bé-né-DÍK-ta."
      },
      {
        "pt": "Esteja, pois, em mim a vossa alma para engrandecer o Senhor;",
        "la": "Sit ergo in me anima tua ut magnificet Dominum;",
        "pr": "sít‿ÉR-gó‿ín mé A-ní-ma TU-a ut ma-NHÍ-fí-tchét DÓ-mí-num;"
      },
      {
        "pt": "esteja em mim vosso espírito para rejubilar em Deus.",
        "la": "sit in me spiritus tuus ut exsultet in Deo.",
        "pr": "sít‿ín mé SPÍ-rí-tus TU-us ut ék-SUL-tét‿ín DÉ-ó."
      },
      {
        "pt": "Colocai-Vos, ó Virgem fiel, como selo sobre o meu coração,",
        "la": "Pone te, o Virgo fidelis, ut signaculum super cor meum,",
        "pr": "PÓ-né té, ó VÍR-djó fí-DÉ-lís, ut sí-NHA-ku-lum SU-pér kór MÉ-um,"
      },
      {
        "pt": "para que, em Vós e por Vós, seja eu achado fiel a Deus.",
        "la": "ut in te et per te Deo fidelis inveniar.",
        "pr": "ut‿ín té‿ét pér té DÉ-ó fí-DÉ-lís ín-VÉ-ní-ar."
      },
      {
        "pt": "Concedei, ó Mãe de misericórdia, que me encontre no número daqueles",
        "la": "Da, o Mater misericordiae, ut inter illos numerer",
        "pr": "da, ó MA-tér mí-zé-rí-KÓR-dí-é, ut‿ÍN-tér ÍL-lós NU-mé-rér"
      },
      {
        "pt": "que amais, ensinais, guiais, sustentais e protegeis como filhos.",
        "la": "quos tamquam filios amas, doces, dirigis, foves et protegis.",
        "pr": "küós TAM-küam FÍ-lí-ós A-mas, DÓ-tchés, DÍ-rí-djís, FÓ-vés ét PRÓ-té-djís."
      },
      {
        "pt": "Fazei que, por vosso amor, despreze todas as consolações da terra e aspire só às celestes;",
        "la": "Fac ut amore tui despiciam omnes terrenas consolationes et solis caelestibus inhaeream,",
        "pr": "fak ut‿a-MÓ-ré TU-í dés-PÍ-tchí-am ÓM-nés tér-RÉ-nas kón-só-la-tsí-Ó-nés ét SÓ-lís tché-LÉS-tí-bus í-NÉ-ré-am,"
      },
      {
        "pt": "até que, para glória do Pai, Jesus Cristo, vosso Filho, seja formado em mim, pelo Espírito Santo, vosso Esposo fidelíssimo, e por Vós, sua Esposa mui fiel.",
        "la": "donec per Spiritum Sanctum, fidelissimum Sponsum tuum, et per te, fidelissimam ipsius sponsam, formetur in me Iesus Christus ad gloriam Patris.",
        "pr": "DÓ-nék pér SPÍ-rí-tum SANK-tum, fí-dé-LÍS-sí-mum SPÓN-sum TU-um, ét pér té, fí-dé-LÍS-sí-mam íp-SÍ-us SPÓN-sam, fór-MÉ-tur‿ín mé IÉ-zus KRÍS-tus ad GLÓ-rí-am PA-trís."
      },
      {
        "pt": "Assim seja.",
        "la": "Amen.",
        "pr": "A-mén."
      },
      {
        "secao": "À vossa proteção",
        "secaoLatim": "Sub tuum praesidium"
      },
      {
        "pt": "À vossa proteção recorremos, santa Mãe de Deus;",
        "la": "Sub tuum praesidium confugimus, sancta Dei Genetrix;",
        "pr": "sub TU-um pré-ZÍ-dí-um kón-FU-djí-mus, SANK-ta DÉ-í djé-NÉ-tríks;"
      },
      {
        "pt": "não desprezeis as nossas súplicas em nossas necessidades;",
        "la": "nostras deprecationes ne despicias in necessitatibus nostris;",
        "pr": "NÓS-tras dé-pré-ka-tsí-Ó-nés né dés-PÍ-tchí-as‿ín né-tchés-sí-TA-tí-bus NÓS-trís;"
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Amém.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta. Amen.",
        "pr": "séd‿a pé-RÍ-cu-lís KUNK-tís LÍ-bé-ra nós SÉM-pér, VÍR-djó gló-rí-Ó-za‿ét bé-né-DÍK-ta. A-mén."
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
        "la": "Ave, Filia Dei Patris!\nAve, Mater Dei Filii!\nAve, Sponsa Spiritus Sancti!\nAve, Sacrarium totius Trinitatis!",
        "pr": "A-vé, FÍ-lí-a DÉ-í PA-trís!\nA-vé, MA-tér DÉ-í FÍ-lí-í!\nA-vé, SPÓN-sa SPÍ-rí-tus SANK-tí!\nA-vé, sa-KRA-rí-um tó-TÍ-us trí-ní-TA-tís!"
      },
      {
        "secao": "Matinas",
        "secaoLatim": "Ad Matutinum"
      },
      {
        "pt": "Eia, meus lábios, anunciai agora os louvores e os elogios da bem-aventurada Virgem.",
        "la": "Eia, mea labia, nunc annuntiate laudes et praeconia Virginis beatae.",
        "pr": "É-ia, MÉ-a LA-bí-a, nunk‿an-nun-tsí-A-té LAU-dés ét pré-KÓ-ní-a VÍR-djí-nís bé-A-té."
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mí-na, ín‿ad-iu-TÓ-rí-um MÉ-um ín-TÉN-dé.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mé dé MA-nu ÓS-tí-um pó-TÉN-tér dé-FÉN-dé.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-rí-a PA-trí, ét FÍ-lí-ó, ét spí-RÍ-tu-í SANK-tó.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SÍ-cut‿É-rat‿ín prín-TCHÍ-pí-ó, ét nunk, ét SÉM-pér, ét‿ín SÉ-ku-la sé-ku-LÓ-rum. A-mén.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Senhora do mundo,\nRainha dos céus;\nsalve, Virgem das virgens,\nestrela da manhã.",
        "la": "Salve, mundi Domina,\ncaelorum Regina:\nSalve, Virgo virginum,\nstella matutina.",
        "pr": "SAL-vé, MUN-dí DÓ-mí-na,\ntché-LÓ-rum ré-DJÍ-na:\nSAL-vé, VÍR-djó VÍR-djí-num,\nSTÉL-la ma-tu-TÍ-na."
      },
      {
        "pt": "Salve, cheia de graça,\nclara de luz divina;\nem auxílio do mundo,\nSenhora, apressai-vos.",
        "la": "Salve, plena gratia,\nclara luce divina.\nMundi in auxilium,\nDomina, festina.",
        "pr": "SAL-vé, PLÉ-na GRA-tsí-a,\nKLA-ra LU-tché dí-VÍ-na.\nMUN-dí‿ín‿auk-SÍ-lí-um,\nDÓ-mí-na, fés-TÍ-na."
      },
      {
        "pt": "Desde a eternidade o Senhor\nvos predestinou\npara Mãe do Verbo unigênito,\npelo qual criou",
        "la": "Ab aeterno Dominus\nte praeordinavit\nmatrem unigeniti\nVerbi, quo creavit",
        "pr": "ab‿é-TÉR-nó DÓ-mí-nus\nté pré-ór-dí-NA-vít\nMA-trém u-ní-DJÉ-ní-tí\nVÉR-bí, küó kré-A-vít"
      },
      {
        "pt": "a terra, o mar e os céus;\ne vos adornou, formosa,\ncomo sua Esposa, vós que\nem Adão não pecastes.\nAmém.",
        "la": "terram, pontum, aethera,\nte pulchram ornavit\nsibi Sponsam, quae\nin Adam non peccavit.\nAmen.",
        "pr": "TÉR-ram, PÓN-tum, É-té-ra,\nté PUL-kram ór-NA-vít\nSÍ-bí SPÓN-sam, küé\nín‿A-dam nón pék-KA-vít.\nA-mén."
      },
      {
        "pt": "Deus a escolheu e a predestinou.",
        "la": "Elegit eam Deus, et praeelegit eam.",
        "pr": "é-LÉ-djít‿É-am DÉ-us, ét pré‿é-LÉ-djít‿É-am.",
        "vr": "V"
      },
      {
        "pt": "Fê-la habitar em seu tabernáculo.",
        "la": "In tabernaculo suo habitare fecit eam.",
        "pr": "ín ta-bér-NA-ku-ló SU-ó a-bí-TA-ré FÉ-tchít‿É-am.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SANK-ta ma-RÍ-a, ré-DJÍ-na tché-LÓ-rum, MA-tér DÓ-mí-ní NÓS-trí IÉ-zu KRÍS-tí, ét MUN-dí DÓ-mí-na, küé NUL-lum dé-ré-LÍN-küís, ét NUL-lum DÉS-pí-tchís:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pí-tché mé, DÓ-mí-na, klé-MÉN-tér Ó-ku-ló pí-é-TA-tís, ét‿ÍM-pé-tra MÍ-kí A-pud TU-um dí-LÉK-tum FÍ-lí-um kunk-TÓ-rum VÉ-ní-am pék-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küí nunk TU-am SANK-tam ét‿ím-ma-ku-LA-tam kón-tchép-tsí-Ó-ném dé-VÓ-tó‿af-FÉK-tu RÉ-kó-ló, é-TÉR-né‿ín fu-TU-rum bé-a-tí-TU-dí-nís BRA-ví-um KA-pí-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ÍP-só, küém VÍR-djó pé-pé-RÍS-tí, dó-NAN-té DÓ-mí-nó NÓS-tró IÉ-zu KRÍS-tó: küí kum PA-tré‿ét SANK-tó SPÍ-rí-tu VÍ-vít ét RÉ-nhat, ín trí-ní-TA-té pér-FÉK-ta, DÉ-us, ín SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bé-né-dí-KA-mus DÓ-mí-nó.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ó GRA-tsí-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fí-DÉ-lí-um A-ní-mé pér mí-zé-rí-KÓR-dí-am DÉ-í ré-küí-ÉS-kant‿ín PA-tché.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén.",
        "vr": "R"
      },
      {
        "secao": "Prima (Laudes)",
        "secaoLatim": "Ad Primam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mí-na, ín‿ad-iu-TÓ-rí-um MÉ-um ín-TÉN-dé.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mé dé MA-nu ÓS-tí-um pó-TÉN-tér dé-FÉN-dé.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-rí-a PA-trí, ét FÍ-lí-ó, ét spí-RÍ-tu-í SANK-tó.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SÍ-cut‿É-rat‿ín prín-TCHÍ-pí-ó, ét nunk, ét SÉM-pér, ét‿ín SÉ-ku-la sé-ku-LÓ-rum. A-mén.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem sábia,\ncasa consagrada a Deus,\nadornada com a coluna de sete partes\ne com a mesa.",
        "la": "Salve, Virgo sapiens,\ndomus Deo dicata,\ncolumna septemplici\nmensaque exornata.",
        "pr": "SAL-vé, VÍR-djó SA-pí-éns,\nDÓ-mus DÉ-ó dí-KA-ta,\nkó-LUM-na sép-TÉM-plí-tchí\nMÉN-sa-küé‿ék-sór-NA-ta."
      },
      {
        "pt": "Preservada de todo\no contágio do mundo;\nsanta desde sempre no seio\nda mãe de quem nascestes.",
        "la": "Ab omni contagio\nmundi praeservata.\nSemper sancta in utero\nmatris, ex qua nata.",
        "pr": "ab‿ÓM-ní kón-TA-djí-ó\nMUN-dí pré-zér-VA-ta.\nSÉM-pér SANK-ta‿ín‿U-té-ró\nMA-trís, éks küa NA-ta."
      },
      {
        "pt": "Vós sois a Mãe dos viventes\ne a porta dos santos,\nnova estrela de Jacó,\nSenhora dos anjos.",
        "la": "Tu Mater viventium,\net porta es sanctorum.\nNova stella Iacob,\nDomina angelorum.",
        "pr": "tu MA-tér ví-VÉN-tsí-um,\nét PÓR-ta‿és sank-TÓ-rum.\nNÓ-va STÉL-la IA-kób,\nDÓ-mí-na an-djé-LÓ-rum."
      },
      {
        "pt": "Terrível ao demônio\ncomo exército em ordem de batalha,\nsede o porto e o refúgio\ndos cristãos.\nAmém.",
        "la": "Zabulo terribilis\nacies castrorum.\nPortus et refugium\nsis Christianorum.\nAmen.",
        "pr": "DZA-bu-ló tér-RÍ-bí-lís\nA-tchí-és kas-TRÓ-rum.\nPÓR-tus ét ré-FU-djí-um\nsís krís-tí-a-NÓ-rum.\nA-mén."
      },
      {
        "pt": "Ele mesmo a criou no Espírito Santo.",
        "la": "Ipse creavit illam in Spiritu Sancto.",
        "pr": "ÍP-sé kré-A-vít ÍL-lam ín SPÍ-rí-tu SANK-tó.",
        "vr": "V"
      },
      {
        "pt": "E a derramou sobre todas as suas obras.",
        "la": "Et effudit illam super omnia opera sua.",
        "pr": "ét‿éf-FU-dít ÍL-lam SU-pér ÓM-ní-a Ó-pé-ra SU-a.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SANK-ta ma-RÍ-a, ré-DJÍ-na tché-LÓ-rum, MA-tér DÓ-mí-ní NÓS-trí IÉ-zu KRÍS-tí, ét MUN-dí DÓ-mí-na, küé NUL-lum dé-ré-LÍN-küís, ét NUL-lum DÉS-pí-tchís:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pí-tché mé, DÓ-mí-na, klé-MÉN-tér Ó-ku-ló pí-é-TA-tís, ét‿ÍM-pé-tra MÍ-kí A-pud TU-um dí-LÉK-tum FÍ-lí-um kunk-TÓ-rum VÉ-ní-am pék-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küí nunk TU-am SANK-tam ét‿ím-ma-ku-LA-tam kón-tchép-tsí-Ó-ném dé-VÓ-tó‿af-FÉK-tu RÉ-kó-ló, é-TÉR-né‿ín fu-TU-rum bé-a-tí-TU-dí-nís BRA-ví-um KA-pí-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ÍP-só, küém VÍR-djó pé-pé-RÍS-tí, dó-NAN-té DÓ-mí-nó NÓS-tró IÉ-zu KRÍS-tó: küí kum PA-tré‿ét SANK-tó SPÍ-rí-tu VÍ-vít ét RÉ-nhat, ín trí-ní-TA-té pér-FÉK-ta, DÉ-us, ín SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bé-né-dí-KA-mus DÓ-mí-nó.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ó GRA-tsí-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fí-DÉ-lí-um A-ní-mé pér mí-zé-rí-KÓR-dí-am DÉ-í ré-küí-ÉS-kant‿ín PA-tché.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén.",
        "vr": "R"
      },
      {
        "secao": "Terça",
        "secaoLatim": "Ad Tertiam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mí-na, ín‿ad-iu-TÓ-rí-um MÉ-um ín-TÉN-dé.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mé dé MA-nu ÓS-tí-um pó-TÉN-tér dé-FÉN-dé.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-rí-a PA-trí, ét FÍ-lí-ó, ét spí-RÍ-tu-í SANK-tó.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SÍ-cut‿É-rat‿ín prín-TCHÍ-pí-ó, ét nunk, ét SÉM-pér, ét‿ín SÉ-ku-la sé-ku-LÓ-rum. A-mén.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, arca da aliança,\ntrono de Salomão,\nbelo arco-íris do céu,\nsarça da visão.",
        "la": "Salve, arca foederis,\nthronus Salomonis,\narcus pulcher aetheris,\nrubus visionis.",
        "pr": "SAL-vé, AR-ka FÉ-dé-rís,\nTRÓ-nus sa-ló-MÓ-nís,\nAR-kus PUL-kér É-té-rís,\nRU-bus ví-zí-Ó-nís."
      },
      {
        "pt": "Vara que floresce do rebento,\nvelo de Gedeão,\nporta fechada da divindade\ne favo de Sansão.",
        "la": "Virga frondens germinis,\nvellus Gedeonis,\nporta clausa numinis,\nfavusque Samsonis.",
        "pr": "VÍR-ga FRÓN-déns DJÉR-mí-nís,\nVÉL-lus djé-dé-Ó-nís,\nPÓR-ta KLAU-sa NU-mí-nís,\nfa-VUS-küé sam-SÓ-nís."
      },
      {
        "pt": "Convinha que um Filho tão nobre\npreservasse\nda mancha original\nda mãe Eva",
        "la": "Decebat tam nobilem\nnatum praecavere\nab originali\nlabe matris Evae.",
        "pr": "dé-TCHÉ-bat tam NÓ-bí-lém\nNA-tum pré-ka-VÉ-ré\nab‿ó-rí-djí-NA-lé\nLA-bé MA-trís É-vé."
      },
      {
        "pt": "a Mãe santa que verdadeiramente\nescolhera para si,\nnão permitindo de modo algum\nque estivesse sujeita a culpa alguma.\nAmém.",
        "la": "Almam, quam elegerat,\nGenetricem vere,\nnulli prorsus sinens\nculpae subiacere.\nAmen.",
        "pr": "AL-mam, küam‿é-LÉ-djé-rat,\ndjé-né-TRÍ-tchém VÉ-ré,\nNUL-lí PRÓR-sus SÍ-néns\nKUL-pé sub-ia-TCHÉ-ré.\nA-mén."
      },
      {
        "pt": "Eu habito nas alturas.",
        "la": "Ego in altissimis habito.",
        "pr": "É-gó‿ín‿al-TÍS-sí-mís A-bí-tó.",
        "vr": "V"
      },
      {
        "pt": "E o meu trono está numa coluna de nuvem.",
        "la": "Et thronus meus in columna nubis.",
        "pr": "ét TRÓ-nus MÉ-us ín kó-LUM-na NU-bís.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SANK-ta ma-RÍ-a, ré-DJÍ-na tché-LÓ-rum, MA-tér DÓ-mí-ní NÓS-trí IÉ-zu KRÍS-tí, ét MUN-dí DÓ-mí-na, küé NUL-lum dé-ré-LÍN-küís, ét NUL-lum DÉS-pí-tchís:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pí-tché mé, DÓ-mí-na, klé-MÉN-tér Ó-ku-ló pí-é-TA-tís, ét‿ÍM-pé-tra MÍ-kí A-pud TU-um dí-LÉK-tum FÍ-lí-um kunk-TÓ-rum VÉ-ní-am pék-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küí nunk TU-am SANK-tam ét‿ím-ma-ku-LA-tam kón-tchép-tsí-Ó-ném dé-VÓ-tó‿af-FÉK-tu RÉ-kó-ló, é-TÉR-né‿ín fu-TU-rum bé-a-tí-TU-dí-nís BRA-ví-um KA-pí-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ÍP-só, küém VÍR-djó pé-pé-RÍS-tí, dó-NAN-té DÓ-mí-nó NÓS-tró IÉ-zu KRÍS-tó: küí kum PA-tré‿ét SANK-tó SPÍ-rí-tu VÍ-vít ét RÉ-nhat, ín trí-ní-TA-té pér-FÉK-ta, DÉ-us, ín SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bé-né-dí-KA-mus DÓ-mí-nó.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ó GRA-tsí-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fí-DÉ-lí-um A-ní-mé pér mí-zé-rí-KÓR-dí-am DÉ-í ré-küí-ÉS-kant‿ín PA-tché.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén.",
        "vr": "R"
      },
      {
        "secao": "Sexta",
        "secaoLatim": "Ad Sextam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mí-na, ín‿ad-iu-TÓ-rí-um MÉ-um ín-TÉN-dé.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mé dé MA-nu ÓS-tí-um pó-TÉN-tér dé-FÉN-dé.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-rí-a PA-trí, ét FÍ-lí-ó, ét spí-RÍ-tu-í SANK-tó.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SÍ-cut‿É-rat‿ín prín-TCHÍ-pí-ó, ét nunk, ét SÉM-pér, ét‿ín SÉ-ku-la sé-ku-LÓ-rum. A-mén.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem Mãe,\ntemplo da Trindade,\nalegria dos anjos,\nmorada da pureza.",
        "la": "Salve, Virgo puerpera,\ntemplum Trinitatis,\nangelorum gaudium,\ncella puritatis.",
        "pr": "SAL-vé, VÍR-djó pu-ÉR-pé-ra,\nTÉM-plum trí-ní-TA-tís,\nan-djé-LÓ-rum GAU-dí-um,\nTCHÉL-la pu-rí-TA-tís."
      },
      {
        "pt": "Consolo dos aflitos,\njardim de delícias,\npalmeira da paciência,\ncedro da castidade.",
        "la": "Solamen moerentium,\nhortus voluptatis,\npalma patientiae,\ncedrus castitatis.",
        "pr": "só-LA-mén mé-RÉN-tsí-um,\nÓR-tus vó-lup-TA-tís,\nPAL-ma pa-tsí-ÉN-tsí-é,\nTCHÉ-drus kas-tí-TA-tís."
      },
      {
        "pt": "Sois terra bendita\ne sacerdotal,\nsanta e isenta\nda culpa original.",
        "la": "Terra es benedicta\net sacerdotalis,\nsancta et immunis\nculpae originalis.",
        "pr": "TÉR-ra‿és bé-né-DÍK-ta\nét sa-tchér-dó-TA-lís,\nSANK-ta‿ét ím-MU-nís\nKUL-pé ó-rí-djí-NA-lís."
      },
      {
        "pt": "Cidade do Altíssimo,\nporta oriental:\nem vós está toda a graça,\nó Virgem singular.\nAmém.",
        "la": "Civitas Altissimi,\nporta orientalis:\nin te est omnis gratia,\nVirgo singularis.\nAmen.",
        "pr": "TCHÍ-ví-tas al-TÍS-sí-mí,\nPÓR-ta‿ó-rí-én-TA-lís:\nín té‿ést ÓM-nís GRA-tsí-a,\nVÍR-djó sín-gu-LA-rís.\nA-mén."
      },
      {
        "pt": "Como o lírio entre os espinhos,",
        "la": "Sicut lilium inter spinas,",
        "pr": "SÍ-cut LÍ-lí-um ÍN-tér SPÍ-nas,",
        "vr": "V"
      },
      {
        "pt": "assim é a minha amiga entre as filhas de Adão.",
        "la": "sic amica mea inter filias Adae.",
        "pr": "sík‿a-MÍ-ka MÉ-a ÍN-tér FÍ-lí-as A-dé.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SANK-ta ma-RÍ-a, ré-DJÍ-na tché-LÓ-rum, MA-tér DÓ-mí-ní NÓS-trí IÉ-zu KRÍS-tí, ét MUN-dí DÓ-mí-na, küé NUL-lum dé-ré-LÍN-küís, ét NUL-lum DÉS-pí-tchís:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pí-tché mé, DÓ-mí-na, klé-MÉN-tér Ó-ku-ló pí-é-TA-tís, ét‿ÍM-pé-tra MÍ-kí A-pud TU-um dí-LÉK-tum FÍ-lí-um kunk-TÓ-rum VÉ-ní-am pék-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küí nunk TU-am SANK-tam ét‿ím-ma-ku-LA-tam kón-tchép-tsí-Ó-ném dé-VÓ-tó‿af-FÉK-tu RÉ-kó-ló, é-TÉR-né‿ín fu-TU-rum bé-a-tí-TU-dí-nís BRA-ví-um KA-pí-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ÍP-só, küém VÍR-djó pé-pé-RÍS-tí, dó-NAN-té DÓ-mí-nó NÓS-tró IÉ-zu KRÍS-tó: küí kum PA-tré‿ét SANK-tó SPÍ-rí-tu VÍ-vít ét RÉ-nhat, ín trí-ní-TA-té pér-FÉK-ta, DÉ-us, ín SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bé-né-dí-KA-mus DÓ-mí-nó.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ó GRA-tsí-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fí-DÉ-lí-um A-ní-mé pér mí-zé-rí-KÓR-dí-am DÉ-í ré-küí-ÉS-kant‿ín PA-tché.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén.",
        "vr": "R"
      },
      {
        "secao": "Noa",
        "secaoLatim": "Ad Nonam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mí-na, ín‿ad-iu-TÓ-rí-um MÉ-um ín-TÉN-dé.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mé dé MA-nu ÓS-tí-um pó-TÉN-tér dé-FÉN-dé.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-rí-a PA-trí, ét FÍ-lí-ó, ét spí-RÍ-tu-í SANK-tó.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SÍ-cut‿É-rat‿ín prín-TCHÍ-pí-ó, ét nunk, ét SÉM-pér, ét‿ín SÉ-ku-la sé-ku-LÓ-rum. A-mén.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, cidade de refúgio,\ntorre de Davi\nfortificada com baluartes\ne ornada de armas.",
        "la": "Salve, urbs refugii,\nturrisque munita\nDavid, propugnaculis\narmisque insignita.",
        "pr": "SAL-vé, urbs ré-FU-djí-í,\ntur-RÍS-küé mu-NÍ-ta\nDA-víd, pró-pug-NA-ku-lís\nar-MÍS-küé‿ín-sí-NHÍ-ta."
      },
      {
        "pt": "Na vossa conceição,\nabrasada de caridade,\no poder do dragão\nfoi por vós esmagado.",
        "la": "In conceptione\ncaritate ignita\ndraconis potestas\nest a te contrita.",
        "pr": "ín kón-tchép-tsí-Ó-né\nka-rí-TA-té‿í-NHÍ-ta\ndra-KÓ-nís pó-TÉS-tas\nést‿a té kón-TRÍ-ta."
      },
      {
        "pt": "Ó mulher forte\ne Judite invencível!\nBela virgem Abisag,\nque aqueceis o verdadeiro Davi!",
        "la": "O mulier fortis,\net invicta Iudith!\nPulchra Abisag virgo\nverum fovens David!",
        "pr": "ó MU-lí-ér FÓR-tís,\nét‿ín-VÍK-ta IU-dít!\nPUL-kra‿a-BÍ-zag VÍR-djó\nVÉ-rum FÓ-véns DA-víd!"
      },
      {
        "pt": "Raquel trouxe em seu seio\no salvador do Egito;\no Salvador do mundo\nMaria o trouxe.\nAmém.",
        "la": "Rachel curatorem\nAegypti gestavit:\nSalvatorem mundi\nMaria portavit.\nAmen.",
        "pr": "RA-kél ku-ra-TÓ-rém\né-DJÍP-tí djés-TA-vít:\nsal-va-TÓ-rém MUN-dí\nma-RÍ-a pór-TA-vít.\nA-mén."
      },
      {
        "pt": "Sois toda formosa, minha amiga.",
        "la": "Tota pulchra es, amica mea.",
        "pr": "TÓ-ta PUL-kra‿és, a-MÍ-ka MÉ-a.",
        "vr": "V"
      },
      {
        "pt": "E a mancha original nunca esteve em vós.",
        "la": "Et macula originalis numquam fuit in te.",
        "pr": "ét MA-ku-la ó-rí-djí-NA-lís NUN-küam FU-ít‿ín té.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SANK-ta ma-RÍ-a, ré-DJÍ-na tché-LÓ-rum, MA-tér DÓ-mí-ní NÓS-trí IÉ-zu KRÍS-tí, ét MUN-dí DÓ-mí-na, küé NUL-lum dé-ré-LÍN-küís, ét NUL-lum DÉS-pí-tchís:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pí-tché mé, DÓ-mí-na, klé-MÉN-tér Ó-ku-ló pí-é-TA-tís, ét‿ÍM-pé-tra MÍ-kí A-pud TU-um dí-LÉK-tum FÍ-lí-um kunk-TÓ-rum VÉ-ní-am pék-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küí nunk TU-am SANK-tam ét‿ím-ma-ku-LA-tam kón-tchép-tsí-Ó-ném dé-VÓ-tó‿af-FÉK-tu RÉ-kó-ló, é-TÉR-né‿ín fu-TU-rum bé-a-tí-TU-dí-nís BRA-ví-um KA-pí-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ÍP-só, küém VÍR-djó pé-pé-RÍS-tí, dó-NAN-té DÓ-mí-nó NÓS-tró IÉ-zu KRÍS-tó: küí kum PA-tré‿ét SANK-tó SPÍ-rí-tu VÍ-vít ét RÉ-nhat, ín trí-ní-TA-té pér-FÉK-ta, DÉ-us, ín SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bé-né-dí-KA-mus DÓ-mí-nó.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ó GRA-tsí-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fí-DÉ-lí-um A-ní-mé pér mí-zé-rí-KÓR-dí-am DÉ-í ré-küí-ÉS-kant‿ín PA-tché.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén.",
        "vr": "R"
      },
      {
        "secao": "Vésperas",
        "secaoLatim": "Ad Vesperas"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mí-na, ín‿ad-iu-TÓ-rí-um MÉ-um ín-TÉN-dé.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mé dé MA-nu ÓS-tí-um pó-TÉN-tér dé-FÉN-dé.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-rí-a PA-trí, ét FÍ-lí-ó, ét spí-RÍ-tu-í SANK-tó.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SÍ-cut‿É-rat‿ín prín-TCHÍ-pí-ó, ét nunk, ét SÉM-pér, ét‿ín SÉ-ku-la sé-ku-LÓ-rum. A-mén.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, relógio\nno qual o sol retrocedeu\ndez linhas:\no Verbo se encarna.",
        "la": "Salve, horologium,\nquo retrogradiatur\nsol in decem lineis;\nVerbum incarnatur.",
        "pr": "SAL-vé, ó-ró-LÓ-djí-um,\nküó ré-tró-gra-dí-A-tur\nsól ín DÉ-tchém LÍ-né-ís;\nVÉR-bum ín-kar-NA-tur."
      },
      {
        "pt": "Para que o homem seja elevado\ndos abismos às alturas,\no Imenso se faz\num pouco menor que os anjos.",
        "la": "Homo ut ab inferis\nad summa attollatur,\nimmensus ab angelis\npaulo minoratur.",
        "pr": "Ó-mó‿ut‿ab‿ÍN-fé-rís\nad SUM-ma‿at-tól-LA-tur,\ním-MÉN-sus ab‿AN-djé-lís\nPAU-ló mí-nó-RA-tur."
      },
      {
        "pt": "Com os raios deste Sol\nMaria resplandece;\naurora que se levanta,\nbrilha em sua conceição.",
        "la": "Solis huius radiis\nMaria coruscat;\nconsurgens aurora\nin conceptu micat.",
        "pr": "SÓ-lís U-ius RA-dí-ís\nma-RÍ-a kó-RUS-kat;\nkón-SUR-djéns au-RÓ-ra\nín kón-TCHÉP-tu MÍ-kat."
      },
      {
        "pt": "Lírio entre os espinhos,\nque esmaga a cabeça\nda serpente; bela como a lua,\nilumina os que andam errantes.\nAmém.",
        "la": "Lilium inter spinas,\nquae serpentis conterit\ncaput: pulchra ut luna\nerrantes collustrat.\nAmen.",
        "pr": "LÍ-lí-um ÍN-tér SPÍ-nas,\nküé sér-PÉN-tís KÓN-té-rít\nKA-put: PUL-kra‿ut LU-na\nér-RAN-tés kól-LUS-trat.\nA-mén."
      },
      {
        "pt": "Eu fiz nascer nos céus uma luz que não se apaga.",
        "la": "Ego feci in caelis ut oriretur lumen indeficiens.",
        "pr": "É-gó FÉ-tchí‿ín TCHÉ-lís ut‿ó-rí-RÉ-tur LU-mén ín-dé-FÍ-tchí-éns.",
        "vr": "V"
      },
      {
        "pt": "E como uma névoa cobri toda a terra.",
        "la": "Et quasi nebula texi omnem terram.",
        "pr": "ét KÜA-zí NÉ-bu-la TÉK-sí ÓM-ném TÉR-ram.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SANK-ta ma-RÍ-a, ré-DJÍ-na tché-LÓ-rum, MA-tér DÓ-mí-ní NÓS-trí IÉ-zu KRÍS-tí, ét MUN-dí DÓ-mí-na, küé NUL-lum dé-ré-LÍN-küís, ét NUL-lum DÉS-pí-tchís:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pí-tché mé, DÓ-mí-na, klé-MÉN-tér Ó-ku-ló pí-é-TA-tís, ét‿ÍM-pé-tra MÍ-kí A-pud TU-um dí-LÉK-tum FÍ-lí-um kunk-TÓ-rum VÉ-ní-am pék-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küí nunk TU-am SANK-tam ét‿ím-ma-ku-LA-tam kón-tchép-tsí-Ó-ném dé-VÓ-tó‿af-FÉK-tu RÉ-kó-ló, é-TÉR-né‿ín fu-TU-rum bé-a-tí-TU-dí-nís BRA-ví-um KA-pí-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ÍP-só, küém VÍR-djó pé-pé-RÍS-tí, dó-NAN-té DÓ-mí-nó NÓS-tró IÉ-zu KRÍS-tó: küí kum PA-tré‿ét SANK-tó SPÍ-rí-tu VÍ-vít ét RÉ-nhat, ín trí-ní-TA-té pér-FÉK-ta, DÉ-us, ín SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bé-né-dí-KA-mus DÓ-mí-nó.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ó GRA-tsí-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fí-DÉ-lí-um A-ní-mé pér mí-zé-rí-KÓR-dí-am DÉ-í ré-küí-ÉS-kant‿ín PA-tché.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén.",
        "vr": "R"
      },
      {
        "secao": "Completas",
        "secaoLatim": "Ad Completorium"
      },
      {
        "pt": "Converta-nos, Senhora, Jesus Cristo, vosso Filho, aplacado por vossas preces.",
        "la": "Convertat nos, Domina, tuis precibus placatus Iesus Christus Filius tuus.",
        "pr": "kón-VÉR-tat nós, DÓ-mí-na, TU-ís PRÉ-tchí-bus pla-KA-tus IÉ-zus KRÍS-tus FÍ-lí-us TU-us.",
        "vr": "V"
      },
      {
        "pt": "E afaste de nós a sua ira.",
        "la": "Et avertat iram suam a nobis.",
        "pr": "ét‿a-VÉR-tat Í-ram SU-am a NÓ-bís.",
        "vr": "R"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mí-na, ín‿ad-iu-TÓ-rí-um MÉ-um ín-TÉN-dé.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mé dé MA-nu ÓS-tí-um pó-TÉN-tér dé-FÉN-dé.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-rí-a PA-trí, ét FÍ-lí-ó, ét spí-RÍ-tu-í SANK-tó.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SÍ-cut‿É-rat‿ín prín-TCHÍ-pí-ó, ét nunk, ét SÉM-pér, ét‿ín SÉ-ku-la sé-ku-LÓ-rum. A-mén.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem florescente,\nMãe sem mancha,\nRainha de clemência,\ncoroada de estrelas.",
        "la": "Salve, Virgo florens,\nMater illibata,\nRegina clementiae,\nstellis coronata.",
        "pr": "SAL-vé, VÍR-djó FLÓ-réns,\nMA-tér íl-lí-BA-ta,\nré-DJÍ-na klé-MÉN-tsí-é,\nSTÉL-lís kó-ró-NA-ta."
      },
      {
        "pt": "Acima de todos os anjos,\npura e imaculada,\nestais à direita do Rei,\ncom veste de ouro.",
        "la": "Super omnes angelos\npura, immaculata,\natque ad regis dexteram\nstans veste deaurata.",
        "pr": "SU-pér ÓM-nés AN-djé-lós\nPU-ra, ím-ma-ku-LA-ta,\nAT-küé‿ad RÉ-djís DÉKS-té-ram\nstans VÉS-té dé-au-RA-ta."
      },
      {
        "pt": "Por vós, Mãe da graça,\ndoce esperança dos culpados,\nrefulgente estrela do mar,\nporto dos náufragos,",
        "la": "Per te, Mater gratiae,\ndulcis spes reorum,\nfulgens stella maris,\nportus naufragorum.",
        "pr": "pér té, MA-tér GRA-tsí-é,\nDUL-tchís spés ré-Ó-rum,\nFUL-djéns STÉL-la MA-rís,\nPÓR-tus nau-fra-GÓ-rum."
      },
      {
        "pt": "porta do céu aberta,\nsaúde dos enfermos,\npossamos ver o Rei\nna corte dos santos.\nAmém.",
        "la": "Patens caeli ianua,\nsalus infirmorum,\nvideamus Regem\nin aula sanctorum.\nAmen.",
        "pr": "PA-téns TCHÉ-lí IA-nu-a,\nSA-lus ín-fír-MÓ-rum,\nví-dé-A-mus RÉ-djém\nín‿AU-la sank-TÓ-rum.\nA-mén."
      },
      {
        "pt": "Óleo derramado é o vosso nome, Maria.",
        "la": "Oleum effusum, Maria, nomen tuum.",
        "pr": "Ó-lé-um éf-FU-zum, ma-RÍ-a, NÓ-mén TU-um.",
        "vr": "V"
      },
      {
        "pt": "Os vossos servos vos amaram muito.",
        "la": "Servi tui dilexerunt te nimis.",
        "pr": "SÉR-ví TU-í dí-lék-SÉ-runt té NÍ-mís.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SANK-ta ma-RÍ-a, ré-DJÍ-na tché-LÓ-rum, MA-tér DÓ-mí-ní NÓS-trí IÉ-zu KRÍS-tí, ét MUN-dí DÓ-mí-na, küé NUL-lum dé-ré-LÍN-küís, ét NUL-lum DÉS-pí-tchís:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pí-tché mé, DÓ-mí-na, klé-MÉN-tér Ó-ku-ló pí-é-TA-tís, ét‿ÍM-pé-tra MÍ-kí A-pud TU-um dí-LÉK-tum FÍ-lí-um kunk-TÓ-rum VÉ-ní-am pék-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küí nunk TU-am SANK-tam ét‿ím-ma-ku-LA-tam kón-tchép-tsí-Ó-ném dé-VÓ-tó‿af-FÉK-tu RÉ-kó-ló, é-TÉR-né‿ín fu-TU-rum bé-a-tí-TU-dí-nís BRA-ví-um KA-pí-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ÍP-só, küém VÍR-djó pé-pé-RÍS-tí, dó-NAN-té DÓ-mí-nó NÓS-tró IÉ-zu KRÍS-tó: küí kum PA-tré‿ét SANK-tó SPÍ-rí-tu VÍ-vít ét RÉ-nhat, ín trí-ní-TA-té pér-FÉK-ta, DÉ-us, ín SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mí-na, PRÓ-té-djé ó-ra-tsí-Ó-ném MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLA-mór MÉ-us ad té VÉ-ní-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bé-né-dí-KA-mus DÓ-mí-nó.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ó GRA-tsí-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fí-DÉ-lí-um A-ní-mé pér mí-zé-rí-KÓR-dí-am DÉ-í ré-küí-ÉS-kant‿ín PA-tché.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén.",
        "vr": "R"
      },
      {
        "secao": "Oferecimento",
        "secaoLatim": "Ad Commendationem"
      },
      {
        "pt": "Suplicantes vos oferecemos,\nó Virgem piedosa,\nestes louvores:\nfazei que no caminho\nnos conduzais com feliz percurso,\ne na agonia\nnos assistais,\nó doce Maria. Amém.",
        "la": "Supplices offerimus\ntibi, Virgo pia,\nhaec laudum praeconia:\nfac nos ut in via\nducas cursu prospero,\net in agonia\ntu nobis assiste,\nO dulcis Maria. Amen.",
        "pr": "SUP-plí-tchés óf-FÉ-rí-mus\nTÍ-bí, VÍR-djó PÍ-a,\nék LAU-dum pré-KÓ-ní-a:\nfak nós ut‿ín VÍ-a\nDU-kas KUR-su PRÓS-pé-ró,\nét‿ín‿a-gó-NÍ-a\ntu NÓ-bís as-SÍS-té,\nó DUL-tchís ma-RÍ-a. A-mén."
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ó GRA-tsí-as.",
        "vr": "R"
      },
      {
        "pt": "Esta é a vara na qual não houve nem o nó da culpa original, nem a casca da culpa atual.",
        "la": "Ant. Haec est virga in qua nec nodus originalis, nec cortex actualis culpae fuit.",
        "pr": "ék‿ést VÍR-ga‿ín küa nék NÓ-dus ó-rí-djí-NA-lís, nék KÓR-téks ak-tu-A-lís KUL-pé FU-ít."
      },
      {
        "pt": "Na vossa Conceição, ó Virgem, fostes imaculada.",
        "la": "In conceptione tua, Virgo, immaculata fuisti.",
        "pr": "ín kón-tchép-tsí-Ó-né TU-a, VÍR-djó, ím-ma-ku-LA-ta fu-ÍS-tí.",
        "vr": "V"
      },
      {
        "pt": "Rogai por nós ao Pai, cujo Filho destes à luz.",
        "la": "Ora pro nobis Patrem, cuius Filium peperisti.",
        "pr": "Ó-ra pró NÓ-bís PA-trém, KU-ius FÍ-lí-um pé-pé-RÍS-tí.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ó-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que pela Imaculada Conceição da Virgem preparastes uma digna morada para o vosso Filho,",
        "la": "Deus, qui per immaculatam Virginis Conceptionem dignum Filio tuo habitaculum praeparasti:",
        "pr": "DÉ-us, küí pér ím-ma-ku-LA-tam VÍR-djí-nís kón-tchép-tsí-Ó-ném DÍ-nhum FÍ-lí-ó TU-ó a-bí-TA-ku-lum pré-pa-RAS-tí:"
      },
      {
        "pt": "nós vos pedimos: vós que, pela morte prevista desse mesmo Filho, a preservastes de toda mancha,",
        "la": "quaesumus, ut qui ex morte eiusdem Filii tui praevisa eam ab omni labe praeservasti,",
        "pr": "KÜÉ-zu-mus, ut küí éks MÓR-té é-IUS-dém FÍ-lí-í TU-í pré-VÍ-za‿É-am ab‿ÓM-ní LA-bé pré-zér-VAS-tí,"
      },
      {
        "pt": "concedei-nos também, por sua intercessão, chegar até vós purificados. Pelo mesmo Cristo, Senhor nosso. Amém.",
        "la": "nos quoque mundos eius intercessione ad te pervenire concedas. Per eundem Christum Dominum nostrum. Amen.",
        "pr": "nós KÜÓ-küé MUN-dós É-ius ín-tér-tchés-sí-Ó-né ad té pér-vé-NÍ-ré kón-TCHÉ-das. pér é-UN-dém KRÍS-tum DÓ-mí-num NÓS-trum. A-mén."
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
        "la": "Stabat Mater dolorosa\niuxta crucem lacrimosa,\ndum pendebat Filius.",
        "pr": "STA-bat MA-tér dó-ló-RÓ-za\nIUKS-ta KRU-tchém la-krí-MÓ-za,\ndum pén-DÉ-bat FÍ-lí-us."
      },
      {
        "pt": "Sua alma soluçante,\ninconsolável e angustiada\nera atravessada por um punhal.",
        "la": "Cuius animam gementem,\ncontristatam et dolentem\npertransivit gladius.",
        "pr": "KU-ius A-ní-mam djé-MÉN-tém,\nkón-trís-TA-tam ét dó-LÉN-tém\npér-tran-SÍ-vít GLA-dí-us."
      },
      {
        "pt": "Ó, quão triste e aflita\nestava a bendita mãe\ndo Filho Unigênito!",
        "la": "O quam tristis et afflicta\nfuit illa benedicta\nMater Unigeniti!",
        "pr": "ó küam TRÍS-tís ét‿af-FLÍK-ta\nFU-ít ÍL-la bé-né-DÍK-ta\nMA-tér u-ní-DJÉ-ní-tí!"
      },
      {
        "pt": "Transpassada de dor,\nchorava, vendo\no tormento do seu Filho.",
        "la": "Quae maerebat et dolebat\net tremebat, cum videbat\nNati poenas incliti.",
        "pr": "küé mé-RÉ-bat ét dó-LÉ-bat\nét tré-MÉ-bat, kum ví-DÉ-bat\nNA-tí PÉ-nas ÍN-klí-tí."
      },
      {
        "pt": "Quem poderia não se entristecer\nao contemplar a Mãe de Cristo\nsofrendo tanto suplício?",
        "la": "Quis est homo qui non fleret,\nMatrem Christi si videret\nin tanto supplicio?",
        "pr": "küís‿ést‿Ó-mó küí nón FLÉ-rét,\nMA-trém KRÍS-tí sí ví-DÉ-rét\nín TAN-tó sup-PLÍ-tchí-ó?"
      },
      {
        "pt": "Quem poderia conter as lágrimas\nvendo a mãe de Cristo\ndolorida junto ao seu Filho?",
        "la": "Quis non posset contristari\npiam Matrem contemplari\ndolentem cum Filio?",
        "pr": "küís nón PÓS-sét kón-trís-TA-rí\nPÍ-am MA-trém kón-tém-PLA-rí\ndó-LÉN-tém kum FÍ-lí-ó?"
      },
      {
        "pt": "Pelos pecados do seu povo\nEla viu Jesus no tormento,\nflagelado por seus súditos.",
        "la": "Pro peccatis suae gentis\nIesum vidit in tormentis\net flagellis subditum.",
        "pr": "pró pék-KA-tís SU-é DJÉN-tís\nIÉ-zum VÍ-dít ín tór-MÉN-tís\nét fla-DJÉL-lís SUB-dí-tum."
      },
      {
        "pt": "Viu seu doce Filho\nmorrendo desolado\nao entregar seu espírito.",
        "la": "Vidit suum dulcem Natum\nmorientem desolatum,\ndum emisit spiritum.",
        "pr": "VÍ-dít SU-um DUL-tchém NA-tum\nmó-rí-ÉN-tém dé-zó-LA-tum,\ndum‿é-MÍ-zít SPÍ-rí-tum."
      },
      {
        "pt": "Ó mãe, fonte de amor,\nfaz-me sentir toda a tua dor\npara que eu chore contigo.",
        "la": "Eia, Mater, fons amoris,\nme sentire vim doloris\nfac, ut tecum lugeam.",
        "pr": "É-ia, MA-tér, fóns a-MÓ-rís,\nmé sén-TÍ-ré vím dó-LÓ-rís\nfak, ut TÉ-kum LU-djé-am."
      },
      {
        "pt": "Faz com que meu coração arda\nno amor a Cristo Senhor\npara que possa consolá-lo.",
        "la": "Fac, ut ardeat cor meum\nin amando Christum Deum,\nut sibi complaceam.",
        "pr": "fak, ut AR-dé-at kór MÉ-um\nín‿a-MAN-dó KRÍS-tum DÉ-um,\nut SÍ-bí kóm-PLA-tché-am."
      },
      {
        "pt": "Mãe Santa, marca profundamente\nno meu coração\nas chagas do teu Filho crucificado.",
        "la": "Sancta Mater, istud agas,\nCrucifixi fige plagas\ncordi meo valide.",
        "pr": "SANK-ta MA-tér, ÍS-tud‿A-gas,\nkru-tchí-FÍK-sí FÍ-djé PLA-gas\nKÓR-dí MÉ-ó VA-lí-dé."
      },
      {
        "pt": "Por mim, teu Filho coberto de chagas\nquis sofrer seus tormentos,\nquero compartilhá-los.",
        "la": "Tui Nati vulnerati,\ntam dignati pro me pati,\npoenas mecum divide.",
        "pr": "TU-í NA-tí vul-né-RA-tí,\ntam dí-NHA-tí pró mé PA-tí,\nPÉ-nas MÉ-kum DÍ-ví-dé."
      },
      {
        "pt": "Faz com que eu chore\ne que carregue com Ele a sua cruz\nenquanto dure a minha existência.",
        "la": "Fac me vere tecum flere,\nCrucifixo condolere,\ndonec ego vixero.",
        "pr": "fak mé VÉ-ré TÉ-kum FLÉ-ré,\nkru-tchí-FÍK-só kón-dó-LÉ-ré,\nDÓ-nék‿É-gó VÍK-sé-ró."
      },
      {
        "pt": "Quero estar em pé\nao teu lado, junto à cruz\nchorando junto a ti.",
        "la": "Iuxta crucem tecum stare,\nte libenter sociare\nin planctu desidero.",
        "pr": "IUKS-ta KRU-tchém TÉ-kum STA-ré,\nté lí-BÉN-tér só-tchí-A-ré\nín PLANK-tu dé-ZÍ-dé-ró."
      },
      {
        "pt": "Virgem das virgens notável,\nnão sejas rigorosa comigo,\ndeixa-me chorar junto a ti.",
        "la": "Virgo virginum praeclara,\nmihi iam non sis amara,\nfac me tecum plangere.",
        "pr": "VÍR-djó VÍR-djí-num pré-KLA-ra,\nMÍ-kí iam nón sís‿a-MA-ra,\nfak mé TÉ-kum PLAN-djé-ré."
      },
      {
        "pt": "Faz com que eu compartilhe a morte de Cristo\nque participe da sua paixão\ne que rememore suas chagas.",
        "la": "Fac, ut portem Christi mortem,\npassionis eius sortem,\net plagas recolere.",
        "pr": "fak, ut PÓR-tém KRÍS-tí MÓR-tém,\npas-sí-Ó-nís É-ius SÓR-tém,\nét PLA-gas ré-KÓ-lé-ré."
      },
      {
        "pt": "Faz com que me firam suas feridas,\nque sofra o padecimento da cruz\npelo amor do teu Filho.",
        "la": "Fac me plagis vulnerari,\ncruce hac inebriari\nob amorem Filii.",
        "pr": "fak mé PLA-gís vul-né-RA-rí,\nKRU-tché‿ak‿í-né-brí-A-rí\nób‿a-MÓ-rém FÍ-lí-í."
      },
      {
        "pt": "Inflamado e elevado pelas chamas,\nseja defendido por ti, ó Virgem,\nno dia do Juízo Final.",
        "la": "Inflammatus et accensus,\nper te, Virgo, sim defensus\nin die iudicii.",
        "pr": "ín-flam-MA-tus ét‿at-TCHÉN-sus,\npér té, VÍR-djó, sím dé-FÉN-sus\nín DÍ-é iu-DÍ-tchí-í."
      },
      {
        "pt": "Faz com que eu seja custodiado pela cruz,\nfortalecido pela morte de Cristo\ne confortado pela graça.",
        "la": "Fac me cruce custodiri,\nmorte Christi praemuniri,\nconfoveri gratia.",
        "pr": "fak mé KRU-tché kus-tó-DÍ-rí,\nMÓR-té KRÍS-tí pré-mu-NÍ-rí,\nkón-fó-VÉ-rí GRA-tsí-a."
      },
      {
        "pt": "Quando o corpo morrer,\nfaz com que minha alma alcance\na glória do Paraíso. Amém.",
        "la": "Quando corpus morietur,\nfac, ut animae donetur\nparadisi gloria. Amen.",
        "pr": "KÜAN-dó KÓR-pus mó-rí-É-tur,\nfak, ut‿A-ní-mé dó-NÉ-tur\npa-ra-DÍ-zí GLÓ-rí-a. A-mén."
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
        "la": "Te Deum laudamus:\nte Dominum confitemur.\nTe aeternum Patrem\nomnis terra veneratur.",
        "pr": "té DÉ-um lau-DA-mus:\nté DÓ-mí-num kón-fí-TÉ-mur.\nté é-TÉR-num PA-trém\nÓM-nís TÉR-ra vé-né-RA-tur."
      },
      {
        "pt": "A vós cantam os anjos,\nos céus e seus poderes:\nSois Santo, Santo, Santo,\nSenhor, Deus do universo!",
        "la": "Tibi omnes angeli,\ntibi caeli et universae potestates:\ntibi cherubim et seraphim\nincessabili voce proclamant:\nSanctus, Sanctus, Sanctus\nDominus Deus Sabaoth.",
        "pr": "TÍ-bí ÓM-nés AN-djé-lí,\nTÍ-bí TCHÉ-lí‿ét‿u-ní-VÉR-sé pó-tés-TA-tés:\nTÍ-bí KÉ-ru-bím ét SÉ-ra-fím\nín-tchés-SA-bí-lí VÓ-tché pró-KLA-mant:\nSANK-tus, SANK-tus, SANK-tus\nDÓ-mí-nus DÉ-us SA-ba-ót."
      },
      {
        "pt": "Proclamam céus e terra\na vossa imensa glória.\nA vós celebra o coro\nglorioso dos Apóstolos,",
        "la": "Pleni sunt caeli et terra\nmaiestatis gloriae tuae.\nTe gloriosus\nApostolorum chorus,",
        "pr": "PLÉ-ní sunt TCHÉ-lí‿ét TÉR-ra\nma-iés-TA-tís GLÓ-rí-é TU-é.\nté gló-rí-Ó-zus\na-pós-tó-LÓ-rum KÓ-rus,"
      },
      {
        "pt": "vos louva dos Profetas\na nobre multidão\ne o luminoso exército\ndos vossos santos Mártires.",
        "la": "te prophetarum\nlaudabilis numerus,\nte martyrum candidatus\nlaudat exercitus.",
        "pr": "té pró-fé-TA-rum\nlau-DA-bí-lís NU-mé-rus,\nté MAR-tí-rum kan-dí-DA-tus\nLAU-dat ék-SÉR-tchí-tus."
      },
      {
        "pt": "A vós por toda a terra\nproclama a Santa Igreja,\nó Pai onipotente,\nde imensa majestade,",
        "la": "Te per orbem terrarum\nsancta confitetur Ecclesia,\nPatrem\nimmensae maiestatis;",
        "pr": "té pér ÓR-bém tér-RA-rum\nSANK-ta kón-fí-TÉ-tur é-KLÉ-zí-a,\nPA-trém\ním-MÉN-sé ma-iés-TA-tís;"
      },
      {
        "pt": "e adora juntamente\no vosso Filho único,\nDeus vivo e verdadeiro,\ne ao vosso Santo Espírito.",
        "la": "venerandum tuum verum\net unicum Filium;\nSanctum quoque\nParaclitum Spiritum.",
        "pr": "vé-né-RAN-dum TU-um VÉ-rum\nét‿U-ní-kum FÍ-lí-um;\nSANK-tum KÜÓ-küé\npa-RA-klí-tum SPÍ-rí-tum."
      },
      {
        "pt": "Ó Cristo, Rei da glória,\ndo Pai eterno Filho,\nnascestes duma Virgem,\na fim de nos salvar.",
        "la": "Tu rex gloriae,\nChriste.\nTu Patris\nsempiternus es Filius.\nTu, ad liberandum suscepturus hominem,\nnon horruisti Virginis uterum.",
        "pr": "tu réks GLÓ-rí-é,\nKRÍS-té.\ntu PA-trís\nsém-pí-TÉR-nus és FÍ-lí-us.\ntu, ad lí-bé-RAN-dum su-shép-TU-rus Ó-mí-ném,\nnón ór-ru-ÍS-tí VÍR-djí-nís U-té-rum."
      },
      {
        "pt": "Sofrendo vós a morte,\nda morte triunfastes,\nabrindo aos que têm fé\ndos céus o reino eterno.",
        "la": "Tu, devicto mortis aculeo,\naperuisti credentibus regna caelorum.",
        "pr": "tu, dé-VÍK-tó MÓR-tís a-KU-lé-ó,\na-pé-ru-ÍS-tí kré-DÉN-tí-bus RÉ-nha tché-LÓ-rum."
      },
      {
        "pt": "Sentastes à direita\nde Deus, do Pai na glória.\nNós cremos que de novo\nvireis como juiz.",
        "la": "Tu ad dexteram Dei sedes,\nin gloria Patris.\nIudex crederis\nesse venturus.",
        "pr": "tu ad DÉKS-té-ram DÉ-í SÉ-dés,\nín GLÓ-rí-a PA-trís.\nIU-déks KRÉ-dé-rís\nÉS-sé vén-TU-rus."
      },
      {
        "pt": "Portanto, vos pedimos:\nsalvai os vossos servos,\nque vós, Senhor, remistes\ncom sangue precioso.",
        "la": "Te ergo quaesumus, tuis famulis subveni,\nquos pretioso sanguine redemisti.",
        "pr": "té‿ÉR-gó KÜÉ-zu-mus, TU-ís FA-mu-lís SUB-vé-ní,\nküós pré-tsí-Ó-zó SAN-güí-né ré-dé-MÍS-tí."
      },
      {
        "pt": "Fazei-nos ser contados,\nSenhor, vos suplicamos,\nem meio a vossos santos\nna vossa eterna glória.",
        "la": "Aeterna fac cum sanctis tuis\nin gloria numerari.",
        "pr": "é-TÉR-na fak kum SANK-tís TU-ís\nín GLÓ-rí-a nu-mé-RA-rí."
      },
      {
        "pt": "Salvai o vosso povo.\nSenhor, abençoai-o.\nRegei-nos e guardai-nos\naté a vida eterna.",
        "la": "Salvum fac populum tuum, Domine,\net benedic hereditati tuae.\nEt rege eos,\net extolle illos usque in aeternum.",
        "pr": "SAL-vum fak PÓ-pu-lum TU-um, DÓ-mí-né,\nét BÉ-né-dík é-ré-dí-TA-tí TU-é.\nét RÉ-djé‿É-ós,\nét‿éks-TÓL-lé ÍL-lós US-küé‿ín‿é-TÉR-num."
      },
      {
        "pt": "Senhor, em cada dia,\nfiéis, vos bendizemos,\nlouvamos vosso nome\nagora e pelos séculos.",
        "la": "Per singulos dies\nbenedicimus te;\net laudamus nomen tuum in saeculum,\net in saeculum saeculi.",
        "pr": "pér SÍN-gu-lós DÍ-és\nbé-né-DÍ-tchí-mus té;\nét lau-DA-mus NÓ-mén TU-um ín SÉ-ku-lum,\nét‿ín SÉ-ku-lum SÉ-ku-lí."
      },
      {
        "pt": "Dignai-vos, neste dia,\nguardar-nos do pecado.\nSenhor, tende piedade\nde nós, que a vós clamamos.",
        "la": "Dignare, Domine, die isto\nsine peccato nos custodire.\nMiserere nostri, Domine,\nmiserere nostri.",
        "pr": "dí-NHA-ré, DÓ-mí-né, DÍ-é ÍS-tó\nSÍ-né pék-KA-tó nós kus-tó-DÍ-ré.\nmí-zé-RÉ-ré NÓS-trí, DÓ-mí-né,\nmí-zé-RÉ-ré NÓS-trí."
      },
      {
        "pt": "Que desça sobre nós,\nSenhor, a vossa graça,\nporque em vós pusemos\na nossa confiança.",
        "la": "Fiat misericordia tua, Domine, super nos,\nquemadmodum speravimus in te.",
        "pr": "FÍ-at mí-zé-rí-KÓR-dí-a TU-a, DÓ-mí-né, SU-pér nós,\nküé-MAD-mó-dum spé-RA-ví-mus ín té."
      },
      {
        "pt": "Fazei que eu, para sempre,\nnão seja envergonhado:\nEm vós, Senhor, confio,\nsois vós minha esperança!",
        "la": "In te, Domine, speravi:\nnon confundar in aeternum.",
        "pr": "ín té, DÓ-mí-né, spé-RA-ví:\nnón kón-FUN-dar ín‿é-TÉR-num."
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
        "la": "Veni, Creator Spiritus,\nmentes tuorum visita,\nimple superna gratia,\nquae tu creasti pectora.",
        "pr": "VÉ-ní, kré-A-tór SPÍ-rí-tus,\nMÉN-tés tu-Ó-rum VÍ-zí-ta,\nÍM-plé su-PÉR-na GRA-tsí-a,\nküé tu kré-AS-tí PÉK-tó-ra."
      },
      {
        "pt": "Vós sois chamado o Intercessor,\ndo Deus excelso o dom sem par,\na fonte viva, o fogo, o amor,\na unção divina e salutar.",
        "la": "Qui diceris Paraclitus,\ndonum Dei altissimi,\nfons vivus, ignis, caritas,\net spiritalis unctio.",
        "pr": "küí DÍ-tché-rís pa-RA-klí-tus,\nDÓ-num DÉ-í al-TÍS-sí-mí,\nfóns VÍ-vus, Í-nhís, KA-rí-tas,\nét spí-rí-TA-lís UNK-tsí-ó."
      },
      {
        "pt": "Sois doador dos sete dons\ne sois poder na mão do Pai,\npor Ele prometido a nós,\npor nós seus feitos proclamai.",
        "la": "Tu septiformis munere,\ndextrae Dei tu digitus,\ntu rite promissum Patris,\nsermone ditans guttura.",
        "pr": "tu sép-tí-FÓR-mís MU-né-ré,\nDÉKS-tré DÉ-í tu DÍ-djí-tus,\ntu RÍ-té pró-MÍS-sum PA-trís,\nsér-MÓ-né DÍ-tans GUT-tu-ra."
      },
      {
        "pt": "A nossa mente iluminai,\nos corações enchei de amor,\nnossa fraqueza encorajai,\nqual força eterna e protetor.",
        "la": "Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.",
        "pr": "at-TCHÉN-dé LU-mén SÉN-sí-bus,\nín-FUN-dé‿a-MÓ-rém KÓR-dí-bus,\nín-FÍR-ma NÓS-trí KÓR-pó-rís\nvír-TU-té FÍR-mans PÉR-pé-tí."
      },
      {
        "pt": "Nosso inimigo repeli,\ne concedei-nos vossa paz;\nse pela graça nos guiais,\no mal deixamos para trás.",
        "la": "Hostem repellas longius,\npacemque dones protinus;\nductore sic te praevio\nvitemus omne noxium.",
        "pr": "ÓS-tém ré-PÉL-las LÓN-djí-us,\npa-TCHÉM-küé DÓ-nés PRÓ-tí-nus;\nduk-TÓ-ré sík té PRÉ-ví-ó\nví-TÉ-mus ÓM-né NÓK-sí-um."
      },
      {
        "pt": "Ao Pai e ao Filho Salvador\npor vós possamos conhecer;\nque procedeis do seu amor\nfazei-nos sempre firmes crer.",
        "la": "Per te sciamus da Patrem,\nnoscamus atque Filium,\nte utriusque Spiritum\ncredamus omni tempore.",
        "pr": "pér té shí-A-mus da PA-trém,\nnós-KA-mus AT-küé FÍ-lí-um,\nté u-trí-US-küé SPÍ-rí-tum\nkré-DA-mus ÓM-ní TÉM-pó-ré."
      },
      {
        "pt": "Glorifiquemos a Deus Pai,\ne ao Filho que ressuscitou,\ne ao Santo Espírito de Deus,\npor infinitos séculos.\nAmém.",
        "la": "Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula.\nAmen.",
        "pr": "DÉ-ó PA-trí sít GLÓ-rí-a,\nét FÍ-lí-ó, küí‿a MÓR-tu-ís\nsur-RÉK-sít, ak pa-RA-klí-tó,\nín sé-ku-LÓ-rum SÉ-ku-la.\nA-mén."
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
        "pr": "ré-DJÍ-na TCHÉ-lí, lé-TA-ré, al-lé-LU-ia.",
        "vr": "V"
      },
      {
        "pt": "Porque Aquele que merecestes trazer em vosso seio, aleluia,",
        "la": "Quia quem meruisti portare, alleluia,",
        "pr": "KÜÍ-a küém mé-ru-ÍS-tí pór-TA-ré, al-lé-LU-ia,",
        "vr": "R"
      },
      {
        "pt": "ressuscitou como disse, aleluia.",
        "la": "Resurrexit, sicut dixit, alleluia.",
        "pr": "ré-sur-RÉK-sít, SÍ-cut DÍK-sít, al-lé-LU-ia.",
        "vr": "V"
      },
      {
        "pt": "Rogai por nós a Deus, aleluia.",
        "la": "Ora pro nobis Deum, alleluia.",
        "pr": "Ó-ra pró NÓ-bís DÉ-um, al-lé-LU-ia.",
        "vr": "R"
      },
      {
        "pt": "Exultai e alegrai-Vos, ó Virgem Maria, aleluia.",
        "la": "Gaude et laetare, Virgo Maria, alleluia.",
        "pr": "GAU-dé‿ét lé-TA-ré, VÍR-djó ma-RÍ-a, al-lé-LU-ia.",
        "vr": "V"
      },
      {
        "pt": "Pois o Senhor ressuscitou verdadeiramente, aleluia.",
        "la": "Quia surrexit Dominus vere, alleluia.",
        "pr": "KÜÍ-a sur-RÉK-sít DÓ-mí-nus VÉ-ré, al-lé-LU-ia.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ó-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que Vos dignastes alegrar o mundo com a Ressurreição do Vosso Filho, Nosso Senhor Jesus Cristo,",
        "la": "Deus, qui per resurrectionem Filii tui Domini nostri Iesu Christi mundum laetificare dignatus es:",
        "pr": "DÉ-us, küí pér ré-sur-rék-tsí-Ó-ném FÍ-lí-í TU-í DÓ-mí-ní NÓS-trí IÉ-zu KRÍS-tí MUN-dum lé-tí-fí-KA-ré dí-NHA-tus és:"
      },
      {
        "pt": "concedei-nos, Vos suplicamos, a graça de alcançarmos pela proteção da Virgem Maria, Sua Mãe, as alegrias da vida eterna.",
        "la": "praesta, quaesumus, ut, per eius Genitricem Virginem Mariam, perpetuae capiamus gaudia vitae.",
        "pr": "PRÉS-ta, KÜÉ-zu-mus, ut, pér É-ius djé-ní-TRÍ-tchém VÍR-djí-ném ma-RÍ-am, pér-PÉ-tu-é ka-pí-A-mus GAU-dí-a VÍ-té."
      },
      {
        "pt": "Pelo mesmo Cristo Nosso Senhor. Amém.",
        "la": "Per eundem Christum Dominum nostrum. Amen.",
        "pr": "pér é-UN-dém KRÍS-tum DÓ-mí-num NÓS-trum. A-mén."
      },
      {
        "pt": "Glória ao Pai, ao Filho e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-rí-a PA-trí, ét FÍ-lí-ó, ét spí-RÍ-tu-í SANK-tó.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SÍ-cut‿É-rat‿ín prín-TCHÍ-pí-ó, ét nunk, ét SÉM-pér, ét‿ín SÉ-ku-la sé-ku-LÓ-rum. A-mén.",
        "vr": "R"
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
        "pr": "PAN-djé, LÍN-güa, gló-rí-Ó-zí\nKÓR-pó-rís mís-TÉ-rí-um,\nsan-güí-NÍS-küé pré-tsí-Ó-zí,\nküém‿ín MUN-dí PRÉ-tsí-um\nFRUK-tus VÉN-trís djé-né-RÓ-zí\nréks éf-FU-dít DJÉN-tsí-um."
      },
      {
        "pt": "Dado a nós, nascido para nós,\nde uma Virgem Imaculada,\npassou sua vida neste mundo\nsemeando a Palavra (Boa Nova)\ne selou o tempo deste exílio\ncom entrega admirável.",
        "la": "Nobis datus, nobis natus\nex intacta Virgine,\net in mundo conversatus,\nsparso verbi semine,\nsui moras incolatus\nmiro clausit ordine.",
        "pr": "NÓ-bís DA-tus, NÓ-bís NA-tus\néks‿ín-TAK-ta VÍR-djí-né,\nét‿ín MUN-dó kón-vér-SA-tus,\nSPAR-só VÉR-bí SÉ-mí-né,\nSU-í MÓ-ras ín-kó-LA-tus\nMÍ-ró KLAU-zít ÓR-dí-né."
      },
      {
        "pt": "Na noite da Última Ceia,\nreunido aos seus escolhidos,\ncumprindo toda a Lei,\nconforme o que foi prescrito,\ndeu-se, por suas próprias mãos,\ncomo alimento para todos eles.",
        "la": "In supremae nocte cenae\nrecumbens cum fratribus,\nobservata lege plene\ncibis in legalibus,\ncibum turbae duodenae\nse dat suis manibus.",
        "pr": "ín su-PRÉ-mé NÓK-té TCHÉ-né\nré-KUM-béns kum FRA-trí-bus,\nób-sér-VA-ta LÉ-djé PLÉ-né\nTCHÍ-bís ín lé-GA-lí-bus,\nTCHÍ-bum TUR-bé du-ó-DÉ-né\nsé dat SU-ís MA-ní-bus."
      },
      {
        "pt": "O Verbo é feito Carne no pão verdadeiro,\nconvertido pela Palavra,\ne o vinho puro se faz Sangue de Cristo.\nE se falha a razão (para reconhecer este mistério)\nbasta apenas a fé\npara confirmar (este mistério) num coração sincero.",
        "la": "Verbum caro panem verum\nverbo carnem efficit,\nfitque sanguis Christi merum,\net, si sensus deficit,\nad firmandum cor sincerum\nsola fides sufficit.",
        "pr": "VÉR-bum KA-ró PA-ném VÉ-rum\nVÉR-bó KAR-ném ÉF-fí-tchít,\nFÍT-küé SAN-güís KRÍS-tí MÉ-rum,\nét, sí SÉN-sus DÉ-fí-tchít,\nad fír-MAN-dum kór sín-TCHÉ-rum\nSÓ-la FÍ-dés SUF-fí-tchít."
      },
      {
        "secao": "Tantum Ergo",
        "secaoLatim": "Tantum ergo Sacramentum"
      },
      {
        "pt": "Tão sublime Sacramento\nveneramos prostrados:\ne que a antiga lei\nceda lugar ao novo rito;\na fé venha suprir\na fraqueza dos sentidos.",
        "la": "Tantum ergo Sacramentum\nveneremur cernui,\net antiquum documentum\nnovo cedat ritui;\npraestet fides supplementum\nsensuum defectui.",
        "pr": "TAN-tum‿ÉR-gó sa-kra-MÉN-tum\nvé-né-RÉ-mur TCHÉR-nu-í,\nét‿an-TÍ-küum dó-ku-MÉN-tum\nNÓ-vó TCHÉ-dat RÍ-tu-í;\nPRÉS-tét FÍ-dés sup-plé-MÉN-tum\nSÉN-su-um dé-FÉK-tu-í."
      },
      {
        "pt": "Ao Pai e ao Filho\nlouvor e glória,\nsaudação, honra, virtude\nassim como a bênção.\nAo que de ambos procede (Espírito Santo)\nsejam dados os mesmos louvores.\nAmém.",
        "la": "Genitori Genitoque\nlaus et iubilatio,\nsalus, honor, virtus quoque\nsit et benedictio;\nprocedenti ab utroque\ncompar sit laudatio.\nAmen.",
        "pr": "djé-ní-TÓ-rí djé-ní-TÓ-küé\nLAUS ét iu-bí-LA-tsí-ó,\nSA-lus, Ó-nór, VÍR-tus KÜÓ-küé\nsít ét bé-né-DÍK-tsí-ó;\npró-tché-DÉN-tí‿ab‿u-TRÓ-küé\nKÓM-par sít lau-DA-tsí-ó.\nA-mén."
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
        "la": "Deus, Pater noster, offero tibi totum hunc diem:",
        "pr": "DÉ-us, PA-tér NÓS-tér, ÓF-fé-ró TÍ-bí TÓ-tum unk DÍ-ém:"
      },
      {
        "pt": "minhas orações e obras, meus pensamentos e palavras, minhas alegrias e sofrimentos;",
        "la": "orationes et opera mea, cogitationes et verba mea, gaudia et dolores meos;",
        "pr": "ó-ra-tsí-Ó-nés ét‿Ó-pé-ra MÉ-a, kó-djí-ta-tsí-Ó-nés ét VÉR-ba MÉ-a, GAU-dí-a‿ét dó-LÓ-rés MÉ-ós;"
      },
      {
        "pt": "todo o meu coração, com seus afetos e afeições;",
        "la": "totum cor meum cum suis affectibus et amoribus;",
        "pr": "TÓ-tum kór MÉ-um kum SU-ís af-FÉK-tí-bus ét‿a-MÓ-rí-bus;"
      },
      {
        "pt": "toda a minha alma e meu entendimento;",
        "la": "totam animam meam et intellectum meum;",
        "pr": "TÓ-tam A-ní-mam MÉ-am ét‿ín-tél-LÉK-tum MÉ-um;"
      },
      {
        "pt": "todas as minhas penitências, sacrifícios e todo o meu amor.",
        "la": "omnes paenitentias, sacrificia et omnem amorem meum.",
        "pr": "ÓM-nés pé-ní-TÉN-tsí-as, sa-krí-FÍ-tchí-a‿ét ÓM-ném a-MÓ-rém MÉ-um."
      },
      {
        "pt": "Ofereço-Vos tudo isso por meio das mãos maternais de Maria, minha querida Mãe,",
        "la": "Haec omnia tibi offero per maternas manus Mariae, carissimae Matris meae,",
        "pr": "ék‿ÓM-ní-a TÍ-bí ÓF-fé-ró pér ma-TÉR-nas MA-nus ma-RÍ-é, ka-RÍS-sí-mé MA-trís MÉ-é,"
      },
      {
        "pt": "pois sou inteiramente dela e pertenço a Jesus por suas mãos.",
        "la": "quia totus eius sum et per manus eius ad Iesum pertineo.",
        "pr": "KÜÍ-a TÓ-tus É-ius sum ét pér MA-nus É-ius ad IÉ-zum pér-TÍ-né-ó."
      },
      {
        "pt": "Recebei este oferecimento em reparação de nossas ofensas",
        "la": "Suscipe hanc oblationem in reparationem offensionum nostrarum",
        "pr": "SU-shí-pé‿ank ó-bla-tsí-Ó-ném ín ré-pa-ra-tsí-Ó-ném óf-fén-sí-Ó-num nós-TRA-rum"
      },
      {
        "pt": "e em união com o Coração de Vosso Filho, meu Amado Jesus Cristo,",
        "la": "et in unione cum Corde Filii tui, dilecti mei Iesu Christi,",
        "pr": "ét‿ín u-ní-Ó-né kum KÓR-dé FÍ-lí-í TU-í, dí-LÉK-tí MÉ-í IÉ-zu KRÍS-tí,"
      },
      {
        "pt": "que continua a oferecer-Se a Vós na Eucaristia pela salvação do mundo.",
        "la": "qui in Eucharistia pro mundi salute tibi se offerre non desinit.",
        "pr": "küí‿ín é-u-ka-RÍS-tí-a pró MUN-dí sa-LU-té TÍ-bí sé óf-FÉR-ré nón DÉ-zí-nít."
      },
      {
        "pt": "Confio à Santíssima Virgem a disposição dos frutos espirituais das minhas boas obras,",
        "la": "Beatissimae Virgini committo dispositionem fructuum spiritualium bonorum operum meorum,",
        "pr": "bé-a-TÍS-sí-mé VÍR-djí-ní kóm-MÍT-tó dís-pó-zí-tsí-Ó-ném FRUK-tu-um spí-rí-tu-A-lí-um bó-NÓ-rum Ó-pé-rum mé-Ó-rum,"
      },
      {
        "pt": "para que sejam aplicados segundo a Vossa santa vontade e para a Vossa maior glória.",
        "la": "ut secundum sanctam voluntatem tuam et ad maiorem gloriam tuam applicentur.",
        "pr": "ut sé-KUN-dum SANK-tam vó-lun-TA-tém TU-am ét‿ad ma-IÓ-rém GLÓ-rí-am TU-am ap-plí-TCHÉN-tur."
      },
      {
        "pt": "Espírito Santo, meu íntimo Amigo, que guiastes Jesus em sua missão terrena,",
        "la": "Spiritus Sancte, intime Amice mi, qui Iesum in terrena eius missione duxisti,",
        "pr": "SPÍ-rí-tus SANK-té, ÍN-tí-mé a-MÍ-tché mí, küí IÉ-zum ín tér-RÉ-na É-ius mís-sí-Ó-né duk-SÍS-tí,"
      },
      {
        "pt": "sede meu guia, minha luz e meu amparo neste dia.",
        "la": "esto dux meus, lux mea et praesidium meum hodie.",
        "pr": "ÉS-tó duks MÉ-us, luks MÉ-a‿ét pré-ZÍ-dí-um MÉ-um Ó-dí-é."
      },
      {
        "pt": "Ensinai-me a escutar Vossa voz, a corresponder às Vossas inspirações",
        "la": "Doce me vocem tuam audire, inspirationibus tuis respondere",
        "pr": "DÓ-tché mé VÓ-tchém TU-am au-DÍ-ré, íns-pí-ra-tsí-Ó-ní-bus TU-ís rés-pón-DÉ-ré"
      },
      {
        "pt": "e a ser testemunha do amor do Pai, seguindo os passos de Jesus.",
        "la": "et amoris Patris testem esse, vestigia Iesu sequendo.",
        "pr": "ét‿a-MÓ-rís PA-trís TÉS-tém ÉS-sé, vés-TÍ-djí-a IÉ-zu sé-KÜÉN-dó."
      },
      {
        "pt": "Com Maria, Mãe de Jesus, Mãe da Igreja e minha preciosa Mãe,",
        "la": "Cum Maria, Matre Iesu, Matre Ecclesiae et pretiosa Matre mea,",
        "pr": "kum ma-RÍ-a, MA-tré IÉ-zu, MA-tré é-KLÉ-zí-é‿ét pré-tsí-Ó-za MA-tré MÉ-a,"
      },
      {
        "pt": "uni-me à missão de Vosso Filho e rezo especialmente pelas intenções que o Santo Padre confia à Igreja neste mês:",
        "la": "coniunge me missioni Filii tui, et praesertim oro pro intentionibus quas Summus Pontifex hoc mense Ecclesiae committit:",
        "pr": "kón-IUN-djé mé mís-sí-Ó-ní FÍ-lí-í TU-í, ét pré-ZÉR-tím Ó-ró pró ín-tén-tsí-Ó-ní-bus küas SUM-mus pón-TÍ-féks ók MÉN-sé é-KLÉ-zí-é kóm-MÍT-tít:"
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
        "la": "O pie Iesu, dimitte nobis debita nostra, libera nos ab igne inferni, perduc in caelum omnes animas, praesertim illas, quae maxime indigent misericordiae tuae.",
        "pr": "ó PÍ-é IÉ-zu, dí-MÍT-té NÓ-bís DÉ-bí-ta NÓS-tra, LÍ-bé-ra nós ab Í-nhé ín-FÉR-ní, PÉR-duk ín TCHÉ-lum ÓM-nés A-ní-mas, pré-ZÉR-tím ÍL-las, küé MAK-sí-mé ín-DÍ-djént mí-zé-rí-KÓR-dí-é TU-é."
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
        "la": "Sanctus Deus, Sanctus Fortis, Sanctus Immortalis, miserere nobis et totius mundi.",
        "pr": "SANK-tus DÉ-us, SANK-tus FÓR-tís, SANK-tus ím-mór-TA-lís, mí-zé-RÉ-ré NÓ-bís ét tó-TÍ-us MUN-dí."
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "pt": "Ó Sangue e Água que jorrastes do Coração de Jesus como fonte de misericórdia para nós, eu confio em Vós!",
        "la": "O Sanguis et Aqua, qui ex Corde Iesu ut fons misericordiae pro nobis scaturisti, confido in te!",
        "pr": "ó SAN-güís ét‿A-küa, küí éks KÓR-dé IÉ-zu ut fóns mí-zé-rí-KÓR-dí-é pró NÓ-bís ska-tu-RÍS-tí, kón-FÍ-dó‿ín té!"
      }
    ],
    "dezena": [
      {
        "pt": "Eterno Pai, eu Vos ofereço o Corpo e Sangue, Alma e Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.",
        "la": "Pater aeterne, offero tibi Corpus et Sanguinem, Animam et Divinitatem dilectissimi Filii tui, Domini nostri Iesu Christi, in propitiationem pro peccatis nostris et totius mundi.",
        "pr": "PA-tér é-TÉR-né, ÓF-fé-ró TÍ-bí KÓR-pus ét SAN-güí-ném, A-ní-mam ét dí-ví-ní-TA-tém dí-lék-TÍS-sí-mí FÍ-lí-í TU-í, DÓ-mí-ní NÓS-trí IÉ-zu KRÍS-tí, ín pró-pí-tsí-a-tsí-Ó-ném pró pék-KA-tís NÓS-trís ét tó-TÍ-us MUN-dí."
      },
      {
        "pt": "Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.",
        "la": "Pro dolorosa eius passione, miserere nobis et totius mundi.",
        "pr": "pró dó-ló-RÓ-za É-ius pas-sí-Ó-né, mí-zé-RÉ-ré NÓ-bís ét tó-TÍ-us MUN-dí."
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
        "pr": "ó IÉ-zu kru-tchí-FÍK-sé! ad PÉ-dés TU-ós pró-vó-LU-tí, óf-FÉ-rí-mus TÍ-bí LA-krí-mas ÍL-lí-us küé, tam kóm-pa-tsí-ÉN-tí a-MÓ-ré, té‿ín VÍ-a dó-ló-RÓ-za kal-VA-rí-é kó-mí-TA-ta‿ést."
      },
      {
        "pt": "Fazei, ó bom Mestre, que nós saibamos aproveitar as lições que elas nos dão,",
        "la": "Fac, o bone Magister, ut lectiones quas ipsae nobis praebent in fructum convertere sciamus,",
        "pr": "fak, ó BÓ-né ma-DJÍS-tér, ut lék-tsí-Ó-nés küas ÍP-sé NÓ-bís PRÉ-bént ín FRUK-tum kón-VÉR-té-ré shí-A-mus,"
      },
      {
        "pt": "para que, na terra, realizando a vossa santíssima vontade, possamos um dia, no céu, vos louvar por toda a eternidade. Amém.",
        "la": "ut, in terra sanctissimam voluntatem tuam implentes, te in caelo per omnem aeternitatem laudare aliquando possimus. Amen.",
        "pr": "ut, ín TÉR-ra sank-TÍS-sí-mam vó-lun-TA-tém TU-am ím-PLÉN-tés, té‿ín TCHÉ-ló pér ÓM-ném é-tér-ní-TA-tém lau-DA-ré‿a-lí-KÜAN-dó pós-SÍ-mus. A-mén."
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
        "pr": "ó IÉ-zu, RÉS-pí-tché LA-krí-mas ÍL-lí-us küé té MAK-sí-mé‿ín TÉR-ra DÍ-lék-sít, ét MAK-sí-mé‿ín TCHÉ-ló DÍ-lí-djít."
      },
      {
        "rotulo": "Nas contas pequenas"
      },
      {
        "pt": "Ó Jesus, atendei às nossas súplicas, pelas lágrimas de vossa Mãe Santíssima.",
        "la": "O Iesu, exaudi preces nostras per lacrimas sanctissimae Matris tuae.",
        "pr": "ó IÉ-zu, ék-SAU-dí PRÉ-tchés NÓS-tras pér LA-krí-mas sank-TÍS-sí-mé MA-trís TU-é."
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
        "pr": "ó IÉ-zu, RÉS-pí-tché LA-krí-mas ÍL-lí-us küé té MAK-sí-mé‿ín TÉR-ra DÍ-lék-sít, ét MAK-sí-mé‿ín TCHÉ-ló DÍ-lí-djít."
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
        "la": "O Maria, Mater amoris, dolorum et misericordiae, te supplices rogamus: preces tuas nostris adiunge,",
        "pr": "ó ma-RÍ-a, MA-tér a-MÓ-rís, dó-LÓ-rum ét mí-zé-rí-KÓR-dí-é, té SUP-plí-tchés ró-GA-mus: PRÉ-tchés TU-as NÓS-trís ad-IUN-djé,"
      },
      {
        "pt": "a fim de que Jesus, vosso divino Filho, a quem nos dirigimos em nome de vossas lágrimas maternas, atenda as nossas preces",
        "la": "ut Iesus, divinus Filius tuus, ad quem in nomine maternarum lacrimarum tuarum confugimus, preces nostras exaudiat,",
        "pr": "ut IÉ-zus, dí-VÍ-nus FÍ-lí-us TU-us, ad küém‿ín NÓ-mí-né ma-tér-NA-rum la-krí-MA-rum tu-A-rum kón-FU-djí-mus, PRÉ-tchés NÓS-tras ék-SAU-dí-at,"
      },
      {
        "pt": "e se digne conceder-nos, com as graças que lhe pedimos, a coroa da vida eterna. Amém.",
        "la": "et cum gratiis quas ab eo petimus, coronam vitae aeternae nobis largiri dignetur. Amen.",
        "pr": "ét kum GRA-tsí-ís küas ab‿É-ó PÉ-tí-mus, kó-RÓ-nam VÍ-té é-TÉR-né NÓ-bís lar-DJÍ-rí dí-NHÉ-tur. A-mén."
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
        "pr": "ma-NHÍ-fí-kat\nA-ní-ma MÉ-a DÓ-mí-num,\nét‿ék-sul-TA-vít SPÍ-rí-tus MÉ-us\nín DÉ-ó sal-va-TÓ-ré MÉ-ó,"
      },
      {
        "pt": "pois ele viu a pequenez de sua serva,\ndesde agora as gerações hão de chamar-me de bendita.",
        "la": "quia respexit humilitatem ancillae suae.\nEcce enim ex hoc beatam me dicent omnes generationes,",
        "pr": "KÜÍ-a rés-PÉK-sít u-mí-lí-TA-tém an-TCHÍL-lé SU-é.\nÉT-tché‿É-ním éks‿ók bé-A-tam mé DÍ-tchént ÓM-nés djé-né-ra-tsí-Ó-nés,"
      },
      {
        "pt": "O Poderoso fez em mim maravilhas\ne Santo é o seu nome!",
        "la": "quia fecit mihi magna, qui potens est,\net sanctum nomen eius,",
        "pr": "KÜÍ-a FÉ-tchít MÍ-kí MA-nha, küí PÓ-téns ést,\nét SANK-tum NÓ-mén É-ius,"
      },
      {
        "pt": "Seu amor, de geração em geração,\nchega a todos que o respeitam;",
        "la": "et misericordia eius in progenies et progenies\ntimentibus eum.",
        "pr": "ét mí-zé-rí-KÓR-dí-a‿É-ius ín pró-DJÉ-ní-és ét pró-DJÉ-ní-és\ntí-MÉN-tí-bus É-um."
      },
      {
        "pt": "Demonstrou o poder de seu braço,\ndispersou os orgulhosos.",
        "la": "Fecit potentiam in brachio suo,\ndispersit superbos mente cordis sui;",
        "pr": "FÉ-tchít pó-TÉN-tsí-am ín BRA-kí-ó SU-ó,\ndís-PÉR-sít su-PÉR-bós MÉN-té KÓR-dís SU-í;"
      },
      {
        "pt": "Derrubou os poderosos de seus tronos\ne os humildes exaltou.",
        "la": "deposuit potentes de sede\net exaltavit humiles;",
        "pr": "dé-PÓ-zu-ít pó-TÉN-tés dé SÉ-dé\nét‿ék-sal-TA-vít U-mí-lés;"
      },
      {
        "pt": "De bens saciou os famintos,\ne despediu, sem nada, os ricos.",
        "la": "esurientes implevit bonis\net divites dimisit inanes.",
        "pr": "é-zu-rí-ÉN-tés ím-PLÉ-vít BÓ-nís\nét DÍ-ví-tés dí-MÍ-zít í-NA-nés."
      },
      {
        "pt": "Acolheu Israel, seu servidor,\nfiel ao seu amor,",
        "la": "Suscepit Israel puerum suum,\nrecordatus misericordiae,",
        "pr": "su-SHÉ-pít ÍZ-ra-él PU-é-rum SU-um,\nré-kór-DA-tus mí-zé-rí-KÓR-dí-é,"
      },
      {
        "pt": "como havia prometido aos nossos pais,\nem favor de Abraão e de seus filhos para sempre.",
        "la": "sicut locutus est ad patres nostros,\nAbraham et semini eius in saecula.",
        "pr": "SÍ-cut ló-KU-tus‿ést ad PA-trés NÓS-trós,\nA-bra-am ét SÉ-mí-ní‿É-ius ín SÉ-ku-la."
      },
      {
        "pt": "Glória ao Pai e ao Filho e ao Espírito Santo.\nComo era no princípio, agora e sempre. Amém.",
        "la": "Gloria Patri et Filio\net Spiritui Sancto.\nSicut erat in principio, et nunc et semper,\net in saecula saeculorum. Amen.",
        "pr": "GLÓ-rí-a PA-trí‿ét FÍ-lí-ó\nét spí-RÍ-tu-í SANK-tó.\nSÍ-cut‿É-rat‿ín prín-TCHÍ-pí-ó, ét nunk‿ét SÉM-pér,\nét‿ín SÉ-ku-la sé-ku-LÓ-rum. A-mén."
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
        "pr": "VÉ-ní, SANK-té SPÍ-rí-tus,\nRÉ-plé tu-Ó-rum KÓR-da fí-DÉ-lí-um,\nét TU-í a-MÓ-rís ín‿É-ís Í-nhém at-TCHÉN-dé."
      },
      {
        "pt": "Enviai o Vosso Espírito e tudo será criado.",
        "la": "Emitte Spiritum tuum et creabuntur.",
        "pr": "é-MÍT-té SPÍ-rí-tum TU-um ét kré-a-BUN-tur.",
        "vr": "V"
      },
      {
        "pt": "E renovareis a face da terra.",
        "la": "Et renovabis faciem terrae.",
        "pr": "ét ré-nó-VA-bís FA-tchí-ém TÉR-ré.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ó-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo,",
        "la": "Deus, qui corda fidelium Sancti Spiritus illustratione docuisti,",
        "pr": "DÉ-us, küí KÓR-da fí-DÉ-lí-um SANK-tí SPÍ-rí-tus íl-lus-tra-tsí-Ó-né dó-KÜÍS-tí,"
      },
      {
        "pt": "fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos da sua consolação.",
        "la": "da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere.",
        "pr": "da NÓ-bís ín‿é-Ó-dém SPÍ-rí-tu RÉK-ta SA-pé-ré, ét dé‿É-ius SÉM-pér kón-só-la-tsí-Ó-né gau-DÉ-ré."
      },
      {
        "pt": "Por Cristo Senhor Nosso. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "pér KRÍS-tum DÓ-mí-num NÓS-trum. A-mén."
      },
      {
        "secao": "Vinde, Espírito Criador",
        "secaoLatim": "Veni, Creator Spiritus"
      },
      {
        "pt": "Vinde, Espírito Criador,\nvisitai as almas dos Vossos,\nenchei de graça celestial\nos corações que criastes.",
        "la": "Veni, Creator Spiritus,\nmentes tuorum visita,\nimple superna gratia,\nquae tu creasti pectora.",
        "pr": "VÉ-ní, kré-A-tór SPÍ-rí-tus,\nMÉN-tés tu-Ó-rum VÍ-zí-ta,\nÍM-plé su-PÉR-na GRA-tsí-a,\nküé tu kré-AS-tí PÉK-tó-ra."
      },
      {
        "pt": "Sois o Divino Consolador,\no dom do Deus Altíssimo,\nfonte viva, o fogo, a caridade,\na unção dos espirituais.",
        "la": "Qui diceris Paraclitus,\ndonum Dei altissimi,\nfons vivus, ignis, caritas,\net spiritalis unctio.",
        "pr": "küí DÍ-tché-rís pa-RA-klí-tus,\nDÓ-num DÉ-í al-TÍS-sí-mí,\nfóns VÍ-vus, Í-nhís, KA-rí-tas,\nét spí-rí-TA-lís UNK-tsí-ó."
      },
      {
        "pt": "Com os Vossos sete dons,\nsois o dedo da direita de Deus,\nsolene promessa do Pai,\ninspirando nossas palavras.",
        "la": "Tu septiformis munere,\ndextrae Dei tu digitus,\ntu rite promissum Patris,\nsermone ditans guttura.",
        "pr": "tu sép-tí-FÓR-mís MU-né-ré,\nDÉKS-tré DÉ-í tu DÍ-djí-tus,\ntu RÍ-té pró-MÍS-sum PA-trís,\nsér-MÓ-né DÍ-tans GUT-tu-ra."
      },
      {
        "pt": "Acendei a luz nos sentidos;\ninsuflai o amor nos corações,\namparai na constante virtude\na nossa carne enfraquecida.",
        "la": "Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.",
        "pr": "at-TCHÉN-dé LU-mén SÉN-sí-bus,\nín-FUN-dé‿a-MÓ-rém KÓR-dí-bus,\nín-FÍR-ma NÓS-trí KÓR-pó-rís\nvír-TU-té FÍR-mans PÉR-pé-tí."
      },
      {
        "pt": "Afastai para longe o inimigo,\ntrazei-nos prontamente a paz;\nassim guiados por Vós\nevitaremos todo o mal.",
        "la": "Hostem repellas longius,\npacemque dones protinus;\nductore sic te praevio\nvitemus omne noxium.",
        "pr": "ÓS-tém ré-PÉL-las LÓN-djí-us,\npa-TCHÉM-küé DÓ-nés PRÓ-tí-nus;\nduk-TÓ-ré sík té PRÉ-ví-ó\nví-TÉ-mus ÓM-né NÓK-sí-um."
      },
      {
        "pt": "Por Vós explicar-se-á o Pai,\ne conheceremos o Filho;\ndai-nos crer sempre em Vós,\nEspírito do Pai e do Filho.",
        "la": "Per te sciamus da Patrem,\nnoscamus atque Filium,\nteque utriusque Spiritum\ncredamus omni tempore.",
        "pr": "pér té shí-A-mus da PA-trém,\nnós-KA-mus AT-küé FÍ-lí-um,\nTÉ-küé u-trí-US-küé SPÍ-rí-tum\nkré-DA-mus ÓM-ní TÉM-pó-ré."
      },
      {
        "pt": "Glória ao Pai, Senhor,\nao Filho que ressuscitou,\nassim como ao Consolador,\npor todos os séculos. Amém.",
        "la": "Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula.\nAmen.",
        "pr": "DÉ-ó PA-trí sít GLÓ-rí-a,\nét FÍ-lí-ó, küí‿a MÓR-tu-ís\nsur-RÉK-sít, ak pa-RA-klí-tó,\nín sé-ku-LÓ-rum SÉ-ku-la.\nA-mén."
      },
      {
        "pt": "Enviai, Senhor, o vosso Espírito e tudo será criado.",
        "la": "Emitte Spiritum tuum et creabuntur.",
        "pr": "é-MÍT-té SPÍ-rí-tum TU-um ét kré-a-BUN-tur.",
        "vr": "V"
      },
      {
        "pt": "E renovareis a face da terra.",
        "la": "Et renovabis faciem terrae.",
        "pr": "ét ré-nó-VA-bís FA-tchí-ém TÉR-ré.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ó-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que ilustrastes os corações dos fiéis com as luzes do Espírito Santo,",
        "la": "Deus, qui corda fidelium Sancti Spiritus illustratione docuisti,",
        "pr": "DÉ-us, küí KÓR-da fí-DÉ-lí-um SANK-tí SPÍ-rí-tus íl-lus-tra-tsí-Ó-né dó-KÜÍS-tí,"
      },
      {
        "pt": "dai-nos, pelo mesmo Espírito, procurar o que é reto, e nos alegrarmos sempre com a sua consolação.",
        "la": "da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere.",
        "pr": "da NÓ-bís ín‿é-Ó-dém SPÍ-rí-tu RÉK-ta SA-pé-ré, ét dé‿É-ius SÉM-pér kón-só-la-tsí-Ó-né gau-DÉ-ré."
      },
      {
        "pt": "Por Jesus Cristo Nosso Senhor. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "pér KRÍS-tum DÓ-mí-num NÓS-trum. A-mén."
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
        "la": "Anima Mariae, sanctifica me.",
        "pr": "A-ní-ma ma-RÍ-é, sank-TÍ-fí-ka mé."
      },
      {
        "pt": "Coração de Maria, inflamai-me.",
        "la": "Cor Mariae, inflamma me.",
        "pr": "kór ma-RÍ-é, ín-FLAM-ma mé."
      },
      {
        "pt": "Mãos de Maria, amparai-me.",
        "la": "Manus Mariae, sustenta me.",
        "pr": "MA-nus ma-RÍ-é, sus-TÉN-ta mé."
      },
      {
        "pt": "Olhos imaculados de Maria, olhai-me.",
        "la": "Oculi immaculati Mariae, respicite me.",
        "pr": "Ó-ku-lí‿ím-ma-ku-LA-tí ma-RÍ-é, rés-PÍ-tchí-té mé."
      },
      {
        "pt": "Lábios de Maria, falai-me.",
        "la": "Labia Mariae, loquimini mihi.",
        "pr": "LA-bí-a ma-RÍ-é, ló-KÜÍ-mí-ní MÍ-kí."
      },
      {
        "pt": "Dores de Maria, fortalecei-me.",
        "la": "Dolores Mariae, confortate me.",
        "pr": "dó-LÓ-rés ma-RÍ-é, kón-fór-TA-té mé."
      },
      {
        "pt": "Ó doce Maria, atendei-me.",
        "la": "O dulcis Maria, exaudi me.",
        "pr": "ó DUL-tchís ma-RÍ-a, ék-SAU-dí mé."
      },
      {
        "pt": "No coração de Jesus, escondei-me.",
        "la": "In Corde Iesu absconde me.",
        "pr": "ín KÓR-dé IÉ-zu abs-KÓN-dé mé."
      },
      {
        "pt": "Não permitais que de vós me afaste.",
        "la": "Ne permittas me a te separari.",
        "pr": "né pér-MÍT-tas mé‿a té sé-pa-RA-rí."
      },
      {
        "pt": "Dos meus inimigos, defendei-me.",
        "la": "Ab inimicis meis defende me.",
        "pr": "ab‿í-ní-MÍ-tchís MÉ-ís dé-FÉN-dé mé."
      },
      {
        "pt": "Na hora da morte, chamai-me",
        "la": "In hora mortis meae voca me",
        "pr": "ín Ó-ra MÓR-tís MÉ-é VÓ-ka mé"
      },
      {
        "pt": "e levai-me para o meu querido Jesus,",
        "la": "et duc me ad dilectum meum Iesum,",
        "pr": "ét duk mé ad dí-LÉK-tum MÉ-um IÉ-zum,"
      },
      {
        "pt": "para convosco O amar e louvar",
        "la": "ut tecum eum amem et laudem",
        "pr": "ut TÉ-kum É-um A-mém ét LAU-dém"
      },
      {
        "pt": "por todos os séculos dos séculos.",
        "la": "in saecula saeculorum.",
        "pr": "ín SÉ-ku-la sé-ku-LÓ-rum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén."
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
        "la": "Anima Christi, sanctifica me.",
        "pr": "A-ní-ma KRÍS-tí, sank-TÍ-fí-ka mé."
      },
      {
        "pt": "Corpo de Cristo, salvai-me.",
        "la": "Corpus Christi, salva me.",
        "pr": "KÓR-pus KRÍS-tí, SAL-va mé."
      },
      {
        "pt": "Sangue de Cristo, inebriai-me.",
        "la": "Sanguis Christi, inebria me.",
        "pr": "SAN-güís KRÍS-tí, í-NÉ-brí-a mé."
      },
      {
        "pt": "Água do lado de Cristo, lavai-me.",
        "la": "Aqua lateris Christi, lava me.",
        "pr": "A-küa LA-té-rís KRÍS-tí, LA-va mé."
      },
      {
        "pt": "Paixão de Cristo, confortai-me.",
        "la": "Passio Christi, conforta me.",
        "pr": "PAS-sí-ó KRÍS-tí, kón-FÓR-ta mé."
      },
      {
        "pt": "Ó bom Jesus, ouvi-me.",
        "la": "O bone Iesu, exaudi me.",
        "pr": "ó BÓ-né IÉ-zu, ék-SAU-dí mé."
      },
      {
        "pt": "Dentro de Vossas chagas, escondei-me.",
        "la": "Intra tua vulnera absconde me.",
        "pr": "ÍN-tra TU-a VUL-né-ra abs-KÓN-dé mé."
      },
      {
        "pt": "Não permitais que me separe de Vós.",
        "la": "Ne permittas me separari a te.",
        "pr": "né pér-MÍT-tas mé sé-pa-RA-rí‿a té."
      },
      {
        "pt": "Do espírito maligno, defendei-me.",
        "la": "Ab hoste maligno defende me.",
        "pr": "ab‿ÓS-té ma-LÍ-nhó dé-FÉN-dé mé."
      },
      {
        "pt": "Na hora da morte, chamai-me",
        "la": "In hora mortis meae voca me.",
        "pr": "ín Ó-ra MÓR-tís MÉ-é VÓ-ka mé."
      },
      {
        "pt": "e mandai-me ir para Vós,",
        "la": "Et iube me venire ad te,",
        "pr": "ét IU-bé mé vé-NÍ-ré‿ad té,"
      },
      {
        "pt": "para que com os vossos Santos Vos louve",
        "la": "ut cum Sanctis tuis laudem te",
        "pr": "ut kum SANK-tís TU-ís LAU-dém té"
      },
      {
        "pt": "por todos os séculos dos séculos.",
        "la": "in saecula saeculorum.",
        "pr": "ín SÉ-ku-la sé-ku-LÓ-rum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén."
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
        "la": "Adoro te devote, latens Deitas,\nquae sub his figuris vere latitas:\ntibi se cor meum totum subiicit,\nquia te contemplans totum deficit.",
        "pr": "a-DÓ-ró té dé-VÓ-té, LA-téns DÉ-í-tas,\nküé sub ís fí-GU-rís VÉ-ré LA-tí-tas:\nTÍ-bí sé kór MÉ-um TÓ-tum su-BÍ-í-tchít,\nKÜÍ-a té kón-TÉM-plans TÓ-tum DÉ-fí-tchít."
      },
      {
        "pt": "A vista, o tato, o gosto falham com relação a Vós,\nmas, somente em vos ouvir, em tudo creio.\nCreio em tudo aquilo que disse o Filho de Deus,\nnada mais verdadeiro que esta Palavra de Verdade.",
        "la": "Visus, tactus, gustus in te fallitur,\nsed auditu solo tuto creditur;\ncredo quidquid dixit Dei Filius:\nnil hoc verbo veritatis verius.",
        "pr": "VÍ-zus, TAK-tus, GUS-tus ín té FAL-lí-tur,\nséd au-DÍ-tu SÓ-ló TU-tó KRÉ-dí-tur;\nKRÉ-dó KÜÍD-küíd DÍK-sít DÉ-í FÍ-lí-us:\nníl ók VÉR-bó vé-rí-TA-tís VÉ-rí-us."
      },
      {
        "pt": "Na cruz, estava oculta somente a vossa Divindade,\nmas aqui, oculta-se também a vossa Humanidade.\nEu, contudo, crendo e professando ambas,\npeço aquilo que pediu o ladrão arrependido.",
        "la": "In cruce latebat sola Deitas,\nat hic latet simul et humanitas;\nambo tamen credens atque confitens,\npeto quod petivit latro paenitens.",
        "pr": "ín KRU-tché la-TÉ-bat SÓ-la DÉ-í-tas,\nat ík LA-tét SÍ-mul ét u-MA-ní-tas;\nAM-bó TA-mén KRÉ-déns AT-küé KÓN-fí-téns,\nPÉ-tó küód pé-TÍ-vít LA-tró PÉ-ní-téns."
      },
      {
        "pt": "Não vejo, como Tomé, as vossas chagas;\nentretanto, vos confesso meu Senhor e meu Deus.\nFazei que eu sempre creia mais em Vós,\nem vós esperar e vos amar.",
        "la": "Plagas, sicut Thomas, non intueor;\nDeum tamen meum te confiteor;\nfac me tibi semper magis credere,\nin te spem habere, te diligere.",
        "pr": "PLA-gas, SÍ-cut TÓ-mas, nón ín-TU-é-ór;\nDÉ-um TA-mén MÉ-um té kón-FÍ-té-ór;\nfak mé TÍ-bí SÉM-pér MA-djís KRÉ-dé-ré,\nín té spém a-BÉ-ré, té dí-LÍ-djé-ré."
      },
      {
        "pt": "Ó memorial da morte do Senhor,\nPão vivo que dá vida aos homens,\nfazei que minha alma viva de Vós,\ne que a ela seja sempre doce este saber.",
        "la": "O memoriale mortis Domini!\nPanis vivus, vitam praestans homini,\npraesta meae menti de te vivere\net te illi semper dulce sapere.",
        "pr": "ó mé-mó-rí-A-lé MÓR-tís DÓ-mí-ní!\nPA-nís VÍ-vus, VÍ-tam PRÉS-tans Ó-mí-ní,\nPRÉS-ta MÉ-é MÉN-tí dé té VÍ-vé-ré\nét té ÍL-lí SÉM-pér DUL-tché SA-pé-ré."
      },
      {
        "pt": "Senhor Jesus, bondoso pelicano,\nlava-me, eu que sou imundo, em teu sangue,\npois que uma única gota faz salvar\ntodo o mundo e apagar todo pecado.",
        "la": "Pie pellicane, Iesu Domine,\nme immundum munda tuo sanguine,\ncuius una stilla salvum facere\ntotum mundum quit ab omni scelere.",
        "pr": "PÍ-é pél-lí-KA-né, IÉ-zu DÓ-mí-né,\nmé‿ím-MUN-dum MUN-da TU-ó SAN-güí-né,\nKU-ius U-na STÍL-la SAL-vum FA-tché-ré\nTÓ-tum MUN-dum küít ab‿ÓM-ní SHÉ-lé-ré."
      },
      {
        "pt": "Ó Jesus, que velado agora vejo,\npeço que se realize aquilo que tanto desejo:\nque eu veja claramente vossa face revelada,\nque eu seja feliz contemplando a vossa glória.\nAmém.",
        "la": "Iesu, quem velatum nunc aspicio,\noro fiat illud quod tam sitio:\nut te revelata cernens facie,\nvisu sim beatus tuae gloriae.\nAmen.",
        "pr": "IÉ-zu, küém vé-LA-tum nunk‿as-PÍ-tchí-ó,\nÓ-ró FÍ-at ÍL-lud küód tam SÍ-tsí-ó:\nut té ré-vé-LA-ta TCHÉR-néns FA-tchí-é,\nVÍ-zu sím bé-A-tus TU-é GLÓ-rí-é.\nA-mén."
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
        "pr": "én‿É-gó, ó BÓ-né‿ét dul-TCHÍS-sí-mé IÉ-zu, AN-té kóns-PÉK-tum TU-um DJÉ-ní-bus mé pró-VÓL-vó, ak MAK-sí-mó A-ní-mí ar-DÓ-ré té Ó-ró‿AT-küé ób-TÉS-tór,"
      },
      {
        "pt": "que vos digneis gravar em meu coração os mais vivos sentimentos de fé, de esperança e de caridade, de verdadeiro arrependimento de meus pecados e vontade firmíssima de me emendar,",
        "la": "ut meum in cor vividos fidei, spei et caritatis sensus, atque veram peccatorum meorum paenitentiam, eaque emendandi firmissimam voluntatem velis imprimere;",
        "pr": "ut MÉ-um ín kór VÍ-ví-dós FÍ-dé-í, SPÉ-í‿ét ka-rí-TA-tís SÉN-sus, AT-küé VÉ-ram pék-ka-TÓ-rum mé-Ó-rum pé-ní-TÉN-tsí-am, é-A-küé é-mén-DAN-dí fír-MÍS-sí-mam vó-lun-TA-tém VÉ-lís ím-PRÍ-mé-ré;"
      },
      {
        "pt": "enquanto com sincero afeto e íntima dor de coração considero e medito em vossas cinco chagas,",
        "la": "dum magno animi affectu et dolore tua quinque vulnera mecum ipse considero ac mente contemplor,",
        "pr": "dum MA-nhó A-ní-mí af-FÉK-tu‿ét dó-LÓ-ré TU-a KÜÍN-küé VUL-né-ra MÉ-kum ÍP-sé kón-SÍ-dé-ró‿ak MÉN-té kón-TÉM-plór,"
      },
      {
        "pt": "tendo bem presentes aquelas palavras que o Profeta Davi já dizia de Vós, ó bom Jesus:",
        "la": "illud prae oculis habens, quod iam in ore ponebat tuo David propheta de te, o bone Iesu:",
        "pr": "ÍL-lud pré‿Ó-ku-lís A-béns, küód iam ín‿Ó-ré pó-NÉ-bat TU-ó DA-víd pró-FÉ-ta dé té, ó BÓ-né IÉ-zu:"
      },
      {
        "pt": "“Transpassaram minhas mãos e meus pés, e contaram todos os meus ossos” (cf. Sl 22,16b-17b).",
        "la": "“Foderunt manus meas et pedes meos: dinumeraverunt omnia ossa mea.”",
        "pr": "fó-DÉ-runt MA-nus MÉ-as ét PÉ-dés MÉ-ós: dí-nu-mé-ra-VÉ-runt ÓM-ní-a ÓS-sa MÉ-a."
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
        "pr": "SANK-ta‿ét ím-ma-ku-LA-ta VÍR-djó, NUL-la VÉR-ba LAU-dé TU-a DÍ-nha sunt:\npér té ré-TCHÉ-pí-mus sal-va-TÓ-rém MUN-dí, IÉ-zum KRÍS-tum, DÓ-mí-num NÓS-trum."
      },
      {
        "rotulo": "Oferecimento"
      },
      {
        "pt": "Ó piedosíssima Virgem Maria, purificai nossos lábios e nossos corações, para que possamos, dignamente, recitar a coroa de vossas alegrias.",
        "la": "O piissima Virgo Maria, munda labia et corda nostra, ut coronam gaudiorum tuorum digne recitare valeamus.",
        "pr": "ó pí-ÍS-sí-ma VÍR-djó ma-RÍ-a, MUN-da LA-bí-a‿ét KÓR-da NÓS-tra, ut kó-RÓ-nam gau-dí-Ó-rum tu-Ó-rum DÍ-nhé ré-tchí-TA-ré va-lé-A-mus."
      },
      {
        "pt": "Nós vo-la oferecemos, para gloriar-vos, para implorar vosso auxílio, pelas necessidades da Igreja e de nosso País, para satisfazer em tudo a justiça divina.",
        "la": "Eam tibi offerimus ad te glorificandam, ad auxilium tuum implorandum, pro necessitatibus Ecclesiae et patriae nostrae, et ut divinae iustitiae in omnibus satisfaciamus.",
        "pr": "É-am TÍ-bí óf-FÉ-rí-mus ad té gló-rí-fí-KAN-dam, ad‿auk-SÍ-lí-um TU-um ím-pló-RAN-dum, pró né-tchés-sí-TA-tí-bus é-KLÉ-zí-é‿ét PA-trí-é NÓS-tré, ét ut dí-VÍ-né ius-TÍ-tsí-é‿ín ÓM-ní-bus sa-tís-fa-tchí-A-mus."
      },
      {
        "pt": "Nós nos unimos a todas as intenções do Sagrado Coração de Jesus e do vosso Coração Imaculado.",
        "la": "Omnibus intentionibus Sacri Cordis Iesu et Immaculati Cordis tui nos coniungimus.",
        "pr": "ÓM-ní-bus ín-tén-tsí-Ó-ní-bus SA-krí KÓR-dís IÉ-zu‿ét ím-ma-ku-LA-tí KÓR-dís TU-í nós kón-IUN-djí-mus."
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
        "la": "Memorare, o piissima Virgo Maria, non esse auditum a saeculo, quemquam ad tua currentem praesidia, tua implorantem auxilia, tua petentem suffragia, esse derelictum.",
        "pr": "mé-mó-RA-ré, ó pí-ÍS-sí-ma VÍR-djó ma-RÍ-a, nón ÉS-sé au-DÍ-tum a SÉ-ku-ló, KÜÉM-küam ad TU-a kur-RÉN-tém pré-ZÍ-dí-a, TU-a ím-pló-RAN-tém auk-SÍ-lí-a, TU-a pé-TÉN-tém suf-FRA-djí-a, ÉS-sé dé-ré-LÍK-tum."
      },
      {
        "pt": "Animado eu, pois, de igual confiança, a Vós, Virgem entre todas singular, como a Mãe recorro, de Vós me valho, e, gemendo sob o peso dos meus pecados, me prostro aos Vossos pés.",
        "la": "Ego tali animatus confidentia, ad te, Virgo virginum, Mater, curro, ad te venio, coram te gemens peccator assisto.",
        "pr": "É-gó TA-lí a-ní-MA-tus kón-fí-DÉN-tsí-a, ad té, VÍR-djó VÍR-djí-num, MA-tér, KUR-ró, ad té VÉ-ní-ó, KÓ-ram té DJÉ-méns pék-KA-tór as-SÍS-tó."
      },
      {
        "pt": "Não desprezeis as minhas súplicas, ó Mãe do Filho de Deus humanado, mas dignai-Vos de as ouvir propícia e de me alcançar o que Vos rogo. Amém.",
        "la": "Noli, Mater Verbi, verba mea despicere, sed audi propitia et exaudi. Amen.",
        "pr": "NÓ-lí, MA-tér VÉR-bí, VÉR-ba MÉ-a dés-PÍ-tché-ré, séd AU-dí pró-PÍ-tsí-a‿ét ék-SAU-dí. A-mén."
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
        "pr": "al-TÍS-sí-mé, óm-NÍ-pó-téns, BÓ-né DÓ-mí-né,\nTU-é sunt LAU-dés, GLÓ-rí-a‿ét Ó-nór ét‿ÓM-nís bé-né-DÍK-tsí-ó.\nTÍ-bí SÓ-lí, al-TÍS-sí-mé, kón-VÉ-ní-unt,\nét NUL-lus Ó-mó DÍ-nhus ést té nó-mí-NA-ré."
      },
      {
        "pt": "Louvado sejas, meu Senhor, com todas as tuas criaturas,\nespecialmente o nobre irmão sol,\nque faz o dia e com ele nos ilumina.\nÉ belo e radiante num grande esplendor:\ncarrega a tua face.",
        "la": "Laudatus sis, mi Domine, cum universis creaturis tuis,\npraesertim domino fratre sole,\nqui dies est, et illuminas nos per ipsum.\nEt ipse pulcher et radians cum magno splendore:\nde te, Altissime, gerit significationem.",
        "pr": "lau-DA-tus sís, mí DÓ-mí-né, kum u-ní-VÉR-sís kré-a-TU-rís TU-ís,\npré-ZÉR-tím DÓ-mí-nó FRA-tré SÓ-lé,\nküí DÍ-és ést, ét‿íl-LU-mí-nas nós pér ÍP-sum.\nét ÍP-sé PUL-kér ét RA-dí-ans kum MA-nhó splén-DÓ-ré:\ndé té, al-TÍS-sí-mé, DJÉ-rít sí-nhí-fí-ka-tsí-Ó-ném."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela irmã lua e as estrelas,\nque no céu formaste, claras e preciosas e belas.",
        "la": "Laudatus sis, mi Domine, per sororem lunam et stellas:\nin caelo formasti illas claras et pretiosas et pulchras.",
        "pr": "lau-DA-tus sís, mí DÓ-mí-né, pér só-RÓ-rém LU-nam ét STÉL-las:\nín TCHÉ-ló fór-MAS-tí ÍL-las KLA-ras ét pré-tsí-Ó-zas ét PUL-kras."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelo irmão vento,\npelo ar nublado e sereno e todo o clima,\ndonde tiram sustento as tuas criaturas.",
        "la": "Laudatus sis, mi Domine, per fratrem ventum\net per aerem et nubilum et serenum et omne tempus,\nper quod creaturis tuis das sustentamentum.",
        "pr": "lau-DA-tus sís, mí DÓ-mí-né, pér FRA-trém VÉN-tum\nét pér A-é-rém ét NU-bí-lum ét sé-RÉ-num ét‿ÓM-né TÉM-pus,\npér küód kré-a-TU-rís TU-ís das sus-tén-ta-MÉN-tum."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela irmã água,\nque é muito útil e humilde e preciosa e casta.",
        "la": "Laudatus sis, mi Domine, per sororem aquam,\nquae multum utilis est et humilis et pretiosa et casta.",
        "pr": "lau-DA-tus sís, mí DÓ-mí-né, pér só-RÓ-rém A-küam,\nküé MUL-tum U-tí-lís ést ét‿U-mí-lís ét pré-tsí-Ó-za‿ét KAS-ta."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelo irmão fogo,\ncom que a noite se alumia,\npois ele é belo e alegre e vigoroso e forte.",
        "la": "Laudatus sis, mi Domine, per fratrem ignem,\nper quem illuminas noctem:\net ipse pulcher est et iucundus et robustus et fortis.",
        "pr": "lau-DA-tus sís, mí DÓ-mí-né, pér FRA-trém Í-nhém,\npér küém íl-LU-mí-nas NÓK-tém:\nét ÍP-sé PUL-kér ést ét iu-KUN-dus ét ró-BUS-tus ét FÓR-tís."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela nossa irmã mãe terra,\nque nos sustenta e governa\ne produz diversos frutos com flores furta-cores e ervas.",
        "la": "Laudatus sis, mi Domine, per sororem nostram matrem terram,\nquae nos sustentat et gubernat,\net producit diversos fructus cum coloratis floribus et herba.",
        "pr": "lau-DA-tus sís, mí DÓ-mí-né, pér só-RÓ-rém NÓS-tram MA-trém TÉR-ram,\nküé nós sus-TÉN-tat ét gu-BÉR-nat,\nét pró-DU-tchít dí-VÉR-sós FRUK-tus kum kó-ló-RA-tís FLÓ-rí-bus ét‿ÉR-ba."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelos que perdoam por teu amor\ne suportam doenças e aflições.\nFelizes aqueles que as sustentam em paz,\npois por ti, Altíssimo, serão coroados.",
        "la": "Laudatus sis, mi Domine, per illos qui parcunt propter amorem tuum\net sustinent infirmitatem et tribulationem.\nBeati qui ea sustinebunt in pace,\nquia a te, Altissime, coronabuntur.",
        "pr": "lau-DA-tus sís, mí DÓ-mí-né, pér ÍL-lós küí PAR-kunt PRÓP-tér a-MÓ-rém TU-um\nét SUS-tí-nént ín-fír-mí-TA-tém ét trí-bu-la-tsí-Ó-ném.\nbé-A-tí küí‿É-a sus-tí-NÉ-bunt ín PA-tché,\nKÜÍ-a‿a té, al-TÍS-sí-mé, kó-ró-na-BUN-tur."
      },
      {
        "pt": "Louvado sejas, meu Senhor, por nossa irmã a morte corporal,\nda qual ninguém que vive pode escapar.\nAi daqueles que morrem em pecados mortais,\nfelizes os que ela achar na tua santíssima vontade,\npois a morte segunda não lhes fará mal.",
        "la": "Laudatus sis, mi Domine, per sororem nostram mortem corporalem,\nquam nullus homo vivens potest effugere:\nvae illis qui morientur in peccatis mortalibus;\nbeati quos inveniet in tuis sanctissimis voluntatibus,\nquia mors secunda non faciet illis malum.",
        "pr": "lau-DA-tus sís, mí DÓ-mí-né, pér só-RÓ-rém NÓS-tram MÓR-tém kór-pó-RA-lém,\nküam NUL-lus Ó-mó VÍ-véns PÓ-tést éf-FU-djé-ré:\nvé ÍL-lís küí mó-rí-ÉN-tur ín pék-KA-tís mór-TA-lí-bus;\nbé-A-tí küós ín-VÉ-ní-ét ín TU-ís sank-TÍS-sí-mís vó-lun-TA-tí-bus,\nKÜÍ-a mórs sé-KUN-da nón FA-tchí-ét ÍL-lís MA-lum."
      },
      {
        "pt": "Louvai e bendizei ao meu Senhor,\ne agradecei e servi-o com toda humildade.",
        "la": "Laudate et benedicite Domino meo et gratias agite\net servite ei cum magna humilitate.",
        "pr": "lau-DA-té‿ét bé-né-DÍ-tchí-té DÓ-mí-nó MÉ-ó‿ét GRA-tsí-as A-djí-té\nét sér-VÍ-té‿É-í kum MA-nha u-mí-lí-TA-té."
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
        "la": "Mater misericors, semper nobis in memoriam revoca dolores Filii tui Iesu.",
        "pr": "MA-tér mí-ZÉ-rí-kórs, SÉM-pér NÓ-bís ín mé-MÓ-rí-am RÉ-vó-ka dó-LÓ-rés FÍ-lí-í TU-í IÉ-zu."
      }
    ],
    "versos": [
      {
        "secao": "Início",
        "secaoLatim": "Initium"
      },
      {
        "pt": "Em nome do Pai, do Filho e do Espírito Santo. Amém.",
        "la": "In nomine Patris, et Filii, et Spiritus Sancti. Amen.",
        "pr": "ín NÓ-mí-né PA-trís, ét FÍ-lí-í, ét SPÍ-rí-tus SANK-tí. A-mén."
      },
      {
        "rotulo": "Oferecimento"
      },
      {
        "pt": "Meu Deus, eu Vos ofereço este Terço para Vossa glória, para honrar a Vossa Santa Mãe, a Virgem Santíssima, para partilhar e meditar o seu sofrimento.",
        "la": "Deus meus, offero tibi hanc coronam ad gloriam tuam, ad honorandam sanctam Matrem tuam, beatissimam Virginem, ut eius dolores participem et mediter.",
        "pr": "DÉ-us MÉ-us, ÓF-fé-ró TÍ-bí ank kó-RÓ-nam ad GLÓ-rí-am TU-am, ad ó-nó-RAN-dam SANK-tam MA-trém TU-am, bé-a-TÍS-sí-mam VÍR-djí-ném, ut É-ius dó-LÓ-rés par-TÍ-tchí-pém ét MÉ-dí-tér."
      },
      {
        "pt": "Humildemente Vos peço que me concedais o verdadeiro arrependimento de todos os meus pecados.",
        "la": "Humiliter te rogo ut mihi veram omnium peccatorum meorum paenitentiam concedas.",
        "pr": "u-MÍ-lí-tér té RÓ-gó ut MÍ-kí VÉ-ram ÓM-ní-um pék-ka-TÓ-rum mé-Ó-rum pé-ní-TÉN-tsí-am kón-TCHÉ-das."
      },
      {
        "pt": "Dai-me sabedoria e humildade, para que possa receber todas as indulgências contidas nesta oração.",
        "la": "Da mihi sapientiam et humilitatem, ut omnes indulgentias huic orationi adnexas consequi valeam.",
        "pr": "da MÍ-kí sa-pí-ÉN-tsí-am ét u-mí-lí-TA-tém, ut‿ÓM-nés ín-dul-GÉN-tsí-as U-ík ó-ra-tsí-Ó-ní ad-NÉK-sas KÓN-sé-küí va-LÉ-am."
      },
      {
        "rotulo": "Ato de contrição"
      },
      {
        "pt": "Ó meu Deus, estou muito arrependido de Vos ter ofendido e detesto todos os meus pecados,",
        "la": "Deus meus, vehementer me paenitet te offendisse, et omnia peccata mea detestor,",
        "pr": "DÉ-us MÉ-us, vé-é-MÉN-tér mé PÉ-ní-tét té óf-fén-DÍS-sé, ét‿ÓM-ní-a pék-KA-ta MÉ-a dé-TÉS-tór,"
      },
      {
        "pt": "porque temo a perda do Céu e as dores do Inferno, mas sobretudo porque ofendem a Vós, meu Deus, que sois todo bom e merecedor de todo o meu amor.",
        "la": "quia caeli amissionem et inferni poenas timeo, sed praesertim quia te offendunt, Deus meus, qui es omnino bonus et omni amore meo dignus.",
        "pr": "KÜÍ-a TCHÉ-lí a-mís-sí-Ó-ném ét‿ín-FÉR-ní PÉ-nas TÍ-mé-ó, séd pré-ZÉR-tím KÜÍ-a té óf-FÉN-dunt, DÉ-us MÉ-us, küí és‿ÓM-ní-nó BÓ-nus ét‿ÓM-ní a-MÓ-ré MÉ-ó DÍ-nhus."
      },
      {
        "pt": "Resolvo firmemente, com a ajuda da Vossa graça, confessar os meus pecados, fazer penitência e emendar a minha vida. Amém.",
        "la": "Firmiter propono, adiuvante gratia tua, peccata mea confiteri, paenitentiam agere et vitam meam emendare. Amen.",
        "pr": "FÍR-mí-tér pró-PÓ-nó, ad-iu-VAN-té GRA-tsí-a TU-a, pék-KA-ta MÉ-a kón-fí-TÉ-rí, pé-ní-TÉN-tsí-am A-djé-ré‿ét VÍ-tam MÉ-am é-mén-DA-ré. A-mén."
      },
      {
        "incluir": "ave-maria",
        "vezes": "3 vezes"
      },
      {
        "pt": "Mãe Misericordiosa, lembrai-nos sempre as Dores do vosso Filho Jesus.",
        "la": "Mater misericors, semper nobis in memoriam revoca dolores Filii tui Iesu.",
        "pr": "MA-tér mí-ZÉ-rí-kórs, SÉM-pér NÓ-bís ín mé-MÓ-rí-am RÉ-vó-ka dó-LÓ-rés FÍ-lí-í TU-í IÉ-zu."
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
        "pr": "ré-DJÍ-na MAR-tí-rum, kór TU-um MUL-tum PAS-sum‿ést. RÓ-gó té, pér MÉ-rí-ta la-krí-MA-rum küas ís TÉM-pó-rí-bus tér-rí-BÍ-lí-bus ét dó-ló-RÓ-zís fu-DÍS-tí,"
      },
      {
        "pt": "que me alcanceis, a mim e a todos os pecadores do mundo, a graça da sinceridade e do arrependimento completo. Amém.",
        "la": "ut mihi et omnibus mundi peccatoribus gratiam sinceritatis et plenae paenitentiae impetres. Amen.",
        "pr": "ut MÍ-kí‿ét ÓM-ní-bus MUN-dí pék-ka-TÓ-rí-bus GRA-tsí-am sín-tché-rí-TA-tís ét PLÉ-né pé-ní-TÉN-tsí-é‿ÍM-pé-trés. A-mén."
      },
      {
        "pt": "Maria, que foi concebida sem pecado e que sofreu por nós, rogai por nós.",
        "la": "Maria, sine peccato concepta, quae pro nobis passa es, ora pro nobis.",
        "pr": "ma-RÍ-a, SÍ-né pék-KA-tó kón-TCHÉP-ta, küé pró NÓ-bís PAS-sa‿és, Ó-ra pró NÓ-bís."
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "pt": "Em nome do Pai, do Filho e do Espírito Santo. Amém.",
        "la": "In nomine Patris, et Filii, et Spiritus Sancti. Amen.",
        "pr": "ín NÓ-mí-né PA-trís, ét FÍ-lí-í, ét SPÍ-rí-tus SANK-tí. A-mén."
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
        "la": "Sub tuum praesidium confugimus, sancta Dei Genetrix;",
        "pr": "sub TU-um pré-ZÍ-dí-um kón-FU-djí-mus, SANK-ta DÉ-í djé-NÉ-tríks;"
      },
      {
        "pt": "não desprezeis as nossas súplicas em nossas necessidades;",
        "la": "nostras deprecationes ne despicias in necessitatibus nostris;",
        "pr": "NÓS-tras dé-pré-ka-tsí-Ó-nés né dés-PÍ-tchí-as‿ín né-tchés-sí-TA-tí-bus NÓS-trís;"
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta.",
        "pr": "séd‿a pé-RÍ-cu-lís KUNK-tís LÍ-bé-ra nós SÉM-pér, VÍR-djó gló-rí-Ó-za‿ét bé-né-DÍK-ta."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén.",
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
        "pr": "TU-us TÓ-tus‿É-gó sum, ét‿ÓM-ní-a MÉ-a TU-a sunt."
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
        "pr": "ó-RÉ-mus pró pón-TÍ-fí-tché NÓS-tró lé-Ó-né.",
        "vr": "V"
      },
      {
        "pt": "Que o Senhor o conserve, lhe dê vida, o faça feliz na terra e não o entregue à vontade de seus inimigos.",
        "la": "Dominus conservet eum, et vivificet eum, et beatum faciat eum in terra, et non tradat eum in animam inimicorum eius.",
        "pr": "DÓ-mí-nus kón-SÉR-vét É-um, ét ví-VÍ-fí-tchét É-um, ét bé-A-tum FA-tchí-at É-um ín TÉR-ra, ét nón TRA-dat É-um ín A-ní-mam í-ní-mí-KÓ-rum É-ius.",
        "vr": "R"
      },
      {
        "pt": "Tu és Pedro.",
        "la": "Tu es Petrus.",
        "pr": "tu és PÉ-trus.",
        "vr": "V"
      },
      {
        "pt": "E sobre esta pedra edificarei a minha Igreja.",
        "la": "Et super hanc petram aedificabo Ecclesiam meam.",
        "pr": "ét SU-pér ank PÉ-tram é-dí-fí-KA-bó é-KLÉ-zí-am MÉ-am.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ó-RÉ-mus."
      },
      {
        "pt": "Ó Deus, pastor e guia de todos os fiéis, olhai benignamente para o vosso servo Leão, que quisestes colocar à frente da vossa Igreja como pastor.",
        "la": "Deus, omnium fidelium pastor et rector, famulum tuum Leonem, quem pastorem Ecclesiae tuae praeesse voluisti, propitius respice:",
        "pr": "DÉ-us, ÓM-ní-um fí-DÉ-lí-um PAS-tór ét RÉK-tór, FA-mu-lum TU-um lé-Ó-ném, küém pas-TÓ-rém é-KLÉ-zí-é TU-é pré-ÉS-sé vó-lu-ÍS-tí, pró-PÍ-tsí-us RÉS-pí-tché:"
      },
      {
        "pt": "Concedei-lhe, nós vos pedimos, que, por sua palavra e exemplo, faça progredir na virtude aqueles que lhe foram confiados,",
        "la": "da ei, quaesumus, verbo et exemplo, quibus praeest, proficere:",
        "pr": "da É-í, KÜÉ-zu-mus, VÉR-bó‿ét ék-SÉM-pló, KÜÍ-bus PRÉ-ést, pró-FÍ-tché-ré:"
      },
      {
        "pt": "para que alcance a vida eterna juntamente com o rebanho que lhe foi confiado.",
        "la": "ut ad vitam, una cum grege sibi credito, perveniat sempiternam.",
        "pr": "ut ad VÍ-tam, U-na kum GRÉ-djé SÍ-bí KRÉ-dí-tó, pér-VÉ-ní-at sém-pí-TÉR-nam."
      },
      {
        "pt": "Por Cristo, nosso Senhor.",
        "la": "Per Christum, Dominum nostrum.",
        "pr": "pér KRÍS-tum, DÓ-mí-num NÓS-trum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén.",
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
        "la": "Memento, o misericordissime Iesu, te Patrem esse benignissimum et erga filios tuos tenerrimum.",
        "pr": "mé-MÉN-tó, ó mí-zé-rí-kór-DÍS-sí-mé IÉ-zu, té PA-trém ÉS-sé bé-ní-NHÍS-sí-mum ét ÉR-ga FÍ-lí-ós TU-ós té-NÉR-rí-mum."
      },
      {
        "pt": "Certo de vosso infinito amor, entrego-me ao Vosso coração, com alegria e doce confiança em minhas súplicas, segundo vossas palavras:",
        "la": "Infiniti amoris tui certus, Cordi tuo me trado, cum gaudio et dulci fiducia in precibus meis, secundum verba tua:",
        "pr": "ín-fí-NÍ-tí a-MÓ-rís TU-í TCHÉR-tus, KÓR-dí TU-ó mé TRA-dó, kum GAU-dí-ó‿ét DUL-tchí fí-DU-tchí-a‿ín PRÉ-tchí-bus MÉ-ís, sé-KUN-dum VÉR-ba TU-a:"
      },
      {
        "pt": "“Pedi e recebereis. Buscai e achareis. Batei e abrir-se-vos-á.”",
        "la": "“Petite, et accipietis; quaerite, et invenietis; pulsate, et aperietur vobis.”",
        "pr": "PÉ-tí-té, ét at-tchí-pí-É-tís; KÜÉ-rí-té, ét ín-vé-ní-É-tís; pul-SA-té, ét a-pé-rí-É-tur VÓ-bís."
      },
      {
        "pt": "Eu bato, procuro e peço esta graça que me é tão necessária, pela intenção de Maria, minha Mãe e Senhora.",
        "la": "Ego pulso, quaero et peto hanc gratiam mihi tam necessariam, ad intentionem Mariae, Matris et Dominae meae.",
        "pr": "É-gó PUL-só, KÜÉ-ró ét PÉ-tó ank GRA-tsí-am MÍ-kí tam né-tchés-SA-rí-am, ad ín-tén-tsí-Ó-ném ma-RÍ-é, MA-trís ét DÓ-mí-né MÉ-é."
      },
      {
        "pt": "Tudo para maior glória de Deus e bem de vossos filhos. Amém.",
        "la": "Omnia ad maiorem Dei gloriam et filiorum tuorum bonum. Amen.",
        "pr": "ÓM-ní-a ad ma-IÓ-rém DÉ-í GLÓ-rí-am ét fí-lí-Ó-rum tu-Ó-rum BÓ-num. A-mén."
      },
      {
        "rotulo": "Jaculatória"
      },
      {
        "pt": "Sagrado Coração de Jesus, eu confio em vós.",
        "la": "Sacratissimum Cor Iesu, in te confido.",
        "pr": "sa-kra-TÍS-sí-mum kór IÉ-zu, ín té kón-FÍ-dó."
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
        "la": "Aperiam labia mea\nde rebus lugubribus,\nut suffragari valeam\nfidelibus defunctis.",
        "pr": "a-PÉ-rí-am LA-bí-a MÉ-a\ndé RÉ-bus lu-GU-brí-bus,\nut suf-fra-GA-rí VA-lé-am\nfí-DÉ-lí-bus dé-FUNK-tís."
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tó MÍ-kí pró-PÍ-tsí-us,\nsal-VA-tór MUN-dí,\nét a-ní-MA-bus SANK-tís\ndé LA-ku pró-FUN-dó."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-tí-mus a té\nPRÓMP-tam sa-LU-tém,\npré-ZÉR-tím ÍL-lís\nküé KU-ré NÓ-bís sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pér té,\nIÉ-zu, SUM-mum BÓ-num,\niam ré-küí-ÉS-kant\nín é-TÉR-num. A-mén."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Cristo\nEm vossa Paixão,\nRedentor das almas\nDos filhos de Adão.",
        "la": "Salve, Christe,\nin tua Passione,\nRedemptor animarum\nfiliorum Adae.",
        "pr": "SAL-vé, KRÍS-té,\nín TU-a pas-sí-Ó-né,\nré-DÉMP-tór a-ní-MA-rum\nfí-lí-Ó-rum A-dé."
      },
      {
        "pt": "Por tal benefício\nPúblico e notório,\nSocorrei as almas\nLá no Purgatório.",
        "la": "Per tantum beneficium,\npublicum et notum,\nsubveni animabus\nquae sunt in Purgatorio.",
        "pr": "pér TAN-tum bé-né-FÍ-tchí-um,\nPU-blí-kum ét NÓ-tum,\nSUB-vé-ní a-ní-MA-bus\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "pt": "Não entreis com elas,\nSenhor, em juízo,\nPara que não tenham\nTotal prejuízo.",
        "la": "Ne intres cum illis,\nDomine, in iudicium,\nne patiantur\nplenum detrimentum.",
        "pr": "né ÍN-trés kum ÍL-lís,\nDÓ-mí-né, ín iu-DÍ-tchí-um,\nné PA-tsí-an-tur\nPLÉ-num dé-trí-MÉN-tum."
      },
      {
        "pt": "Porque na presença\nDo Crucificado,\nNenhum dos viventes\nÉ justificado.",
        "la": "Quia in conspectu\nCrucifixi\nnemo viventium\niustificatur.",
        "pr": "KÜÍ-a ín kóns-PÉK-tu\nkru-tchí-FÍK-sí\nNÉ-mó ví-VÉN-tsí-um\nius-tí-fí-KA-tur."
      },
      {
        "pt": "Pelo sacrifício\nDa Sagrada Missa,\nNão useis com elas\nDa vossa justiça.",
        "la": "Per sacrificium\nsacrae Missae\nne utaris cum illis\niustitia tua.",
        "pr": "pér sa-krí-FÍ-tchí-um\nSA-kré MÍS-sé\nné U-ta-rís kum ÍL-lís\nius-TÍ-tsí-a TU-a."
      },
      {
        "pt": "Com as tristes almas,\nMeu Senhor, usai\nDas misericórdias\nDe Deus, vosso Pai.",
        "la": "Cum animabus tristibus,\nDomine mi, utere\nmisericordiis\nDei Patris tui.",
        "pr": "kum a-ní-MA-bus TRÍS-tí-bus,\nDÓ-mí-né mí, U-té-ré\nmí-zé-rí-KÓR-dí-ís\nDÉ-í PA-trís TU-í."
      },
      {
        "pt": "Vós sois o Cordeiro\nTodo ensanguentado,\nPara o bem das almas\nTão sacrificado.",
        "la": "Tu es Agnus\ntotus cruentatus,\npro bono animarum\ntam immolatus.",
        "pr": "tu és A-nhus\nTÓ-tus kru-én-TA-tus,\npró BÓ-nó a-ní-MA-rum\ntam ím-mó-LA-tus."
      },
      {
        "pt": "Supra o vosso Sangue,\nPrecioso e Santo,\nO dever das almas,\nQue padecem tanto.",
        "la": "Suppleat Sanguis tuus,\npretiosus et sanctus,\ndebitum animarum\nquae tantum patiuntur.",
        "pr": "SUP-plé-at SAN-güís TU-us,\npré-tsí-Ó-zus ét SANK-tus,\nDÉ-bí-tum a-ní-MA-rum\nküé TAN-tum pa-tsí-UN-tur."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ró-DJÉ-mus DÉ-um\nLU-tchém é-TÉR-nam\npró Í-ís küí DÓR-mí-unt\nín KRÍS-tó IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "AU-dí, BÓ-né DÉ-us mí,\nank dé-pré-ka-tsí-Ó-ném\npró a-ní-MA-bus\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,",
        "pr": "óm-NÍ-pó-téns ét mí-ZÉ-rí-kórs DÉ-us ét DÓ-mí-né NÓS-tér, su-PRÉ-mé dó-mí-NA-tór ví-VÓ-rum ét mór-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pér ín-fí-NÍ-ta MÉ-rí-ta u-ní-DJÉ-ní-tí FÍ-lí-í TU-í, ét pér MA-nha MÉ-rí-ta SÉM-pér VÍR-djí-nís ma-RÍ-é, MA-trís É-ius, ét pér ÓM-ní-a MÉ-rí-ta bé-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kón-TCHÉ-dé pró-PÍ-tsí-us VÉ-ní-am pé-NA-rum küas MÉ-rént A-ní-mé fí-DÉ-lí-um dé-funk-TÓ-rum, pró KÜÍ-bus as PRÉ-tchés FUN-dí-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GA-té ét ín mí-zé-rí-KÓR-dí-a TU-a su-SHÉP-té, é-TÉR-na GLÓ-rí-a FRU-í VA-lé-ant, pér ÓM-ní-a SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "secao": "Prima (Laudes)",
        "secaoLatim": "Ad Primam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tó MÍ-kí pró-PÍ-tsí-us,\nsal-VA-tór MUN-dí,\nét a-ní-MA-bus SANK-tís\ndé LA-ku pró-FUN-dó."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-tí-mus a té\nPRÓMP-tam sa-LU-tém,\npré-ZÉR-tím ÍL-lís\nküé KU-ré NÓ-bís sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pér té,\nIÉ-zu, SUM-mum BÓ-num,\niam ré-küí-ÉS-kant\nín é-TÉR-num. A-mén."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Excelso\nSenhor compassivo,\nDas almas que penam\nEntre o fogo vivo.",
        "la": "Salve, excelse\nDomine misericors\nanimarum quae puniuntur\nin igne vivo.",
        "pr": "SAL-vé, ék-SHÉL-sé\nDÓ-mí-né mí-ZÉ-rí-kórs\na-ní-MA-rum küé pu-ní-UN-tur\nín Í-nhé VÍ-vó."
      },
      {
        "pt": "Segundo Batismo,\nLhes dai, meu Senhor,\nBatismo de fogo\nPurificador.",
        "la": "Secundum baptisma\nda eis, Domine mi,\nbaptisma ignis\npurificantis.",
        "pr": "sé-KUN-dum bap-TÍS-ma\nda É-ís, DÓ-mí-né mí,\nbap-TÍS-ma Í-nhís\npu-rí-fí-KAN-tís."
      },
      {
        "pt": "Como em Babilônia\nOs três inocentes,\nSó de vós se lembram\nNas chamas ardentes.",
        "la": "Sicut in Babylone\ntres innocentes,\ntui solius memores sunt\nin flammis ardentibus.",
        "pr": "SÍ-kut ín ba-bí-LÓ-né\ntrés ín-nó-TCHÉN-tés,\nTU-í só-LÍ-us MÉ-mó-rés sunt\nín FLAM-mís ar-DÉN-tí-bus."
      },
      {
        "pt": "Só a vossa clemência\nAs pode remir\nDo fogo que arde\nSem as consumir.",
        "la": "Sola clementia tua\neas potest redimere\nab igne qui ardet\nnec eas consumit.",
        "pr": "SÓ-la klé-MÉN-tsí-a TU-a\nÉ-as PÓ-tést ré-DÍ-mé-ré\nab Í-nhé küí AR-dét\nnék É-as kón-SU-mít."
      },
      {
        "pt": "Fogo que formastes\nCom tais predicados\nPara expiação\nDos nossos pecados.",
        "la": "Ignis quem formasti\ntalibus virtutibus\nad expiationem\npeccatorum nostrorum.",
        "pr": "Í-nhís küém fór-MAS-tí\nTA-lí-bus vír-TU-tí-bus\nad éks-pí-a-tsí-Ó-ném\npék-ka-TÓ-rum nós-TRÓ-rum."
      },
      {
        "pt": "Muito mais ativo\nQue o calor do sol,\nPior que uma frágua,\nQue um vivo crisol.",
        "la": "Multo acrior\nquam calor solis,\npeior quam fornax,\nquam ardens crucibulum.",
        "pr": "MUL-tó A-krí-ór\nküam KA-lór SÓ-lís,\nPÉ-iór küam FÓR-naks,\nküam AR-déns kru-TCHÍ-bu-lum."
      },
      {
        "pt": "Supra o vosso Sangue,\nQue é tão meritório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\nqui tam meritorius est,\ndebitum animarum\nquae sunt in Purgatorio.",
        "pr": "SUP-plé-at SAN-güís TU-us,\nküí tam mé-rí-TÓ-rí-us ést,\nDÉ-bí-tum a-ní-MA-rum\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "pt": "Aplacai das chamas\nTambém o calor,\nDaquele tremendo\nFogo expiador.",
        "la": "Mitiga flammarum\netiam ardorem\nillius tremendi\nignis expiantis.",
        "pr": "MÍ-tí-ga flam-MA-rum\nÉ-tsí-am ar-DÓ-rém\níl-LÍ-us tré-MÉN-dí\nÍ-nhís éks-pí-AN-tís."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ró-DJÉ-mus DÉ-um\nLU-tchém é-TÉR-nam\npró Í-ís küí DÓR-mí-unt\nín KRÍS-tó IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "AU-dí, BÓ-né DÉ-us mí,\nank dé-pré-ka-tsí-Ó-ném\npró a-ní-MA-bus\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,",
        "pr": "óm-NÍ-pó-téns ét mí-ZÉ-rí-kórs DÉ-us ét DÓ-mí-né NÓS-tér, su-PRÉ-mé dó-mí-NA-tór ví-VÓ-rum ét mór-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pér ín-fí-NÍ-ta MÉ-rí-ta u-ní-DJÉ-ní-tí FÍ-lí-í TU-í, ét pér MA-nha MÉ-rí-ta SÉM-pér VÍR-djí-nís ma-RÍ-é, MA-trís É-ius, ét pér ÓM-ní-a MÉ-rí-ta bé-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kón-TCHÉ-dé pró-PÍ-tsí-us VÉ-ní-am pé-NA-rum küas MÉ-rént A-ní-mé fí-DÉ-lí-um dé-funk-TÓ-rum, pró KÜÍ-bus as PRÉ-tchés FUN-dí-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GA-té ét ín mí-zé-rí-KÓR-dí-a TU-a su-SHÉP-té, é-TÉR-na GLÓ-rí-a FRU-í VA-lé-ant, pér ÓM-ní-a SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "secao": "Terça",
        "secaoLatim": "Ad Tertiam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tó MÍ-kí pró-PÍ-tsí-us,\nsal-VA-tór MUN-dí,\nét a-ní-MA-bus SANK-tís\ndé LA-ku pró-FUN-dó."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-tí-mus a té\nPRÓMP-tam sa-LU-tém,\npré-ZÉR-tím ÍL-lís\nküé KU-ré NÓ-bís sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pér té,\nIÉ-zu, SUM-mum BÓ-num,\niam ré-küí-ÉS-kant\nín é-TÉR-num. A-mén."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Pai\nDe misericórdia,\nOnde resplandece\nA paz e a concórdia.",
        "la": "Salve, Pater\nmisericordiae,\nin quo resplendet\npax et concordia.",
        "pr": "SAL-vé, PA-tér\nmí-zé-rí-KÓR-dí-é,\nín küó rés-PLÉN-dét\npaks ét kón-KÓR-dí-a."
      },
      {
        "pt": "Por tal excelência\nQue em vós adoramos,\nSocorrei as almas,\nPor quem suplicamos.",
        "la": "Per tantam excellentiam\nquam in te adoramus,\nsubveni animabus\npro quibus supplicamus.",
        "pr": "pér TAN-tam ék-shél-LÉN-tsí-am\nküam ín té a-dó-RA-mus,\nSUB-vé-ní a-ní-MA-bus\npró KÜÍ-bus sup-plí-KA-mus."
      },
      {
        "pt": "Tão aferrolhadas,\nComo Manassés,\nMover não podem\nSuas mãos nem pés.",
        "la": "Tam vinctae,\nsicut Manasses,\nmovere non possunt\nmanus neque pedes.",
        "pr": "tam VÍNK-té,\nSÍ-kut ma-NAS-sés,\nmó-VÉ-ré nón PÓS-sunt\nMA-nus NÉ-küé PÉ-dés."
      },
      {
        "pt": "Privadas de verem\nAo grande Adonai,\nSeu eterno Rei,\nSeu divino Pai.",
        "la": "Privatae visione\nmagni Adonai,\nRegis sui aeterni,\nPatris sui divini.",
        "pr": "prí-VA-té ví-zí-Ó-né\nMA-nhí a-dó-NA-í,\nRÉ-djís SU-í é-TÉR-ní,\nPA-trís SU-í dí-VÍ-ní."
      },
      {
        "pt": "Mais penalizadas\nDo que Absalão,\nPor já não gozarem\nDe Deus a visão.",
        "la": "Magis afflictae\nquam Absalom,\nquia nondum fruuntur\nDei visione.",
        "pr": "MA-djís af-FLÍK-té\nküam AB-sa-lóm,\nKÜÍ-a NÓN-dum fru-UN-tur\nDÉ-í ví-zí-Ó-né."
      },
      {
        "pt": "Como o Santo Jó,\nTão amargamente\nLágrimas derramam\nPara Deus somente.",
        "la": "Sicut sanctus Iob,\ntam amare\nlacrimas fundunt\nad Deum solum.",
        "pr": "SÍ-kut SANK-tus iób,\ntam a-MA-ré\nLA-krí-mas FUN-dunt\nad DÉ-um SÓ-lum."
      },
      {
        "pt": "Qual o Rei Profeta,\nSeus olhos aflitos\nEstão já enfermos\nPor falta de espírito.",
        "la": "Sicut Rex Propheta,\noculi earum afflicti\niam languent\nprae defectu spiritus.",
        "pr": "SÍ-kut réks pró-FÉ-ta,\nÓ-ku-lí é-A-rum af-FLÍK-tí\niam LAN-güént\npré dé-FÉK-tu SPÍ-rí-tus."
      },
      {
        "pt": "Médico divino,\nSó vossa virtude\nPode dar às almas\nEterna saúde.",
        "la": "Medice divine,\nsola virtus tua\npotest animabus dare\naeternam salutem.",
        "pr": "MÉ-dí-tché dí-VÍ-né,\nSÓ-la VÍR-tus TU-a\nPÓ-tést a-ní-MA-bus DA-ré\né-TÉR-nam sa-LU-tém."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ró-DJÉ-mus DÉ-um\nLU-tchém é-TÉR-nam\npró Í-ís küí DÓR-mí-unt\nín KRÍS-tó IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "AU-dí, BÓ-né DÉ-us mí,\nank dé-pré-ka-tsí-Ó-ném\npró a-ní-MA-bus\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,",
        "pr": "óm-NÍ-pó-téns ét mí-ZÉ-rí-kórs DÉ-us ét DÓ-mí-né NÓS-tér, su-PRÉ-mé dó-mí-NA-tór ví-VÓ-rum ét mór-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pér ín-fí-NÍ-ta MÉ-rí-ta u-ní-DJÉ-ní-tí FÍ-lí-í TU-í, ét pér MA-nha MÉ-rí-ta SÉM-pér VÍR-djí-nís ma-RÍ-é, MA-trís É-ius, ét pér ÓM-ní-a MÉ-rí-ta bé-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kón-TCHÉ-dé pró-PÍ-tsí-us VÉ-ní-am pé-NA-rum küas MÉ-rént A-ní-mé fí-DÉ-lí-um dé-funk-TÓ-rum, pró KÜÍ-bus as PRÉ-tchés FUN-dí-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GA-té ét ín mí-zé-rí-KÓR-dí-a TU-a su-SHÉP-té, é-TÉR-na GLÓ-rí-a FRU-í VA-lé-ant, pér ÓM-ní-a SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "secao": "Sexta",
        "secaoLatim": "Ad Sextam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tó MÍ-kí pró-PÍ-tsí-us,\nsal-VA-tór MUN-dí,\nét a-ní-MA-bus SANK-tís\ndé LA-ku pró-FUN-dó."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-tí-mus a té\nPRÓMP-tam sa-LU-tém,\npré-ZÉR-tím ÍL-lís\nküé KU-ré NÓ-bís sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pér té,\nIÉ-zu, SUM-mum BÓ-num,\niam ré-küí-ÉS-kant\nín é-TÉR-num. A-mén."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, nosso\nDivino Mecenas,\nProtetor das almas\nQue estão entre penas.",
        "la": "Salve, noster\ndivine Maecenas,\nprotector animarum\nquae sunt in poenis.",
        "pr": "SAL-vé, NÓS-tér\ndí-VÍ-né mé-TCHÉ-nas,\npró-TÉK-tór a-ní-MA-rum\nküé sunt ín PÉ-nís."
      },
      {
        "pt": "Vós sois nosso irmão\nPela humanidade,\nNosso advogado\nCom a divindade.",
        "la": "Tu es frater noster\nper humanitatem,\nadvocatus noster\napud divinitatem.",
        "pr": "tu és FRA-tér NÓS-tér\npér u-ma-ní-TA-tém,\nad-vó-KA-tus NÓS-tér\nA-pud dí-ví-ní-TA-tém."
      },
      {
        "pt": "Derramai mil graças\nDessas vossas mãos\nSobre aquelas almas\nDos nossos irmãos.",
        "la": "Effunde mille gratias\nde manibus tuis\nsuper illas animas\nfratrum nostrorum.",
        "pr": "éf-FUN-dé MÍL-lé GRA-tsí-as\ndé MA-ní-bus TU-ís\nSU-pér ÍL-las A-ní-mas\nFRA-trum nós-TRÓ-rum."
      },
      {
        "pt": "Obrai, pois, com elas,\nJá com brevidade,\nUm gasto estupendo\nDe vossa bondade.",
        "la": "Fac ergo cum illis,\niam sine mora,\nstupendam largitionem\nbonitatis tuae.",
        "pr": "fak ÉR-gó kum ÍL-lís,\niam SÍ-né MÓ-ra,\nstu-PÉN-dam lar-djí-tsí-Ó-ném\nbó-ní-TA-tís TU-é."
      },
      {
        "pt": "Apressai as horas,\nChegai os momentos\nDe finalizarem\nSeus grandes tormentos.",
        "la": "Accelera horas,\nappropinqua momenta\nquibus finiantur\nmagna tormenta earum.",
        "pr": "at-TCHÉ-lé-ra Ó-ras,\nap-pró-PÍN-küa mó-MÉN-ta\nKÜÍ-bus fí-ní-AN-tur\nMA-nha tór-MÉN-ta é-A-rum."
      },
      {
        "pt": "Não vos recordeis\nDos tempos passados,\nQuando cometeram\nSeus grandes pecados.",
        "la": "Ne recorderis\ntemporum praeteritorum,\nquando commiserunt\npeccata sua magna.",
        "pr": "né ré-kór-DÉ-rís\nTÉM-pó-rum pré-té-rí-TÓ-rum,\nKÜAN-dó kóm-mí-ZÉ-runt\npék-KA-ta SU-a MA-nha."
      },
      {
        "pt": "Supra o vosso Sangue,\nTão satisfatório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\ntam satisfactorius,\ndebitum animarum\nquae sunt in Purgatorio.",
        "pr": "SUP-plé-at SAN-güís TU-us,\ntam sa-tís-fak-TÓ-rí-us,\nDÉ-bí-tum a-ní-MA-rum\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "pt": "Acabai as vossas\nCorreções fraternas,\nPara que já gozem\nDelícias eternas.",
        "la": "Perfice tuas\ncorrectiones fraternas,\nut iam fruantur\ndeliciis aeternis.",
        "pr": "PÉR-fí-tché TU-as\nkór-rék-tsí-Ó-nés fra-TÉR-nas,\nut iam fru-AN-tur\ndé-LÍ-tchí-ís é-TÉR-nís."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ró-DJÉ-mus DÉ-um\nLU-tchém é-TÉR-nam\npró Í-ís küí DÓR-mí-unt\nín KRÍS-tó IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "AU-dí, BÓ-né DÉ-us mí,\nank dé-pré-ka-tsí-Ó-ném\npró a-ní-MA-bus\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,",
        "pr": "óm-NÍ-pó-téns ét mí-ZÉ-rí-kórs DÉ-us ét DÓ-mí-né NÓS-tér, su-PRÉ-mé dó-mí-NA-tór ví-VÓ-rum ét mór-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pér ín-fí-NÍ-ta MÉ-rí-ta u-ní-DJÉ-ní-tí FÍ-lí-í TU-í, ét pér MA-nha MÉ-rí-ta SÉM-pér VÍR-djí-nís ma-RÍ-é, MA-trís É-ius, ét pér ÓM-ní-a MÉ-rí-ta bé-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kón-TCHÉ-dé pró-PÍ-tsí-us VÉ-ní-am pé-NA-rum küas MÉ-rént A-ní-mé fí-DÉ-lí-um dé-funk-TÓ-rum, pró KÜÍ-bus as PRÉ-tchés FUN-dí-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GA-té ét ín mí-zé-rí-KÓR-dí-a TU-a su-SHÉP-té, é-TÉR-na GLÓ-rí-a FRU-í VA-lé-ant, pér ÓM-ní-a SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "secao": "Noa",
        "secaoLatim": "Ad Nonam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tó MÍ-kí pró-PÍ-tsí-us,\nsal-VA-tór MUN-dí,\nét a-ní-MA-bus SANK-tís\ndé LA-ku pró-FUN-dó."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-tí-mus a té\nPRÓMP-tam sa-LU-tém,\npré-ZÉR-tím ÍL-lís\nküé KU-ré NÓ-bís sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pér té,\nIÉ-zu, SUM-mum BÓ-num,\niam ré-küí-ÉS-kant\nín é-TÉR-num. A-mén."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Cristo,\nPastor piedoso\nDas almas benditas\nDo lago penoso.",
        "la": "Salve, Christe,\nPastor pie\nanimarum benedictarum\nlacus poenalis.",
        "pr": "SAL-vé, KRÍS-té,\nPAS-tór PÍ-é\na-ní-MA-rum bé-né-dík-TA-rum\nLA-kus pé-NA-lís."
      },
      {
        "pt": "Libertai as almas,\nPastor sempiterno,\nDaquele lugar\nJunto do inferno.",
        "la": "Libera animas,\nPastor sempiterne,\nab illo loco\niuxta infernum.",
        "pr": "LÍ-bé-ra A-ní-mas,\nPAS-tór sém-pí-TÉR-né,\nab ÍL-ló LÓ-kó\nIUKS-ta ín-FÉR-num."
      },
      {
        "pt": "Qualquer dessas almas,\nQue pena terá!\nPorque no inferno\nQuem vos louvará?",
        "la": "Quaelibet harum animarum\nquam poenam habebit!\nNam in inferno\nquis te laudabit?",
        "pr": "küé-LÍ-bét A-rum a-ní-MA-rum\nküam PÉ-nam a-BÉ-bít!\nnam ín ín-FÉR-nó\nküís té lau-DA-bít?"
      },
      {
        "pt": "Nestas tristes almas,\nSenhor, acabai\nOs justos castigos\nDe Deus, vosso Pai.",
        "la": "In his animabus tristibus,\nDomine, fini\niusta supplicia\nDei Patris tui.",
        "pr": "ín ís a-ní-MA-bus TRÍS-tí-bus,\nDÓ-mí-né, FÍ-ní\nIUS-ta sup-PLÍ-tchí-a\nDÉ-í PA-trís TU-í."
      },
      {
        "pt": "Supra vosso Sangue,\nTão satisfatório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\ntam satisfactorius,\ndebitum animarum\nquae sunt in Purgatorio.",
        "pr": "SUP-plé-at SAN-güís TU-us,\ntam sa-tís-fak-TÓ-rí-us,\nDÉ-bí-tum a-ní-MA-rum\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "pt": "Quebrai, meu Jesus,\nPoderoso e forte,\nAquelas prisões\nDos laços da morte.",
        "la": "Frange, Iesu mi,\npotens et fortis,\nillos carceres\nvinculorum mortis.",
        "pr": "FRAN-djé, IÉ-zu mí,\nPÓ-téns ét FÓR-tís,\nÍL-lós KAR-tché-rés\nvín-ku-LÓ-rum MÓR-tís."
      },
      {
        "pt": "Seja o vosso braço\nO libertador\nDas almas que penam\nEm tanto rigor.",
        "la": "Sit brachium tuum\nliberator\nanimarum quae puniuntur\nin tanto rigore.",
        "pr": "sít BRA-kí-um TU-um\nlí-bé-RA-tór\na-ní-MA-rum küé pu-ní-UN-tur\nín TAN-tó rí-GÓ-ré."
      },
      {
        "pt": "Por vós finalize,\nJesus soberano,\nNestas tristes almas\nA pena do dano.",
        "la": "Per te finiatur,\nIesu summe,\nin his animabus tristibus\npoena damni.",
        "pr": "pér té fí-ní-A-tur,\nIÉ-zu SUM-mé,\nín ís a-ní-MA-bus TRÍS-tí-bus\nPÉ-na DAM-ní."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ró-DJÉ-mus DÉ-um\nLU-tchém é-TÉR-nam\npró Í-ís küí DÓR-mí-unt\nín KRÍS-tó IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "AU-dí, BÓ-né DÉ-us mí,\nank dé-pré-ka-tsí-Ó-ném\npró a-ní-MA-bus\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,",
        "pr": "óm-NÍ-pó-téns ét mí-ZÉ-rí-kórs DÉ-us ét DÓ-mí-né NÓS-tér, su-PRÉ-mé dó-mí-NA-tór ví-VÓ-rum ét mór-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pér ín-fí-NÍ-ta MÉ-rí-ta u-ní-DJÉ-ní-tí FÍ-lí-í TU-í, ét pér MA-nha MÉ-rí-ta SÉM-pér VÍR-djí-nís ma-RÍ-é, MA-trís É-ius, ét pér ÓM-ní-a MÉ-rí-ta bé-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kón-TCHÉ-dé pró-PÍ-tsí-us VÉ-ní-am pé-NA-rum küas MÉ-rént A-ní-mé fí-DÉ-lí-um dé-funk-TÓ-rum, pró KÜÍ-bus as PRÉ-tchés FUN-dí-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GA-té ét ín mí-zé-rí-KÓR-dí-a TU-a su-SHÉP-té, é-TÉR-na GLÓ-rí-a FRU-í VA-lé-ant, pér ÓM-ní-a SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "secao": "Vésperas",
        "secaoLatim": "Ad Vesperas"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tó MÍ-kí pró-PÍ-tsí-us,\nsal-VA-tór MUN-dí,\nét a-ní-MA-bus SANK-tís\ndé LA-ku pró-FUN-dó."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-tí-mus a té\nPRÓMP-tam sa-LU-tém,\npré-ZÉR-tím ÍL-lís\nküé KU-ré NÓ-bís sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pér té,\nIÉ-zu, SUM-mum BÓ-num,\niam ré-küí-ÉS-kant\nín é-TÉR-num. A-mén."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Filho\nDo Onipotente,\nCom as tristes almas,\nSempre tão clemente.",
        "la": "Salve, Fili\nOmnipotentis,\ncum animabus tristibus\nsemper tam clemens.",
        "pr": "SAL-vé, FÍ-lí\nóm-ní-pó-TÉN-tís,\nkum a-ní-MA-bus TRÍS-tí-bus\nSÉM-pér tam KLÉ-méns."
      },
      {
        "pt": "Tende compaixão\nDessas tristes almas,\nQue estão padecendo\nRigorosas chamas.",
        "la": "Miserere\nharum animarum tristium,\nquae patiuntur\nflammas rigorosas.",
        "pr": "mí-zé-RÉ-ré\nA-rum a-ní-MA-rum TRÍS-tí-um,\nküé pa-tsí-UN-tur\nFLAM-mas rí-gó-RÓ-zas."
      },
      {
        "pt": "Bem como as escuras\nDo rico avarento,\nPadecem as almas\nOutro igual tormento.",
        "la": "Sicut in tenebris\ndives avarus,\npatiuntur animae\nsimile tormentum.",
        "pr": "SÍ-kut ín TÉ-né-brís\nDÍ-vés a-VA-rus,\npa-tsí-UN-tur A-ní-mé\nSÍ-mí-lé tór-MÉN-tum."
      },
      {
        "pt": "Assim como cervos\nDos vales e montes,\nQuando sequiosos\nProcuram as fontes.",
        "la": "Sicut cervi\nvallium et montium,\ncum sitiunt,\nfontes requirunt;",
        "pr": "SÍ-kut TCHÉR-ví\nVAL-lí-um ét MÓN-tsí-um,\nkum SÍ-tsí-unt,\nFÓN-tés ré-KÜÍ-runt;"
      },
      {
        "pt": "Assim mesmo as almas\nQuerem excessivas\nSó a vós, meu Deus,\nFontes d’águas vivas.",
        "la": "ita et animae\nvehementer desiderant\nte solum, Deus meus,\nfontem aquae vivae.",
        "pr": "Í-ta ét A-ní-mé\nvé-é-MÉN-tér dé-ZÍ-dé-rant\nté SÓ-lum, DÉ-us MÉ-us,\nFÓN-tém A-küé VÍ-vé."
      },
      {
        "pt": "Mandai-lhes propício\nAs águas da graça,\nPara melhorarem\nDaquela desgraça.",
        "la": "Mitte eis propitius\naquas gratiae,\nut releventur\nab illa miseria.",
        "pr": "MÍT-té É-ís pró-PÍ-tsí-us\nA-küas GRA-tsí-é,\nut ré-lé-VÉN-tur\nab ÍL-la mí-ZÉ-rí-a."
      },
      {
        "pt": "O perdão das almas,\nSenhor, alcançai\nDas misericórdias\nDe Deus, vosso Pai.",
        "la": "Veniam animarum,\nDomine, impetra\na misericordiis\nDei Patris tui.",
        "pr": "VÉ-ní-am a-ní-MA-rum,\nDÓ-mí-né, ÍM-pé-tra\na mí-zé-rí-KÓR-dí-ís\nDÉ-í PA-trís TU-í."
      },
      {
        "pt": "Vosso Sangue seja\nPropiciatório,\nDe Deus para as almas\nLá no Purgatório.",
        "la": "Sanguis tuus sit\npropitiatorium\napud Deum pro animabus\nquae sunt in Purgatorio.",
        "pr": "SAN-güís TU-us sít\npró-pí-tsí-a-TÓ-rí-um\nA-pud DÉ-um pró a-ní-MA-bus\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ró-DJÉ-mus DÉ-um\nLU-tchém é-TÉR-nam\npró Í-ís küí DÓR-mí-unt\nín KRÍS-tó IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "AU-dí, BÓ-né DÉ-us mí,\nank dé-pré-ka-tsí-Ó-ném\npró a-ní-MA-bus\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,",
        "pr": "óm-NÍ-pó-téns ét mí-ZÉ-rí-kórs DÉ-us ét DÓ-mí-né NÓS-tér, su-PRÉ-mé dó-mí-NA-tór ví-VÓ-rum ét mór-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pér ín-fí-NÍ-ta MÉ-rí-ta u-ní-DJÉ-ní-tí FÍ-lí-í TU-í, ét pér MA-nha MÉ-rí-ta SÉM-pér VÍR-djí-nís ma-RÍ-é, MA-trís É-ius, ét pér ÓM-ní-a MÉ-rí-ta bé-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kón-TCHÉ-dé pró-PÍ-tsí-us VÉ-ní-am pé-NA-rum küas MÉ-rént A-ní-mé fí-DÉ-lí-um dé-funk-TÓ-rum, pró KÜÍ-bus as PRÉ-tchés FUN-dí-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GA-té ét ín mí-zé-rí-KÓR-dí-a TU-a su-SHÉP-té, é-TÉR-na GLÓ-rí-a FRU-í VA-lé-ant, pér ÓM-ní-a SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "secao": "Completas",
        "secaoLatim": "Ad Completorium"
      },
      {
        "pt": "Converta-nos Deus,\nA nós todos juntos,\nPara sufragarmos\nOs fiéis defuntos.",
        "la": "Convertat nos Deus,\nomnes simul,\nut suffragemur\nfidelibus defunctis.",
        "pr": "kón-VÉR-tat nós DÉ-us,\nÓM-nés SÍ-mul,\nut suf-fra-DJÉ-mur\nfí-DÉ-lí-bus dé-FUNK-tís."
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tó MÍ-kí pró-PÍ-tsí-us,\nsal-VA-tór MUN-dí,\nét a-ní-MA-bus SANK-tís\ndé LA-ku pró-FUN-dó."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-tí-mus a té\nPRÓMP-tam sa-LU-tém,\npré-ZÉR-tím ÍL-lís\nküé KU-ré NÓ-bís sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pér té,\nIÉ-zu, SUM-mum BÓ-num,\niam ré-küí-ÉS-kant\nín é-TÉR-num. A-mén."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Esposo\nDas almas fiéis\nQue estão padecendo\nTormentos cruéis.",
        "la": "Salve, Sponse\nanimarum fidelium\nquae patiuntur\ntormenta crudelia.",
        "pr": "SAL-vé, SPÓN-sé\na-ní-MA-rum fí-DÉ-lí-um\nküé pa-tsí-UN-tur\ntór-MÉN-ta kru-DÉ-lí-a."
      },
      {
        "pt": "Olhai compassivo\nPara as fadigas\nDessas que não são\nVossas inimigas.",
        "la": "Respice misericors\nlabores\nharum quae non sunt\ninimicae tuae.",
        "pr": "RÉS-pí-tché mí-ZÉ-rí-kórs\nla-BÓ-rés\nA-rum küé nón sunt\ní-ní-MÍ-tché TU-é."
      },
      {
        "pt": "Mesmo assim vos amam\nEm tal padecer,\nSem aqueles toques\nDe doce prazer.",
        "la": "Etiam sic te amant\nin tali passione,\nsine illis tactibus\ndulcis delectationis.",
        "pr": "É-tsí-am sík té A-mant\nín TA-lí pas-sí-Ó-né,\nSÍ-né ÍL-lís tak-TÍ-bus\nDUL-tchís dé-lék-ta-tsí-Ó-nís."
      },
      {
        "pt": "Como as virgens loucas\nForam imprudentes,\nPerdoai as suas\nAções negligentes.",
        "la": "Sicut virgines fatuae\nimprudentes fuerunt,\nignosce earum\nactionibus negligentibus.",
        "pr": "SÍ-kut VÍR-djí-nés FA-tu-é\ním-pru-DÉN-tés fu-É-runt,\ní-NHÓ-shé é-A-rum\nak-tsí-Ó-ní-bus né-glí-DJÉN-tí-bus."
      },
      {
        "pt": "Celebrai depressa\nAs núpcias eternas\nCom aquelas almas\nHumildes e ternas.",
        "la": "Celebra cito\nnuptias aeternas\ncum illis animabus\nhumilibus et teneris.",
        "pr": "TCHÉ-lé-bra TCHÍ-tó\nNUP-tsí-as é-TÉR-nas\nkum ÍL-lís a-ní-MA-bus\nu-MÍ-lí-bus ét TÉ-né-rís."
      },
      {
        "pt": "Conduzi-as logo\nÀ feliz herança\nDa vossa suprema\nBem-aventurança.",
        "la": "Duc eas mox\nad felicem hereditatem\ntuae supremae\nbeatitudinis.",
        "pr": "duk É-as móks\nad fé-LÍ-tchém é-ré-dí-TA-tém\nTU-é su-PRÉ-mé\nbé-a-tí-TU-dí-nís."
      },
      {
        "pt": "Transportai-as já,\nSem mais dilação,\nPara os tabernáculos\nDa santa Sião.",
        "la": "Transfer eas iam,\nsine ulla dilatione,\nin tabernacula\nsanctae Sion.",
        "pr": "TRANS-fér É-as iam,\nSÍ-né UL-la dí-la-tsí-Ó-né,\nín ta-bér-NA-ku-la\nSANK-té SÍ-ón."
      },
      {
        "pt": "Por vós gozem elas\nSem maior detença\nOs doces efeitos\nDa vossa presença.",
        "la": "Per te fruantur\nsine longiore mora\ndulcibus effectibus\npraesentiae tuae.",
        "pr": "pér té fru-AN-tur\nSÍ-né lón-djí-Ó-ré MÓ-ra\nDUL-tchí-bus éf-FÉK-tí-bus\npré-ZÉN-tsí-é TU-é."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ró-DJÉ-mus DÉ-um\nLU-tchém é-TÉR-nam\npró Í-ís küí DÓR-mí-unt\nín KRÍS-tó IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "AU-dí, BÓ-né DÉ-us mí,\nank dé-pré-ka-tsí-Ó-ném\npró a-ní-MA-bus\nküé sunt ín pur-ga-TÓ-rí-ó."
      },
      {
        "rubrica": "Pai Nosso… Ave Maria…"
      },
      {
        "rotulo": "Oração"
      },
      {
        "pt": "Onipotente e misericordioso Deus e Senhor nosso, supremo dominador dos vivos e dos mortos,",
        "la": "Omnipotens et misericors Deus et Domine noster, supreme dominator vivorum et mortuorum,",
        "pr": "óm-NÍ-pó-téns ét mí-ZÉ-rí-kórs DÉ-us ét DÓ-mí-né NÓS-tér, su-PRÉ-mé dó-mí-NA-tór ví-VÓ-rum ét mór-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pér ín-fí-NÍ-ta MÉ-rí-ta u-ní-DJÉ-ní-tí FÍ-lí-í TU-í, ét pér MA-nha MÉ-rí-ta SÉM-pér VÍR-djí-nís ma-RÍ-é, MA-trís É-ius, ét pér ÓM-ní-a MÉ-rí-ta bé-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kón-TCHÉ-dé pró-PÍ-tsí-us VÉ-ní-am pé-NA-rum küas MÉ-rént A-ní-mé fí-DÉ-lí-um dé-funk-TÓ-rum, pró KÜÍ-bus as PRÉ-tchés FUN-dí-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GA-té ét ín mí-zé-rí-KÓR-dí-a TU-a su-SHÉP-té, é-TÉR-na GLÓ-rí-a FRU-í VA-lé-ant, pér ÓM-ní-a SÉ-ku-la sé-ku-LÓ-rum. A-mén."
      },
      {
        "secao": "Oferecimento",
        "secaoLatim": "Commendatio"
      },
      {
        "pt": "Nós vos oferecemos,\nÓ bom Deus propício,\nPelas tristes almas,\nEste breve ofício.",
        "la": "Offerimus tibi,\no bone Deus propitie,\npro animabus tristibus\nhoc breve officium.",
        "pr": "óf-FÉ-rí-mus TÍ-bí,\nó BÓ-né DÉ-us pró-PÍ-tsí-é,\npró a-ní-MA-bus TRÍS-tí-bus\nók BRÉ-vé óf-FÍ-tchí-um."
      },
      {
        "pt": "Vós que sabeis tudo\nQuanto nós pensamos,\nBem sabeis que almas\nHoje sufragamos.",
        "la": "Tu qui scis omnia\nquae cogitamus,\nbene scis pro quibus animabus\nhodie suffragamur.",
        "pr": "tu küí shís ÓM-ní-a\nküé kó-djí-TA-mus,\nBÉ-né shís pró KÜÍ-bus a-ní-MA-bus\nÓ-dí-é suf-fra-GA-mur."
      },
      {
        "pt": "Participem todas\nPor vossa bondade,\nConforme a justiça\nE a caridade.",
        "la": "Participes sint omnes\nper bonitatem tuam,\nsecundum iustitiam\net caritatem.",
        "pr": "par-TÍ-tchí-pés sínt ÓM-nés\npér bó-ní-TA-tém TU-am,\nsé-KUN-dum ius-TÍ-tsí-am\nét ka-rí-TA-tém."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nEm paz já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\nin pace iam requiescant\nin aeternum. Amen.",
        "pr": "ut pér té,\nIÉ-zu, SUM-mum BÓ-num,\nín PA-tché iam ré-küí-ÉS-kant\nín é-TÉR-num. A-mén."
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
        "pr": "RÉ-küí-ém é-TÉR-nam DÓ-na É-ís, DÓ-mí-né,\nét luks pér-PÉ-tu-a LU-tché-at É-ís.",
        "vr": "V"
      },
      {
        "pt": "Descansem em paz. Amém.",
        "la": "Requiescant in pace. Amen.",
        "pr": "ré-küí-ÉS-kant ín PA-tché. A-mén.",
        "vr": "R"
      },
      {
        "rotulo": "Oração de Santa Gertrudes"
      },
      {
        "pt": "Eterno Pai, eu vos ofereço o preciosíssimo Sangue de vosso divino Filho Jesus, em união com todas as Santas Missas celebradas hoje em todo o mundo,",
        "la": "Pater aeterne, offero tibi pretiosissimum Sanguinem divini Filii tui Iesu, in unione cum omnibus sanctis Missis hodie in toto mundo celebratis,",
        "pr": "PA-tér é-TÉR-né, ÓF-fé-ró TÍ-bí pré-tsí-ó-ZÍS-sí-mum SAN-güí-ném dí-VÍ-ní FÍ-lí-í TU-í IÉ-zu, ín u-ní-Ó-né kum ÓM-ní-bus SANK-tís MÍS-sís Ó-dí-é ín TÓ-tó MUN-dó tché-lé-BRA-tís,"
      },
      {
        "pt": "pelas almas do Purgatório, pelos pecadores em toda parte, pelos pecadores da Igreja universal, pelos de minha casa e pelos meus vizinhos. Amém.",
        "la": "pro animabus in Purgatorio, pro peccatoribus ubique, pro peccatoribus in universali Ecclesia, pro iis qui sunt in domo mea et pro vicinis meis. Amen.",
        "pr": "pró a-ní-MA-bus ín pur-ga-TÓ-rí-ó, pró pék-ka-TÓ-rí-bus u-BÍ-küé, pró pék-ka-TÓ-rí-bus ín u-ní-vér-SA-lí ék-KLÉ-zí-a, pró Í-ís küí sunt ín DÓ-mó MÉ-a ét pró ví-TCHÍ-nís MÉ-ís. A-mén."
      },
      {
        "rotulo": "Intenção final"
      },
      {
        "pt": "Senhor Deus, recebei estas orações em favor de todos os fiéis defuntos. Lembrai-vos daqueles que partiram desta vida e concedei-lhes, por vossa misericórdia, o perdão, a purificação e a entrada na alegria eterna.",
        "la": "Domine Deus, suscipe has preces pro omnibus fidelibus defunctis. Recordare eorum qui ex hac vita migraverunt, et concede eis, pro tua misericordia, veniam, purificationem et ingressum in gaudium aeternum.",
        "pr": "DÓ-mí-né DÉ-us, SU-shí-pé as PRÉ-tchés pró ÓM-ní-bus fí-DÉ-lí-bus dé-FUNK-tís. ré-kór-DA-ré é-Ó-rum küí éks ak VÍ-ta mí-gra-VÉ-runt, ét kón-TCHÉ-dé É-ís, pró TU-a mí-zé-rí-KÓR-dí-a, VÉ-ní-am, pu-rí-fí-ka-tsí-Ó-ném ét ín-GRÉS-sum ín GAU-dí-um é-TÉR-num."
      },
      {
        "pt": "Pela intercessão da Santíssima Virgem Maria, de São José e de todos os santos, acolhei em vosso Reino aqueles que adormeceram na esperança da ressurreição.",
        "la": "Intercedente beatissima Virgine Maria, sancto Ioseph et omnibus Sanctis, suscipe in regnum tuum eos qui in spe resurrectionis obdormierunt.",
        "pr": "ín-tér-tché-DÉN-té bé-a-TÍS-sí-ma VÍR-djí-né ma-RÍ-a, SANK-tó IÓ-zéf ét ÓM-ní-bus SANK-tís, SU-shí-pé ín RÉ-nhum TU-um É-ós küí ín spé ré-zur-rék-tsí-Ó-nís ób-dór-mí-É-runt."
      },
      {
        "pt": "Que as almas dos fiéis defuntos, pela misericórdia de Deus, descansem em paz. Amém.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace. Amen.",
        "pr": "fí-DÉ-lí-um A-ní-mé pér mí-zé-rí-KÓR-dí-am DÉ-í ré-küí-ÉS-kant ín PA-tché. A-mén."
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
        "pr": "bé-né-DÍ-tchí-té.",
        "vr": "V"
      },
      {
        "pt": "Abençoai.",
        "la": "Benedicite.",
        "pr": "bé-né-DÍ-tchí-té.",
        "vr": "R"
      },
      {
        "pt": "Os olhos de todos esperam em Vós, Senhor.",
        "la": "Oculi omnium in te sperant, Domine.",
        "pr": "Ó-ku-lí ÓM-ní-um ín té SPÉ-rant, DÓ-mí-né.",
        "vr": "V"
      },
      {
        "pt": "E Vós lhes dais o alimento no tempo oportuno.",
        "la": "Et tu das illis escam in tempore opportuno.",
        "pr": "ét tu das ÍL-lís ÉS-kam ín TÉM-pó-ré óp-pór-TU-nó.",
        "vr": "R"
      },
      {
        "pt": "Abri a Vossa mão.",
        "la": "Aperis tu manum tuam.",
        "pr": "A-pé-rís tu MA-num TU-am.",
        "vr": "V"
      },
      {
        "pt": "E saciai todos os seres vivos com a Vossa bênção.",
        "la": "Et imples omne animal benedictione.",
        "pr": "ét ÍM-plés ÓM-né A-ní-mal bé-né-dík-tsí-Ó-né.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ó-RÉ-mus."
      },
      {
        "pt": "Abençoai, Senhor, a nós e a estes dons que vamos receber de Vossa generosidade. Por Cristo, nosso Senhor.",
        "la": "Benedic, Domine, nos et haec tua dona, quae de tua largitate sumus sumpturi. Per Christum Dominum nostrum.",
        "pr": "BÉ-né-dík, DÓ-mí-né, nós ét ék TU-a DÓ-na, küé dé TU-a lar-djí-TA-té SU-mus sump-TU-rí. pér KRÍS-tum DÓ-mí-num NÓS-trum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén.",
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
        "pr": "A-djí-mus TÍ-bí GRA-tsí-as, óm-NÍ-pó-téns DÉ-us, pró u-ní-VÉR-sís bé-né-FÍ-tchí-ís TU-ís.",
        "vr": "V"
      },
      {
        "pt": "Vós que viveis e reinais pelos séculos dos séculos. Amém.",
        "la": "Qui vivis et regnas in saecula saeculorum. Amen.",
        "pr": "küí VÍ-vís ét RÉ-nhas ín SÉ-ku-la sé-ku-LÓ-rum. A-mén.",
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
        "la": "Angele Dei, qui custos es mei,",
        "pr": "AN-djé-lé DÉ-í, küí KUS-tós és MÉ-í,"
      },
      {
        "pt": "se a ti me confiou a piedade divina,",
        "la": "me tibi commissum pietate superna",
        "pr": "mé TÍ-bí kóm-MÍS-sum pí-é-TA-té su-PÉR-na"
      },
      {
        "pt": "sempre me rege, me guarda, me governa e ilumina. Amém.",
        "la": "illumina, custodi, rege et guberna. Amen.",
        "pr": "íl-LU-mí-na, kus-TÓ-dí, RÉ-djé ét gu-BÉR-na. A-mén."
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
        "la": "Mater mea, Regina et Domina, Domina nostra Gratiarum;",
        "pr": "MA-tér MÉ-a, ré-DJÍ-na ét DÓ-mí-na, DÓ-mí-na NÓS-tra gra-tsí-A-rum;"
      },
      {
        "pt": "todos os santos anjos, especialmente o meu santo Anjo da Guarda;",
        "la": "omnes sancti Angeli, praesertim sancte Angele Custos meus;",
        "pr": "ÓM-nés SANK-tí AN-djé-lí, pré-ZÉR-tím SANK-té AN-djé-lé KUS-tós MÉ-us;"
      },
      {
        "pt": "todos os santos e santas de Deus, especialmente São Francisco de Assis, Santa Clara de Assis, São Padre Pio, São João da Cruz, Santa Teresa de Ávila, Santa Teresinha do Menino Jesus,",
        "la": "omnes Sancti et Sanctae Dei, praesertim sancte Francisce Assisiensis, sancta Clara Assisiensis, sancte Pie a Pietrelcina, sancte Ioannes a Cruce, sancta Teresia Abulensis, sancta Teresia a Iesu Infante,",
        "pr": "ÓM-nés SANK-tí ét SANK-té DÉ-í, pré-ZÉR-tím SANK-té fran-TCHÍ-shé as-sí-zí-ÉN-sís, SANK-ta KLA-ra as-sí-zí-ÉN-sís, SANK-té PÍ-é a pí-é-trél-TCHÍ-na, SANK-té ió-AN-nés a KRU-tché, SANK-ta té-RÉ-zí-a a-bu-LÉN-sís, SANK-ta té-RÉ-zí-a a IÉ-zu ín-FAN-té,"
      },
      {
        "pt": "São João Maria Vianney, Santo Antônio de Pádua, São John Henry Newman, São Carlo Acutis, Santa Filomena e Santa Gemma Galgani;",
        "la": "sancte Ioannes Maria Vianney, sancte Antoni Patavine, sancte Ioannes Henrice Neuman, sancte Carole Acutis, sancta Philumena et sancta Gemma Galgani;",
        "pr": "SANK-té ió-AN-nés ma-RÍ-a ví-AN-né-í, SANK-té an-TÓ-ní pa-ta-VÍ-né, SANK-té ió-AN-nés én-RÍ-tché NÉ-u-man, SANK-té KA-ró-lé a-KU-tís, SANK-ta fí-lu-MÉ-na ét SANK-ta DJÉM-ma gal-GA-ní;"
      },
      {
        "pt": "todos os santos mártires, bem como os santos anônimos e desconhecidos, que contemplam a face de Deus;",
        "la": "omnes sancti Martyres, necnon sancti ignoti et incogniti, qui faciem Dei contemplantur;",
        "pr": "ÓM-nés SANK-tí MAR-tí-rés, NÉK-nón SANK-tí í-NHÓ-tí ét ín-KÓ-nhí-tí, küí FA-tchí-ém DÉ-í kón-tém-PLAN-tur;"
      },
      {
        "pt": "São José e todas as santas almas do Purgatório:",
        "la": "sancte Ioseph et omnes sanctae animae in Purgatorio:",
        "pr": "SANK-té IÓ-zéf ét ÓM-nés SANK-té A-ní-mé ín pur-ga-TÓ-rí-ó:"
      },
      {
        "pt": "Rogai por mim!",
        "la": "Orate pro me!",
        "pr": "ó-RA-té pró mé!",
        "destaque": true
      },
      {
        "pt": "Pelas mãos santíssimas da Virgem Maria, apresentai minhas súplicas à Santíssima Trindade: Deus Pai, Deus Filho e Deus Espírito Santo.",
        "la": "Per sanctissimas manus Virginis Mariae, preces meas offerte sanctissimae Trinitati: Deo Patri, Deo Filio et Deo Spiritui Sancto.",
        "pr": "pér sank-TÍS-sí-mas MA-nus VÍR-djí-nís ma-RÍ-é, PRÉ-tchés MÉ-as óf-FÉR-té sank-TÍS-sí-mé trí-ní-TA-tí: DÉ-ó PA-trí, DÉ-ó FÍ-lí-ó ét DÉ-ó spí-RÍ-tu-í SANK-tó."
      },
      {
        "pt": "Que, apesar de minha miséria, fraqueza e indignidade, pela infinita misericórdia divina, eu alcance a graça de me tornar santo.",
        "la": "Ut, non obstante miseria, infirmitate et indignitate mea, per infinitam misericordiam divinam, gratiam consequar ut sanctus fiam.",
        "pr": "ut, nón óbs-TAN-té mí-ZÉ-rí-a, ín-fír-mí-TA-té ét ín-dí-nhí-TA-té MÉ-a, pér ín-fí-NÍ-tam mí-zé-rí-KÓR-dí-am dí-VÍ-nam, GRA-tsí-am KÓN-sé-küar ut SANK-tus FÍ-am."
      },
      {
        "pt": "Senhor, fazei-me santo, ainda que me custe a vida.",
        "la": "Domine, fac me sanctum, etiam si mihi vita constet.",
        "pr": "DÓ-mí-né, fak mé SANK-tum, É-tsí-am sí MÍ-kí VÍ-ta KÓNS-tét.",
        "destaque": true
      },
      {
        "pt": "Que eu não anteponha coisa alguma à vossa vontade, não me aparte jamais de vossa graça e, perseverando até o fim, alcance a santidade para a qual me chamastes.",
        "la": "Ut nihil voluntati tuae anteponam, numquam a gratia tua recedam, et, usque in finem perseverans, sanctitatem consequar ad quam me vocasti.",
        "pr": "ut NÍ-kíl vó-lun-TA-tí TU-é an-té-PÓ-nam, NUM-küam a GRA-tsí-a TU-a ré-TCHÉ-dam, ét, US-küé ín FÍ-ném pér-sé-VÉ-rans, sank-tí-TA-tém KÓN-sé-küar ad küam mé vó-KAS-tí."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "A-mén."
      }
    ]
  }
];
