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
        "la": "nostras deprecationes ne despicias in necessitatibus;",
        "pr": "nóstras deprekatsiónes ne despítchias‿in netchessitátibus;"
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Amém.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta. Amen.",
        "pr": "sed‿a perículis kúnktis líbera nos sémper, Vírdjo glorióza‿et benedíkta. Ámen."
      }
    ]
  }
];
