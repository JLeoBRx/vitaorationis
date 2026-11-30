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
        pr: "Per sínhum Krútchis"
      },
      {
        pt: "livrai-nos, Deus, Nosso Senhor, dos nossos inimigos.",
        la: "de inimicis nostris libera nos, Deus noster.",
        pr: "de‿inimítchis nóstris líbera nos, Déus nóster."
      },
      {
        pt: "Em nome do Pai e do Filho e do Espírito Santo.",
        la: "In nomine Patris, et Filii, et Spiritus Sancti.",
        pr: "In nómine Pátris, et Fílii, et Spíritus Sánkti."
      },
      {
        pt: "Amém.",
        la: "Amen.",
        pr: "Ámen."
      }
    ]
  },
  {
    id: "pai-nosso",
    titulo: "Pai Nosso",
    tituloLatim: "Pater Noster",
    versos: [
      {
        pt: "Pai nosso, que estais nos céus,",
        la: "Pater noster, qui es in caelis,",
        pr: "Páter nóster, kui‿és in tchélis,"
      },
      {
        pt: "santificado seja o vosso nome;",
        la: "sanctificetur nomen tuum.",
        pr: "sanktifitchétur nómen túum."
      },
      {
        pt: "venha a nós o vosso reino;",
        la: "Adveniat regnum tuum.",
        pr: "Advéniat rénhum túum."
      },
      {
        pt: "seja feita a vossa vontade,",
        la: "Fiat voluntas tua,",
        pr: "Fíat volúntas túa,"
      },
      {
        pt: "assim na terra como no céu.",
        la: "sicut in caelo et in terra.",
        pr: "sícut‿in tchélo‿et‿in térra."
      },
      {
        pt: "O pão nosso de cada dia nos dai hoje;",
        la: "Panem nostrum quotidianum da nobis hodie;",
        pr: "Pánem nóstrum kuotidiánum da nóbis ódie;"
      },
      {
        pt: "perdoai-nos as nossas ofensas,",
        la: "et dimitte nobis debita nostra,",
        pr: "et dimítte nóbis débita nóstra,"
      },
      {
        pt: "assim como nós perdoamos a quem nos tem ofendido;",
        la: "sicut et nos dimittimus debitoribus nostris;",
        pr: "sícut‿et nos dimíttimus debitóribus nóstris;"
      },
      {
        pt: "e não nos deixeis cair em tentação,",
        la: "et ne nos inducas in tentationem,",
        pr: "et ne nos‿indúcas‿in tentatsiónem,"
      },
      {
        pt: "mas livrai-nos do mal.",
        la: "sed libera nos a malo.",
        pr: "sed líbera nos‿a málo."
      },
      {
        pt: "Amém.",
        la: "Amen.",
        pr: "Ámen."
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
        pr: "Áve María, grátsia pléna,"
      },
      {
        pt: "o Senhor é convosco;",
        la: "Dominus tecum.",
        pr: "Dóminus tékum."
      },
      {
        pt: "bendita sois vós entre as mulheres,",
        la: "Benedicta tu in mulieribus,",
        pr: "Benedíkta tu‿in muliéribus,"
      },
      {
        pt: "e bendito é o fruto do vosso ventre, Jesus.",
        la: "et benedictus fructus ventris tui, Iesus.",
        pr: "et benedíktus frúktus véntris túi, Iézus."
      },
      {
        pt: "Santa Maria, Mãe de Deus,",
        la: "Sancta Maria, Mater Dei,",
        pr: "Sánkta María, Máter Déi,"
      },
      {
        pt: "rogai por nós, pecadores,",
        la: "ora pro nobis peccatoribus,",
        pr: "óra pro nóbis pekkatóribus,"
      },
      {
        pt: "agora e na hora da nossa morte.",
        la: "nunc et in hora mortis nostrae.",
        pr: "nunk‿et‿in óra mórtis nóstre."
      },
      {
        pt: "Amém.",
        la: "Amen.",
        pr: "Ámen."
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
        pr: "Glória Pátri, et Fílio, et Spirítui Sánkto."
      },
      {
        pt: "Como era no princípio, agora e sempre,",
        la: "Sicut erat in principio, et nunc, et semper,",
        pr: "Sícut‿érat‿in printchípio, et nunk, et sémper,"
      },
      {
        pt: "pelos séculos dos séculos. Amém.",
        la: "et in saecula saeculorum. Amen.",
        pr: "et‿in sékula sekulórum. Ámen."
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
        pr: "Krédo‿in Déum Pátrem omnipoténtem,"
      },
      {
        pt: "criador do céu e da terra;",
        la: "Creatorem caeli et terrae.",
        pr: "Kreatórem tchéli‿et térre."
      },
      {
        pt: "e em Jesus Cristo, seu único Filho, nosso Senhor;",
        la: "Et in Iesum Christum, Filium eius unicum, Dominum nostrum,",
        pr: "Et‿in Iézum Krístum, Fílium éius únikum, Dóminum nóstrum,"
      },
      {
        pt: "que foi concebido pelo poder do Espírito Santo;",
        la: "qui conceptus est de Spiritu Sancto,",
        pr: "kui kontchéptus‿est de Spíritu Sánkto,"
      },
      {
        pt: "nasceu da Virgem Maria;",
        la: "natus ex Maria Virgine,",
        pr: "nátus‿eks María Vírdjine,"
      },
      {
        pt: "padeceu sob Pôncio Pilatos,",
        la: "passus sub Pontio Pilato,",
        pr: "pássus sub Póntsio Piláto,"
      },
      {
        pt: "foi crucificado, morto e sepultado;",
        la: "crucifixus, mortuus, et sepultus,",
        pr: "krutchifíksus, mórtuus, et sepúltus,"
      },
      {
        pt: "desceu à mansão dos mortos;",
        la: "descendit ad inferos,",
        pr: "dechéndit ad‿ínferos,"
      },
      {
        pt: "ressuscitou ao terceiro dia;",
        la: "tertia die resurrexit a mortuis,",
        pr: "tértsia díe resurréksit‿a mórtuis,"
      },
      {
        pt: "subiu aos céus;",
        la: "ascendit ad caelos,",
        pr: "achéndit ad tchélos,"
      },
      {
        pt: "está sentado à direita de Deus Pai todo-poderoso,",
        la: "sedet ad dexteram Dei Patris omnipotentis,",
        pr: "sédet ad déksteram Déi Pátris omnipoténtis,"
      },
      {
        pt: "donde há de vir a julgar os vivos e os mortos.",
        la: "inde venturus est iudicare vivos et mortuos.",
        pr: "índe ventúrus‿est iudikáre vívos et mórtuos."
      },
      {
        pt: "Creio no Espírito Santo,",
        la: "Credo in Spiritum Sanctum,",
        pr: "Krédo‿in Spíritum Sánktum,"
      },
      {
        pt: "na santa Igreja católica,",
        la: "sanctam Ecclesiam catholicam,",
        pr: "sánktam Ekléziam katólikam,"
      },
      {
        pt: "na comunhão dos santos,",
        la: "sanctorum communionem,",
        pr: "sanktórum kommuniónem,"
      },
      {
        pt: "na remissão dos pecados,",
        la: "remissionem peccatorum,",
        pr: "remissiónem pekkatórum,"
      },
      {
        pt: "na ressurreição da carne,",
        la: "carnis resurrectionem,",
        pr: "kárnis resurrektsiónem,"
      },
      {
        pt: "na vida eterna. Amém.",
        la: "vitam aeternam. Amen.",
        pr: "vítam etérnam. Ámen."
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
        pr: "Sálve, Redjína, Máter mizerikórdie,"
      },
      {
        pt: "vida, doçura e esperança nossa, salve!",
        la: "vita, dulcedo, et spes nostra, salve.",
        pr: "víta, dultchédo, et spes nóstra, sálve."
      },
      {
        pt: "A vós bradamos, os degredados filhos de Eva.",
        la: "Ad te clamamus, exsules filii Hevae.",
        pr: "Ad‿te klamámus, éksules fílii Éve."
      },
      {
        pt: "A vós suspiramos, gemendo e chorando neste vale de lágrimas.",
        la: "Ad te suspiramus, gementes et flentes in hac lacrimarum valle.",
        pr: "Ad‿te suspirámus, djeméntes et fléntes in‿ák lakrimárum válle."
      },
      {
        pt: "Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei.",
        la: "Eia, ergo, advocata nostra, illos tuos misericordes oculos ad nos converte.",
        pr: "Éia, érgo, advokáta nóstra, íllos túos mizerikórdes ókulos ad nos kónverte."
      },
      {
        pt: "E depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre.",
        la: "Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende.",
        pr: "Et Iézum, benedíktum frúktum véntris túi, nóbis post‿ók eksílium osténde."
      },
      {
        pt: "Ó clemente, ó piedosa, ó doce sempre Virgem Maria.",
        la: "O clemens, O pia, O dulcis Virgo Maria.",
        pr: "O klémens, o pía, o dúltchis Vírdjo María."
      },
      {
        pt: "Rogai por nós, santa Mãe de Deus.",
        la: "Ora pro nobis, sancta Dei Genetrix.",
        pr: "Óra pro nóbis, sánkta Déi Djenétriks.",
        vr: "V"
      },
      {
        pt: "Para que sejamos dignos das promessas de Cristo.",
        la: "Ut digni efficiamur promissionibus Christi.",
        pr: "Ut dínhi effitchiámur promissiónibus Krísti.",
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
        "pr": "Ángelus Dómini nuntsiávit Maríe.",
        "vr": "V"
      },
      {
        "pt": "E ela concebeu do Espírito Santo.",
        "la": "Et concepit de Spiritu Sancto.",
        "pr": "Et kontchépit de Spíritu Sánkto.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Eis aqui a serva do Senhor.",
        "la": "Ecce ancilla Domini.",
        "pr": "Éttche‿antchílla Dómini.",
        "vr": "V"
      },
      {
        "pt": "Faça-se em mim segundo a vossa palavra.",
        "la": "Fiat mihi secundum verbum tuum.",
        "pr": "Fíat míki sekúndum vérbum túum.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "E o Verbo se fez carne.",
        "la": "Et Verbum caro factum est.",
        "pr": "Et Vérbum káro fáktum‿est.",
        "vr": "V"
      },
      {
        "pt": "E habitou entre nós.",
        "la": "Et habitavit in nobis.",
        "pr": "Et‿abitávit‿in nóbis.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "pr": "Óra pro nóbis, sánkta Déi Djenétriks.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "pr": "Ut dínhi effitchiámur promissiónibus Krísti.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "Orémus."
      },
      {
        "pt": "Infundi, Senhor, como vos pedimos, a vossa graça em nossas almas,",
        "la": "Gratiam tuam, quaesumus, Domine, mentibus nostris infunde;",
        "pr": "Grátsiam túam, kuézumus, Dómine, méntibus nóstris infúnde;"
      },
      {
        "pt": "para que nós, que pela anunciação do Anjo conhecemos a encarnação de Jesus Cristo, vosso Filho,",
        "la": "ut qui, Angelo nuntiante, Christi Filii tui incarnationem cognovimus,",
        "pr": "ut kui, Ángelo nuntsiánte, Krísti Fílii túi inkarnatsiónem konhóvimus,"
      },
      {
        "pt": "por sua paixão e morte na cruz sejamos conduzidos à glória da ressurreição.",
        "la": "per passionem eius et crucem ad resurrectionis gloriam perducamur.",
        "pr": "per passiónem éius et krútchem ad resurrektsiónis glóriam perdukámur."
      },
      {
        "pt": "Pelo mesmo Cristo, Senhor nosso. Amém.",
        "la": "Per eundem Christum Dominum nostrum. Amen.",
        "pr": "Per eúndem Krístum Dóminum nóstrum. Ámen."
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
        "pr": "Áve máris stélla,\nDéi Máter álma,"
      },
      {
        "pt": "e sempre Virgem,\nfeliz porta do céu.",
        "la": "atque semper Virgo,\nfelix caeli porta.",
        "pr": "átkue sémper Vírdjo,\nféliks tchéli pórta."
      },
      {
        "pt": "Recebendo aquele Ave\nda boca de Gabriel,",
        "la": "Sumens illud Ave\nGabrielis ore,",
        "pr": "Súmens íllud Áve\nGabriélis óre,"
      },
      {
        "pt": "firma-nos na paz,\nmudando o nome de Eva.",
        "la": "funda nos in pace,\nmutans Evae nomen.",
        "pr": "fúnda nos‿in pátche,\nmútans Éve nómen."
      },
      {
        "pt": "Rompe as cadeias dos réus,\ndá luz aos cegos,",
        "la": "Solve vincla reis,\nprofer lumen caecis,",
        "pr": "Sólve vínkla réis,\nprófer lúmen tchétchis,"
      },
      {
        "pt": "afasta os nossos males,\npede para nós todo bem.",
        "la": "mala nostra pelle,\nbona cuncta posce.",
        "pr": "mála nóstra pélle,\nbóna kúnkta póche."
      },
      {
        "pt": "Mostra que és mãe:\nreceba por ti as preces",
        "la": "Monstra te esse matrem,\nsumat per te preces,",
        "pr": "Mónstra te‿ésse mátrem,\nsúmat per te prétches,"
      },
      {
        "pt": "aquele que, por nós nascido,\nquis ser teu Filho.",
        "la": "qui pro nobis natus\ntulit esse tuus.",
        "pr": "kui pro nóbis nátus\ntúlit ésse túus."
      },
      {
        "pt": "Virgem singular,\nmansa entre todas,",
        "la": "Virgo singularis,\ninter omnes mitis,",
        "pr": "Vírdjo singuláris,\nínter ómnes mítis,"
      },
      {
        "pt": "a nós, livres das culpas,\nfaze-nos mansos e castos.",
        "la": "nos culpis solutos\nmites fac et castos.",
        "pr": "nos kúlpis solútos\nmítes fak‿et kástos."
      },
      {
        "pt": "Dá-nos vida pura,\nprepara caminho seguro,",
        "la": "Vitam praesta puram,\niter para tutum,",
        "pr": "Vítam présta púram,\níter pára tútum,"
      },
      {
        "pt": "para que, vendo Jesus,\nsempre nos alegremos juntos.",
        "la": "ut videntes Iesum\nsemper collaetemur.",
        "pr": "ut vidéntes Iézum\nsémper kolletémur."
      },
      {
        "pt": "Louvor a Deus Pai,\nglória ao Cristo altíssimo,",
        "la": "Sit laus Deo Patri,\nsummo Christo decus,",
        "pr": "Sit láus Déo Pátri,\nsúmmo Krísto dékus,"
      },
      {
        "pt": "e ao Espírito Santo:\naos três, uma só honra. Amém.",
        "la": "Spiritui Sancto,\ntribus honor unus. Amen.",
        "pr": "Spirítui Sánkto,\ntríbus ónor únus. Ámen."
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
        "pr": "Kírie, eléison."
      },
      {
        "pt": "Cristo, tende piedade de nós.",
        "la": "Christe, eleison.",
        "pr": "Kríste, eléison."
      },
      {
        "pt": "Senhor, tende piedade de nós.",
        "la": "Kyrie, eleison.",
        "pr": "Kírie, eléison."
      },
      {
        "pt": "Cristo, ouvi-nos.",
        "la": "Christe, audi nos.",
        "pr": "Kríste, áudi nos."
      },
      {
        "pt": "Cristo, atendei-nos.",
        "la": "Christe, exaudi nos.",
        "pr": "Kríste, eksáudi nos."
      },
      {
        "pt": "Deus Pai do céu, tende piedade de nós.",
        "la": "Pater de caelis, Deus, miserere nobis.",
        "pr": "Páter de tchélis, Déus, mizerére nóbis."
      },
      {
        "pt": "Deus Filho, Redentor do mundo, tende piedade de nós.",
        "la": "Fili, Redemptor mundi, Deus, miserere nobis.",
        "pr": "Fíli, Redémptor múndi, Déus, mizerére nóbis."
      },
      {
        "pt": "Deus Espírito Santo, tende piedade de nós.",
        "la": "Spiritus Sancte, Deus, miserere nobis.",
        "pr": "Spíritus Sánkte, Déus, mizerére nóbis."
      },
      {
        "pt": "Santíssima Trindade, que sois um só Deus, tende piedade de nós.",
        "la": "Sancta Trinitas, unus Deus, miserere nobis.",
        "pr": "Sánkta Trínitas, únus Déus, mizerére nóbis."
      },
      {
        "rubrica": "A cada invocação seguinte responde-se: rogai por nós · ora pro nobis · óra pro nóbis"
      },
      {
        "pt": "Santa Maria,",
        "la": "Sancta Maria,",
        "pr": "Sánkta María,"
      },
      {
        "pt": "Santa Mãe de Deus,",
        "la": "Sancta Dei Genetrix,",
        "pr": "Sánkta Déi Djenétriks,"
      },
      {
        "pt": "Santa Virgem das virgens,",
        "la": "Sancta Virgo virginum,",
        "pr": "Sánkta Vírdjo vírdjinum,"
      },
      {
        "pt": "Mãe de Cristo,",
        "la": "Mater Christi,",
        "pr": "Máter Krísti,"
      },
      {
        "pt": "Mãe da Igreja,",
        "la": "Mater Ecclesiae,",
        "pr": "Máter Eklézie,"
      },
      {
        "pt": "Mãe de misericórdia,",
        "la": "Mater misericordiae,",
        "pr": "Máter mizerikórdie,"
      },
      {
        "pt": "Mãe da divina graça,",
        "la": "Mater divinae gratiae,",
        "pr": "Máter divíne grátsie,"
      },
      {
        "pt": "Mãe da esperança,",
        "la": "Mater spei,",
        "pr": "Máter spéi,"
      },
      {
        "pt": "Mãe puríssima,",
        "la": "Mater purissima,",
        "pr": "Máter puríssima,"
      },
      {
        "pt": "Mãe castíssima,",
        "la": "Mater castissima,",
        "pr": "Máter kastíssima,"
      },
      {
        "pt": "Mãe sempre virgem,",
        "la": "Mater inviolata,",
        "pr": "Máter invioláta,"
      },
      {
        "pt": "Mãe imaculada,",
        "la": "Mater intemerata,",
        "pr": "Máter intemeráta,"
      },
      {
        "pt": "Mãe amável,",
        "la": "Mater amabilis,",
        "pr": "Máter amábilis,"
      },
      {
        "pt": "Mãe admirável,",
        "la": "Mater admirabilis,",
        "pr": "Máter admirábilis,"
      },
      {
        "pt": "Mãe do bom conselho,",
        "la": "Mater boni consilii,",
        "pr": "Máter bóni konsílii,"
      },
      {
        "pt": "Mãe do Criador,",
        "la": "Mater Creatoris,",
        "pr": "Máter Kreatóris,"
      },
      {
        "pt": "Mãe do Salvador,",
        "la": "Mater Salvatoris,",
        "pr": "Máter Salvatóris,"
      },
      {
        "pt": "Virgem prudentíssima,",
        "la": "Virgo prudentissima,",
        "pr": "Vírdjo prudentíssima,"
      },
      {
        "pt": "Virgem venerável,",
        "la": "Virgo veneranda,",
        "pr": "Vírdjo veneránda,"
      },
      {
        "pt": "Virgem louvável,",
        "la": "Virgo praedicanda,",
        "pr": "Vírdjo predikánda,"
      },
      {
        "pt": "Virgem poderosa,",
        "la": "Virgo potens,",
        "pr": "Vírdjo pótens,"
      },
      {
        "pt": "Virgem clemente,",
        "la": "Virgo clemens,",
        "pr": "Vírdjo klémens,"
      },
      {
        "pt": "Virgem fiel,",
        "la": "Virgo fidelis,",
        "pr": "Vírdjo fidélis,"
      },
      {
        "pt": "Espelho de justiça,",
        "la": "Speculum iustitiae,",
        "pr": "Spékulum iustítsie,"
      },
      {
        "pt": "Sede da sabedoria,",
        "la": "Sedes sapientiae,",
        "pr": "Sédes sapiéntsie,"
      },
      {
        "pt": "Causa da nossa alegria,",
        "la": "Causa nostrae laetitiae,",
        "pr": "Káuza nóstre letítsie,"
      },
      {
        "pt": "Vaso espiritual,",
        "la": "Vas spirituale,",
        "pr": "Vas spirituále,"
      },
      {
        "pt": "Vaso honorífico,",
        "la": "Vas honorabile,",
        "pr": "Vas onorábile,"
      },
      {
        "pt": "Vaso insigne de devoção,",
        "la": "Vas insigne devotionis,",
        "pr": "Vas insínhe devotsiónis,"
      },
      {
        "pt": "Rosa mística,",
        "la": "Rosa mystica,",
        "pr": "Róza místika,"
      },
      {
        "pt": "Torre de Davi,",
        "la": "Turris Davidica,",
        "pr": "Túrris Davídika,"
      },
      {
        "pt": "Torre de marfim,",
        "la": "Turris eburnea,",
        "pr": "Túrris ebúrnea,"
      },
      {
        "pt": "Casa de ouro,",
        "la": "Domus aurea,",
        "pr": "Dómus áurea,"
      },
      {
        "pt": "Arca da aliança,",
        "la": "Foederis arca,",
        "pr": "Féderis árka,"
      },
      {
        "pt": "Porta do céu,",
        "la": "Ianua caeli,",
        "pr": "Iánua tchéli,"
      },
      {
        "pt": "Estrela da manhã,",
        "la": "Stella matutina,",
        "pr": "Stélla matutína,"
      },
      {
        "pt": "Saúde dos enfermos,",
        "la": "Salus infirmorum,",
        "pr": "Sálus infirmórum,"
      },
      {
        "pt": "Refúgio dos pecadores,",
        "la": "Refugium peccatorum,",
        "pr": "Refúdjium pekkatórum,"
      },
      {
        "pt": "Conforto dos migrantes,",
        "la": "Solacium migrantium,",
        "pr": "Solátsium migrántsium,"
      },
      {
        "pt": "Consoladora dos aflitos,",
        "la": "Consolatrix afflictorum,",
        "pr": "Konsolátriks afliktórum,"
      },
      {
        "pt": "Auxílio dos cristãos,",
        "la": "Auxilium Christianorum,",
        "pr": "Auksílium Kristianórum,"
      },
      {
        "pt": "Rainha dos Anjos,",
        "la": "Regina Angelorum,",
        "pr": "Redjína Andjelórum,"
      },
      {
        "pt": "Rainha dos Patriarcas,",
        "la": "Regina Patriarcharum,",
        "pr": "Redjína Patriarkárum,"
      },
      {
        "pt": "Rainha dos Profetas,",
        "la": "Regina Prophetarum,",
        "pr": "Redjína Profetárum,"
      },
      {
        "pt": "Rainha dos Apóstolos,",
        "la": "Regina Apostolorum,",
        "pr": "Redjína Apostolórum,"
      },
      {
        "pt": "Rainha dos Mártires,",
        "la": "Regina Martyrum,",
        "pr": "Redjína Mártirum,"
      },
      {
        "pt": "Rainha dos Confessores,",
        "la": "Regina Confessorum,",
        "pr": "Redjína Konfessórum,"
      },
      {
        "pt": "Rainha das Virgens,",
        "la": "Regina Virginum,",
        "pr": "Redjína Vírdjinum,"
      },
      {
        "pt": "Rainha de todos os Santos,",
        "la": "Regina Sanctorum omnium,",
        "pr": "Redjína Sanktórum ómnium,"
      },
      {
        "pt": "Rainha concebida sem pecado original,",
        "la": "Regina sine labe originali concepta,",
        "pr": "Redjína síne lábe oridjinále kontchépta,"
      },
      {
        "pt": "Rainha assunta ao céu,",
        "la": "Regina in caelum assumpta,",
        "pr": "Redjína in tchélum assúmpta,"
      },
      {
        "pt": "Rainha do sacratíssimo Rosário,",
        "la": "Regina sacratissimi Rosarii,",
        "pr": "Redjína sakratíssimi Rozárii,"
      },
      {
        "pt": "Rainha da família,",
        "la": "Regina familiae,",
        "pr": "Redjína famílie,"
      },
      {
        "pt": "Rainha da paz,",
        "la": "Regina pacis,",
        "pr": "Redjína pátchis,"
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, perdoai-nos, Senhor.",
        "la": "Agnus Dei, qui tollis peccata mundi, parce nobis, Domine.",
        "pr": "Ánhus Déi, kui tóllis pekkáta múndi, pártche nóbis, Dómine."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, ouvi-nos, Senhor.",
        "la": "Agnus Dei, qui tollis peccata mundi, exaudi nos, Domine.",
        "pr": "Ánhus Déi, kui tóllis pekkáta múndi, eksáudi nos, Dómine."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade de nós.",
        "la": "Agnus Dei, qui tollis peccata mundi, miserere nobis.",
        "pr": "Ánhus Déi, kui tóllis pekkáta múndi, mizerére nóbis."
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "pr": "Óra pro nóbis, sánkta Déi Djenétriks.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "pr": "Ut dínhi effitchiámur promissiónibus Krísti.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "Orémus."
      },
      {
        "pt": "Concedei a vossos servos, nós vos pedimos, Senhor Deus, perpétua saúde de alma e de corpo;",
        "la": "Concede nos famulos tuos, quaesumus, Domine Deus, perpetua mentis et corporis sanitate gaudere:",
        "pr": "Kontchéde nos fámulos túos, kuézumus, Dómine Déus, perpétua méntis et kórporis sanitáte gaudére:"
      },
      {
        "pt": "e, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria,",
        "la": "et gloriosa beatae Mariae semper Virginis intercessione,",
        "pr": "et glorióza beáte Maríe sémper Vírdjinis intertchessióne,"
      },
      {
        "pt": "livrai-nos da presente tristeza e dai-nos gozar da eterna alegria.",
        "la": "a praesenti liberari tristitia, et aeterna perfrui laetitia.",
        "pr": "a prezénti liberári tristítsia, et etérna pérfrui letítsia."
      },
      {
        "pt": "Por Cristo, Senhor nosso. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "Per Krístum Dóminum nóstrum. Ámen."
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
        "pr": "Dinháre me laudáre te, Vírdjo sakráta.",
        "vr": "V"
      },
      {
        "pt": "Dai-me valor contra os vossos inimigos.",
        "la": "Da mihi virtutem contra hostes tuos.",
        "pr": "Da míki virtútem kóntra óstes túos.",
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
        "pr": "Beáta‿es, Vírdjo María, kue Dóminum portásti, Kreatórem múndi; djenuísti kui te fétchit, et‿in etérnum permánes Vírdjo."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Ó Santa e imaculada virgindade, não sei com que louvores Vos possa exaltar; pois quem os céus não puderam conter, Vós O levastes em vosso seio.",
        "la": "O sancta et immaculata virginitas, quibus te laudibus efferam nescio: quia quem caeli capere non poterant, tuo gremio contulisti.",
        "pr": "O sánkta‿et immakuláta virdjínitas, kuíbus te láudibus éfferam néchio: kuía kuem tchéli kápere non póterant, túo grémio kontulísti."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Sois toda formosa, Virgem Maria, e não há mancha original em vós.",
        "la": "Tota pulchra es, Virgo Maria, et macula originalis non est in te.",
        "pr": "Tóta púlkra‿es, Vírdjo María, et mákula oridjinális non‿est‿in te."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Possuís, ó Virgem Maria, tantos privilégios, quantas são as estrelas no céu.",
        "la": "Plura habes, o Virgo, privilegia quam sidera caelum.",
        "pr": "Plúra‿ábes, o Vírdjo, privilédjia kuam sídera tchélum."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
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
        "pr": "Glória tíbi, imperátriks tchelórum: duk nos tékum ad gáudia paradízi."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, tesoureira das graças do Senhor, dai-nos parte no vosso tesouro.",
        "la": "Gloria tibi, thesauraria gratiarum Domini: fac nos participes thesauri tui.",
        "pr": "Glória tíbi, tezaurária gratsiárum Dómini: fak nos partítchipes tezáuri túi."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, medianeira entre Deus e os homens, tornai-nos propício o Todo-poderoso.",
        "la": "Gloria tibi, mediatrix inter Deum et hominem: fac nobis propitium Omnipotentem.",
        "pr": "Glória tíbi, mediátriks ínter Déum et‿óminem: fak nóbis propítsium Omnipoténtem."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, que esmagais as heresias e o demônio: sede nossa guia piedosa.",
        "la": "Gloria tibi, quae haereses et daemones conteris: esto nobis pia dux.",
        "pr": "Glória tíbi, kue érezes et démones kónteris: ésto nóbis pía duks."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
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
        "pr": "Glória tíbi, refúdjium pekkatórum: intertchéde pro nóbis ad Dóminum."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, Mãe dos órfãos; fazei que nos seja propício o Pai Todo-Poderoso.",
        "la": "Gloria tibi, orphanorum mater: fac nobis propitium Patrem omnipotentem.",
        "pr": "Glória tíbi, orfanórum máter: fak nóbis propítsium Pátrem omnipoténtem."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, alegria dos justos; conduzi-nos convosco às alegrias do céu.",
        "la": "Gloria tibi, laetitia iustorum: duc nos tecum ad gaudia caeli.",
        "pr": "Glória tíbi, letítsia iustórum: duk nos tékum ad gáudia tchéli."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, nossa auxiliadora mui prestimosa na vida e na morte; conduzi-nos convosco para o reino do céu.",
        "la": "Gloria tibi, in vita et in morte promptissima adiutrix: duc nos tecum ad regnum caeli.",
        "pr": "Glória tíbi, in víta‿et‿in mórte promptíssima adiútriks: duk nos tékum ad rénhum tchéli."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "Gáude, María Vírdjo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "Gáude míllies.",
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
        "pr": "Orémus."
      },
      {
        "pt": "Ave, Maria, Filha de Deus Pai;\nAve, Maria, Mãe de Deus Filho;",
        "la": "Ave, Maria, Filia Dei Patris;\nAve, Maria, Mater Dei Filii;",
        "pr": "Áve, María, Fília Déi Pátris;\nÁve, María, Máter Déi Fílii;"
      },
      {
        "pt": "Ave, Maria, Esposa do Espírito Santo;\nAve, Maria, templo da Santíssima Trindade;",
        "la": "Ave, Maria, Sponsa Spiritus Sancti;\nAve, Maria, Templum totius Trinitatis;",
        "pr": "Áve, María, Spónsa Spíritus Sánkti;\nÁve, María, Témplum totsíus Trinitátis;"
      },
      {
        "pt": "Ave, Maria, Senhora minha, meu bem, meu amor, Rainha do meu coração,",
        "la": "Ave, Maria, Domina mea, bonum meum, dilectio mea, regina cordis mei,",
        "pr": "Áve, María, Dómina méa, bónum méum, diléktsio méa, redjína kórdis méi,"
      },
      {
        "pt": "Mãe, vida, doçura e esperança minha mui querida, meu coração e minha alma.",
        "la": "mater, vita, dulcedo et spes mea carissima, cor meum et anima mea!",
        "pr": "máter, víta, dultchédo‿et spes méa karíssima, kor méum et‿ánima méa!"
      },
      {
        "pt": "Sou todo vosso, e tudo o que possuo é vosso, ó Virgem sobre todos bendita.",
        "la": "Sum totus tuus, et omnia mea tua sunt, o Virgo super omnia benedicta.",
        "pr": "Sum tótus túus, et‿ómnia méa túa sunt, o Vírdjo súper ómnia benedíkta."
      },
      {
        "pt": "Esteja, pois, em mim a vossa alma para engrandecer o Senhor;",
        "la": "Sit ergo in me anima tua ut magnificet Dominum;",
        "pr": "Sit‿érgo‿in me ánima túa ut manhífitchet Dóminum;"
      },
      {
        "pt": "esteja em mim vosso espírito para rejubilar em Deus.",
        "la": "sit in me spiritus tuus ut exsultet in Deo.",
        "pr": "sit‿in me spíritus túus ut eksúltet‿in Déo."
      },
      {
        "pt": "Colocai-Vos, ó Virgem fiel, como selo sobre o meu coração,",
        "la": "Pone te, o Virgo fidelis, ut signaculum super cor meum,",
        "pr": "Póne te, o Vírdjo fidélis, ut sinhákulum súper kor méum,"
      },
      {
        "pt": "para que, em Vós e por Vós, seja eu achado fiel a Deus.",
        "la": "ut in te et per te Deo fidelis inveniar.",
        "pr": "ut‿in te‿et per te Déo fidélis invéniar."
      },
      {
        "pt": "Concedei, ó Mãe de misericórdia, que me encontre no número daqueles",
        "la": "Da, o Mater misericordiae, ut inter illos numerer",
        "pr": "Da, o Máter mizerikórdie, ut‿ínter íllos númerer"
      },
      {
        "pt": "que amais, ensinais, guiais, sustentais e protegeis como filhos.",
        "la": "quos tamquam filios amas, doces, dirigis, foves et protegis.",
        "pr": "kuos támkuam fílios ámas, dótches, díridjis, fóves et prótedjis."
      },
      {
        "pt": "Fazei que, por vosso amor, despreze todas as consolações da terra e aspire só às celestes;",
        "la": "Fac ut amore tui despiciam omnes terrenas consolationes et solis caelestibus inhaeream,",
        "pr": "Fak ut‿amóre túi despítchiam ómnes terrénas konsolatsiónes et sólis tcheléstibus inéream,"
      },
      {
        "pt": "até que, para glória do Pai, Jesus Cristo, vosso Filho, seja formado em mim, pelo Espírito Santo, vosso Esposo fidelíssimo, e por Vós, sua Esposa mui fiel.",
        "la": "donec per Spiritum Sanctum, fidelissimum Sponsum tuum, et per te, fidelissimam ipsius sponsam, formetur in me Iesus Christus ad gloriam Patris.",
        "pr": "dónek per Spíritum Sánktum, fidelíssimum Spónsum túum, et per te, fidelíssimam ipsíus spónsam, formétur‿in me Iézus Krístus ad glóriam Pátris."
      },
      {
        "pt": "Assim seja.",
        "la": "Amen.",
        "pr": "Ámen."
      },
      {
        "secao": "À vossa proteção",
        "secaoLatim": "Sub tuum praesidium"
      },
      {
        "pt": "À vossa proteção recorremos, santa Mãe de Deus;",
        "la": "Sub tuum praesidium confugimus, sancta Dei Genetrix;",
        "pr": "Sub túum prezídium konfúdjimus, sánkta Déi Djenétriks;"
      },
      {
        "pt": "não desprezeis as nossas súplicas em nossas necessidades;",
        "la": "nostras deprecationes ne despicias in necessitatibus nostris;",
        "pr": "nóstras deprekatsiónes ne despítchias‿in netchessitátibus nóstris;"
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Amém.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta. Amen.",
        "pr": "sed‿a perículis kúnktis líbera nos sémper, Vírdjo glorióza‿et benedíkta. Ámen."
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
        "pr": "Áve, Fília Déi Pátris!\nÁve, Máter Déi Fílii!\nÁve, Spónsa Spíritus Sánkti!\nÁve, Sakrárium totsíus Trinitátis!"
      },
      {
        "secao": "Matinas",
        "secaoLatim": "Ad Matutinum"
      },
      {
        "pt": "Eia, meus lábios, anunciai agora os louvores e os elogios da bem-aventurada Virgem.",
        "la": "Eia, mea labia, nunc annuntiate laudes et praeconia Virginis beatae.",
        "pr": "Éia, méa lábia, nunk‿annuntsiáte láudes et prekónia Vírdjinis beáte."
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "Dómina, in‿adiutórium méum inténde.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "Me de mánu óstium poténter defénde.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "Glória Pátri, et Fílio, et Spirítui Sánkto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "Sícut‿érat‿in printchípio, et nunk, et sémper, et‿in sékula sekulórum. Ámen.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Senhora do mundo,\nRainha dos céus;\nsalve, Virgem das virgens,\nestrela da manhã.",
        "la": "Salve, mundi Domina,\ncaelorum Regina:\nSalve, Virgo virginum,\nstella matutina.",
        "pr": "Sálve, múndi Dómina,\ntchelórum Redjína:\nSálve, Vírdjo vírdjinum,\nstélla matutína."
      },
      {
        "pt": "Salve, cheia de graça,\nclara de luz divina;\nem auxílio do mundo,\nSenhora, apressai-vos.",
        "la": "Salve, plena gratia,\nclara luce divina.\nMundi in auxilium,\nDomina, festina.",
        "pr": "Sálve, pléna grátsia,\nklára lútche divína.\nMúndi‿in‿auksílium,\nDómina, festína."
      },
      {
        "pt": "Desde a eternidade o Senhor\nvos predestinou\npara Mãe do Verbo unigênito,\npelo qual criou",
        "la": "Ab aeterno Dominus\nte praeordinavit\nmatrem unigeniti\nVerbi, quo creavit",
        "pr": "Ab‿etérno Dóminus\nte preordinávit\nmátrem unidjéniti\nVérbi, kuo kreávit"
      },
      {
        "pt": "a terra, o mar e os céus;\ne vos adornou, formosa,\ncomo sua Esposa, vós que\nem Adão não pecastes.\nAmém.",
        "la": "terram, pontum, aethera,\nte pulchram ornavit\nsibi Sponsam, quae\nin Adam non peccavit.\nAmen.",
        "pr": "térram, póntum, étera,\nte púlkram ornávit\nsíbi Spónsam, kue\nin‿Ádam non pekkávit.\nÁmen."
      },
      {
        "pt": "Deus a escolheu e a predestinou.",
        "la": "Elegit eam Deus, et praeelegit eam.",
        "pr": "Elédjit‿éam Déus, et pre‿elédjit‿éam.",
        "vr": "V"
      },
      {
        "pt": "Fê-la habitar em seu tabernáculo.",
        "la": "In tabernaculo suo habitare fecit eam.",
        "pr": "In tabernákulo súo abitáre fétchit‿éam.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "Sánkta María, Redjína tchelórum, Máter Dómini nóstri Iézu Krísti, et múndi Dómina, kue núllum derelínkuis, et núllum déspitchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "réspitche me, Dómina, kleménter ókulo pietátis, et‿ímpetra míki ápud túum diléktum Fílium kunktórum véniam pekkatórum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut kui nunk túam sánktam et‿immakulátam kontcheptsiónem devóto‿afféktu rékolo, etérne‿in futúrum beatitúdinis brávium kápiam,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ípso, kuem vírdjo peperísti, donánte Dómino nóstro Iézu Krísto: kui kum Pátre‿et Sánkto Spíritu vívit et rénhat, in Trinitáte perfékta, Déus, in sékula sekulórum. Ámen."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "Benedikámus Dómino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "Déo grátsias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "Fidélium ánime per mizerikórdiam Déi rekuiéskant‿in pátche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Ámen.",
        "vr": "R"
      },
      {
        "secao": "Prima (Laudes)",
        "secaoLatim": "Ad Primam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "Dómina, in‿adiutórium méum inténde.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "Me de mánu óstium poténter defénde.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "Glória Pátri, et Fílio, et Spirítui Sánkto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "Sícut‿érat‿in printchípio, et nunk, et sémper, et‿in sékula sekulórum. Ámen.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem sábia,\ncasa consagrada a Deus,\nadornada com a coluna de sete partes\ne com a mesa.",
        "la": "Salve, Virgo sapiens,\ndomus Deo dicata,\ncolumna septemplici\nmensaque exornata.",
        "pr": "Sálve, Vírdjo sápiens,\ndómus Déo dikáta,\nkolúmna septémplitchi\nménsakue‿eksornáta."
      },
      {
        "pt": "Preservada de todo\no contágio do mundo;\nsanta desde sempre no seio\nda mãe de quem nascestes.",
        "la": "Ab omni contagio\nmundi praeservata.\nSemper sancta in utero\nmatris, ex qua nata.",
        "pr": "Ab‿ómni kontádjio\nmúndi prezerváta.\nSémper sánkta‿in‿útero\nmátris, eks kua náta."
      },
      {
        "pt": "Vós sois a Mãe dos viventes\ne a porta dos santos,\nnova estrela de Jacó,\nSenhora dos anjos.",
        "la": "Tu Mater viventium,\net porta es sanctorum.\nNova stella Iacob,\nDomina angelorum.",
        "pr": "Tu Máter vivéntsium,\net pórta‿es sanktórum.\nNóva stélla Iákob,\nDómina andjelórum."
      },
      {
        "pt": "Terrível ao demônio\ncomo exército em ordem de batalha,\nsede o porto e o refúgio\ndos cristãos.\nAmém.",
        "la": "Zabulo terribilis\nacies castrorum.\nPortus et refugium\nsis Christianorum.\nAmen.",
        "pr": "Dzábulo terríbilis\nátchies kastrórum.\nPórtus et refúdjium\nsis Kristianórum.\nÁmen."
      },
      {
        "pt": "Ele mesmo a criou no Espírito Santo.",
        "la": "Ipse creavit illam in Spiritu Sancto.",
        "pr": "Ípse kreávit íllam in Spíritu Sánkto.",
        "vr": "V"
      },
      {
        "pt": "E a derramou sobre todas as suas obras.",
        "la": "Et effudit illam super omnia opera sua.",
        "pr": "Et‿effúdit íllam súper ómnia ópera súa.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "Sánkta María, Redjína tchelórum, Máter Dómini nóstri Iézu Krísti, et múndi Dómina, kue núllum derelínkuis, et núllum déspitchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "réspitche me, Dómina, kleménter ókulo pietátis, et‿ímpetra míki ápud túum diléktum Fílium kunktórum véniam pekkatórum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut kui nunk túam sánktam et‿immakulátam kontcheptsiónem devóto‿afféktu rékolo, etérne‿in futúrum beatitúdinis brávium kápiam,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ípso, kuem vírdjo peperísti, donánte Dómino nóstro Iézu Krísto: kui kum Pátre‿et Sánkto Spíritu vívit et rénhat, in Trinitáte perfékta, Déus, in sékula sekulórum. Ámen."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "Benedikámus Dómino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "Déo grátsias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "Fidélium ánime per mizerikórdiam Déi rekuiéskant‿in pátche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Ámen.",
        "vr": "R"
      },
      {
        "secao": "Terça",
        "secaoLatim": "Ad Tertiam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "Dómina, in‿adiutórium méum inténde.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "Me de mánu óstium poténter defénde.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "Glória Pátri, et Fílio, et Spirítui Sánkto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "Sícut‿érat‿in printchípio, et nunk, et sémper, et‿in sékula sekulórum. Ámen.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, arca da aliança,\ntrono de Salomão,\nbelo arco-íris do céu,\nsarça da visão.",
        "la": "Salve, arca foederis,\nthronus Salomonis,\narcus pulcher aetheris,\nrubus visionis.",
        "pr": "Sálve, árka féderis,\ntrónus Salomónis,\nárkus púlker éteris,\nrúbus viziónis."
      },
      {
        "pt": "Vara que floresce do rebento,\nvelo de Gedeão,\nporta fechada da divindade\ne favo de Sansão.",
        "la": "Virga frondens germinis,\nvellus Gedeonis,\nporta clausa numinis,\nfavusque Samsonis.",
        "pr": "Vírga fróndens djérminis,\nvéllus Djedeónis,\npórta kláusa núminis,\nfavúskue Samsónis."
      },
      {
        "pt": "Convinha que um Filho tão nobre\npreservasse\nda mancha original\nda mãe Eva",
        "la": "Decebat tam nobilem\nnatum praecavere\nab originali\nlabe matris Evae.",
        "pr": "Detchébat tam nóbilem\nnátum prekavére\nab‿oridjinále\nlábe mátris Éve."
      },
      {
        "pt": "a Mãe santa que verdadeiramente\nescolhera para si,\nnão permitindo de modo algum\nque estivesse sujeita a culpa alguma.\nAmém.",
        "la": "Almam, quam elegerat,\nGenetricem vere,\nnulli prorsus sinens\nculpae subiacere.\nAmen.",
        "pr": "Álmam, kuam‿elédjerat,\nDjenetrítchem vére,\nnúlli prórsus sínens\nkúlpe subiatchére.\nÁmen."
      },
      {
        "pt": "Eu habito nas alturas.",
        "la": "Ego in altissimis habito.",
        "pr": "Égo‿in‿altíssimis ábito.",
        "vr": "V"
      },
      {
        "pt": "E o meu trono está numa coluna de nuvem.",
        "la": "Et thronus meus in columna nubis.",
        "pr": "Et trónus méus in kolúmna núbis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "Sánkta María, Redjína tchelórum, Máter Dómini nóstri Iézu Krísti, et múndi Dómina, kue núllum derelínkuis, et núllum déspitchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "réspitche me, Dómina, kleménter ókulo pietátis, et‿ímpetra míki ápud túum diléktum Fílium kunktórum véniam pekkatórum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut kui nunk túam sánktam et‿immakulátam kontcheptsiónem devóto‿afféktu rékolo, etérne‿in futúrum beatitúdinis brávium kápiam,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ípso, kuem vírdjo peperísti, donánte Dómino nóstro Iézu Krísto: kui kum Pátre‿et Sánkto Spíritu vívit et rénhat, in Trinitáte perfékta, Déus, in sékula sekulórum. Ámen."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "Benedikámus Dómino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "Déo grátsias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "Fidélium ánime per mizerikórdiam Déi rekuiéskant‿in pátche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Ámen.",
        "vr": "R"
      },
      {
        "secao": "Sexta",
        "secaoLatim": "Ad Sextam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "Dómina, in‿adiutórium méum inténde.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "Me de mánu óstium poténter defénde.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "Glória Pátri, et Fílio, et Spirítui Sánkto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "Sícut‿érat‿in printchípio, et nunk, et sémper, et‿in sékula sekulórum. Ámen.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem Mãe,\ntemplo da Trindade,\nalegria dos anjos,\nmorada da pureza.",
        "la": "Salve, Virgo puerpera,\ntemplum Trinitatis,\nangelorum gaudium,\ncella puritatis.",
        "pr": "Sálve, Vírdjo puérpera,\ntémplum Trinitátis,\nandjelórum gáudium,\ntchélla puritátis."
      },
      {
        "pt": "Consolo dos aflitos,\njardim de delícias,\npalmeira da paciência,\ncedro da castidade.",
        "la": "Solamen moerentium,\nhortus voluptatis,\npalma patientiae,\ncedrus castitatis.",
        "pr": "Solámen meréntsium,\nórtus voluptátis,\npálma patsiéntsie,\ntchédrus kastitátis."
      },
      {
        "pt": "Sois terra bendita\ne sacerdotal,\nsanta e isenta\nda culpa original.",
        "la": "Terra es benedicta\net sacerdotalis,\nsancta et immunis\nculpae originalis.",
        "pr": "Térra‿es benedíkta\net satcherdotális,\nsánkta‿et immúnis\nkúlpe oridjinális."
      },
      {
        "pt": "Cidade do Altíssimo,\nporta oriental:\nem vós está toda a graça,\nó Virgem singular.\nAmém.",
        "la": "Civitas Altissimi,\nporta orientalis:\nin te est omnis gratia,\nVirgo singularis.\nAmen.",
        "pr": "Tchívitas Altíssimi,\npórta‿orientális:\nin te‿est ómnis grátsia,\nVírdjo singuláris.\nÁmen."
      },
      {
        "pt": "Como o lírio entre os espinhos,",
        "la": "Sicut lilium inter spinas,",
        "pr": "Sícut lílium ínter spínas,",
        "vr": "V"
      },
      {
        "pt": "assim é a minha amiga entre as filhas de Adão.",
        "la": "sic amica mea inter filias Adae.",
        "pr": "sik‿amíka méa ínter fílias Áde.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "Sánkta María, Redjína tchelórum, Máter Dómini nóstri Iézu Krísti, et múndi Dómina, kue núllum derelínkuis, et núllum déspitchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "réspitche me, Dómina, kleménter ókulo pietátis, et‿ímpetra míki ápud túum diléktum Fílium kunktórum véniam pekkatórum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut kui nunk túam sánktam et‿immakulátam kontcheptsiónem devóto‿afféktu rékolo, etérne‿in futúrum beatitúdinis brávium kápiam,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ípso, kuem vírdjo peperísti, donánte Dómino nóstro Iézu Krísto: kui kum Pátre‿et Sánkto Spíritu vívit et rénhat, in Trinitáte perfékta, Déus, in sékula sekulórum. Ámen."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "Benedikámus Dómino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "Déo grátsias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "Fidélium ánime per mizerikórdiam Déi rekuiéskant‿in pátche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Ámen.",
        "vr": "R"
      },
      {
        "secao": "Noa",
        "secaoLatim": "Ad Nonam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "Dómina, in‿adiutórium méum inténde.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "Me de mánu óstium poténter defénde.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "Glória Pátri, et Fílio, et Spirítui Sánkto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "Sícut‿érat‿in printchípio, et nunk, et sémper, et‿in sékula sekulórum. Ámen.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, cidade de refúgio,\ntorre de Davi\nfortificada com baluartes\ne ornada de armas.",
        "la": "Salve, urbs refugii,\nturrisque munita\nDavid, propugnaculis\narmisque insignita.",
        "pr": "Sálve, urbs refúdjii,\nturrískue muníta\nDávid, propugnákulis\narmískue‿insinhíta."
      },
      {
        "pt": "Na vossa conceição,\nabrasada de caridade,\no poder do dragão\nfoi por vós esmagado.",
        "la": "In conceptione\ncaritate ignita\ndraconis potestas\nest a te contrita.",
        "pr": "In kontcheptsióne\nkaritáte‿inhíta\ndrakónis potéstas\nest‿a te kontríta."
      },
      {
        "pt": "Ó mulher forte\ne Judite invencível!\nBela virgem Abisag,\nque aqueceis o verdadeiro Davi!",
        "la": "O mulier fortis,\net invicta Iudith!\nPulchra Abisag virgo\nverum fovens David!",
        "pr": "O múlier fórtis,\net‿invíkta Iúdit!\nPúlkra‿Abízag vírdjo\nvérum fóvens Dávid!"
      },
      {
        "pt": "Raquel trouxe em seu seio\no salvador do Egito;\no Salvador do mundo\nMaria o trouxe.\nAmém.",
        "la": "Rachel curatorem\nAegypti gestavit:\nSalvatorem mundi\nMaria portavit.\nAmen.",
        "pr": "Rákel kuratórem\nEdjípti djestávit:\nSalvatórem múndi\nMaría portávit.\nÁmen."
      },
      {
        "pt": "Sois toda formosa, minha amiga.",
        "la": "Tota pulchra es, amica mea.",
        "pr": "Tóta púlkra‿es, amíka méa.",
        "vr": "V"
      },
      {
        "pt": "E a mancha original nunca esteve em vós.",
        "la": "Et macula originalis numquam fuit in te.",
        "pr": "Et mákula oridjinális núnkuam fúit‿in te.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "Sánkta María, Redjína tchelórum, Máter Dómini nóstri Iézu Krísti, et múndi Dómina, kue núllum derelínkuis, et núllum déspitchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "réspitche me, Dómina, kleménter ókulo pietátis, et‿ímpetra míki ápud túum diléktum Fílium kunktórum véniam pekkatórum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut kui nunk túam sánktam et‿immakulátam kontcheptsiónem devóto‿afféktu rékolo, etérne‿in futúrum beatitúdinis brávium kápiam,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ípso, kuem vírdjo peperísti, donánte Dómino nóstro Iézu Krísto: kui kum Pátre‿et Sánkto Spíritu vívit et rénhat, in Trinitáte perfékta, Déus, in sékula sekulórum. Ámen."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "Benedikámus Dómino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "Déo grátsias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "Fidélium ánime per mizerikórdiam Déi rekuiéskant‿in pátche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Ámen.",
        "vr": "R"
      },
      {
        "secao": "Vésperas",
        "secaoLatim": "Ad Vesperas"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "Dómina, in‿adiutórium méum inténde.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "Me de mánu óstium poténter defénde.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "Glória Pátri, et Fílio, et Spirítui Sánkto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "Sícut‿érat‿in printchípio, et nunk, et sémper, et‿in sékula sekulórum. Ámen.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, relógio\nno qual o sol retrocedeu\ndez linhas:\no Verbo se encarna.",
        "la": "Salve, horologium,\nquo retrogradiatur\nsol in decem lineis;\nVerbum incarnatur.",
        "pr": "Sálve, orolódjium,\nkuo retrogradiátur\nsol in détchem líneis;\nVérbum inkarnátur."
      },
      {
        "pt": "Para que o homem seja elevado\ndos abismos às alturas,\no Imenso se faz\num pouco menor que os anjos.",
        "la": "Homo ut ab inferis\nad summa attollatur,\nimmensus ab angelis\npaulo minoratur.",
        "pr": "Ómo‿ut‿ab‿ínferis\nad súmma‿attollátur,\nimménsus ab‿ándjelis\npáulo minorátur."
      },
      {
        "pt": "Com os raios deste Sol\nMaria resplandece;\naurora que se levanta,\nbrilha em sua conceição.",
        "la": "Solis huius radiis\nMaria coruscat;\nconsurgens aurora\nin conceptu micat.",
        "pr": "Sólis úius rádiis\nMaría korúskat;\nkonsúrdjens auróra\nin kontchéptu míkat."
      },
      {
        "pt": "Lírio entre os espinhos,\nque esmaga a cabeça\nda serpente; bela como a lua,\nilumina os que andam errantes.\nAmém.",
        "la": "Lilium inter spinas,\nquae serpentis conterit\ncaput: pulchra ut luna\nerrantes collustrat.\nAmen.",
        "pr": "Lílium ínter spínas,\nkue serpéntis kónterit\nkáput: púlkra‿ut lúna\nerrántes kollústrat.\nÁmen."
      },
      {
        "pt": "Eu fiz nascer nos céus uma luz que não se apaga.",
        "la": "Ego feci in caelis ut oriretur lumen indeficiens.",
        "pr": "Égo fétchi‿in tchélis ut‿orirétur lúmen indefítchiens.",
        "vr": "V"
      },
      {
        "pt": "E como uma névoa cobri toda a terra.",
        "la": "Et quasi nebula texi omnem terram.",
        "pr": "Et kuázi nébula téksi ómnem térram.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "Sánkta María, Redjína tchelórum, Máter Dómini nóstri Iézu Krísti, et múndi Dómina, kue núllum derelínkuis, et núllum déspitchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "réspitche me, Dómina, kleménter ókulo pietátis, et‿ímpetra míki ápud túum diléktum Fílium kunktórum véniam pekkatórum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut kui nunk túam sánktam et‿immakulátam kontcheptsiónem devóto‿afféktu rékolo, etérne‿in futúrum beatitúdinis brávium kápiam,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ípso, kuem vírdjo peperísti, donánte Dómino nóstro Iézu Krísto: kui kum Pátre‿et Sánkto Spíritu vívit et rénhat, in Trinitáte perfékta, Déus, in sékula sekulórum. Ámen."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "Benedikámus Dómino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "Déo grátsias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "Fidélium ánime per mizerikórdiam Déi rekuiéskant‿in pátche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Ámen.",
        "vr": "R"
      },
      {
        "secao": "Completas",
        "secaoLatim": "Ad Completorium"
      },
      {
        "pt": "Converta-nos, Senhora, Jesus Cristo, vosso Filho, aplacado por vossas preces.",
        "la": "Convertat nos, Domina, tuis precibus placatus Iesus Christus Filius tuus.",
        "pr": "Konvértat nos, Dómina, túis prétchibus plakátus Iézus Krístus Fílius túus.",
        "vr": "V"
      },
      {
        "pt": "E afaste de nós a sua ira.",
        "la": "Et avertat iram suam a nobis.",
        "pr": "Et‿avértat íram súam a nóbis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "Dómina, in‿adiutórium méum inténde.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "Me de mánu óstium poténter defénde.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "Glória Pátri, et Fílio, et Spirítui Sánkto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "Sícut‿érat‿in printchípio, et nunk, et sémper, et‿in sékula sekulórum. Ámen.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem florescente,\nMãe sem mancha,\nRainha de clemência,\ncoroada de estrelas.",
        "la": "Salve, Virgo florens,\nMater illibata,\nRegina clementiae,\nstellis coronata.",
        "pr": "Sálve, Vírdjo flórens,\nMáter illibáta,\nRedjína kleméntsie,\nstéllis koronáta."
      },
      {
        "pt": "Acima de todos os anjos,\npura e imaculada,\nestais à direita do Rei,\ncom veste de ouro.",
        "la": "Super omnes angelos\npura, immaculata,\natque ad regis dexteram\nstans veste deaurata.",
        "pr": "Súper ómnes ándjelos\npúra, immakuláta,\nátkue‿ad rédjis déksteram\nstans véste deauráta."
      },
      {
        "pt": "Por vós, Mãe da graça,\ndoce esperança dos culpados,\nrefulgente estrela do mar,\nporto dos náufragos,",
        "la": "Per te, Mater gratiae,\ndulcis spes reorum,\nfulgens stella maris,\nportus naufragorum.",
        "pr": "Per te, Máter grátsie,\ndúltchis spes reórum,\nfúldjens stélla máris,\npórtus naufragórum."
      },
      {
        "pt": "porta do céu aberta,\nsaúde dos enfermos,\npossamos ver o Rei\nna corte dos santos.\nAmém.",
        "la": "Patens caeli ianua,\nsalus infirmorum,\nvideamus Regem\nin aula sanctorum.\nAmen.",
        "pr": "Pátens tchéli iánua,\nsálus infirmórum,\nvideámus Rédjem\nin‿áula sanktórum.\nÁmen."
      },
      {
        "pt": "Óleo derramado é o vosso nome, Maria.",
        "la": "Oleum effusum, Maria, nomen tuum.",
        "pr": "Óleum effúzum, María, nómen túum.",
        "vr": "V"
      },
      {
        "pt": "Os vossos servos vos amaram muito.",
        "la": "Servi tui dilexerunt te nimis.",
        "pr": "Sérvi túi dileksérunt te nímis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "Sánkta María, Redjína tchelórum, Máter Dómini nóstri Iézu Krísti, et múndi Dómina, kue núllum derelínkuis, et núllum déspitchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "réspitche me, Dómina, kleménter ókulo pietátis, et‿ímpetra míki ápud túum diléktum Fílium kunktórum véniam pekkatórum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut kui nunk túam sánktam et‿immakulátam kontcheptsiónem devóto‿afféktu rékolo, etérne‿in futúrum beatitúdinis brávium kápiam,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "ípso, kuem vírdjo peperísti, donánte Dómino nóstro Iézu Krísto: kui kum Pátre‿et Sánkto Spíritu vívit et rénhat, in Trinitáte perfékta, Déus, in sékula sekulórum. Ámen."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "Dómina, prótedje oratsiónem méam.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "Et klámor méus ad te véniat.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "Benedikámus Dómino.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "Déo grátsias.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "Fidélium ánime per mizerikórdiam Déi rekuiéskant‿in pátche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Ámen.",
        "vr": "R"
      },
      {
        "secao": "Oferecimento",
        "secaoLatim": "Ad Commendationem"
      },
      {
        "pt": "Suplicantes vos oferecemos,\nó Virgem piedosa,\nestes louvores:\nfazei que no caminho\nnos conduzais com feliz percurso,\ne na agonia\nnos assistais,\nó doce Maria. Amém.",
        "la": "Supplices offerimus\ntibi, Virgo pia,\nhaec laudum praeconia:\nfac nos ut in via\nducas cursu prospero,\net in agonia\ntu nobis assiste,\nO dulcis Maria. Amen.",
        "pr": "Súpplitches offérimus\ntíbi, Vírdjo pía,\nek láudum prekónia:\nfak nos ut‿in vía\ndúkas kúrsu próspero,\net‿in‿agonía\ntu nóbis assíste,\nO dúltchis María. Ámen."
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "Déo grátsias.",
        "vr": "R"
      },
      {
        "pt": "Esta é a vara na qual não houve nem o nó da culpa original, nem a casca da culpa atual.",
        "la": "Ant. Haec est virga in qua nec nodus originalis, nec cortex actualis culpae fuit.",
        "pr": "Ek‿est vírga‿in kua nek nódus oridjinális, nek kórteks aktuális kúlpe fúit."
      },
      {
        "pt": "Na vossa Conceição, ó Virgem, fostes imaculada.",
        "la": "In conceptione tua, Virgo, immaculata fuisti.",
        "pr": "In kontcheptsióne túa, Vírdjo, immakuláta fuísti.",
        "vr": "V"
      },
      {
        "pt": "Rogai por nós ao Pai, cujo Filho destes à luz.",
        "la": "Ora pro nobis Patrem, cuius Filium peperisti.",
        "pr": "Óra pro nóbis Pátrem, kúius Fílium peperísti.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "Orémus."
      },
      {
        "pt": "Ó Deus, que pela Imaculada Conceição da Virgem preparastes uma digna morada para o vosso Filho,",
        "la": "Deus, qui per immaculatam Virginis Conceptionem dignum Filio tuo habitaculum praeparasti:",
        "pr": "Déus, kui per immakulátam Vírdjinis Kontcheptsiónem dínhum Fílio túo abitákulum preparásti:"
      },
      {
        "pt": "nós vos pedimos: vós que, pela morte prevista desse mesmo Filho, a preservastes de toda mancha,",
        "la": "quaesumus, ut qui ex morte eiusdem Filii tui praevisa eam ab omni labe praeservasti,",
        "pr": "kuézumus, ut kui eks mórte eiúsdem Fílii túi prevíza‿éam ab‿ómni lábe prezervásti,"
      },
      {
        "pt": "concedei-nos também, por sua intercessão, chegar até vós purificados. Pelo mesmo Cristo, Senhor nosso. Amém.",
        "la": "nos quoque mundos eius intercessione ad te pervenire concedas. Per eundem Christum Dominum nostrum. Amen.",
        "pr": "nos kuókue múndos éius intertchessióne ad te perveníre kontchédas. Per eúndem Krístum Dóminum nóstrum. Ámen."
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
        "pr": "Stábat Máter doloróza\niúksta krútchem lakrimóza,\ndum pendébat Fílius."
      },
      {
        "pt": "Sua alma soluçante,\ninconsolável e angustiada\nera atravessada por um punhal.",
        "la": "Cuius animam gementem,\ncontristatam et dolentem\npertransivit gladius.",
        "pr": "Kúius ánimam djeméntem,\nkontristátam et doléntem\npertransívit gládius."
      },
      {
        "pt": "Ó, quão triste e aflita\nestava a bendita mãe\ndo Filho Unigênito!",
        "la": "O quam tristis et afflicta\nfuit illa benedicta\nMater Unigeniti!",
        "pr": "O kuam trístis et‿afflíkta\nfúit ílla benedíkta\nMáter Unidjéniti!"
      },
      {
        "pt": "Transpassada de dor,\nchorava, vendo\no tormento do seu Filho.",
        "la": "Quae maerebat et dolebat\net tremebat, cum videbat\nNati poenas incliti.",
        "pr": "Kue merébat et dolébat\net tremébat, kum vidébat\nNáti pénas ínkliti."
      },
      {
        "pt": "Quem poderia não se entristecer\nao contemplar a Mãe de Cristo\nsofrendo tanto suplício?",
        "la": "Quis est homo qui non fleret,\nMatrem Christi si videret\nin tanto supplicio?",
        "pr": "Kuis‿est‿ómo kui non fléret,\nMátrem Krísti si vidéret\nin tánto supplítchio?"
      },
      {
        "pt": "Quem poderia conter as lágrimas\nvendo a mãe de Cristo\ndolorida junto ao seu Filho?",
        "la": "Quis non posset contristari\npiam Matrem contemplari\ndolentem cum Filio?",
        "pr": "Kuis non pósset kontristári\npíam Mátrem kontemplári\ndoléntem kum Fílio?"
      },
      {
        "pt": "Pelos pecados do seu povo\nEla viu Jesus no tormento,\nflagelado por seus súditos.",
        "la": "Pro peccatis suae gentis\nIesum vidit in tormentis\net flagellis subditum.",
        "pr": "Pro pekkátis súe djéntis\nIézum vídit in torméntis\net fladjéllis súbditum."
      },
      {
        "pt": "Viu seu doce Filho\nmorrendo desolado\nao entregar seu espírito.",
        "la": "Vidit suum dulcem Natum\nmorientem desolatum,\ndum emisit spiritum.",
        "pr": "Vídit súum dúltchem Nátum\nmoriéntem dezolátum,\ndum‿emízit spíritum."
      },
      {
        "pt": "Ó mãe, fonte de amor,\nfaz-me sentir toda a tua dor\npara que eu chore contigo.",
        "la": "Eia, Mater, fons amoris,\nme sentire vim doloris\nfac, ut tecum lugeam.",
        "pr": "Éia, Máter, fons amóris,\nme sentíre vim dolóris\nfak, ut tékum lúdjeam."
      },
      {
        "pt": "Faz com que meu coração arda\nno amor a Cristo Senhor\npara que possa consolá-lo.",
        "la": "Fac, ut ardeat cor meum\nin amando Christum Deum,\nut sibi complaceam.",
        "pr": "Fak, ut árdeat kor méum\nin‿amándo Krístum Déum,\nut síbi komplátcheam."
      },
      {
        "pt": "Mãe Santa, marca profundamente\nno meu coração\nas chagas do teu Filho crucificado.",
        "la": "Sancta Mater, istud agas,\nCrucifixi fige plagas\ncordi meo valide.",
        "pr": "Sánkta Máter, ístud‿ágas,\nKrutchifíksi fídje plágas\nkórdi méo válide."
      },
      {
        "pt": "Por mim, teu Filho coberto de chagas\nquis sofrer seus tormentos,\nquero compartilhá-los.",
        "la": "Tui Nati vulnerati,\ntam dignati pro me pati,\npoenas mecum divide.",
        "pr": "Túi Náti vulneráti,\ntam dinháti pro me páti,\npénas mékum dívide."
      },
      {
        "pt": "Faz com que eu chore\ne que carregue com Ele a sua cruz\nenquanto dure a minha existência.",
        "la": "Fac me vere tecum flere,\nCrucifixo condolere,\ndonec ego vixero.",
        "pr": "Fak me vére tékum flére,\nKrutchifíkso kondolére,\ndónek‿égo víksero."
      },
      {
        "pt": "Quero estar em pé\nao teu lado, junto à cruz\nchorando junto a ti.",
        "la": "Iuxta crucem tecum stare,\nte libenter sociare\nin planctu desidero.",
        "pr": "Iúksta krútchem tékum stáre,\nte libénter sotchiáre\nin plánktu dezídero."
      },
      {
        "pt": "Virgem das virgens notável,\nnão sejas rigorosa comigo,\ndeixa-me chorar junto a ti.",
        "la": "Virgo virginum praeclara,\nmihi iam non sis amara,\nfac me tecum plangere.",
        "pr": "Vírdjo vírdjinum preklára,\nmíki iam non sis‿amára,\nfak me tékum plándjere."
      },
      {
        "pt": "Faz com que eu compartilhe a morte de Cristo\nque participe da sua paixão\ne que rememore suas chagas.",
        "la": "Fac, ut portem Christi mortem,\npassionis eius sortem,\net plagas recolere.",
        "pr": "Fak, ut pórtem Krísti mórtem,\npassiónis éius sórtem,\net plágas rekólere."
      },
      {
        "pt": "Faz com que me firam suas feridas,\nque sofra o padecimento da cruz\npelo amor do teu Filho.",
        "la": "Fac me plagis vulnerari,\ncruce hac inebriari\nob amorem Filii.",
        "pr": "Fak me plágis vulnerári,\nkrútche‿ak‿inebriári\nob‿amórem Fílii."
      },
      {
        "pt": "Inflamado e elevado pelas chamas,\nseja defendido por ti, ó Virgem,\nno dia do Juízo Final.",
        "la": "Inflammatus et accensus,\nper te, Virgo, sim defensus\nin die iudicii.",
        "pr": "Inflammátus et‿attchénsus,\nper te, Vírdjo, sim defénsus\nin díe iudítchii."
      },
      {
        "pt": "Faz com que eu seja custodiado pela cruz,\nfortalecido pela morte de Cristo\ne confortado pela graça.",
        "la": "Fac me cruce custodiri,\nmorte Christi praemuniri,\nconfoveri gratia.",
        "pr": "Fak me krútche kustodíri,\nmórte Krísti premuníri,\nkonfovéri grátsia."
      },
      {
        "pt": "Quando o corpo morrer,\nfaz com que minha alma alcance\na glória do Paraíso. Amém.",
        "la": "Quando corpus morietur,\nfac, ut animae donetur\nparadisi gloria. Amen.",
        "pr": "Kuándo kórpus moriétur,\nfak, ut‿ánime donétur\nparadízi glória. Ámen."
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
        "pr": "Te Déum laudámus:\nte Dóminum konfitémur.\nTe etérnum Pátrem\nómnis térra venerátur."
      },
      {
        "pt": "A vós cantam os anjos,\nos céus e seus poderes:\nSois Santo, Santo, Santo,\nSenhor, Deus do universo!",
        "la": "Tibi omnes angeli,\ntibi caeli et universae potestates:\ntibi cherubim et seraphim\nincessabili voce proclamant:\nSanctus, Sanctus, Sanctus\nDominus Deus Sabaoth.",
        "pr": "Tíbi ómnes ándjeli,\ntíbi tchéli‿et‿univérse potestátes:\ntíbi kérubim et sérafim\nintchessábili vótche proklámant:\nSánktus, Sánktus, Sánktus\nDóminus Déus Sábaot."
      },
      {
        "pt": "Proclamam céus e terra\na vossa imensa glória.\nA vós celebra o coro\nglorioso dos Apóstolos,",
        "la": "Pleni sunt caeli et terra\nmaiestatis gloriae tuae.\nTe gloriosus\nApostolorum chorus,",
        "pr": "Pléni sunt tchéli‿et térra\nmaiestátis glórie túe.\nTe gloriózus\nApostolórum kórus,"
      },
      {
        "pt": "vos louva dos Profetas\na nobre multidão\ne o luminoso exército\ndos vossos santos Mártires.",
        "la": "te prophetarum\nlaudabilis numerus,\nte martyrum candidatus\nlaudat exercitus.",
        "pr": "te profetárum\nlaudábilis númerus,\nte mártirum kandidátus\nláudat eksértchitus."
      },
      {
        "pt": "A vós por toda a terra\nproclama a Santa Igreja,\nó Pai onipotente,\nde imensa majestade,",
        "la": "Te per orbem terrarum\nsancta confitetur Ecclesia,\nPatrem\nimmensae maiestatis;",
        "pr": "Te per órbem terrárum\nsánkta konfitétur Eklézia,\nPátrem\nimménse maiestátis;"
      },
      {
        "pt": "e adora juntamente\no vosso Filho único,\nDeus vivo e verdadeiro,\ne ao vosso Santo Espírito.",
        "la": "venerandum tuum verum\net unicum Filium;\nSanctum quoque\nParaclitum Spiritum.",
        "pr": "venerándum túum vérum\net‿únikum Fílium;\nSánktum kuókue\nParáklitum Spíritum."
      },
      {
        "pt": "Ó Cristo, Rei da glória,\ndo Pai eterno Filho,\nnascestes duma Virgem,\na fim de nos salvar.",
        "la": "Tu rex gloriae,\nChriste.\nTu Patris\nsempiternus es Filius.\nTu, ad liberandum suscepturus hominem,\nnon horruisti Virginis uterum.",
        "pr": "Tu Reks glórie,\nKríste.\nTu Pátris\nsempitérnus es Fílius.\nTu, ad liberándum sucheptúrus óminem,\nnon orruísti Vírdjinis úterum."
      },
      {
        "pt": "Sofrendo vós a morte,\nda morte triunfastes,\nabrindo aos que têm fé\ndos céus o reino eterno.",
        "la": "Tu, devicto mortis aculeo,\naperuisti credentibus regna caelorum.",
        "pr": "Tu, devíkto mórtis akúleo,\naperuísti kredéntibus rénha tchelórum."
      },
      {
        "pt": "Sentastes à direita\nde Deus, do Pai na glória.\nNós cremos que de novo\nvireis como juiz.",
        "la": "Tu ad dexteram Dei sedes,\nin gloria Patris.\nIudex crederis\nesse venturus.",
        "pr": "Tu ad déksteram Déi sédes,\nin glória Pátris.\nIúdeks kréderis\nésse ventúrus."
      },
      {
        "pt": "Portanto, vos pedimos:\nsalvai os vossos servos,\nque vós, Senhor, remistes\ncom sangue precioso.",
        "la": "Te ergo quaesumus, tuis famulis subveni,\nquos pretioso sanguine redemisti.",
        "pr": "Te‿érgo kuézumus, túis fámulis súbveni,\nkuos pretsiózo sángüine redemísti."
      },
      {
        "pt": "Fazei-nos ser contados,\nSenhor, vos suplicamos,\nem meio a vossos santos\nna vossa eterna glória.",
        "la": "Aeterna fac cum sanctis tuis\nin gloria numerari.",
        "pr": "Etérna fak kum sánktis túis\nin glória numerári."
      },
      {
        "pt": "Salvai o vosso povo.\nSenhor, abençoai-o.\nRegei-nos e guardai-nos\naté a vida eterna.",
        "la": "Salvum fac populum tuum, Domine,\net benedic hereditati tuae.\nEt rege eos,\net extolle illos usque in aeternum.",
        "pr": "Sálvum fak pópulum túum, Dómine,\net bénedik ereditáti túe.\nEt rédje‿éos,\net‿ekstólle íllos úskue‿in‿etérnum."
      },
      {
        "pt": "Senhor, em cada dia,\nfiéis, vos bendizemos,\nlouvamos vosso nome\nagora e pelos séculos.",
        "la": "Per singulos dies\nbenedicimus te;\net laudamus nomen tuum in saeculum,\net in saeculum saeculi.",
        "pr": "Per síngulos díes\nbenedítchimus te;\net laudámus nómen túum in sékulum,\net‿in sékulum sékuli."
      },
      {
        "pt": "Dignai-vos, neste dia,\nguardar-nos do pecado.\nSenhor, tende piedade\nde nós, que a vós clamamos.",
        "la": "Dignare, Domine, die isto\nsine peccato nos custodire.\nMiserere nostri, Domine,\nmiserere nostri.",
        "pr": "Dinháre, Dómine, díe ísto\nsíne pekkáto nos kustodíre.\nMizerére nóstri, Dómine,\nmizerére nóstri."
      },
      {
        "pt": "Que desça sobre nós,\nSenhor, a vossa graça,\nporque em vós pusemos\na nossa confiança.",
        "la": "Fiat misericordia tua, Domine, super nos,\nquemadmodum speravimus in te.",
        "pr": "Fíat mizerikórdia túa, Dómine, súper nos,\nkuemádmodum sperávimus in te."
      },
      {
        "pt": "Fazei que eu, para sempre,\nnão seja envergonhado:\nEm vós, Senhor, confio,\nsois vós minha esperança!",
        "la": "In te, Domine, speravi:\nnon confundar in aeternum.",
        "pr": "In te, Dómine, sperávi:\nnon konfúndar in‿etérnum."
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
        "pr": "Véni, Kreátor Spíritus,\nméntes tuórum vízita,\nímple supérna grátsia,\nkue tu kreásti péktora."
      },
      {
        "pt": "Vós sois chamado o Intercessor,\ndo Deus excelso o dom sem par,\na fonte viva, o fogo, o amor,\na unção divina e salutar.",
        "la": "Qui diceris Paraclitus,\ndonum Dei altissimi,\nfons vivus, ignis, caritas,\net spiritalis unctio.",
        "pr": "Kui dítcheris Paráklitus,\ndónum Déi altíssimi,\nfons vívus, ínhis, káritas,\net spiritális únktsio."
      },
      {
        "pt": "Sois doador dos sete dons\ne sois poder na mão do Pai,\npor Ele prometido a nós,\npor nós seus feitos proclamai.",
        "la": "Tu septiformis munere,\ndextrae Dei tu digitus,\ntu rite promissum Patris,\nsermone ditans guttura.",
        "pr": "Tu septifórmis múnere,\ndékstre Déi tu dídjitus,\ntu ríte promíssum Pátris,\nsermóne dítans gúttura."
      },
      {
        "pt": "A nossa mente iluminai,\nos corações enchei de amor,\nnossa fraqueza encorajai,\nqual força eterna e protetor.",
        "la": "Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.",
        "pr": "Attchénde lúmen sénsibus,\ninfúnde‿amórem kórdibus,\ninfírma nóstri kórporis\nvirtúte fírmans pérpeti."
      },
      {
        "pt": "Nosso inimigo repeli,\ne concedei-nos vossa paz;\nse pela graça nos guiais,\no mal deixamos para trás.",
        "la": "Hostem repellas longius,\npacemque dones protinus;\nductore sic te praevio\nvitemus omne noxium.",
        "pr": "Óstem repéllas lóndjius,\npatchémkue dónes prótinus;\nduktóre sik te prévio\nvitémus ómne nóksium."
      },
      {
        "pt": "Ao Pai e ao Filho Salvador\npor vós possamos conhecer;\nque procedeis do seu amor\nfazei-nos sempre firmes crer.",
        "la": "Per te sciamus da Patrem,\nnoscamus atque Filium,\nte utriusque Spiritum\ncredamus omni tempore.",
        "pr": "Per te chiámus da Pátrem,\nnoskámus átkue Fílium,\nte utriúskue Spíritum\nkredámus ómni témpore."
      },
      {
        "pt": "Glorifiquemos a Deus Pai,\ne ao Filho que ressuscitou,\ne ao Santo Espírito de Deus,\npor infinitos séculos.\nAmém.",
        "la": "Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula.\nAmen.",
        "pr": "Déo Pátri sit glória,\net Fílio, kui‿a mórtuis\nsurréksit, ak Paráklito,\nin sekulórum sékula.\nÁmen."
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
        "pr": "Redjína tchéli, letáre, allelúia.",
        "vr": "V"
      },
      {
        "pt": "Porque Aquele que merecestes trazer em vosso seio, aleluia,",
        "la": "Quia quem meruisti portare, alleluia,",
        "pr": "Kuía kuem meruísti portáre, allelúia,",
        "vr": "R"
      },
      {
        "pt": "ressuscitou como disse, aleluia.",
        "la": "Resurrexit, sicut dixit, alleluia.",
        "pr": "Resurréksit, sícut díksit, allelúia.",
        "vr": "V"
      },
      {
        "pt": "Rogai por nós a Deus, aleluia.",
        "la": "Ora pro nobis Deum, alleluia.",
        "pr": "Óra pro nóbis Déum, allelúia.",
        "vr": "R"
      },
      {
        "pt": "Exultai e alegrai-Vos, ó Virgem Maria, aleluia.",
        "la": "Gaude et laetare, Virgo Maria, alleluia.",
        "pr": "Gáude‿et letáre, Vírdjo María, allelúia.",
        "vr": "V"
      },
      {
        "pt": "Pois o Senhor ressuscitou verdadeiramente, aleluia.",
        "la": "Quia surrexit Dominus vere, alleluia.",
        "pr": "Kuía surréksit Dóminus vére, allelúia.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "Orémus."
      },
      {
        "pt": "Ó Deus, que Vos dignastes alegrar o mundo com a Ressurreição do Vosso Filho, Nosso Senhor Jesus Cristo,",
        "la": "Deus, qui per resurrectionem Filii tui Domini nostri Iesu Christi mundum laetificare dignatus es:",
        "pr": "Déus, kui per resurrektsiónem Fílii túi Dómini nóstri Iézu Krísti múndum letifikáre dinhátus es:"
      },
      {
        "pt": "concedei-nos, Vos suplicamos, a graça de alcançarmos pela proteção da Virgem Maria, Sua Mãe, as alegrias da vida eterna.",
        "la": "praesta, quaesumus, ut, per eius Genitricem Virginem Mariam, perpetuae capiamus gaudia vitae.",
        "pr": "présta, kuézumus, ut, per éius Djenitrítchem Vírdjinem Maríam, perpétue kapiámus gáudia víte."
      },
      {
        "pt": "Pelo mesmo Cristo Nosso Senhor. Amém.",
        "la": "Per eundem Christum Dominum nostrum. Amen.",
        "pr": "Per eúndem Krístum Dóminum nóstrum. Ámen."
      },
      {
        "pt": "Glória ao Pai, ao Filho e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "Glória Pátri, et Fílio, et Spirítui Sánkto.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "Sícut‿érat‿in printchípio, et nunk, et sémper, et‿in sékula sekulórum. Ámen.",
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
        "pr": "Pándje, língua, gloriózi\nkórporis mistérium,\nsangüinískue pretsiózi,\nkuem‿in múndi prétsium\nfrúktus véntris djenerózi\nReks effúdit djéntsium."
      },
      {
        "pt": "Dado a nós, nascido para nós,\nde uma Virgem Imaculada,\npassou sua vida neste mundo\nsemeando a Palavra (Boa Nova)\ne selou o tempo deste exílio\ncom entrega admirável.",
        "la": "Nobis datus, nobis natus\nex intacta Virgine,\net in mundo conversatus,\nsparso verbi semine,\nsui moras incolatus\nmiro clausit ordine.",
        "pr": "Nóbis dátus, nóbis nátus\neks‿intákta Vírdjine,\net‿in múndo konversátus,\nspárso vérbi sémine,\nsúi móras inkolátus\nmíro kláuzit órdine."
      },
      {
        "pt": "Na noite da Última Ceia,\nreunido aos seus escolhidos,\ncumprindo toda a Lei,\nconforme o que foi prescrito,\ndeu-se, por suas próprias mãos,\ncomo alimento para todos eles.",
        "la": "In supremae nocte cenae\nrecumbens cum fratribus,\nobservata lege plene\ncibis in legalibus,\ncibum turbae duodenae\nse dat suis manibus.",
        "pr": "In supréme nókte tchéne\nrekúmbens kum frátribus,\nobserváta lédje pléne\ntchíbis in legálibus,\ntchíbum túrbe duodéne\nse dat súis mánibus."
      },
      {
        "pt": "O Verbo é feito Carne no pão verdadeiro,\nconvertido pela Palavra,\ne o vinho puro se faz Sangue de Cristo.\nE se falha a razão (para reconhecer este mistério)\nbasta apenas a fé\npara confirmar (este mistério) num coração sincero.",
        "la": "Verbum caro panem verum\nverbo carnem efficit,\nfitque sanguis Christi merum,\net, si sensus deficit,\nad firmandum cor sincerum\nsola fides sufficit.",
        "pr": "Vérbum káro pánem vérum\nvérbo kárnem éffitchit,\nfítkue sángüis Krísti mérum,\net, si sénsus défitchit,\nad firmándum kor sintchérum\nsóla fídes súffitchit."
      },
      {
        "secao": "Tantum Ergo",
        "secaoLatim": "Tantum ergo Sacramentum"
      },
      {
        "pt": "Tão sublime Sacramento\nveneramos prostrados:\ne que a antiga lei\nceda lugar ao novo rito;\na fé venha suprir\na fraqueza dos sentidos.",
        "la": "Tantum ergo Sacramentum\nveneremur cernui,\net antiquum documentum\nnovo cedat ritui;\npraestet fides supplementum\nsensuum defectui.",
        "pr": "Tántum‿érgo Sakraméntum\nvenerémur tchérnui,\net‿antíkuum dokuméntum\nnóvo tchédat rítui;\npréstet fídes suppleméntum\nsénsuum deféktui."
      },
      {
        "pt": "Ao Pai e ao Filho\nlouvor e glória,\nsaudação, honra, virtude\nassim como a bênção.\nAo que de ambos procede (Espírito Santo)\nsejam dados os mesmos louvores.\nAmém.",
        "la": "Genitori Genitoque\nlaus et iubilatio,\nsalus, honor, virtus quoque\nsit et benedictio;\nprocedenti ab utroque\ncompar sit laudatio.\nAmen.",
        "pr": "Djenitóri Djenitókue\nláus et iubilátsio,\nsálus, ónor, vírtus kuókue\nsit et benedíktsio;\nprotchedénti‿ab‿utrókue\nkómpar sit laudátsio.\nÁmen."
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
        "pr": "Déus, Páter nóster, óffero tíbi tótum unk díem:"
      },
      {
        "pt": "minhas orações e obras, meus pensamentos e palavras, minhas alegrias e sofrimentos;",
        "la": "orationes et opera mea, cogitationes et verba mea, gaudia et dolores meos;",
        "pr": "oratsiónes et‿ópera méa, kodjitatsiónes et vérba méa, gáudia‿et dolóres méos;"
      },
      {
        "pt": "todo o meu coração, com seus afetos e afeições;",
        "la": "totum cor meum cum suis affectibus et amoribus;",
        "pr": "tótum kor méum kum súis afféktibus et‿amóribus;"
      },
      {
        "pt": "toda a minha alma e meu entendimento;",
        "la": "totam animam meam et intellectum meum;",
        "pr": "tótam ánimam méam et‿intelléktum méum;"
      },
      {
        "pt": "todas as minhas penitências, sacrifícios e todo o meu amor.",
        "la": "omnes paenitentias, sacrificia et omnem amorem meum.",
        "pr": "ómnes peniténtsias, sakrifítchia‿et ómnem amórem méum."
      },
      {
        "pt": "Ofereço-Vos tudo isso por meio das mãos maternais de Maria, minha querida Mãe,",
        "la": "Haec omnia tibi offero per maternas manus Mariae, carissimae Matris meae,",
        "pr": "Ek‿ómnia tíbi óffero per matérnas mánus Maríe, karíssime Mátris mée,"
      },
      {
        "pt": "pois sou inteiramente dela e pertenço a Jesus por suas mãos.",
        "la": "quia totus eius sum et per manus eius ad Iesum pertineo.",
        "pr": "kuía tótus éius sum et per mánus éius ad Iézum pertíneo."
      },
      {
        "pt": "Recebei este oferecimento em reparação de nossas ofensas",
        "la": "Suscipe hanc oblationem in reparationem offensionum nostrarum",
        "pr": "Súchipe‿ank oblatsiónem in reparatsiónem offensiónum nostrárum"
      },
      {
        "pt": "e em união com o Coração de Vosso Filho, meu Amado Jesus Cristo,",
        "la": "et in unione cum Corde Filii tui, dilecti mei Iesu Christi,",
        "pr": "et‿in unióne kum Kórde Fílii túi, dilékti méi Iézu Krísti,"
      },
      {
        "pt": "que continua a oferecer-Se a Vós na Eucaristia pela salvação do mundo.",
        "la": "qui in Eucharistia pro mundi salute tibi se offerre non desinit.",
        "pr": "kui‿in Eukarístia pro múndi salúte tíbi se offérre non dézinit."
      },
      {
        "pt": "Confio à Santíssima Virgem a disposição dos frutos espirituais das minhas boas obras,",
        "la": "Beatissimae Virgini committo dispositionem fructuum spiritualium bonorum operum meorum,",
        "pr": "Beatíssime Vírdjini kommítto dispozitsiónem frúktuum spirituálium bonórum óperum meórum,"
      },
      {
        "pt": "para que sejam aplicados segundo a Vossa santa vontade e para a Vossa maior glória.",
        "la": "ut secundum sanctam voluntatem tuam et ad maiorem gloriam tuam applicentur.",
        "pr": "ut sekúndum sánktam voluntátem túam et‿ad maiórem glóriam túam applitchéntur."
      },
      {
        "pt": "Espírito Santo, meu íntimo Amigo, que guiastes Jesus em sua missão terrena,",
        "la": "Spiritus Sancte, intime Amice mi, qui Iesum in terrena eius missione duxisti,",
        "pr": "Spíritus Sánkte, íntime Amítche mi, kui Iézum in terréna éius missióne duksísti,"
      },
      {
        "pt": "sede meu guia, minha luz e meu amparo neste dia.",
        "la": "esto dux meus, lux mea et praesidium meum hodie.",
        "pr": "ésto duks méus, luks méa‿et prezídium méum ódie."
      },
      {
        "pt": "Ensinai-me a escutar Vossa voz, a corresponder às Vossas inspirações",
        "la": "Doce me vocem tuam audire, inspirationibus tuis respondere",
        "pr": "Dótche me vótchem túam audíre, inspiratsiónibus túis respondére"
      },
      {
        "pt": "e a ser testemunha do amor do Pai, seguindo os passos de Jesus.",
        "la": "et amoris Patris testem esse, vestigia Iesu sequendo.",
        "pr": "et‿amóris Pátris téstem ésse, vestídjia Iézu sekuéndo."
      },
      {
        "pt": "Com Maria, Mãe de Jesus, Mãe da Igreja e minha preciosa Mãe,",
        "la": "Cum Maria, Matre Iesu, Matre Ecclesiae et pretiosa Matre mea,",
        "pr": "Kum María, Mátre Iézu, Mátre Eklézie‿et pretsióza Mátre méa,"
      },
      {
        "pt": "uni-me à missão de Vosso Filho e rezo especialmente pelas intenções que o Santo Padre confia à Igreja neste mês:",
        "la": "coniunge me missioni Filii tui, et praesertim oro pro intentionibus quas Summus Pontifex hoc mense Ecclesiae committit:",
        "pr": "koniúndje me missióni Fílii túi, et prezértim óro pro intentsiónibus kuas Súmmus Pontífeks ok ménse Eklézie kommíttit:"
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
        "la": "O mi Iesu, dimitte nobis debita nostra, libera nos ab igne inferni, perduc in caelum omnes animas, praesertim illas quae misericordiae tuae maxime indigent.",
        "pr": "O mi Iézu, dimítte nóbis débita nóstra, líbera nos ab‿ínhe inférni, perdúk in tchélum ómnes ánimas, prezértim íllas kue mizerikórdie túe máksime indídjent."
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
        "pr": "Sánktus Déus, Sánktus Fórtis, Sánktus Immortális, mizerére nóbis et totsíus múndi."
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "pt": "Ó Sangue e Água que jorrastes do Coração de Jesus como fonte de misericórdia para nós, eu confio em Vós!",
        "la": "O Sanguis et Aqua, qui ex Corde Iesu ut fons misericordiae pro nobis scaturisti, confido in te!",
        "pr": "O Sángüis et‿Ákua, kui eks Kórde Iézu ut fons mizerikórdie pro nóbis skaturísti, konfído‿in te!"
      }
    ],
    "dezena": [
      {
        "pt": "Eterno Pai, eu Vos ofereço o Corpo e Sangue, Alma e Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.",
        "la": "Pater aeterne, offero tibi Corpus et Sanguinem, Animam et Divinitatem dilectissimi Filii tui, Domini nostri Iesu Christi, in propitiationem pro peccatis nostris et totius mundi.",
        "pr": "Páter etérne, óffero tíbi Kórpus et Sángüinem, Ánimam et Divinitátem dilektíssimi Fílii túi, Dómini nóstri Iézu Krísti, in propitsiatsiónem pro pekkátis nóstris et totsíus múndi."
      },
      {
        "pt": "Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.",
        "la": "Pro dolorosa eius passione, miserere nobis et totius mundi.",
        "pr": "Pro doloróza éius passióne, mizerére nóbis et totsíus múndi."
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
        "pr": "O Iézu krutchifíkse! Ad pédes túos provolúti, offérimus tíbi lákrimas íllius kue, tam kompatsiénti amóre, te‿in vía doloróza Kalvárie komitáta‿est."
      },
      {
        "pt": "Fazei, ó bom Mestre, que nós saibamos aproveitar as lições que elas nos dão,",
        "la": "Fac, o bone Magister, ut lectiones quas ipsae nobis praebent in fructum convertere sciamus,",
        "pr": "Fak, o bóne Madjíster, ut lektsiónes kuas ípse nóbis prébent in frúktum konvértere chiámus,"
      },
      {
        "pt": "para que, na terra, realizando a vossa santíssima vontade, possamos um dia, no céu, vos louvar por toda a eternidade. Amém.",
        "la": "ut, in terra sanctissimam voluntatem tuam implentes, te in caelo per omnem aeternitatem laudare aliquando possimus. Amen.",
        "pr": "ut, in térra sanktíssimam voluntátem túam impléntes, te‿in tchélo per ómnem eternitátem laudáre‿alikuándo possímus. Ámen."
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
        "pr": "O Iézu, réspitche lákrimas íllius kue te máksime‿in térra díleksit, et máksime‿in tchélo dílidjit."
      },
      {
        "rotulo": "Nas contas pequenas"
      },
      {
        "pt": "Ó Jesus, atendei às nossas súplicas, pelas lágrimas de vossa Mãe Santíssima.",
        "la": "O Iesu, exaudi preces nostras per lacrimas sanctissimae Matris tuae.",
        "pr": "O Iézu, eksáudi prétches nóstras per lákrimas sanktíssime Mátris túe."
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
        "pr": "O Iézu, réspitche lákrimas íllius kue te máksime‿in térra díleksit, et máksime‿in tchélo dílidjit."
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
        "pr": "O María, Máter amóris, dolórum et mizerikórdie, te súpplitches rogámus: prétches túas nóstris adiúndje,"
      },
      {
        "pt": "a fim de que Jesus, vosso divino Filho, a quem nos dirigimos em nome de vossas lágrimas maternas, atenda as nossas preces",
        "la": "ut Iesus, divinus Filius tuus, ad quem in nomine maternarum lacrimarum tuarum confugimus, preces nostras exaudiat,",
        "pr": "ut Iézus, divínus Fílius túus, ad kuem‿in nómine maternárum lakrimárum tuárum konfúdjimus, prétches nóstras eksáudiat,"
      },
      {
        "pt": "e se digne conceder-nos, com as graças que lhe pedimos, a coroa da vida eterna. Amém.",
        "la": "et cum gratiis quas ab eo petimus, coronam vitae aeternae nobis largiri dignetur. Amen.",
        "pr": "et kum grátsiis kuas ab‿éo pétimus, korónam víte etérne nóbis lardjíri dinhétur. Ámen."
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
        "pr": "Manhífikat\nánima méa Dóminum,\net‿eksultávit spíritus méus\nin Déo salvatóre méo,"
      },
      {
        "pt": "pois ele viu a pequenez de sua serva,\ndesde agora as gerações hão de chamar-me de bendita.",
        "la": "quia respexit humilitatem ancillae suae.\nEcce enim ex hoc beatam me dicent omnes generationes,",
        "pr": "kuía respéksit umilitátem antchílle súe.\nÉttche‿énim eks‿ok beátam me dítchent ómnes djeneratsiónes,"
      },
      {
        "pt": "O Poderoso fez em mim maravilhas\ne Santo é o seu nome!",
        "la": "quia fecit mihi magna, qui potens est,\net sanctum nomen eius,",
        "pr": "kuía fétchit míki mánha, kui pótens est,\net sánktum nómen éius,"
      },
      {
        "pt": "Seu amor, de geração em geração,\nchega a todos que o respeitam;",
        "la": "et misericordia eius in progenies et progenies\ntimentibus eum.",
        "pr": "et mizerikórdia‿éius in prodjénies et prodjénies\ntiméntibus éum."
      },
      {
        "pt": "Demonstrou o poder de seu braço,\ndispersou os orgulhosos.",
        "la": "Fecit potentiam in brachio suo,\ndispersit superbos mente cordis sui;",
        "pr": "Fétchit poténtsiam in brákio súo,\ndispérsit supérbos ménte kórdis súi;"
      },
      {
        "pt": "Derrubou os poderosos de seus tronos\ne os humildes exaltou.",
        "la": "deposuit potentes de sede\net exaltavit humiles;",
        "pr": "depózuit poténtes de séde\net‿eksaltávit úmiles;"
      },
      {
        "pt": "De bens saciou os famintos,\ne despediu, sem nada, os ricos.",
        "la": "esurientes implevit bonis\net divites dimisit inanes.",
        "pr": "ezuriéntes implévit bónis\net dívites dimízit inánes."
      },
      {
        "pt": "Acolheu Israel, seu servidor,\nfiel ao seu amor,",
        "la": "Suscepit Israel puerum suum,\nrecordatus misericordiae,",
        "pr": "Suchépit Ízrael púerum súum,\nrekordátus mizerikórdie,"
      },
      {
        "pt": "como havia prometido aos nossos pais,\nem favor de Abraão e de seus filhos para sempre.",
        "la": "sicut locutus est ad patres nostros,\nAbraham et semini eius in saecula.",
        "pr": "sícut lokútus‿est ad pátres nóstros,\nÁbraam et sémini‿éius in sékula."
      },
      {
        "pt": "Glória ao Pai e ao Filho e ao Espírito Santo.\nComo era no princípio, agora e sempre. Amém.",
        "la": "Gloria Patri et Filio\net Spiritui Sancto.\nSicut erat in principio, et nunc et semper,\net in saecula saeculorum. Amen.",
        "pr": "Glória Pátri‿et Fílio\net Spirítui Sánkto.\nSícut‿érat‿in printchípio, et nunk‿et sémper,\net‿in sékula sekulórum. Ámen."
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
        "pr": "Véni, Sánkte Spíritus,\nréple tuórum kórda fidélium,\net túi amóris in‿éis ínhem attchénde."
      },
      {
        "pt": "Enviai o Vosso Espírito e tudo será criado.",
        "la": "Emitte Spiritum tuum et creabuntur.",
        "pr": "Emítte Spíritum túum et kreabúntur.",
        "vr": "V"
      },
      {
        "pt": "E renovareis a face da terra.",
        "la": "Et renovabis faciem terrae.",
        "pr": "Et renovábis fátchiem térre.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "Orémus."
      },
      {
        "pt": "Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo,",
        "la": "Deus, qui corda fidelium Sancti Spiritus illustratione docuisti,",
        "pr": "Déus, kui kórda fidélium Sánkti Spíritus illustratsióne dokuísti,"
      },
      {
        "pt": "fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos da sua consolação.",
        "la": "da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere.",
        "pr": "da nóbis in‿eódem Spíritu rékta sápere, et de‿éius sémper konsolatsióne gaudére."
      },
      {
        "pt": "Por Cristo Senhor Nosso. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "Per Krístum Dóminum nóstrum. Ámen."
      },
      {
        "secao": "Vinde, Espírito Criador",
        "secaoLatim": "Veni, Creator Spiritus"
      },
      {
        "pt": "Vinde, Espírito Criador,\nvisitai as almas dos Vossos,\nenchei de graça celestial\nos corações que criastes.",
        "la": "Veni, Creator Spiritus,\nmentes tuorum visita,\nimple superna gratia,\nquae tu creasti pectora.",
        "pr": "Véni, Kreátor Spíritus,\nméntes tuórum vízita,\nímple supérna grátsia,\nkue tu kreásti péktora."
      },
      {
        "pt": "Sois o Divino Consolador,\no dom do Deus Altíssimo,\nfonte viva, o fogo, a caridade,\na unção dos espirituais.",
        "la": "Qui diceris Paraclitus,\ndonum Dei altissimi,\nfons vivus, ignis, caritas,\net spiritalis unctio.",
        "pr": "Kui dítcheris Paráklitus,\ndónum Déi altíssimi,\nfons vívus, ínhis, káritas,\net spiritális únktsio."
      },
      {
        "pt": "Com os Vossos sete dons,\nsois o dedo da direita de Deus,\nsolene promessa do Pai,\ninspirando nossas palavras.",
        "la": "Tu septiformis munere,\ndextrae Dei tu digitus,\ntu rite promissum Patris,\nsermone ditans guttura.",
        "pr": "Tu septifórmis múnere,\ndékstre Déi tu dídjitus,\ntu ríte promíssum Pátris,\nsermóne dítans gúttura."
      },
      {
        "pt": "Acendei a luz nos sentidos;\ninsuflai o amor nos corações,\namparai na constante virtude\na nossa carne enfraquecida.",
        "la": "Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.",
        "pr": "Attchénde lúmen sénsibus,\ninfúnde‿amórem kórdibus,\ninfírma nóstri kórporis\nvirtúte fírmans pérpeti."
      },
      {
        "pt": "Afastai para longe o inimigo,\ntrazei-nos prontamente a paz;\nassim guiados por Vós\nevitaremos todo o mal.",
        "la": "Hostem repellas longius,\npacemque dones protinus;\nductore sic te praevio\nvitemus omne noxium.",
        "pr": "Óstem repéllas lóndjius,\npatchémkue dónes prótinus;\nduktóre sik te prévio\nvitémus ómne nóksium."
      },
      {
        "pt": "Por Vós explicar-se-á o Pai,\ne conheceremos o Filho;\ndai-nos crer sempre em Vós,\nEspírito do Pai e do Filho.",
        "la": "Per te sciamus da Patrem,\nnoscamus atque Filium,\nteque utriusque Spiritum\ncredamus omni tempore.",
        "pr": "Per te chiámus da Pátrem,\nnoskámus átkue Fílium,\ntékue utriúskue Spíritum\nkredámus ómni témpore."
      },
      {
        "pt": "Glória ao Pai, Senhor,\nao Filho que ressuscitou,\nassim como ao Consolador,\npor todos os séculos. Amém.",
        "la": "Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula.\nAmen.",
        "pr": "Déo Pátri sit glória,\net Fílio, kui‿a mórtuis\nsurréksit, ak Paráklito,\nin sekulórum sékula.\nÁmen."
      },
      {
        "pt": "Enviai, Senhor, o vosso Espírito e tudo será criado.",
        "la": "Emitte Spiritum tuum et creabuntur.",
        "pr": "Emítte Spíritum túum et kreabúntur.",
        "vr": "V"
      },
      {
        "pt": "E renovareis a face da terra.",
        "la": "Et renovabis faciem terrae.",
        "pr": "Et renovábis fátchiem térre.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "Orémus."
      },
      {
        "pt": "Ó Deus, que ilustrastes os corações dos fiéis com as luzes do Espírito Santo,",
        "la": "Deus, qui corda fidelium Sancti Spiritus illustratione docuisti,",
        "pr": "Déus, kui kórda fidélium Sánkti Spíritus illustratsióne dokuísti,"
      },
      {
        "pt": "dai-nos, pelo mesmo Espírito, procurar o que é reto, e nos alegrarmos sempre com a sua consolação.",
        "la": "da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere.",
        "pr": "da nóbis in‿eódem Spíritu rékta sápere, et de‿éius sémper konsolatsióne gaudére."
      },
      {
        "pt": "Por Jesus Cristo Nosso Senhor. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "Per Krístum Dóminum nóstrum. Ámen."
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
        "pr": "Ánima Maríe, sanktífika me."
      },
      {
        "pt": "Coração de Maria, inflamai-me.",
        "la": "Cor Mariae, inflamma me.",
        "pr": "Kor Maríe, inflámma me."
      },
      {
        "pt": "Mãos de Maria, amparai-me.",
        "la": "Manus Mariae, sustenta me.",
        "pr": "Mánus Maríe, susténta me."
      },
      {
        "pt": "Olhos imaculados de Maria, olhai-me.",
        "la": "Oculi immaculati Mariae, respicite me.",
        "pr": "Ókuli‿immakuláti Maríe, respítchite me."
      },
      {
        "pt": "Lábios de Maria, falai-me.",
        "la": "Labia Mariae, loquimini mihi.",
        "pr": "Lábia Maríe, lokuímini míki."
      },
      {
        "pt": "Dores de Maria, fortalecei-me.",
        "la": "Dolores Mariae, confortate me.",
        "pr": "Dolóres Maríe, konfortáte me."
      },
      {
        "pt": "Ó doce Maria, atendei-me.",
        "la": "O dulcis Maria, exaudi me.",
        "pr": "O dúltchis María, eksáudi me."
      },
      {
        "pt": "No coração de Jesus, escondei-me.",
        "la": "In Corde Iesu absconde me.",
        "pr": "In Kórde Iézu abskónde me."
      },
      {
        "pt": "Não permitais que de vós me afaste.",
        "la": "Ne permittas me a te separari.",
        "pr": "Ne permíttas me‿a te separári."
      },
      {
        "pt": "Dos meus inimigos, defendei-me.",
        "la": "Ab inimicis meis defende me.",
        "pr": "Ab‿inimítchis méis defénde me."
      },
      {
        "pt": "Na hora da morte, chamai-me",
        "la": "In hora mortis meae voca me",
        "pr": "In óra mórtis mée vóka me"
      },
      {
        "pt": "e levai-me para o meu querido Jesus,",
        "la": "et duc me ad dilectum meum Iesum,",
        "pr": "et duk me ad diléktum méum Iézum,"
      },
      {
        "pt": "para convosco O amar e louvar",
        "la": "ut tecum eum amem et laudem",
        "pr": "ut tékum éum ámem et láudem"
      },
      {
        "pt": "por todos os séculos dos séculos.",
        "la": "in saecula saeculorum.",
        "pr": "in sékula sekulórum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Ámen."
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
        "pr": "Ánima Krísti, sanktífika me."
      },
      {
        "pt": "Corpo de Cristo, salvai-me.",
        "la": "Corpus Christi, salva me.",
        "pr": "Kórpus Krísti, sálva me."
      },
      {
        "pt": "Sangue de Cristo, inebriai-me.",
        "la": "Sanguis Christi, inebria me.",
        "pr": "Sángüis Krísti, inébria me."
      },
      {
        "pt": "Água do lado de Cristo, lavai-me.",
        "la": "Aqua lateris Christi, lava me.",
        "pr": "Ákua láteris Krísti, láva me."
      },
      {
        "pt": "Paixão de Cristo, confortai-me.",
        "la": "Passio Christi, conforta me.",
        "pr": "Pássio Krísti, konfórta me."
      },
      {
        "pt": "Ó bom Jesus, ouvi-me.",
        "la": "O bone Iesu, exaudi me.",
        "pr": "O bóne Iézu, eksáudi me."
      },
      {
        "pt": "Dentro de Vossas chagas, escondei-me.",
        "la": "Intra tua vulnera absconde me.",
        "pr": "Íntra túa vúlnera abskónde me."
      },
      {
        "pt": "Não permitais que me separe de Vós.",
        "la": "Ne permittas me separari a te.",
        "pr": "Ne permíttas me separári‿a te."
      },
      {
        "pt": "Do espírito maligno, defendei-me.",
        "la": "Ab hoste maligno defende me.",
        "pr": "Ab‿óste malínho defénde me."
      },
      {
        "pt": "Na hora da morte, chamai-me",
        "la": "In hora mortis meae voca me.",
        "pr": "In óra mórtis mée vóka me."
      },
      {
        "pt": "e mandai-me ir para Vós,",
        "la": "Et iube me venire ad te,",
        "pr": "Et iúbe me veníre‿ad te,"
      },
      {
        "pt": "para que com os vossos Santos Vos louve",
        "la": "ut cum Sanctis tuis laudem te",
        "pr": "ut kum Sánktis túis láudem te"
      },
      {
        "pt": "por todos os séculos dos séculos.",
        "la": "in saecula saeculorum.",
        "pr": "in sékula sekulórum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Ámen."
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
        "pr": "Adóro te devóte, látens Déitas,\nkue sub is figúris vére látitas:\ntíbi se kor méum tótum subíitchit,\nkuía te kontémplans tótum défitchit."
      },
      {
        "pt": "A vista, o tato, o gosto falham com relação a Vós,\nmas, somente em vos ouvir, em tudo creio.\nCreio em tudo aquilo que disse o Filho de Deus,\nnada mais verdadeiro que esta Palavra de Verdade.",
        "la": "Visus, tactus, gustus in te fallitur,\nsed auditu solo tuto creditur;\ncredo quidquid dixit Dei Filius:\nnil hoc verbo veritatis verius.",
        "pr": "Vízus, táktus, gústus in te fállitur,\nsed audítu sólo túto kréditur;\nkrédo kuídkuid díksit Déi Fílius:\nnil ok vérbo veritátis vérius."
      },
      {
        "pt": "Na cruz, estava oculta somente a vossa Divindade,\nmas aqui, oculta-se também a vossa Humanidade.\nEu, contudo, crendo e professando ambas,\npeço aquilo que pediu o ladrão arrependido.",
        "la": "In cruce latebat sola Deitas,\nat hic latet simul et humanitas;\nambo tamen credens atque confitens,\npeto quod petivit latro paenitens.",
        "pr": "In krútche latébat sóla Déitas,\nat ik látet símul et umánitas;\námbo támen krédens átkue kónfitens,\npéto kuod petívit látro pénitens."
      },
      {
        "pt": "Não vejo, como Tomé, as vossas chagas;\nentretanto, vos confesso meu Senhor e meu Deus.\nFazei que eu sempre creia mais em Vós,\nem vós esperar e vos amar.",
        "la": "Plagas, sicut Thomas, non intueor;\nDeum tamen meum te confiteor;\nfac me tibi semper magis credere,\nin te spem habere, te diligere.",
        "pr": "Plágas, sícut Tómas, non intúeor;\nDéum támen méum te konfíteor;\nfak me tíbi sémper mádjis krédere,\nin te spem abére, te dilídjere."
      },
      {
        "pt": "Ó memorial da morte do Senhor,\nPão vivo que dá vida aos homens,\nfazei que minha alma viva de Vós,\ne que a ela seja sempre doce este saber.",
        "la": "O memoriale mortis Domini!\nPanis vivus, vitam praestans homini,\npraesta meae menti de te vivere\net te illi semper dulce sapere.",
        "pr": "O memoriále mórtis Dómini!\nPánis vívus, vítam préstans ómini,\nprésta mée ménti de te vívere\net te ílli sémper dúltche sápere."
      },
      {
        "pt": "Senhor Jesus, bondoso pelicano,\nlava-me, eu que sou imundo, em teu sangue,\npois que uma única gota faz salvar\ntodo o mundo e apagar todo pecado.",
        "la": "Pie pellicane, Iesu Domine,\nme immundum munda tuo sanguine,\ncuius una stilla salvum facere\ntotum mundum quit ab omni scelere.",
        "pr": "Píe pellikáne, Iézu Dómine,\nme‿immúndum múnda túo sángüine,\nkúius úna stílla sálvum fátchere\ntótum múndum kuit ab‿ómni chélere."
      },
      {
        "pt": "Ó Jesus, que velado agora vejo,\npeço que se realize aquilo que tanto desejo:\nque eu veja claramente vossa face revelada,\nque eu seja feliz contemplando a vossa glória.\nAmém.",
        "la": "Iesu, quem velatum nunc aspicio,\noro fiat illud quod tam sitio:\nut te revelata cernens facie,\nvisu sim beatus tuae gloriae.\nAmen.",
        "pr": "Iézu, kuem velátum nunk‿aspítchio,\nóro fíat íllud kuod tam sítsio:\nut te reveláta tchérnens fátchie,\nvízu sim beátus túe glórie.\nÁmen."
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
        "pr": "En‿égo, o bóne‿et dultchíssime Iézu, ánte konspéktum túum djénibus me provólvo, ak máksimo ánimi ardóre te óro‿átkue obtéstor,"
      },
      {
        "pt": "que vos digneis gravar em meu coração os mais vivos sentimentos de fé, de esperança e de caridade, de verdadeiro arrependimento de meus pecados e vontade firmíssima de me emendar,",
        "la": "ut meum in cor vividos fidei, spei et caritatis sensus, atque veram peccatorum meorum paenitentiam, eaque emendandi firmissimam voluntatem velis imprimere;",
        "pr": "ut méum in kor vívidos fídei, spéi‿et karitátis sénsus, átkue véram pekkatórum meórum peniténtsiam, eákue emendándi firmíssimam voluntátem vélis imprímere;"
      },
      {
        "pt": "enquanto com sincero afeto e íntima dor de coração considero e medito em vossas cinco chagas,",
        "la": "dum magno animi affectu et dolore tua quinque vulnera mecum ipse considero ac mente contemplor,",
        "pr": "dum mánho ánimi afféktu‿et dolóre túa kuínkue vúlnera mékum ípse konsídero‿ak ménte kontémplor,"
      },
      {
        "pt": "tendo bem presentes aquelas palavras que o Profeta Davi já dizia de Vós, ó bom Jesus:",
        "la": "illud prae oculis habens, quod iam in ore ponebat tuo David propheta de te, o bone Iesu:",
        "pr": "íllud pre‿ókulis ábens, kuod iam in‿óre ponébat túo Dávid proféta de te, o bóne Iézu:"
      },
      {
        "pt": "“Transpassaram minhas mãos e meus pés, e contaram todos os meus ossos” (cf. Sl 22,16b-17b).",
        "la": "“Foderunt manus meas et pedes meos: dinumeraverunt omnia ossa mea.”",
        "pr": "Fodérunt mánus méas et pédes méos: dinumeravérunt ómnia óssa méa."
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
        "pr": "Sánkta‿et immakuláta Vírdjo, núlla vérba láude túa dínha sunt:\nper te retchépimus Salvatórem múndi, Iézum Krístum, Dóminum nóstrum."
      },
      {
        "rotulo": "Oferecimento"
      },
      {
        "pt": "Ó piedosíssima Virgem Maria, purificai nossos lábios e nossos corações, para que possamos, dignamente, recitar a coroa de vossas alegrias.",
        "la": "O piissima Virgo Maria, munda labia et corda nostra, ut coronam gaudiorum tuorum digne recitare valeamus.",
        "pr": "O piíssima Vírdjo María, múnda lábia‿et kórda nóstra, ut korónam gaudiórum tuórum dínhe retchitáre valeámus."
      },
      {
        "pt": "Nós vo-la oferecemos, para gloriar-vos, para implorar vosso auxílio, pelas necessidades da Igreja e de nosso País, para satisfazer em tudo a justiça divina.",
        "la": "Eam tibi offerimus ad te glorificandam, ad auxilium tuum implorandum, pro necessitatibus Ecclesiae et patriae nostrae, et ut divinae iustitiae in omnibus satisfaciamus.",
        "pr": "Éam tíbi offérimus ad te glorifikándam, ad‿auksílium túum implorándum, pro netchessitátibus Eklézie‿et pátrie nóstre, et ut divíne iustítsie‿in ómnibus satisfatchiámus."
      },
      {
        "pt": "Nós nos unimos a todas as intenções do Sagrado Coração de Jesus e do vosso Coração Imaculado.",
        "la": "Omnibus intentionibus Sacri Cordis Iesu et Immaculati Cordis tui nos coniungimus.",
        "pr": "Ómnibus intentsiónibus Sákri Kórdis Iézu‿et Immakuláti Kórdis túi nos koniúndjimus."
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
        "pr": "Memoráre, o piíssima Vírdjo María, non ésse audítum a sékulo, kuémkuam ad túa kurréntem prezídia, túa implorántem auksília, túa peténtem suffrádjia, ésse derelíktum."
      },
      {
        "pt": "Animado eu, pois, de igual confiança, a Vós, Virgem entre todas singular, como a Mãe recorro, de Vós me valho, e, gemendo sob o peso dos meus pecados, me prostro aos Vossos pés.",
        "la": "Ego tali animatus confidentia, ad te, Virgo virginum, Mater, curro, ad te venio, coram te gemens peccator assisto.",
        "pr": "Égo táli animátus konfidéntsia, ad te, Vírdjo vírdjinum, Máter, kúrro, ad te vénio, kóram te djémens pekkátor assísto."
      },
      {
        "pt": "Não desprezeis as minhas súplicas, ó Mãe do Filho de Deus humanado, mas dignai-Vos de as ouvir propícia e de me alcançar o que Vos rogo. Amém.",
        "la": "Noli, Mater Verbi, verba mea despicere, sed audi propitia et exaudi. Amen.",
        "pr": "Nóli, Máter Vérbi, vérba méa despítchere, sed áudi propítsia‿et eksáudi. Ámen."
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
        "pr": "Altíssime, omnípotens, bóne Dómine,\ntúe sunt láudes, glória‿et ónor et‿ómnis benedíktsio.\nTíbi sóli, Altíssime, konvéniunt,\net núllus ómo dínhus est te nomináre."
      },
      {
        "pt": "Louvado sejas, meu Senhor, com todas as tuas criaturas,\nespecialmente o nobre irmão sol,\nque faz o dia e com ele nos ilumina.\nÉ belo e radiante num grande esplendor:\ncarrega a tua face.",
        "la": "Laudatus sis, mi Domine, cum universis creaturis tuis,\npraesertim domino fratre sole,\nqui dies est, et illuminas nos per ipsum.\nEt ipse pulcher et radians cum magno splendore:\nde te, Altissime, gerit significationem.",
        "pr": "Laudátus sis, mi Dómine, kum univérsis kreatúris túis,\nprezértim dómino frátre sóle,\nkui díes est, et‿illúminas nos per ípsum.\nEt ípse púlker et rádians kum mánho splendóre:\nde te, Altíssime, djérit sinhifikatsiónem."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela irmã lua e as estrelas,\nque no céu formaste, claras e preciosas e belas.",
        "la": "Laudatus sis, mi Domine, per sororem lunam et stellas:\nin caelo formasti illas claras et pretiosas et pulchras.",
        "pr": "Laudátus sis, mi Dómine, per sorórem lúnam et stéllas:\nin tchélo formásti íllas kláras et pretsiózas et púlkras."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelo irmão vento,\npelo ar nublado e sereno e todo o clima,\ndonde tiram sustento as tuas criaturas.",
        "la": "Laudatus sis, mi Domine, per fratrem ventum\net per aerem et nubilum et serenum et omne tempus,\nper quod creaturis tuis das sustentamentum.",
        "pr": "Laudátus sis, mi Dómine, per frátrem véntum\net per áerem et núbilum et serénum et‿ómne témpus,\nper kuod kreatúris túis das sustentaméntum."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela irmã água,\nque é muito útil e humilde e preciosa e casta.",
        "la": "Laudatus sis, mi Domine, per sororem aquam,\nquae multum utilis est et humilis et pretiosa et casta.",
        "pr": "Laudátus sis, mi Dómine, per sorórem ákuam,\nkue múltum útilis est et‿úmilis et pretsióza‿et kásta."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelo irmão fogo,\ncom que a noite se alumia,\npois ele é belo e alegre e vigoroso e forte.",
        "la": "Laudatus sis, mi Domine, per fratrem ignem,\nper quem illuminas noctem:\net ipse pulcher est et iucundus et robustus et fortis.",
        "pr": "Laudátus sis, mi Dómine, per frátrem ínhem,\nper kuem illúminas nóktem:\net ípse púlker est et iukúndus et robústus et fórtis."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela nossa irmã mãe terra,\nque nos sustenta e governa\ne produz diversos frutos com flores furta-cores e ervas.",
        "la": "Laudatus sis, mi Domine, per sororem nostram matrem terram,\nquae nos sustentat et gubernat,\net producit diversos fructus cum coloratis floribus et herba.",
        "pr": "Laudátus sis, mi Dómine, per sorórem nóstram mátrem térram,\nkue nos susténtat et gubérnat,\net prodútchit divérsos frúktus kum kolorátis flóribus et‿érba."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelos que perdoam por teu amor\ne suportam doenças e aflições.\nFelizes aqueles que as sustentam em paz,\npois por ti, Altíssimo, serão coroados.",
        "la": "Laudatus sis, mi Domine, per illos qui parcunt propter amorem tuum\net sustinent infirmitatem et tribulationem.\nBeati qui ea sustinebunt in pace,\nquia a te, Altissime, coronabuntur.",
        "pr": "Laudátus sis, mi Dómine, per íllos kui párkunt própter amórem túum\net sústinent infirmitátem et tribulatsiónem.\nBeáti kui‿éa sustinébunt in pátche,\nkuía‿a te, Altíssime, koronabúntur."
      },
      {
        "pt": "Louvado sejas, meu Senhor, por nossa irmã a morte corporal,\nda qual ninguém que vive pode escapar.\nAi daqueles que morrem em pecados mortais,\nfelizes os que ela achar na tua santíssima vontade,\npois a morte segunda não lhes fará mal.",
        "la": "Laudatus sis, mi Domine, per sororem nostram mortem corporalem,\nquam nullus homo vivens potest effugere:\nvae illis qui morientur in peccatis mortalibus;\nbeati quos inveniet in tuis sanctissimis voluntatibus,\nquia mors secunda non faciet illis malum.",
        "pr": "Laudátus sis, mi Dómine, per sorórem nóstram mórtem korporálem,\nkuam núllus ómo vívens pótest effúdjere:\nve íllis kui moriéntur in pekkátis mortálibus;\nbeáti kuos invéniet in túis sanktíssimis voluntátibus,\nkuía mors sekúnda non fátchiet íllis málum."
      },
      {
        "pt": "Louvai e bendizei ao meu Senhor,\ne agradecei e servi-o com toda humildade.",
        "la": "Laudate et benedicite Domino meo et gratias agite\net servite ei cum magna humilitate.",
        "pr": "Laudáte‿et benedítchite Dómino méo‿et grátsias ádjite\net servíte‿éi kum mánha umilitáte."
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
        "pr": "Máter mizérikors, sémper nóbis in memóriam révoka dolóres Fílii túi Iézu."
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
        "pr": "In nómine Pátris, et Fílii, et Spíritus Sánkti. Ámen."
      },
      {
        "rotulo": "Oferecimento"
      },
      {
        "pt": "Meu Deus, eu Vos ofereço este Terço para Vossa glória, para honrar a Vossa Santa Mãe, a Virgem Santíssima, para partilhar e meditar o seu sofrimento.",
        "la": "Deus meus, offero tibi hanc coronam ad gloriam tuam, ad honorandam sanctam Matrem tuam, beatissimam Virginem, ut eius dolores participem et mediter.",
        "pr": "Déus méus, óffero tíbi ank korónam ad glóriam túam, ad onorándam sánktam Mátrem túam, beatíssimam Vírdjinem, ut éius dolóres partítchipem et méditer."
      },
      {
        "pt": "Humildemente Vos peço que me concedais o verdadeiro arrependimento de todos os meus pecados.",
        "la": "Humiliter te rogo ut mihi veram omnium peccatorum meorum paenitentiam concedas.",
        "pr": "Umíliter te rógo ut míki véram ómnium pekkatórum meórum peniténtsiam kontchédas."
      },
      {
        "pt": "Dai-me sabedoria e humildade, para que possa receber todas as indulgências contidas nesta oração.",
        "la": "Da mihi sapientiam et humilitatem, ut omnes indulgentias huic orationi adnexas consequi valeam.",
        "pr": "Da míki sapiéntsiam et umilitátem, ut‿ómnes indulgéntsias úik oratsióni adnéksas kónsekui valéam."
      },
      {
        "rotulo": "Ato de contrição"
      },
      {
        "pt": "Ó meu Deus, estou muito arrependido de Vos ter ofendido e detesto todos os meus pecados,",
        "la": "Deus meus, vehementer me paenitet te offendisse, et omnia peccata mea detestor,",
        "pr": "Déus méus, veeménter me pénitet te offendísse, et‿ómnia pekkáta méa detéstor,"
      },
      {
        "pt": "porque temo a perda do Céu e as dores do Inferno, mas sobretudo porque ofendem a Vós, meu Deus, que sois todo bom e merecedor de todo o meu amor.",
        "la": "quia caeli amissionem et inferni poenas timeo, sed praesertim quia te offendunt, Deus meus, qui es omnino bonus et omni amore meo dignus.",
        "pr": "kuía tchéli amissiónem et‿inférni pénas tímeo, sed prezértim kuía te offéndunt, Déus méus, kui es‿ómnino bónus et‿ómni amóre méo dínhus."
      },
      {
        "pt": "Resolvo firmemente, com a ajuda da Vossa graça, confessar os meus pecados, fazer penitência e emendar a minha vida. Amém.",
        "la": "Firmiter propono, adiuvante gratia tua, peccata mea confiteri, paenitentiam agere et vitam meam emendare. Amen.",
        "pr": "Fírmiter propóno, adiuvánte grátsia túa, pekkáta méa konfitéri, peniténtsiam ádjere‿et vítam méam emendáre. Ámen."
      },
      {
        "incluir": "ave-maria",
        "vezes": "3 vezes"
      },
      {
        "pt": "Mãe Misericordiosa, lembrai-nos sempre as Dores do vosso Filho Jesus.",
        "la": "Mater misericors, semper nobis in memoriam revoca dolores Filii tui Iesu.",
        "pr": "Máter mizérikors, sémper nóbis in memóriam révoka dolóres Fílii túi Iézu."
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
        "pr": "Redjína Mártirum, kor túum múltum pássum‿est. Rógo te, per mérita lakrimárum kuas is témporibus terribílibus et dolorózis fudísti,"
      },
      {
        "pt": "que me alcanceis, a mim e a todos os pecadores do mundo, a graça da sinceridade e do arrependimento completo. Amém.",
        "la": "ut mihi et omnibus mundi peccatoribus gratiam sinceritatis et plenae paenitentiae impetres. Amen.",
        "pr": "ut míki‿et ómnibus múndi pekkatóribus grátsiam sintcheritátis et pléne peniténtsie‿ímpetres. Ámen."
      },
      {
        "pt": "Maria, que foi concebida sem pecado e que sofreu por nós, rogai por nós.",
        "la": "Maria, sine peccato concepta, quae pro nobis passa es, ora pro nobis.",
        "pr": "María, síne pekkáto kontchépta, kue pro nóbis pássa‿es, óra pro nóbis."
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "pt": "Em nome do Pai, do Filho e do Espírito Santo. Amém.",
        "la": "In nomine Patris, et Filii, et Spiritus Sancti. Amen.",
        "pr": "In nómine Pátris, et Fílii, et Spíritus Sánkti. Ámen."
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
        "pr": "Sub túum prezídium konfúdjimus, sánkta Déi Djenétriks;"
      },
      {
        "pt": "não desprezeis as nossas súplicas em nossas necessidades;",
        "la": "nostras deprecationes ne despicias in necessitatibus nostris;",
        "pr": "nóstras deprekatsiónes ne despítchias‿in netchessitátibus nóstris;"
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta.",
        "pr": "sed‿a perículis kúnktis líbera nos sémper, Vírdjo glorióza‿et benedíkta."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Ámen.",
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
        "pr": "Túus tótus‿égo sum, et‿ómnia méa túa sunt."
      }
    ]
  }
];
