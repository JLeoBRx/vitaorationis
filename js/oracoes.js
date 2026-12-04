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
        pr: "per SI-nhum KRU-tchis"
      },
      {
        pt: "livrai-nos, Deus, Nosso Senhor, dos nossos inimigos.",
        la: "de inimicis nostris libera nos, Deus noster.",
        pr: "de‿i-ni-MI-tchis NÓS-tris LI-be-ra nos, DÉ-us NÓS-ter."
      },
      {
        pt: "Em nome do Pai e do Filho e do Espírito Santo.",
        la: "In nomine Patris, et Filii, et Spiritus Sancti.",
        pr: "in NÓ-mi-ne PÁ-tris, et FI-li-i, et SPI-ri-tus SÁNK-ti."
      },
      {
        pt: "Amém.",
        la: "Amen.",
        pr: "Á-men."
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
        "pr": "PÁ-ter NÓS-ter, küi‿ÉS in TCHÉ-lis,"
      },
      {
        "pt": "santificado seja o vosso nome;",
        "la": "sanctificetur nomen tuum.",
        "pr": "sank-ti-fi-TCHÉ-tur NÓ-men TU-um."
      },
      {
        "pt": "venha a nós o vosso reino;",
        "la": "Adveniat regnum tuum.",
        "pr": "ad-VÉ-ni-at RÉ-nhum TU-um."
      },
      {
        "pt": "seja feita a vossa vontade,",
        "la": "Fiat voluntas tua,",
        "pr": "FI-at vo-LUN-tas TU-a,"
      },
      {
        "pt": "assim na terra como no céu.",
        "la": "sicut in caelo et in terra.",
        "pr": "SI-kut‿in TCHÉ-lo‿et‿in TÉR-ra."
      },
      {
        "pt": "O pão nosso de cada dia nos dai hoje;",
        "la": "Panem nostrum quotidianum da nobis hodie;",
        "pr": "PÁ-nem NÓS-trum küo-ti-di-Á-num DÁ NÓ-bis Ó-di-e;"
      },
      {
        "pt": "perdoai-nos as nossas ofensas,",
        "la": "et dimitte nobis debita nostra,",
        "pr": "et di-MIT-te NÓ-bis DÉ-bi-ta NÓS-tra,"
      },
      {
        "pt": "assim como nós perdoamos a quem nos tem ofendido;",
        "la": "sicut et nos dimittimus debitoribus nostris;",
        "pr": "SI-kut‿et nos di-MIT-ti-mus de-bi-TÓ-ri-bus NÓS-tris;"
      },
      {
        "pt": "e não nos deixeis cair em tentação,",
        "la": "et ne nos inducas in tentationem,",
        "pr": "et ne nos in-DU-kas‿in ten-ta-tsi-Ó-nem,"
      },
      {
        "pt": "mas livrai-nos do mal.",
        "la": "sed libera nos a malo.",
        "pr": "sed LI-be-ra nos‿a MÁ-lo."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men."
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
        pr: "Á-ve ma-RI-a, GRÁ-tsi-a PLÉ-na,"
      },
      {
        pt: "o Senhor é convosco;",
        la: "Dominus tecum.",
        pr: "DÓ-mi-nus TÉ-kum."
      },
      {
        pt: "bendita sois vós entre as mulheres,",
        la: "Benedicta tu in mulieribus,",
        pr: "be-ne-DIK-ta TU‿in mu-li-É-ri-bus,"
      },
      {
        pt: "e bendito é o fruto do vosso ventre, Jesus.",
        la: "et benedictus fructus ventris tui, Iesus.",
        pr: "et be-ne-DIK-tus FRUK-tus VÉN-tris TU-i, IÉ-zus."
      },
      {
        pt: "Santa Maria, Mãe de Deus,",
        la: "Sancta Maria, Mater Dei,",
        pr: "SÁNK-ta ma-RI-a, MÁ-ter DÉ-i,"
      },
      {
        pt: "rogai por nós, pecadores,",
        la: "ora pro nobis peccatoribus,",
        pr: "Ó-ra pro NÓ-bis pek-ka-TÓ-ri-bus,"
      },
      {
        pt: "agora e na hora da nossa morte.",
        la: "nunc et in hora mortis nostrae.",
        pr: "nunk‿et‿in Ó-ra MÓR-tis NÓS-tre."
      },
      {
        pt: "Amém.",
        la: "Amen.",
        pr: "Á-men."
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
        pr: "GLÓ-ri-a PÁ-tri, et FI-li-o, et spi-RI-tu-i SÁNK-to."
      },
      {
        pt: "Como era no princípio, agora e sempre,",
        la: "Sicut erat in principio, et nunc, et semper,",
        pr: "SI-cut‿É-rat‿in prin-TCHI-pi-o, et nunk, et SÉM-per,"
      },
      {
        pt: "pelos séculos dos séculos. Amém.",
        la: "et in saecula saeculorum. Amen.",
        pr: "et‿in SÉ-ku-la se-ku-LÓ-rum. Á-men."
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
        pr: "KRÉ-do‿in DÉ-um PÁ-trem om-ni-po-TÉN-tem,"
      },
      {
        pt: "criador do céu e da terra;",
        la: "Creatorem caeli et terrae.",
        pr: "kre-a-TÓ-rem TCHÉ-li‿et TÉR-re."
      },
      {
        pt: "e em Jesus Cristo, seu único Filho, nosso Senhor;",
        la: "Et in Iesum Christum, Filium eius unicum, Dominum nostrum,",
        pr: "et‿in IÉ-zum KRIS-tum, FI-li-um É-ius U-ni-kum, DÓ-mi-num NÓS-trum,"
      },
      {
        pt: "que foi concebido pelo poder do Espírito Santo;",
        la: "qui conceptus est de Spiritu Sancto,",
        pr: "küi kon-TCHÉP-tus‿est de SPI-ri-tu SÁNK-to,"
      },
      {
        pt: "nasceu da Virgem Maria;",
        la: "natus ex Maria Virgine,",
        pr: "NÁ-tus‿eks ma-RI-a VIR-dji-ne,"
      },
      {
        pt: "padeceu sob Pôncio Pilatos,",
        la: "passus sub Pontio Pilato,",
        pr: "PÁS-sus sub PÓN-tsi-o pi-LÁ-to,"
      },
      {
        pt: "foi crucificado, morto e sepultado;",
        la: "crucifixus, mortuus, et sepultus,",
        pr: "kru-tchi-FIK-sus, MÓR-tu-us, et se-PUL-tus,"
      },
      {
        pt: "desceu à mansão dos mortos;",
        la: "descendit ad inferos,",
        pr: "de-SHÉN-dit ad‿IN-fe-ros,"
      },
      {
        pt: "ressuscitou ao terceiro dia;",
        la: "tertia die resurrexit a mortuis,",
        pr: "TÉR-tsi-a DI-e re-sur-RÉK-sit‿a MÓR-tu-is,"
      },
      {
        pt: "subiu aos céus;",
        la: "ascendit ad caelos,",
        pr: "a-SHÉN-dit ad TCHÉ-los,"
      },
      {
        pt: "está sentado à direita de Deus Pai todo-poderoso,",
        la: "sedet ad dexteram Dei Patris omnipotentis,",
        pr: "SÉ-det ad DÉKS-te-ram DÉ-i PÁ-tris om-ni-po-TÉN-tis,"
      },
      {
        pt: "donde há de vir a julgar os vivos e os mortos.",
        la: "inde venturus est iudicare vivos et mortuos.",
        pr: "IN-de ven-TU-rus‿est iu-di-KÁ-re VI-vos et MÓR-tu-os."
      },
      {
        pt: "Creio no Espírito Santo,",
        la: "Credo in Spiritum Sanctum,",
        pr: "KRÉ-do‿in SPI-ri-tum SÁNK-tum,"
      },
      {
        pt: "na santa Igreja católica,",
        la: "sanctam Ecclesiam catholicam,",
        pr: "SÁNK-tam e-KLÉ-zi-am ka-TÓ-li-kam,"
      },
      {
        pt: "na comunhão dos santos,",
        la: "sanctorum communionem,",
        pr: "sank-TÓ-rum kom-mu-ni-Ó-nem,"
      },
      {
        pt: "na remissão dos pecados,",
        la: "remissionem peccatorum,",
        pr: "re-mis-si-Ó-nem pek-ka-TÓ-rum,"
      },
      {
        pt: "na ressurreição da carne,",
        la: "carnis resurrectionem,",
        pr: "KÁR-nis re-sur-rek-tsi-Ó-nem,"
      },
      {
        pt: "na vida eterna. Amém.",
        la: "vitam aeternam. Amen.",
        pr: "VI-tam e-TÉR-nam. Á-men."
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
        pr: "SÁL-ve, re-DJI-na, MÁ-ter mi-ze-ri-KÓR-di-e,"
      },
      {
        pt: "vida, doçura e esperança nossa, salve!",
        la: "vita, dulcedo, et spes nostra, salve.",
        pr: "VI-ta, dul-TCHÉ-do, et spes NÓS-tra, SÁL-ve."
      },
      {
        pt: "A vós bradamos, os degredados filhos de Eva.",
        la: "Ad te clamamus, exsules filii Hevae.",
        pr: "ad‿te kla-MÁ-mus, ÉK-su-les FI-li-i É-ve."
      },
      {
        pt: "A vós suspiramos, gemendo e chorando neste vale de lágrimas.",
        la: "Ad te suspiramus, gementes et flentes in hac lacrimarum valle.",
        pr: "ad‿te sus-pi-RÁ-mus, dje-MÉN-tes et FLÉN-tes in‿ÁK la-kri-MÁ-rum VÁL-le."
      },
      {
        pt: "Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei.",
        la: "Eia, ergo, advocata nostra, illos tuos misericordes oculos ad nos converte.",
        pr: "É-ia, ÉR-go, ad-vo-KÁ-ta NÓS-tra, IL-los TU-os mi-ze-ri-KÓR-des Ó-ku-los ad nos KÓN-ver-te."
      },
      {
        pt: "E depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre.",
        la: "Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende.",
        pr: "et IÉ-zum, be-ne-DIK-tum FRUK-tum VÉN-tris TU-i, NÓ-bis post‿ÓK ek-SI-li-um os-TÉN-de."
      },
      {
        pt: "Ó clemente, ó piedosa, ó doce sempre Virgem Maria.",
        la: "O clemens, O pia, O dulcis Virgo Maria.",
        pr: "o KLÉ-mens, o PI-a, o DUL-tchis VIR-djo ma-RI-a."
      },
      {
        pt: "Rogai por nós, santa Mãe de Deus.",
        la: "Ora pro nobis, sancta Dei Genetrix.",
        pr: "Ó-ra pro NÓ-bis, SÁNK-ta DÉ-i dje-NÉ-triks.",
        vr: "V"
      },
      {
        pt: "Para que sejamos dignos das promessas de Cristo.",
        la: "Ut digni efficiamur promissionibus Christi.",
        pr: "ut DI-nhi ef-fi-tchi-Á-mur pro-mis-si-Ó-ni-bus KRIS-ti.",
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
        "pr": "ÁN-ge-lus DÓ-mi-ni nun-tsi-Á-vit ma-RI-e.",
        "vr": "V"
      },
      {
        "pt": "E ela concebeu do Espírito Santo.",
        "la": "Et concepit de Spiritu Sancto.",
        "pr": "et kon-TCHÉ-pit de SPI-ri-tu SÁNK-to.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Eis aqui a serva do Senhor.",
        "la": "Ecce ancilla Domini.",
        "pr": "ÉT-tche‿an-TCHIL-la DÓ-mi-ni.",
        "vr": "V"
      },
      {
        "pt": "Faça-se em mim segundo a vossa palavra.",
        "la": "Fiat mihi secundum verbum tuum.",
        "pr": "FI-at MI-ki se-KUN-dum VÉR-bum TU-um.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "E o Verbo se fez carne.",
        "la": "Et Verbum caro factum est.",
        "pr": "et VÉR-bum KÁ-ro FÁK-tum‿est.",
        "vr": "V"
      },
      {
        "pt": "E habitou entre nós.",
        "la": "Et habitavit in nobis.",
        "pr": "et‿a-bi-TÁ-vit‿in NÓ-bis.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "pr": "Ó-ra pro NÓ-bis, SÁNK-ta DÉ-i dje-NÉ-triks.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "pr": "ut DI-nhi ef-fi-tchi-Á-mur pro-mis-si-Ó-ni-bus KRIS-ti.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "o-RÉ-mus."
      },
      {
        "pt": "Infundi, Senhor, como vos pedimos, a vossa graça em nossas almas,",
        "la": "Gratiam tuam, quaesumus, Domine, mentibus nostris infunde;",
        "pr": "GRÁ-tsi-am TU-am, KÜÉ-zu-mus, DÓ-mi-ne, MÉN-ti-bus NÓS-tris in-FUN-de;"
      },
      {
        "pt": "para que nós, que pela anunciação do Anjo conhecemos a encarnação de Jesus Cristo, vosso Filho,",
        "la": "ut qui, Angelo nuntiante, Christi Filii tui incarnationem cognovimus,",
        "pr": "ut küi, ÁN-ge-lo nun-tsi-ÁN-te, KRIS-ti FI-li-i TU-i in-kar-na-tsi-Ó-nem ko-NHÓ-vi-mus,"
      },
      {
        "pt": "por sua paixão e morte na cruz sejamos conduzidos à glória da ressurreição.",
        "la": "per passionem eius et crucem ad resurrectionis gloriam perducamur.",
        "pr": "per pas-si-Ó-nem É-ius et KRU-tchem ad re-sur-rek-tsi-Ó-nis GLÓ-ri-am per-du-KÁ-mur."
      },
      {
        "pt": "Pelo mesmo Cristo, Senhor nosso. Amém.",
        "la": "Per eundem Christum Dominum nostrum. Amen.",
        "pr": "per e-UN-dem KRIS-tum DÓ-mi-num NÓS-trum. Á-men."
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
        "pr": "Á-ve MÁ-ris STÉL-la,\nDÉ-i MÁ-ter ÁL-ma,"
      },
      {
        "pt": "e sempre Virgem,\nfeliz porta do céu.",
        "la": "atque semper Virgo,\nfelix caeli porta.",
        "pr": "ÁT-küe SÉM-per VIR-djo,\nFÉ-liks TCHÉ-li PÓR-ta."
      },
      {
        "pt": "Recebendo aquele Ave\nda boca de Gabriel,",
        "la": "Sumens illud Ave\nGabrielis ore,",
        "pr": "SU-mens IL-lud Á-ve\nga-bri-É-lis Ó-re,"
      },
      {
        "pt": "firma-nos na paz,\nmudando o nome de Eva.",
        "la": "funda nos in pace,\nmutans Evae nomen.",
        "pr": "FUN-da nos‿in PÁ-tche,\nMU-tans É-ve NÓ-men."
      },
      {
        "pt": "Rompe as cadeias dos réus,\ndá luz aos cegos,",
        "la": "Solve vincla reis,\nprofer lumen caecis,",
        "pr": "SÓL-ve VIN-kla RÉ-is,\nPRÓ-fer LU-men TCHÉ-tchis,"
      },
      {
        "pt": "afasta os nossos males,\npede para nós todo bem.",
        "la": "mala nostra pelle,\nbona cuncta posce.",
        "pr": "MÁ-la NÓS-tra PÉL-le,\nBÓ-na KUNK-ta PÓ-she."
      },
      {
        "pt": "Mostra que és mãe:\nreceba por ti as preces",
        "la": "Monstra te esse matrem,\nsumat per te preces,",
        "pr": "MÓNS-tra te‿ÉS-se MÁ-trem,\nSU-mat per te PRÉ-tches,"
      },
      {
        "pt": "aquele que, por nós nascido,\nquis ser teu Filho.",
        "la": "qui pro nobis natus\ntulit esse tuus.",
        "pr": "küi pro NÓ-bis NÁ-tus\nTU-lit ÉS-se TU-us."
      },
      {
        "pt": "Virgem singular,\nmansa entre todas,",
        "la": "Virgo singularis,\ninter omnes mitis,",
        "pr": "VIR-djo sin-gu-LÁ-ris,\nIN-ter ÓM-nes MI-tis,"
      },
      {
        "pt": "a nós, livres das culpas,\nfaze-nos mansos e castos.",
        "la": "nos culpis solutos\nmites fac et castos.",
        "pr": "nos KUL-pis so-LU-tos\nMI-tes fak‿et KÁS-tos."
      },
      {
        "pt": "Dá-nos vida pura,\nprepara caminho seguro,",
        "la": "Vitam praesta puram,\niter para tutum,",
        "pr": "VI-tam PRÉS-ta PU-ram,\nI-ter PÁ-ra TU-tum,"
      },
      {
        "pt": "para que, vendo Jesus,\nsempre nos alegremos juntos.",
        "la": "ut videntes Iesum\nsemper collaetemur.",
        "pr": "ut vi-DÉN-tes IÉ-zum\nSÉM-per kol-le-TÉ-mur."
      },
      {
        "pt": "Louvor a Deus Pai,\nglória ao Cristo altíssimo,",
        "la": "Sit laus Deo Patri,\nsummo Christo decus,",
        "pr": "sit LÁUS DÉ-o PÁ-tri,\nSUM-mo KRIS-to DÉ-kus,"
      },
      {
        "pt": "e ao Espírito Santo:\naos três, uma só honra. Amém.",
        "la": "Spiritui Sancto,\ntribus honor unus. Amen.",
        "pr": "spi-RI-tu-i SÁNK-to,\nTRI-bus Ó-nor U-nus. Á-men."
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
        "pr": "KI-ri-e, e-LÉ-i-son."
      },
      {
        "pt": "Cristo, tende piedade de nós.",
        "la": "Christe, eleison.",
        "pr": "KRIS-te, e-LÉ-i-son."
      },
      {
        "pt": "Senhor, tende piedade de nós.",
        "la": "Kyrie, eleison.",
        "pr": "KI-ri-e, e-LÉ-i-son."
      },
      {
        "pt": "Cristo, ouvi-nos.",
        "la": "Christe, audi nos.",
        "pr": "KRIS-te, ÁU-di nos."
      },
      {
        "pt": "Cristo, atendei-nos.",
        "la": "Christe, exaudi nos.",
        "pr": "KRIS-te, ek-SÁU-di nos."
      },
      {
        "pt": "Deus Pai do céu, tende piedade de nós.",
        "la": "Pater de caelis, Deus, miserere nobis.",
        "pr": "PÁ-ter de TCHÉ-lis, DÉ-us, mi-ze-RÉ-re NÓ-bis."
      },
      {
        "pt": "Deus Filho, Redentor do mundo, tende piedade de nós.",
        "la": "Fili, Redemptor mundi, Deus, miserere nobis.",
        "pr": "FI-li, re-DÉMP-tor MUN-di, DÉ-us, mi-ze-RÉ-re NÓ-bis."
      },
      {
        "pt": "Deus Espírito Santo, tende piedade de nós.",
        "la": "Spiritus Sancte, Deus, miserere nobis.",
        "pr": "SPI-ri-tus SÁNK-te, DÉ-us, mi-ze-RÉ-re NÓ-bis."
      },
      {
        "pt": "Santíssima Trindade, que sois um só Deus, tende piedade de nós.",
        "la": "Sancta Trinitas, unus Deus, miserere nobis.",
        "pr": "SÁNK-ta TRI-ni-tas, U-nus DÉ-us, mi-ze-RÉ-re NÓ-bis."
      },
      {
        "pt": "Santa Maria, rogai por nós.",
        "la": "Sancta Maria, ora pro nobis.",
        "pr": "SÁNK-ta ma-RI-a, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Santa Mãe de Deus, rogai por nós.",
        "la": "Sancta Dei Genetrix, ora pro nobis.",
        "pr": "SÁNK-ta DÉ-i dje-NÉ-triks, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Santa Virgem das virgens, rogai por nós.",
        "la": "Sancta Virgo virginum, ora pro nobis.",
        "pr": "SÁNK-ta VIR-djo VIR-dji-num, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe de Cristo, rogai por nós.",
        "la": "Mater Christi, ora pro nobis.",
        "pr": "MÁ-ter KRIS-ti, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe da Igreja, rogai por nós.",
        "la": "Mater Ecclesiae, ora pro nobis.",
        "pr": "MÁ-ter e-KLÉ-zi-e, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe de misericórdia, rogai por nós.",
        "la": "Mater misericordiae, ora pro nobis.",
        "pr": "MÁ-ter mi-ze-ri-KÓR-di-e, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe da divina graça, rogai por nós.",
        "la": "Mater divinae gratiae, ora pro nobis.",
        "pr": "MÁ-ter di-VI-ne GRÁ-tsi-e, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe da esperança, rogai por nós.",
        "la": "Mater spei, ora pro nobis.",
        "pr": "MÁ-ter SPÉ-i, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe puríssima, rogai por nós.",
        "la": "Mater purissima, ora pro nobis.",
        "pr": "MÁ-ter pu-RIS-si-ma, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe castíssima, rogai por nós.",
        "la": "Mater castissima, ora pro nobis.",
        "pr": "MÁ-ter kas-TIS-si-ma, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe sempre virgem, rogai por nós.",
        "la": "Mater inviolata, ora pro nobis.",
        "pr": "MÁ-ter in-vi-o-LÁ-ta, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe imaculada, rogai por nós.",
        "la": "Mater intemerata, ora pro nobis.",
        "pr": "MÁ-ter in-te-me-RÁ-ta, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe amável, rogai por nós.",
        "la": "Mater amabilis, ora pro nobis.",
        "pr": "MÁ-ter a-MÁ-bi-lis, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe admirável, rogai por nós.",
        "la": "Mater admirabilis, ora pro nobis.",
        "pr": "MÁ-ter ad-mi-RÁ-bi-lis, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe do bom conselho, rogai por nós.",
        "la": "Mater boni consilii, ora pro nobis.",
        "pr": "MÁ-ter BÓ-ni kon-SI-li-i, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe do Criador, rogai por nós.",
        "la": "Mater Creatoris, ora pro nobis.",
        "pr": "MÁ-ter kre-a-TÓ-ris, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Mãe do Salvador, rogai por nós.",
        "la": "Mater Salvatoris, ora pro nobis.",
        "pr": "MÁ-ter sal-va-TÓ-ris, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Virgem prudentíssima, rogai por nós.",
        "la": "Virgo prudentissima, ora pro nobis.",
        "pr": "VIR-djo pru-den-TIS-si-ma, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Virgem venerável, rogai por nós.",
        "la": "Virgo veneranda, ora pro nobis.",
        "pr": "VIR-djo ve-ne-RÁN-da, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Virgem louvável, rogai por nós.",
        "la": "Virgo praedicanda, ora pro nobis.",
        "pr": "VIR-djo pre-di-KÁN-da, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Virgem poderosa, rogai por nós.",
        "la": "Virgo potens, ora pro nobis.",
        "pr": "VIR-djo PÓ-tens, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Virgem clemente, rogai por nós.",
        "la": "Virgo clemens, ora pro nobis.",
        "pr": "VIR-djo KLÉ-mens, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Virgem fiel, rogai por nós.",
        "la": "Virgo fidelis, ora pro nobis.",
        "pr": "VIR-djo fi-DÉ-lis, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Espelho de justiça, rogai por nós.",
        "la": "Speculum iustitiae, ora pro nobis.",
        "pr": "SPÉ-ku-lum ius-TI-tsi-e, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Sede da sabedoria, rogai por nós.",
        "la": "Sedes sapientiae, ora pro nobis.",
        "pr": "SÉ-des sa-pi-ÉN-tsi-e, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Causa da nossa alegria, rogai por nós.",
        "la": "Causa nostrae laetitiae, ora pro nobis.",
        "pr": "KÁU-za NÓS-tre le-TI-tsi-e, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Vaso espiritual, rogai por nós.",
        "la": "Vas spirituale, ora pro nobis.",
        "pr": "vas spi-ri-tu-Á-le, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Vaso honorífico, rogai por nós.",
        "la": "Vas honorabile, ora pro nobis.",
        "pr": "vas o-no-RÁ-bi-le, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Vaso insigne de devoção, rogai por nós.",
        "la": "Vas insigne devotionis, ora pro nobis.",
        "pr": "vas in-SI-nhe de-vo-tsi-Ó-nis, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rosa mística, rogai por nós.",
        "la": "Rosa mystica, ora pro nobis.",
        "pr": "RÓ-za MIS-ti-ka, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Torre de Davi, rogai por nós.",
        "la": "Turris Davidica, ora pro nobis.",
        "pr": "TUR-ris da-VI-di-ka, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Torre de marfim, rogai por nós.",
        "la": "Turris eburnea, ora pro nobis.",
        "pr": "TUR-ris e-BUR-ne-a, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Casa de ouro, rogai por nós.",
        "la": "Domus aurea, ora pro nobis.",
        "pr": "DÓ-mus ÁU-re-a, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Arca da aliança, rogai por nós.",
        "la": "Foederis arca, ora pro nobis.",
        "pr": "FÉ-de-ris ÁR-ka, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Porta do céu, rogai por nós.",
        "la": "Ianua caeli, ora pro nobis.",
        "pr": "IÁ-nu-a TCHÉ-li, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Estrela da manhã, rogai por nós.",
        "la": "Stella matutina, ora pro nobis.",
        "pr": "STÉL-la ma-tu-TI-na, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Saúde dos enfermos, rogai por nós.",
        "la": "Salus infirmorum, ora pro nobis.",
        "pr": "SÁ-lus in-fir-MÓ-rum, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Refúgio dos pecadores, rogai por nós.",
        "la": "Refugium peccatorum, ora pro nobis.",
        "pr": "re-FU-dji-um pek-ka-TÓ-rum, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Conforto dos migrantes, rogai por nós.",
        "la": "Solacium migrantium, ora pro nobis.",
        "pr": "so-LÁ-tsi-um mi-GRÁN-tsi-um, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Consoladora dos aflitos, rogai por nós.",
        "la": "Consolatrix afflictorum, ora pro nobis.",
        "pr": "kon-so-LÁ-triks a-flik-TÓ-rum, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Auxílio dos cristãos, rogai por nós.",
        "la": "Auxilium Christianorum, ora pro nobis.",
        "pr": "auk-SI-li-um kris-ti-a-NÓ-rum, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha dos Anjos, rogai por nós.",
        "la": "Regina Angelorum, ora pro nobis.",
        "pr": "re-DJI-na an-dje-LÓ-rum, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha dos Patriarcas, rogai por nós.",
        "la": "Regina Patriarcharum, ora pro nobis.",
        "pr": "re-DJI-na pa-tri-ar-KÁ-rum, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha dos Profetas, rogai por nós.",
        "la": "Regina Prophetarum, ora pro nobis.",
        "pr": "re-DJI-na pro-fe-TÁ-rum, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha dos Apóstolos, rogai por nós.",
        "la": "Regina Apostolorum, ora pro nobis.",
        "pr": "re-DJI-na a-pos-to-LÓ-rum, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha dos Mártires, rogai por nós.",
        "la": "Regina Martyrum, ora pro nobis.",
        "pr": "re-DJI-na MÁR-ti-rum, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha dos Confessores, rogai por nós.",
        "la": "Regina Confessorum, ora pro nobis.",
        "pr": "re-DJI-na kon-fes-SÓ-rum, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha das Virgens, rogai por nós.",
        "la": "Regina Virginum, ora pro nobis.",
        "pr": "re-DJI-na VIR-dji-num, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha de todos os Santos, rogai por nós.",
        "la": "Regina Sanctorum omnium, ora pro nobis.",
        "pr": "re-DJI-na sank-TÓ-rum ÓM-ni-um, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha concebida sem pecado original, rogai por nós.",
        "la": "Regina sine labe originali concepta, ora pro nobis.",
        "pr": "re-DJI-na SI-ne LÁ-be o-ri-dji-NÁ-le kon-TCHÉP-ta, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha assunta ao céu, rogai por nós.",
        "la": "Regina in caelum assumpta, ora pro nobis.",
        "pr": "re-DJI-na in TCHÉ-lum as-SUMP-ta, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha do sacratíssimo Rosário, rogai por nós.",
        "la": "Regina sacratissimi Rosarii, ora pro nobis.",
        "pr": "re-DJI-na sa-kra-TIS-si-mi ro-ZÁ-ri-i, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha da família, rogai por nós.",
        "la": "Regina familiae, ora pro nobis.",
        "pr": "re-DJI-na fa-MI-li-e, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Rainha da paz, rogai por nós.",
        "la": "Regina pacis, ora pro nobis.",
        "pr": "re-DJI-na PÁ-tchis, Ó-ra pro NÓ-bis."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, perdoai-nos, Senhor.",
        "la": "Agnus Dei, qui tollis peccata mundi, parce nobis, Domine.",
        "pr": "Á-nhus DÉ-i, küi TÓL-lis pek-KÁ-ta MUN-di, PÁR-tche NÓ-bis, DÓ-mi-ne."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, ouvi-nos, Senhor.",
        "la": "Agnus Dei, qui tollis peccata mundi, exaudi nos, Domine.",
        "pr": "Á-nhus DÉ-i, küi TÓL-lis pek-KÁ-ta MUN-di, ek-SÁU-di nos, DÓ-mi-ne."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade de nós.",
        "la": "Agnus Dei, qui tollis peccata mundi, miserere nobis.",
        "pr": "Á-nhus DÉ-i, küi TÓL-lis pek-KÁ-ta MUN-di, mi-ze-RÉ-re NÓ-bis."
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "pr": "Ó-ra pro NÓ-bis, SÁNK-ta DÉ-i dje-NÉ-triks.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "pr": "ut DI-nhi ef-fi-tchi-Á-mur pro-mis-si-Ó-ni-bus KRIS-ti.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "o-RÉ-mus."
      },
      {
        "pt": "Concedei a vossos servos, nós vos pedimos, Senhor Deus, perpétua saúde de alma e de corpo;",
        "la": "Concede nos famulos tuos, quaesumus, Domine Deus, perpetua mentis et corporis sanitate gaudere:",
        "pr": "kon-TCHÉ-de nos FÁ-mu-los TU-os, KÜÉ-zu-mus, DÓ-mi-ne DÉ-us, per-PÉ-tu-a MÉN-tis et KÓR-po-ris sa-ni-TÁ-te gau-DÉ-re:"
      },
      {
        "pt": "e, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria,",
        "la": "et gloriosa beatae Mariae semper Virginis intercessione,",
        "pr": "et glo-ri-Ó-za be-Á-te ma-RI-e SÉM-per VIR-dji-nis in-ter-tches-si-Ó-ne,"
      },
      {
        "pt": "livrai-nos da presente tristeza e dai-nos gozar da eterna alegria.",
        "la": "a praesenti liberari tristitia, et aeterna perfrui laetitia.",
        "pr": "a pre-ZÉN-ti li-be-RÁ-ri tris-TI-tsi-a, et e-TÉR-na PÉR-fru-i le-TI-tsi-a."
      },
      {
        "pt": "Por Cristo, Senhor nosso. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "per KRIS-tum DÓ-mi-num NÓS-trum. Á-men."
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
        "pr": "di-NHÁ-re me lau-DÁ-re te, VIR-djo sa-KRÁ-ta.",
        "vr": "V"
      },
      {
        "pt": "Dai-me valor contra os vossos inimigos.",
        "la": "Da mihi virtutem contra hostes tuos.",
        "pr": "da MI-ki vir-TU-tem KÓN-tra ÓS-tes TU-os.",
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
        "pr": "be-Á-ta‿es, VIR-djo ma-RI-a, küe DÓ-mi-num por-TÁS-ti, kre-a-TÓ-rem MUN-di; dje-nu-IS-ti küi te FÉ-tchit, et‿in e-TÉR-num per-MÁ-nes VIR-djo."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Ó Santa e imaculada virgindade, não sei com que louvores Vos possa exaltar; pois quem os céus não puderam conter, Vós O levastes em vosso seio.",
        "la": "O sancta et immaculata virginitas, quibus te laudibus efferam nescio: quia quem caeli capere non poterant, tuo gremio contulisti.",
        "pr": "o SÁNK-ta‿et im-ma-ku-LÁ-ta vir-DJI-ni-tas, KÜI-bus te LÁU-di-bus ÉF-fe-ram NÉ-shi-o: KÜI-a küem TCHÉ-li KÁ-pe-re non PÓ-te-rant, TU-o GRÉ-mi-o kon-tu-LIS-ti."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Sois toda formosa, Virgem Maria, e não há mancha original em vós.",
        "la": "Tota pulchra es, Virgo Maria, et macula originalis non est in te.",
        "pr": "TÓ-ta PUL-kra‿es, VIR-djo ma-RI-a, et MÁ-ku-la o-ri-dji-NÁ-lis non‿est‿in te."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Possuís, ó Virgem Maria, tantos privilégios, quantas são as estrelas no céu.",
        "la": "Plura habes, o Virgo, privilegia quam sidera caelum.",
        "pr": "PLU-ra‿Á-bes, o VIR-djo, pri-vi-LÉ-dji-a küam SI-de-ra TCHÉ-lum."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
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
        "pr": "GLÓ-ri-a TI-bi, im-pe-RÁ-triks tche-LÓ-rum: duk nos TÉ-kum ad GÁU-di-a pa-ra-DI-zi."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, tesoureira das graças do Senhor, dai-nos parte no vosso tesouro.",
        "la": "Gloria tibi, thesauraria gratiarum Domini: fac nos participes thesauri tui.",
        "pr": "GLÓ-ri-a TI-bi, te-zau-RÁ-ri-a gra-tsi-Á-rum DÓ-mi-ni: fak nos par-TI-tchi-pes te-ZÁU-ri TU-i."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, medianeira entre Deus e os homens, tornai-nos propício o Todo-poderoso.",
        "la": "Gloria tibi, mediatrix inter Deum et hominem: fac nobis propitium Omnipotentem.",
        "pr": "GLÓ-ri-a TI-bi, me-di-Á-triks IN-ter DÉ-um et‿Ó-mi-nem: fak NÓ-bis pro-PI-tsi-um om-ni-po-TÉN-tem."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, que esmagais as heresias e o demônio: sede nossa guia piedosa.",
        "la": "Gloria tibi, quae haereses et daemones conteris: esto nobis pia dux.",
        "pr": "GLÓ-ri-a TI-bi, küe É-re-zes et DÉ-mo-nes KÓN-te-ris: ÉS-to NÓ-bis PI-a duks."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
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
        "pr": "GLÓ-ri-a TI-bi, re-FU-dji-um pek-ka-TÓ-rum: in-ter-TCHÉ-de pro NÓ-bis ad DÓ-mi-num."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, Mãe dos órfãos; fazei que nos seja propício o Pai Todo-Poderoso.",
        "la": "Gloria tibi, orphanorum mater: fac nobis propitium Patrem omnipotentem.",
        "pr": "GLÓ-ri-a TI-bi, or-fa-NÓ-rum MÁ-ter: fak NÓ-bis pro-PI-tsi-um PÁ-trem om-ni-po-TÉN-tem."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, alegria dos justos; conduzi-nos convosco às alegrias do céu.",
        "la": "Gloria tibi, laetitia iustorum: duc nos tecum ad gaudia caeli.",
        "pr": "GLÓ-ri-a TI-bi, le-TI-tsi-a ius-TÓ-rum: duk nos TÉ-kum ad GÁU-di-a TCHÉ-li."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, nossa auxiliadora mui prestimosa na vida e na morte; conduzi-nos convosco para o reino do céu.",
        "la": "Gloria tibi, in vita et in morte promptissima adiutrix: duc nos tecum ad regnum caeli.",
        "pr": "GLÓ-ri-a TI-bi, in VI-ta‿et‿in MÓR-te promp-TIS-si-ma ad-IU-triks: duk nos TÉ-kum ad RÉ-nhum TCHÉ-li."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-de, ma-RI-a VIR-djo.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-de MIL-li-es.",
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
        "pr": "o-RÉ-mus."
      },
      {
        "pt": "Ave, Maria, Filha de Deus Pai;\nAve, Maria, Mãe de Deus Filho;",
        "la": "Ave, Maria, Filia Dei Patris;\nAve, Maria, Mater Dei Filii;",
        "pr": "Á-ve, ma-RI-a, FI-li-a DÉ-i PÁ-tris;\nÁ-ve, ma-RI-a, MÁ-ter DÉ-i FI-li-i;"
      },
      {
        "pt": "Ave, Maria, Esposa do Espírito Santo;\nAve, Maria, templo da Santíssima Trindade;",
        "la": "Ave, Maria, Sponsa Spiritus Sancti;\nAve, Maria, Templum totius Trinitatis;",
        "pr": "Á-ve, ma-RI-a, SPÓN-sa SPI-ri-tus SÁNK-ti;\nÁ-ve, ma-RI-a, TÉM-plum to-TSI-us tri-ni-TÁ-tis;"
      },
      {
        "pt": "Ave, Maria, Senhora minha, meu bem, meu amor, Rainha do meu coração,",
        "la": "Ave, Maria, Domina mea, bonum meum, dilectio mea, regina cordis mei,",
        "pr": "Á-ve, ma-RI-a, DÓ-mi-na MÉ-a, BÓ-num MÉ-um, di-LÉK-tsi-o MÉ-a, re-DJI-na KÓR-dis MÉ-i,"
      },
      {
        "pt": "Mãe, vida, doçura e esperança minha mui querida, meu coração e minha alma.",
        "la": "mater, vita, dulcedo et spes mea carissima, cor meum et anima mea!",
        "pr": "MÁ-ter, VI-ta, dul-TCHÉ-do‿et spes MÉ-a ka-RIS-si-ma, kor MÉ-um et‿Á-ni-ma MÉ-a!"
      },
      {
        "pt": "Sou todo vosso, e tudo o que possuo é vosso, ó Virgem sobre todos bendita.",
        "la": "Sum totus tuus, et omnia mea tua sunt, o Virgo super omnia benedicta.",
        "pr": "sum TÓ-tus TU-us, et‿ÓM-ni-a MÉ-a TU-a sunt, o VIR-djo SU-per ÓM-ni-a be-ne-DIK-ta."
      },
      {
        "pt": "Esteja, pois, em mim a vossa alma para engrandecer o Senhor;",
        "la": "Sit ergo in me anima tua ut magnificet Dominum;",
        "pr": "sit‿ÉR-go‿in me Á-ni-ma TU-a ut ma-NHI-fi-tchet DÓ-mi-num;"
      },
      {
        "pt": "esteja em mim vosso espírito para rejubilar em Deus.",
        "la": "sit in me spiritus tuus ut exsultet in Deo.",
        "pr": "sit‿in me SPI-ri-tus TU-us ut ek-SUL-tet‿in DÉ-o."
      },
      {
        "pt": "Colocai-Vos, ó Virgem fiel, como selo sobre o meu coração,",
        "la": "Pone te, o Virgo fidelis, ut signaculum super cor meum,",
        "pr": "PÓ-ne te, o VIR-djo fi-DÉ-lis, ut si-NHÁ-ku-lum SU-per kor MÉ-um,"
      },
      {
        "pt": "para que, em Vós e por Vós, seja eu achado fiel a Deus.",
        "la": "ut in te et per te Deo fidelis inveniar.",
        "pr": "ut‿in te‿et per te DÉ-o fi-DÉ-lis in-VÉ-ni-ar."
      },
      {
        "pt": "Concedei, ó Mãe de misericórdia, que me encontre no número daqueles",
        "la": "Da, o Mater misericordiae, ut inter illos numerer",
        "pr": "da, o MÁ-ter mi-ze-ri-KÓR-di-e, ut‿IN-ter IL-los NU-me-rer"
      },
      {
        "pt": "que amais, ensinais, guiais, sustentais e protegeis como filhos.",
        "la": "quos tamquam filios amas, doces, dirigis, foves et protegis.",
        "pr": "küos TÁM-küam FI-li-os Á-mas, DÓ-tches, DI-ri-djis, FÓ-ves et PRÓ-te-djis."
      },
      {
        "pt": "Fazei que, por vosso amor, despreze todas as consolações da terra e aspire só às celestes;",
        "la": "Fac ut amore tui despiciam omnes terrenas consolationes et solis caelestibus inhaeream,",
        "pr": "fak ut‿a-MÓ-re TU-i des-PI-tchi-am ÓM-nes ter-RÉ-nas kon-so-la-tsi-Ó-nes et SÓ-lis tche-LÉS-ti-bus i-NÉ-re-am,"
      },
      {
        "pt": "até que, para glória do Pai, Jesus Cristo, vosso Filho, seja formado em mim, pelo Espírito Santo, vosso Esposo fidelíssimo, e por Vós, sua Esposa mui fiel.",
        "la": "donec per Spiritum Sanctum, fidelissimum Sponsum tuum, et per te, fidelissimam ipsius sponsam, formetur in me Iesus Christus ad gloriam Patris.",
        "pr": "DÓ-nek per SPI-ri-tum SÁNK-tum, fi-de-LIS-si-mum SPÓN-sum TU-um, et per te, fi-de-LIS-si-mam ip-SI-us SPÓN-sam, for-MÉ-tur‿in me IÉ-zus KRIS-tus ad GLÓ-ri-am PÁ-tris."
      },
      {
        "pt": "Assim seja.",
        "la": "Amen.",
        "pr": "Á-men."
      },
      {
        "secao": "À vossa proteção",
        "secaoLatim": "Sub tuum praesidium"
      },
      {
        "pt": "À vossa proteção recorremos, santa Mãe de Deus;",
        "la": "Sub tuum praesidium confugimus, sancta Dei Genetrix;",
        "pr": "sub TU-um pre-ZI-di-um kon-FU-dji-mus, SÁNK-ta DÉ-i dje-NÉ-triks;"
      },
      {
        "pt": "não desprezeis as nossas súplicas em nossas necessidades;",
        "la": "nostras deprecationes ne despicias in necessitatibus nostris;",
        "pr": "NÓS-tras de-pre-ka-tsi-Ó-nes ne des-PI-tchi-as‿in ne-tches-si-TÁ-ti-bus NÓS-tris;"
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Amém.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta. Amen.",
        "pr": "sed‿a pe-RI-cu-lis KUNK-tis LI-be-ra nos SÉM-per, VIR-djo glo-ri-Ó-za‿et be-ne-DIK-ta. Á-men."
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
        "pr": "Á-ve, FI-li-a DÉ-i PÁ-tris!\nÁ-ve, MÁ-ter DÉ-i FI-li-i!\nÁ-ve, SPÓN-sa SPI-ri-tus SÁNK-ti!\nÁ-ve, sa-KRÁ-ri-um to-TSI-us tri-ni-TÁ-tis!"
      },
      {
        "secao": "Matinas",
        "secaoLatim": "Ad Matutinum"
      },
      {
        "pt": "Eia, meus lábios, anunciai agora os louvores e os elogios da bem-aventurada Virgem.",
        "la": "Eia, mea labia, nunc annuntiate laudes et praeconia Virginis beatae.",
        "pr": "É-ia, MÉ-a LÁ-bi-a, nunk‿an-nun-tsi-Á-te LÁU-des et pre-KÓ-ni-a VIR-dji-nis be-Á-te."
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÉN-de.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "me de MÁ-nu ÓS-ti-um po-TÉN-ter de-FÉN-de.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, et FI-li-o, et spi-RI-tu-i SÁNK-to.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-o, et nunk, et SÉM-per, et‿in SÉ-ku-la se-ku-LÓ-rum. Á-men.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Senhora do mundo,\nRainha dos céus;\nsalve, Virgem das virgens,\nestrela da manhã.",
        "la": "Salve, mundi Domina,\ncaelorum Regina:\nSalve, Virgo virginum,\nstella matutina.",
        "pr": "SÁL-ve, MUN-di DÓ-mi-na,\ntche-LÓ-rum re-DJI-na:\nSÁL-ve, VIR-djo VIR-dji-num,\nSTÉL-la ma-tu-TI-na."
      },
      {
        "pt": "Salve, cheia de graça,\nclara de luz divina;\nem auxílio do mundo,\nSenhora, apressai-vos.",
        "la": "Salve, plena gratia,\nclara luce divina.\nMundi in auxilium,\nDomina, festina.",
        "pr": "SÁL-ve, PLÉ-na GRÁ-tsi-a,\nKLÁ-ra LU-tche di-VI-na.\nMUN-di‿in‿auk-SI-li-um,\nDÓ-mi-na, fes-TI-na."
      },
      {
        "pt": "Desde a eternidade o Senhor\nvos predestinou\npara Mãe do Verbo unigênito,\npelo qual criou",
        "la": "Ab aeterno Dominus\nte praeordinavit\nmatrem unigeniti\nVerbi, quo creavit",
        "pr": "ab‿e-TÉR-no DÓ-mi-nus\nte pre-or-di-NÁ-vit\nMÁ-trem u-ni-DJÉ-ni-ti\nVÉR-bi, küo kre-Á-vit"
      },
      {
        "pt": "a terra, o mar e os céus;\ne vos adornou, formosa,\ncomo sua Esposa, vós que\nem Adão não pecastes.\nAmém.",
        "la": "terram, pontum, aethera,\nte pulchram ornavit\nsibi Sponsam, quae\nin Adam non peccavit.\nAmen.",
        "pr": "TÉR-ram, PÓN-tum, É-te-ra,\nte PUL-kram or-NÁ-vit\nSI-bi SPÓN-sam, küe\nin‿Á-dam non pek-KÁ-vit.\nÁ-men."
      },
      {
        "pt": "Deus a escolheu e a predestinou.",
        "la": "Elegit eam Deus, et praeelegit eam.",
        "pr": "e-LÉ-djit‿É-am DÉ-us, et pre‿e-LÉ-djit‿É-am.",
        "vr": "V"
      },
      {
        "pt": "Fê-la habitar em seu tabernáculo.",
        "la": "In tabernaculo suo habitare fecit eam.",
        "pr": "in ta-ber-NÁ-ku-lo SU-o a-bi-TÁ-re FÉ-tchit‿É-am.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, re-DJI-na tche-LÓ-rum, MÁ-ter DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, et MUN-di DÓ-mi-na, küe NUL-lum de-re-LIN-küis, et NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tche me, DÓ-mi-na, kle-MÉN-ter Ó-ku-lo pi-e-TÁ-tis, et‿IM-pe-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pek-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam et‿im-ma-ku-LÁ-tam kon-tchep-tsi-Ó-nem de-VÓ-to‿af-FÉK-tu RÉ-ko-lo, e-TÉR-ne‿in fu-TU-rum be-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-so, küem VIR-djo pe-pe-RIS-ti, do-NÁN-te DÓ-mi-no NÓS-tro IÉ-zu KRIS-to: küi kum PÁ-tre‿et SÁNK-to SPI-ri-tu VI-vit et RÉ-nhat, in tri-ni-TÁ-te per-FÉK-ta, DÉ-us, in SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "be-ne-di-KÁ-mus DÓ-mi-no.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-o GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-me per mi-ze-ri-KÓR-di-am DÉ-i re-küi-ÉS-kant‿in PÁ-tche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men.",
        "vr": "R"
      },
      {
        "secao": "Prima (Laudes)",
        "secaoLatim": "Ad Primam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÉN-de.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "me de MÁ-nu ÓS-ti-um po-TÉN-ter de-FÉN-de.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, et FI-li-o, et spi-RI-tu-i SÁNK-to.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-o, et nunk, et SÉM-per, et‿in SÉ-ku-la se-ku-LÓ-rum. Á-men.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem sábia,\ncasa consagrada a Deus,\nadornada com a coluna de sete partes\ne com a mesa.",
        "la": "Salve, Virgo sapiens,\ndomus Deo dicata,\ncolumna septemplici\nmensaque exornata.",
        "pr": "SÁL-ve, VIR-djo SÁ-pi-ens,\nDÓ-mus DÉ-o di-KÁ-ta,\nko-LUM-na sep-TÉM-pli-tchi\nMÉN-sa-küe‿ek-sor-NÁ-ta."
      },
      {
        "pt": "Preservada de todo\no contágio do mundo;\nsanta desde sempre no seio\nda mãe de quem nascestes.",
        "la": "Ab omni contagio\nmundi praeservata.\nSemper sancta in utero\nmatris, ex qua nata.",
        "pr": "ab‿ÓM-ni kon-TÁ-dji-o\nMUN-di pre-zer-VÁ-ta.\nSÉM-per SÁNK-ta‿in‿U-te-ro\nMÁ-tris, eks küa NÁ-ta."
      },
      {
        "pt": "Vós sois a Mãe dos viventes\ne a porta dos santos,\nnova estrela de Jacó,\nSenhora dos anjos.",
        "la": "Tu Mater viventium,\net porta es sanctorum.\nNova stella Iacob,\nDomina angelorum.",
        "pr": "tu MÁ-ter vi-VÉN-tsi-um,\net PÓR-ta‿es sank-TÓ-rum.\nNÓ-va STÉL-la IÁ-kob,\nDÓ-mi-na an-dje-LÓ-rum."
      },
      {
        "pt": "Terrível ao demônio\ncomo exército em ordem de batalha,\nsede o porto e o refúgio\ndos cristãos.\nAmém.",
        "la": "Zabulo terribilis\nacies castrorum.\nPortus et refugium\nsis Christianorum.\nAmen.",
        "pr": "DZÁ-bu-lo ter-RI-bi-lis\nÁ-tchi-es kas-TRÓ-rum.\nPÓR-tus et re-FU-dji-um\nsis kris-ti-a-NÓ-rum.\nÁ-men."
      },
      {
        "pt": "Ele mesmo a criou no Espírito Santo.",
        "la": "Ipse creavit illam in Spiritu Sancto.",
        "pr": "IP-se kre-Á-vit IL-lam in SPI-ri-tu SÁNK-to.",
        "vr": "V"
      },
      {
        "pt": "E a derramou sobre todas as suas obras.",
        "la": "Et effudit illam super omnia opera sua.",
        "pr": "et‿ef-FU-dit IL-lam SU-per ÓM-ni-a Ó-pe-ra SU-a.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, re-DJI-na tche-LÓ-rum, MÁ-ter DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, et MUN-di DÓ-mi-na, küe NUL-lum de-re-LIN-küis, et NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tche me, DÓ-mi-na, kle-MÉN-ter Ó-ku-lo pi-e-TÁ-tis, et‿IM-pe-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pek-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam et‿im-ma-ku-LÁ-tam kon-tchep-tsi-Ó-nem de-VÓ-to‿af-FÉK-tu RÉ-ko-lo, e-TÉR-ne‿in fu-TU-rum be-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-so, küem VIR-djo pe-pe-RIS-ti, do-NÁN-te DÓ-mi-no NÓS-tro IÉ-zu KRIS-to: küi kum PÁ-tre‿et SÁNK-to SPI-ri-tu VI-vit et RÉ-nhat, in tri-ni-TÁ-te per-FÉK-ta, DÉ-us, in SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "be-ne-di-KÁ-mus DÓ-mi-no.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-o GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-me per mi-ze-ri-KÓR-di-am DÉ-i re-küi-ÉS-kant‿in PÁ-tche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men.",
        "vr": "R"
      },
      {
        "secao": "Terça",
        "secaoLatim": "Ad Tertiam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÉN-de.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "me de MÁ-nu ÓS-ti-um po-TÉN-ter de-FÉN-de.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, et FI-li-o, et spi-RI-tu-i SÁNK-to.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-o, et nunk, et SÉM-per, et‿in SÉ-ku-la se-ku-LÓ-rum. Á-men.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, arca da aliança,\ntrono de Salomão,\nbelo arco-íris do céu,\nsarça da visão.",
        "la": "Salve, arca foederis,\nthronus Salomonis,\narcus pulcher aetheris,\nrubus visionis.",
        "pr": "SÁL-ve, ÁR-ka FÉ-de-ris,\nTRÓ-nus sa-lo-MÓ-nis,\nÁR-kus PUL-ker É-te-ris,\nRU-bus vi-zi-Ó-nis."
      },
      {
        "pt": "Vara que floresce do rebento,\nvelo de Gedeão,\nporta fechada da divindade\ne favo de Sansão.",
        "la": "Virga frondens germinis,\nvellus Gedeonis,\nporta clausa numinis,\nfavusque Samsonis.",
        "pr": "VIR-ga FRÓN-dens DJÉR-mi-nis,\nVÉL-lus dje-de-Ó-nis,\nPÓR-ta KLÁU-sa NU-mi-nis,\nfa-VUS-küe sam-SÓ-nis."
      },
      {
        "pt": "Convinha que um Filho tão nobre\npreservasse\nda mancha original\nda mãe Eva",
        "la": "Decebat tam nobilem\nnatum praecavere\nab originali\nlabe matris Evae.",
        "pr": "de-TCHÉ-bat tam NÓ-bi-lem\nNÁ-tum pre-ka-VÉ-re\nab‿o-ri-dji-NÁ-le\nLÁ-be MÁ-tris É-ve."
      },
      {
        "pt": "a Mãe santa que verdadeiramente\nescolhera para si,\nnão permitindo de modo algum\nque estivesse sujeita a culpa alguma.\nAmém.",
        "la": "Almam, quam elegerat,\nGenetricem vere,\nnulli prorsus sinens\nculpae subiacere.\nAmen.",
        "pr": "ÁL-mam, küam‿e-LÉ-dje-rat,\ndje-ne-TRI-tchem VÉ-re,\nNUL-li PRÓR-sus SI-nens\nKUL-pe sub-ia-TCHÉ-re.\nÁ-men."
      },
      {
        "pt": "Eu habito nas alturas.",
        "la": "Ego in altissimis habito.",
        "pr": "É-go‿in‿al-TIS-si-mis Á-bi-to.",
        "vr": "V"
      },
      {
        "pt": "E o meu trono está numa coluna de nuvem.",
        "la": "Et thronus meus in columna nubis.",
        "pr": "et TRÓ-nus MÉ-us in ko-LUM-na NU-bis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, re-DJI-na tche-LÓ-rum, MÁ-ter DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, et MUN-di DÓ-mi-na, küe NUL-lum de-re-LIN-küis, et NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tche me, DÓ-mi-na, kle-MÉN-ter Ó-ku-lo pi-e-TÁ-tis, et‿IM-pe-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pek-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam et‿im-ma-ku-LÁ-tam kon-tchep-tsi-Ó-nem de-VÓ-to‿af-FÉK-tu RÉ-ko-lo, e-TÉR-ne‿in fu-TU-rum be-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-so, küem VIR-djo pe-pe-RIS-ti, do-NÁN-te DÓ-mi-no NÓS-tro IÉ-zu KRIS-to: küi kum PÁ-tre‿et SÁNK-to SPI-ri-tu VI-vit et RÉ-nhat, in tri-ni-TÁ-te per-FÉK-ta, DÉ-us, in SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "be-ne-di-KÁ-mus DÓ-mi-no.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-o GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-me per mi-ze-ri-KÓR-di-am DÉ-i re-küi-ÉS-kant‿in PÁ-tche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men.",
        "vr": "R"
      },
      {
        "secao": "Sexta",
        "secaoLatim": "Ad Sextam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÉN-de.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "me de MÁ-nu ÓS-ti-um po-TÉN-ter de-FÉN-de.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, et FI-li-o, et spi-RI-tu-i SÁNK-to.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-o, et nunk, et SÉM-per, et‿in SÉ-ku-la se-ku-LÓ-rum. Á-men.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem Mãe,\ntemplo da Trindade,\nalegria dos anjos,\nmorada da pureza.",
        "la": "Salve, Virgo puerpera,\ntemplum Trinitatis,\nangelorum gaudium,\ncella puritatis.",
        "pr": "SÁL-ve, VIR-djo pu-ÉR-pe-ra,\nTÉM-plum tri-ni-TÁ-tis,\nan-dje-LÓ-rum GÁU-di-um,\nTCHÉL-la pu-ri-TÁ-tis."
      },
      {
        "pt": "Consolo dos aflitos,\njardim de delícias,\npalmeira da paciência,\ncedro da castidade.",
        "la": "Solamen moerentium,\nhortus voluptatis,\npalma patientiae,\ncedrus castitatis.",
        "pr": "so-LÁ-men me-RÉN-tsi-um,\nÓR-tus vo-lup-TÁ-tis,\nPÁL-ma pa-tsi-ÉN-tsi-e,\nTCHÉ-drus kas-ti-TÁ-tis."
      },
      {
        "pt": "Sois terra bendita\ne sacerdotal,\nsanta e isenta\nda culpa original.",
        "la": "Terra es benedicta\net sacerdotalis,\nsancta et immunis\nculpae originalis.",
        "pr": "TÉR-ra‿es be-ne-DIK-ta\net sa-tcher-do-TÁ-lis,\nSÁNK-ta‿et im-MU-nis\nKUL-pe o-ri-dji-NÁ-lis."
      },
      {
        "pt": "Cidade do Altíssimo,\nporta oriental:\nem vós está toda a graça,\nó Virgem singular.\nAmém.",
        "la": "Civitas Altissimi,\nporta orientalis:\nin te est omnis gratia,\nVirgo singularis.\nAmen.",
        "pr": "TCHI-vi-tas al-TIS-si-mi,\nPÓR-ta‿o-ri-en-TÁ-lis:\nin te‿est ÓM-nis GRÁ-tsi-a,\nVIR-djo sin-gu-LÁ-ris.\nÁ-men."
      },
      {
        "pt": "Como o lírio entre os espinhos,",
        "la": "Sicut lilium inter spinas,",
        "pr": "SI-cut LI-li-um IN-ter SPI-nas,",
        "vr": "V"
      },
      {
        "pt": "assim é a minha amiga entre as filhas de Adão.",
        "la": "sic amica mea inter filias Adae.",
        "pr": "sik‿a-MI-ka MÉ-a IN-ter FI-li-as Á-de.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, re-DJI-na tche-LÓ-rum, MÁ-ter DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, et MUN-di DÓ-mi-na, küe NUL-lum de-re-LIN-küis, et NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tche me, DÓ-mi-na, kle-MÉN-ter Ó-ku-lo pi-e-TÁ-tis, et‿IM-pe-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pek-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam et‿im-ma-ku-LÁ-tam kon-tchep-tsi-Ó-nem de-VÓ-to‿af-FÉK-tu RÉ-ko-lo, e-TÉR-ne‿in fu-TU-rum be-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-so, küem VIR-djo pe-pe-RIS-ti, do-NÁN-te DÓ-mi-no NÓS-tro IÉ-zu KRIS-to: küi kum PÁ-tre‿et SÁNK-to SPI-ri-tu VI-vit et RÉ-nhat, in tri-ni-TÁ-te per-FÉK-ta, DÉ-us, in SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "be-ne-di-KÁ-mus DÓ-mi-no.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-o GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-me per mi-ze-ri-KÓR-di-am DÉ-i re-küi-ÉS-kant‿in PÁ-tche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men.",
        "vr": "R"
      },
      {
        "secao": "Noa",
        "secaoLatim": "Ad Nonam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÉN-de.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "me de MÁ-nu ÓS-ti-um po-TÉN-ter de-FÉN-de.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, et FI-li-o, et spi-RI-tu-i SÁNK-to.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-o, et nunk, et SÉM-per, et‿in SÉ-ku-la se-ku-LÓ-rum. Á-men.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, cidade de refúgio,\ntorre de Davi\nfortificada com baluartes\ne ornada de armas.",
        "la": "Salve, urbs refugii,\nturrisque munita\nDavid, propugnaculis\narmisque insignita.",
        "pr": "SÁL-ve, urbs re-FU-dji-i,\ntur-RIS-küe mu-NI-ta\nDÁ-vid, pro-pug-NÁ-ku-lis\nar-MIS-küe‿in-si-NHI-ta."
      },
      {
        "pt": "Na vossa conceição,\nabrasada de caridade,\no poder do dragão\nfoi por vós esmagado.",
        "la": "In conceptione\ncaritate ignita\ndraconis potestas\nest a te contrita.",
        "pr": "in kon-tchep-tsi-Ó-ne\nka-ri-TÁ-te‿i-NHI-ta\ndra-KÓ-nis po-TÉS-tas\nest‿a te kon-TRI-ta."
      },
      {
        "pt": "Ó mulher forte\ne Judite invencível!\nBela virgem Abisag,\nque aqueceis o verdadeiro Davi!",
        "la": "O mulier fortis,\net invicta Iudith!\nPulchra Abisag virgo\nverum fovens David!",
        "pr": "o MU-li-er FÓR-tis,\net‿in-VIK-ta IU-dit!\nPUL-kra‿a-BI-zag VIR-djo\nVÉ-rum FÓ-vens DÁ-vid!"
      },
      {
        "pt": "Raquel trouxe em seu seio\no salvador do Egito;\no Salvador do mundo\nMaria o trouxe.\nAmém.",
        "la": "Rachel curatorem\nAegypti gestavit:\nSalvatorem mundi\nMaria portavit.\nAmen.",
        "pr": "RÁ-kel ku-ra-TÓ-rem\ne-DJIP-ti djes-TÁ-vit:\nsal-va-TÓ-rem MUN-di\nma-RI-a por-TÁ-vit.\nÁ-men."
      },
      {
        "pt": "Sois toda formosa, minha amiga.",
        "la": "Tota pulchra es, amica mea.",
        "pr": "TÓ-ta PUL-kra‿es, a-MI-ka MÉ-a.",
        "vr": "V"
      },
      {
        "pt": "E a mancha original nunca esteve em vós.",
        "la": "Et macula originalis numquam fuit in te.",
        "pr": "et MÁ-ku-la o-ri-dji-NÁ-lis NUN-küam FU-it‿in te.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, re-DJI-na tche-LÓ-rum, MÁ-ter DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, et MUN-di DÓ-mi-na, küe NUL-lum de-re-LIN-küis, et NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tche me, DÓ-mi-na, kle-MÉN-ter Ó-ku-lo pi-e-TÁ-tis, et‿IM-pe-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pek-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam et‿im-ma-ku-LÁ-tam kon-tchep-tsi-Ó-nem de-VÓ-to‿af-FÉK-tu RÉ-ko-lo, e-TÉR-ne‿in fu-TU-rum be-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-so, küem VIR-djo pe-pe-RIS-ti, do-NÁN-te DÓ-mi-no NÓS-tro IÉ-zu KRIS-to: küi kum PÁ-tre‿et SÁNK-to SPI-ri-tu VI-vit et RÉ-nhat, in tri-ni-TÁ-te per-FÉK-ta, DÉ-us, in SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "be-ne-di-KÁ-mus DÓ-mi-no.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-o GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-me per mi-ze-ri-KÓR-di-am DÉ-i re-küi-ÉS-kant‿in PÁ-tche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men.",
        "vr": "R"
      },
      {
        "secao": "Vésperas",
        "secaoLatim": "Ad Vesperas"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÉN-de.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "me de MÁ-nu ÓS-ti-um po-TÉN-ter de-FÉN-de.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, et FI-li-o, et spi-RI-tu-i SÁNK-to.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-o, et nunk, et SÉM-per, et‿in SÉ-ku-la se-ku-LÓ-rum. Á-men.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, relógio\nno qual o sol retrocedeu\ndez linhas:\no Verbo se encarna.",
        "la": "Salve, horologium,\nquo retrogradiatur\nsol in decem lineis;\nVerbum incarnatur.",
        "pr": "SÁL-ve, o-ro-LÓ-dji-um,\nküo re-tro-gra-di-Á-tur\nsol in DÉ-tchem LI-ne-is;\nVÉR-bum in-kar-NÁ-tur."
      },
      {
        "pt": "Para que o homem seja elevado\ndos abismos às alturas,\no Imenso se faz\num pouco menor que os anjos.",
        "la": "Homo ut ab inferis\nad summa attollatur,\nimmensus ab angelis\npaulo minoratur.",
        "pr": "Ó-mo‿ut‿ab‿IN-fe-ris\nad SUM-ma‿at-tol-LÁ-tur,\nim-MÉN-sus ab‿ÁN-dje-lis\nPÁU-lo mi-no-RÁ-tur."
      },
      {
        "pt": "Com os raios deste Sol\nMaria resplandece;\naurora que se levanta,\nbrilha em sua conceição.",
        "la": "Solis huius radiis\nMaria coruscat;\nconsurgens aurora\nin conceptu micat.",
        "pr": "SÓ-lis U-ius RÁ-di-is\nma-RI-a ko-RUS-kat;\nkon-SUR-djens au-RÓ-ra\nin kon-TCHÉP-tu MI-kat."
      },
      {
        "pt": "Lírio entre os espinhos,\nque esmaga a cabeça\nda serpente; bela como a lua,\nilumina os que andam errantes.\nAmém.",
        "la": "Lilium inter spinas,\nquae serpentis conterit\ncaput: pulchra ut luna\nerrantes collustrat.\nAmen.",
        "pr": "LI-li-um IN-ter SPI-nas,\nküe ser-PÉN-tis KÓN-te-rit\nKÁ-put: PUL-kra‿ut LU-na\ner-RÁN-tes kol-LUS-trat.\nÁ-men."
      },
      {
        "pt": "Eu fiz nascer nos céus uma luz que não se apaga.",
        "la": "Ego feci in caelis ut oriretur lumen indeficiens.",
        "pr": "É-go FÉ-tchi‿in TCHÉ-lis ut‿o-ri-RÉ-tur LU-men in-de-FI-tchi-ens.",
        "vr": "V"
      },
      {
        "pt": "E como uma névoa cobri toda a terra.",
        "la": "Et quasi nebula texi omnem terram.",
        "pr": "et KÜÁ-zi NÉ-bu-la TÉK-si ÓM-nem TÉR-ram.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, re-DJI-na tche-LÓ-rum, MÁ-ter DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, et MUN-di DÓ-mi-na, küe NUL-lum de-re-LIN-küis, et NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tche me, DÓ-mi-na, kle-MÉN-ter Ó-ku-lo pi-e-TÁ-tis, et‿IM-pe-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pek-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam et‿im-ma-ku-LÁ-tam kon-tchep-tsi-Ó-nem de-VÓ-to‿af-FÉK-tu RÉ-ko-lo, e-TÉR-ne‿in fu-TU-rum be-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-so, küem VIR-djo pe-pe-RIS-ti, do-NÁN-te DÓ-mi-no NÓS-tro IÉ-zu KRIS-to: küi kum PÁ-tre‿et SÁNK-to SPI-ri-tu VI-vit et RÉ-nhat, in tri-ni-TÁ-te per-FÉK-ta, DÉ-us, in SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "be-ne-di-KÁ-mus DÓ-mi-no.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-o GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-me per mi-ze-ri-KÓR-di-am DÉ-i re-küi-ÉS-kant‿in PÁ-tche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men.",
        "vr": "R"
      },
      {
        "secao": "Completas",
        "secaoLatim": "Ad Completorium"
      },
      {
        "pt": "Converta-nos, Senhora, Jesus Cristo, vosso Filho, aplacado por vossas preces.",
        "la": "Convertat nos, Domina, tuis precibus placatus Iesus Christus Filius tuus.",
        "pr": "kon-VÉR-tat nos, DÓ-mi-na, TU-is PRÉ-tchi-bus pla-KÁ-tus IÉ-zus KRIS-tus FI-li-us TU-us.",
        "vr": "V"
      },
      {
        "pt": "E afaste de nós a sua ira.",
        "la": "Et avertat iram suam a nobis.",
        "pr": "et‿a-VÉR-tat I-ram SU-am a NÓ-bis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÉN-de.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "me de MÁ-nu ÓS-ti-um po-TÉN-ter de-FÉN-de.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, et FI-li-o, et spi-RI-tu-i SÁNK-to.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-o, et nunk, et SÉM-per, et‿in SÉ-ku-la se-ku-LÓ-rum. Á-men.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem florescente,\nMãe sem mancha,\nRainha de clemência,\ncoroada de estrelas.",
        "la": "Salve, Virgo florens,\nMater illibata,\nRegina clementiae,\nstellis coronata.",
        "pr": "SÁL-ve, VIR-djo FLÓ-rens,\nMÁ-ter il-li-BÁ-ta,\nre-DJI-na kle-MÉN-tsi-e,\nSTÉL-lis ko-ro-NÁ-ta."
      },
      {
        "pt": "Acima de todos os anjos,\npura e imaculada,\nestais à direita do Rei,\ncom veste de ouro.",
        "la": "Super omnes angelos\npura, immaculata,\natque ad regis dexteram\nstans veste deaurata.",
        "pr": "SU-per ÓM-nes ÁN-dje-los\nPU-ra, im-ma-ku-LÁ-ta,\nÁT-küe‿ad RÉ-djis DÉKS-te-ram\nstans VÉS-te de-au-RÁ-ta."
      },
      {
        "pt": "Por vós, Mãe da graça,\ndoce esperança dos culpados,\nrefulgente estrela do mar,\nporto dos náufragos,",
        "la": "Per te, Mater gratiae,\ndulcis spes reorum,\nfulgens stella maris,\nportus naufragorum.",
        "pr": "per te, MÁ-ter GRÁ-tsi-e,\nDUL-tchis spes re-Ó-rum,\nFUL-djens STÉL-la MÁ-ris,\nPÓR-tus nau-fra-GÓ-rum."
      },
      {
        "pt": "porta do céu aberta,\nsaúde dos enfermos,\npossamos ver o Rei\nna corte dos santos.\nAmém.",
        "la": "Patens caeli ianua,\nsalus infirmorum,\nvideamus Regem\nin aula sanctorum.\nAmen.",
        "pr": "PÁ-tens TCHÉ-li IÁ-nu-a,\nSÁ-lus in-fir-MÓ-rum,\nvi-de-Á-mus RÉ-djem\nin‿ÁU-la sank-TÓ-rum.\nÁ-men."
      },
      {
        "pt": "Óleo derramado é o vosso nome, Maria.",
        "la": "Oleum effusum, Maria, nomen tuum.",
        "pr": "Ó-le-um ef-FU-zum, ma-RI-a, NÓ-men TU-um.",
        "vr": "V"
      },
      {
        "pt": "Os vossos servos vos amaram muito.",
        "la": "Servi tui dilexerunt te nimis.",
        "pr": "SÉR-vi TU-i di-lek-SÉ-runt te NI-mis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, re-DJI-na tche-LÓ-rum, MÁ-ter DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, et MUN-di DÓ-mi-na, küe NUL-lum de-re-LIN-küis, et NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tche me, DÓ-mi-na, kle-MÉN-ter Ó-ku-lo pi-e-TÁ-tis, et‿IM-pe-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pek-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam et‿im-ma-ku-LÁ-tam kon-tchep-tsi-Ó-nem de-VÓ-to‿af-FÉK-tu RÉ-ko-lo, e-TÉR-ne‿in fu-TU-rum be-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-so, küem VIR-djo pe-pe-RIS-ti, do-NÁN-te DÓ-mi-no NÓS-tro IÉ-zu KRIS-to: küi kum PÁ-tre‿et SÁNK-to SPI-ri-tu VI-vit et RÉ-nhat, in tri-ni-TÁ-te per-FÉK-ta, DÉ-us, in SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-te-dje o-ra-tsi-Ó-nem MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "et KLÁ-mor MÉ-us ad te VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "be-ne-di-KÁ-mus DÓ-mi-no.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-o GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-me per mi-ze-ri-KÓR-di-am DÉ-i re-küi-ÉS-kant‿in PÁ-tche.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men.",
        "vr": "R"
      },
      {
        "secao": "Oferecimento",
        "secaoLatim": "Ad Commendationem"
      },
      {
        "pt": "Suplicantes vos oferecemos,\nó Virgem piedosa,\nestes louvores:\nfazei que no caminho\nnos conduzais com feliz percurso,\ne na agonia\nnos assistais,\nó doce Maria. Amém.",
        "la": "Supplices offerimus\ntibi, Virgo pia,\nhaec laudum praeconia:\nfac nos ut in via\nducas cursu prospero,\net in agonia\ntu nobis assiste,\nO dulcis Maria. Amen.",
        "pr": "SUP-pli-tches of-FÉ-ri-mus\nTI-bi, VIR-djo PI-a,\nek LÁU-dum pre-KÓ-ni-a:\nfak nos ut‿in VI-a\nDU-kas KUR-su PRÓS-pe-ro,\net‿in‿a-go-NI-a\ntu NÓ-bis as-SIS-te,\no DUL-tchis ma-RI-a. Á-men."
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-o GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "Esta é a vara na qual não houve nem o nó da culpa original, nem a casca da culpa atual.",
        "la": "Ant. Haec est virga in qua nec nodus originalis, nec cortex actualis culpae fuit.",
        "pr": "ek‿est VIR-ga‿in küa nek NÓ-dus o-ri-dji-NÁ-lis, nek KÓR-teks ak-tu-Á-lis KUL-pe FU-it."
      },
      {
        "pt": "Na vossa Conceição, ó Virgem, fostes imaculada.",
        "la": "In conceptione tua, Virgo, immaculata fuisti.",
        "pr": "in kon-tchep-tsi-Ó-ne TU-a, VIR-djo, im-ma-ku-LÁ-ta fu-IS-ti.",
        "vr": "V"
      },
      {
        "pt": "Rogai por nós ao Pai, cujo Filho destes à luz.",
        "la": "Ora pro nobis Patrem, cuius Filium peperisti.",
        "pr": "Ó-ra pro NÓ-bis PÁ-trem, KU-ius FI-li-um pe-pe-RIS-ti.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "o-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que pela Imaculada Conceição da Virgem preparastes uma digna morada para o vosso Filho,",
        "la": "Deus, qui per immaculatam Virginis Conceptionem dignum Filio tuo habitaculum praeparasti:",
        "pr": "DÉ-us, küi per im-ma-ku-LÁ-tam VIR-dji-nis kon-tchep-tsi-Ó-nem DI-nhum FI-li-o TU-o a-bi-TÁ-ku-lum pre-pa-RÁS-ti:"
      },
      {
        "pt": "nós vos pedimos: vós que, pela morte prevista desse mesmo Filho, a preservastes de toda mancha,",
        "la": "quaesumus, ut qui ex morte eiusdem Filii tui praevisa eam ab omni labe praeservasti,",
        "pr": "KÜÉ-zu-mus, ut küi eks MÓR-te e-IUS-dem FI-li-i TU-i pre-VI-za‿É-am ab‿ÓM-ni LÁ-be pre-zer-VÁS-ti,"
      },
      {
        "pt": "concedei-nos também, por sua intercessão, chegar até vós purificados. Pelo mesmo Cristo, Senhor nosso. Amém.",
        "la": "nos quoque mundos eius intercessione ad te pervenire concedas. Per eundem Christum Dominum nostrum. Amen.",
        "pr": "nos KÜÓ-küe MUN-dos É-ius in-ter-tches-si-Ó-ne ad te per-ve-NI-re kon-TCHÉ-das. per e-UN-dem KRIS-tum DÓ-mi-num NÓS-trum. Á-men."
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
        "pr": "STÁ-bat MÁ-ter do-lo-RÓ-za\nIUKS-ta KRU-tchem la-kri-MÓ-za,\ndum pen-DÉ-bat FI-li-us."
      },
      {
        "pt": "Sua alma soluçante,\ninconsolável e angustiada\nera atravessada por um punhal.",
        "la": "Cuius animam gementem,\ncontristatam et dolentem\npertransivit gladius.",
        "pr": "KU-ius Á-ni-mam dje-MÉN-tem,\nkon-tris-TÁ-tam et do-LÉN-tem\nper-tran-SI-vit GLÁ-di-us."
      },
      {
        "pt": "Ó, quão triste e aflita\nestava a bendita mãe\ndo Filho Unigênito!",
        "la": "O quam tristis et afflicta\nfuit illa benedicta\nMater Unigeniti!",
        "pr": "o küam TRIS-tis et‿af-FLIK-ta\nFU-it IL-la be-ne-DIK-ta\nMÁ-ter u-ni-DJÉ-ni-ti!"
      },
      {
        "pt": "Transpassada de dor,\nchorava, vendo\no tormento do seu Filho.",
        "la": "Quae maerebat et dolebat\net tremebat, cum videbat\nNati poenas incliti.",
        "pr": "küe me-RÉ-bat et do-LÉ-bat\net tre-MÉ-bat, kum vi-DÉ-bat\nNÁ-ti PÉ-nas IN-kli-ti."
      },
      {
        "pt": "Quem poderia não se entristecer\nao contemplar a Mãe de Cristo\nsofrendo tanto suplício?",
        "la": "Quis est homo qui non fleret,\nMatrem Christi si videret\nin tanto supplicio?",
        "pr": "küis‿est‿Ó-mo küi non FLÉ-ret,\nMÁ-trem KRIS-ti si vi-DÉ-ret\nin TÁN-to sup-PLI-tchi-o?"
      },
      {
        "pt": "Quem poderia conter as lágrimas\nvendo a mãe de Cristo\ndolorida junto ao seu Filho?",
        "la": "Quis non posset contristari\npiam Matrem contemplari\ndolentem cum Filio?",
        "pr": "küis non PÓS-set kon-tris-TÁ-ri\nPI-am MÁ-trem kon-tem-PLÁ-ri\ndo-LÉN-tem kum FI-li-o?"
      },
      {
        "pt": "Pelos pecados do seu povo\nEla viu Jesus no tormento,\nflagelado por seus súditos.",
        "la": "Pro peccatis suae gentis\nIesum vidit in tormentis\net flagellis subditum.",
        "pr": "pro pek-KÁ-tis SU-e DJÉN-tis\nIÉ-zum VI-dit in tor-MÉN-tis\net fla-DJÉL-lis SUB-di-tum."
      },
      {
        "pt": "Viu seu doce Filho\nmorrendo desolado\nao entregar seu espírito.",
        "la": "Vidit suum dulcem Natum\nmorientem desolatum,\ndum emisit spiritum.",
        "pr": "VI-dit SU-um DUL-tchem NÁ-tum\nmo-ri-ÉN-tem de-zo-LÁ-tum,\ndum‿e-MI-zit SPI-ri-tum."
      },
      {
        "pt": "Ó mãe, fonte de amor,\nfaz-me sentir toda a tua dor\npara que eu chore contigo.",
        "la": "Eia, Mater, fons amoris,\nme sentire vim doloris\nfac, ut tecum lugeam.",
        "pr": "É-ia, MÁ-ter, fons a-MÓ-ris,\nme sen-TI-re vim do-LÓ-ris\nfak, ut TÉ-kum LU-dje-am."
      },
      {
        "pt": "Faz com que meu coração arda\nno amor a Cristo Senhor\npara que possa consolá-lo.",
        "la": "Fac, ut ardeat cor meum\nin amando Christum Deum,\nut sibi complaceam.",
        "pr": "fak, ut ÁR-de-at kor MÉ-um\nin‿a-MÁN-do KRIS-tum DÉ-um,\nut SI-bi kom-PLÁ-tche-am."
      },
      {
        "pt": "Mãe Santa, marca profundamente\nno meu coração\nas chagas do teu Filho crucificado.",
        "la": "Sancta Mater, istud agas,\nCrucifixi fige plagas\ncordi meo valide.",
        "pr": "SÁNK-ta MÁ-ter, IS-tud‿Á-gas,\nkru-tchi-FIK-si FI-dje PLÁ-gas\nKÓR-di MÉ-o VÁ-li-de."
      },
      {
        "pt": "Por mim, teu Filho coberto de chagas\nquis sofrer seus tormentos,\nquero compartilhá-los.",
        "la": "Tui Nati vulnerati,\ntam dignati pro me pati,\npoenas mecum divide.",
        "pr": "TU-i NÁ-ti vul-ne-RÁ-ti,\ntam di-NHÁ-ti pro me PÁ-ti,\nPÉ-nas MÉ-kum DI-vi-de."
      },
      {
        "pt": "Faz com que eu chore\ne que carregue com Ele a sua cruz\nenquanto dure a minha existência.",
        "la": "Fac me vere tecum flere,\nCrucifixo condolere,\ndonec ego vixero.",
        "pr": "fak me VÉ-re TÉ-kum FLÉ-re,\nkru-tchi-FIK-so kon-do-LÉ-re,\nDÓ-nek‿É-go VIK-se-ro."
      },
      {
        "pt": "Quero estar em pé\nao teu lado, junto à cruz\nchorando junto a ti.",
        "la": "Iuxta crucem tecum stare,\nte libenter sociare\nin planctu desidero.",
        "pr": "IUKS-ta KRU-tchem TÉ-kum STÁ-re,\nte li-BÉN-ter so-tchi-Á-re\nin PLÁNK-tu de-ZI-de-ro."
      },
      {
        "pt": "Virgem das virgens notável,\nnão sejas rigorosa comigo,\ndeixa-me chorar junto a ti.",
        "la": "Virgo virginum praeclara,\nmihi iam non sis amara,\nfac me tecum plangere.",
        "pr": "VIR-djo VIR-dji-num pre-KLÁ-ra,\nMI-ki iam non sis‿a-MÁ-ra,\nfak me TÉ-kum PLÁN-dje-re."
      },
      {
        "pt": "Faz com que eu compartilhe a morte de Cristo\nque participe da sua paixão\ne que rememore suas chagas.",
        "la": "Fac, ut portem Christi mortem,\npassionis eius sortem,\net plagas recolere.",
        "pr": "fak, ut PÓR-tem KRIS-ti MÓR-tem,\npas-si-Ó-nis É-ius SÓR-tem,\net PLÁ-gas re-KÓ-le-re."
      },
      {
        "pt": "Faz com que me firam suas feridas,\nque sofra o padecimento da cruz\npelo amor do teu Filho.",
        "la": "Fac me plagis vulnerari,\ncruce hac inebriari\nob amorem Filii.",
        "pr": "fak me PLÁ-gis vul-ne-RÁ-ri,\nKRU-tche‿ak‿i-ne-bri-Á-ri\nob‿a-MÓ-rem FI-li-i."
      },
      {
        "pt": "Inflamado e elevado pelas chamas,\nseja defendido por ti, ó Virgem,\nno dia do Juízo Final.",
        "la": "Inflammatus et accensus,\nper te, Virgo, sim defensus\nin die iudicii.",
        "pr": "in-flam-MÁ-tus et‿at-TCHÉN-sus,\nper te, VIR-djo, sim de-FÉN-sus\nin DI-e iu-DI-tchi-i."
      },
      {
        "pt": "Faz com que eu seja custodiado pela cruz,\nfortalecido pela morte de Cristo\ne confortado pela graça.",
        "la": "Fac me cruce custodiri,\nmorte Christi praemuniri,\nconfoveri gratia.",
        "pr": "fak me KRU-tche kus-to-DI-ri,\nMÓR-te KRIS-ti pre-mu-NI-ri,\nkon-fo-VÉ-ri GRÁ-tsi-a."
      },
      {
        "pt": "Quando o corpo morrer,\nfaz com que minha alma alcance\na glória do Paraíso. Amém.",
        "la": "Quando corpus morietur,\nfac, ut animae donetur\nparadisi gloria. Amen.",
        "pr": "KÜÁN-do KÓR-pus mo-ri-É-tur,\nfak, ut‿Á-ni-me do-NÉ-tur\npa-ra-DI-zi GLÓ-ri-a. Á-men."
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
        "pr": "te DÉ-um lau-DÁ-mus:\nte DÓ-mi-num kon-fi-TÉ-mur.\nte e-TÉR-num PÁ-trem\nÓM-nis TÉR-ra ve-ne-RÁ-tur."
      },
      {
        "pt": "A vós cantam os anjos,\nos céus e seus poderes:\nSois Santo, Santo, Santo,\nSenhor, Deus do universo!",
        "la": "Tibi omnes angeli,\ntibi caeli et universae potestates:\ntibi cherubim et seraphim\nincessabili voce proclamant:\nSanctus, Sanctus, Sanctus\nDominus Deus Sabaoth.",
        "pr": "TI-bi ÓM-nes ÁN-dje-li,\nTI-bi TCHÉ-li‿et‿u-ni-VÉR-se po-tes-TÁ-tes:\nTI-bi KÉ-ru-bim et SÉ-ra-fim\nin-tches-SÁ-bi-li VÓ-tche pro-KLÁ-mant:\nSÁNK-tus, SÁNK-tus, SÁNK-tus\nDÓ-mi-nus DÉ-us SÁ-ba-ot."
      },
      {
        "pt": "Proclamam céus e terra\na vossa imensa glória.\nA vós celebra o coro\nglorioso dos Apóstolos,",
        "la": "Pleni sunt caeli et terra\nmaiestatis gloriae tuae.\nTe gloriosus\nApostolorum chorus,",
        "pr": "PLÉ-ni sunt TCHÉ-li‿et TÉR-ra\nma-ies-TÁ-tis GLÓ-ri-e TU-e.\nte glo-ri-Ó-zus\na-pos-to-LÓ-rum KÓ-rus,"
      },
      {
        "pt": "vos louva dos Profetas\na nobre multidão\ne o luminoso exército\ndos vossos santos Mártires.",
        "la": "te prophetarum\nlaudabilis numerus,\nte martyrum candidatus\nlaudat exercitus.",
        "pr": "te pro-fe-TÁ-rum\nlau-DÁ-bi-lis NU-me-rus,\nte MÁR-ti-rum kan-di-DÁ-tus\nLÁU-dat ek-SÉR-tchi-tus."
      },
      {
        "pt": "A vós por toda a terra\nproclama a Santa Igreja,\nó Pai onipotente,\nde imensa majestade,",
        "la": "Te per orbem terrarum\nsancta confitetur Ecclesia,\nPatrem\nimmensae maiestatis;",
        "pr": "te per ÓR-bem ter-RÁ-rum\nSÁNK-ta kon-fi-TÉ-tur e-KLÉ-zi-a,\nPÁ-trem\nim-MÉN-se ma-ies-TÁ-tis;"
      },
      {
        "pt": "e adora juntamente\no vosso Filho único,\nDeus vivo e verdadeiro,\ne ao vosso Santo Espírito.",
        "la": "venerandum tuum verum\net unicum Filium;\nSanctum quoque\nParaclitum Spiritum.",
        "pr": "ve-ne-RÁN-dum TU-um VÉ-rum\net‿U-ni-kum FI-li-um;\nSÁNK-tum KÜÓ-küe\npa-RÁ-kli-tum SPI-ri-tum."
      },
      {
        "pt": "Ó Cristo, Rei da glória,\ndo Pai eterno Filho,\nnascestes duma Virgem,\na fim de nos salvar.",
        "la": "Tu rex gloriae,\nChriste.\nTu Patris\nsempiternus es Filius.\nTu, ad liberandum suscepturus hominem,\nnon horruisti Virginis uterum.",
        "pr": "tu reks GLÓ-ri-e,\nKRIS-te.\ntu PÁ-tris\nsem-pi-TÉR-nus es FI-li-us.\ntu, ad li-be-RÁN-dum su-shep-TU-rus Ó-mi-nem,\nnon or-ru-IS-ti VIR-dji-nis U-te-rum."
      },
      {
        "pt": "Sofrendo vós a morte,\nda morte triunfastes,\nabrindo aos que têm fé\ndos céus o reino eterno.",
        "la": "Tu, devicto mortis aculeo,\naperuisti credentibus regna caelorum.",
        "pr": "tu, de-VIK-to MÓR-tis a-KU-le-o,\na-pe-ru-IS-ti kre-DÉN-ti-bus RÉ-nha tche-LÓ-rum."
      },
      {
        "pt": "Sentastes à direita\nde Deus, do Pai na glória.\nNós cremos que de novo\nvireis como juiz.",
        "la": "Tu ad dexteram Dei sedes,\nin gloria Patris.\nIudex crederis\nesse venturus.",
        "pr": "tu ad DÉKS-te-ram DÉ-i SÉ-des,\nin GLÓ-ri-a PÁ-tris.\nIU-deks KRÉ-de-ris\nÉS-se ven-TU-rus."
      },
      {
        "pt": "Portanto, vos pedimos:\nsalvai os vossos servos,\nque vós, Senhor, remistes\ncom sangue precioso.",
        "la": "Te ergo quaesumus, tuis famulis subveni,\nquos pretioso sanguine redemisti.",
        "pr": "te‿ÉR-go KÜÉ-zu-mus, TU-is FÁ-mu-lis SUB-ve-ni,\nküos pre-tsi-Ó-zo SÁN-güi-ne re-de-MIS-ti."
      },
      {
        "pt": "Fazei-nos ser contados,\nSenhor, vos suplicamos,\nem meio a vossos santos\nna vossa eterna glória.",
        "la": "Aeterna fac cum sanctis tuis\nin gloria numerari.",
        "pr": "e-TÉR-na fak kum SÁNK-tis TU-is\nin GLÓ-ri-a nu-me-RÁ-ri."
      },
      {
        "pt": "Salvai o vosso povo.\nSenhor, abençoai-o.\nRegei-nos e guardai-nos\naté a vida eterna.",
        "la": "Salvum fac populum tuum, Domine,\net benedic hereditati tuae.\nEt rege eos,\net extolle illos usque in aeternum.",
        "pr": "SÁL-vum fak PÓ-pu-lum TU-um, DÓ-mi-ne,\net BÉ-ne-dik e-re-di-TÁ-ti TU-e.\net RÉ-dje‿É-os,\net‿eks-TÓL-le IL-los US-küe‿in‿e-TÉR-num."
      },
      {
        "pt": "Senhor, em cada dia,\nfiéis, vos bendizemos,\nlouvamos vosso nome\nagora e pelos séculos.",
        "la": "Per singulos dies\nbenedicimus te;\net laudamus nomen tuum in saeculum,\net in saeculum saeculi.",
        "pr": "per SIN-gu-los DI-es\nbe-ne-DI-tchi-mus te;\net lau-DÁ-mus NÓ-men TU-um in SÉ-ku-lum,\net‿in SÉ-ku-lum SÉ-ku-li."
      },
      {
        "pt": "Dignai-vos, neste dia,\nguardar-nos do pecado.\nSenhor, tende piedade\nde nós, que a vós clamamos.",
        "la": "Dignare, Domine, die isto\nsine peccato nos custodire.\nMiserere nostri, Domine,\nmiserere nostri.",
        "pr": "di-NHÁ-re, DÓ-mi-ne, DI-e IS-to\nSI-ne pek-KÁ-to nos kus-to-DI-re.\nmi-ze-RÉ-re NÓS-tri, DÓ-mi-ne,\nmi-ze-RÉ-re NÓS-tri."
      },
      {
        "pt": "Que desça sobre nós,\nSenhor, a vossa graça,\nporque em vós pusemos\na nossa confiança.",
        "la": "Fiat misericordia tua, Domine, super nos,\nquemadmodum speravimus in te.",
        "pr": "FI-at mi-ze-ri-KÓR-di-a TU-a, DÓ-mi-ne, SU-per nos,\nküe-MÁD-mo-dum spe-RÁ-vi-mus in te."
      },
      {
        "pt": "Fazei que eu, para sempre,\nnão seja envergonhado:\nEm vós, Senhor, confio,\nsois vós minha esperança!",
        "la": "In te, Domine, speravi:\nnon confundar in aeternum.",
        "pr": "in te, DÓ-mi-ne, spe-RÁ-vi:\nnon kon-FUN-dar in‿e-TÉR-num."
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
        "pr": "VÉ-ni, kre-Á-tor SPI-ri-tus,\nMÉN-tes tu-Ó-rum VI-zi-ta,\nIM-ple su-PÉR-na GRÁ-tsi-a,\nküe tu kre-ÁS-ti PÉK-to-ra."
      },
      {
        "pt": "Vós sois chamado o Intercessor,\ndo Deus excelso o dom sem par,\na fonte viva, o fogo, o amor,\na unção divina e salutar.",
        "la": "Qui diceris Paraclitus,\ndonum Dei altissimi,\nfons vivus, ignis, caritas,\net spiritalis unctio.",
        "pr": "küi DI-tche-ris pa-RÁ-kli-tus,\nDÓ-num DÉ-i al-TIS-si-mi,\nfons VI-vus, I-nhis, KÁ-ri-tas,\net spi-ri-TÁ-lis UNK-tsi-o."
      },
      {
        "pt": "Sois doador dos sete dons\ne sois poder na mão do Pai,\npor Ele prometido a nós,\npor nós seus feitos proclamai.",
        "la": "Tu septiformis munere,\ndextrae Dei tu digitus,\ntu rite promissum Patris,\nsermone ditans guttura.",
        "pr": "tu sep-ti-FÓR-mis MU-ne-re,\nDÉKS-tre DÉ-i tu DI-dji-tus,\ntu RI-te pro-MIS-sum PÁ-tris,\nser-MÓ-ne DI-tans GUT-tu-ra."
      },
      {
        "pt": "A nossa mente iluminai,\nos corações enchei de amor,\nnossa fraqueza encorajai,\nqual força eterna e protetor.",
        "la": "Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.",
        "pr": "at-TCHÉN-de LU-men SÉN-si-bus,\nin-FUN-de‿a-MÓ-rem KÓR-di-bus,\nin-FIR-ma NÓS-tri KÓR-po-ris\nvir-TU-te FIR-mans PÉR-pe-ti."
      },
      {
        "pt": "Nosso inimigo repeli,\ne concedei-nos vossa paz;\nse pela graça nos guiais,\no mal deixamos para trás.",
        "la": "Hostem repellas longius,\npacemque dones protinus;\nductore sic te praevio\nvitemus omne noxium.",
        "pr": "ÓS-tem re-PÉL-las LÓN-dji-us,\npa-TCHÉM-küe DÓ-nes PRÓ-ti-nus;\nduk-TÓ-re sik te PRÉ-vi-o\nvi-TÉ-mus ÓM-ne NÓK-si-um."
      },
      {
        "pt": "Ao Pai e ao Filho Salvador\npor vós possamos conhecer;\nque procedeis do seu amor\nfazei-nos sempre firmes crer.",
        "la": "Per te sciamus da Patrem,\nnoscamus atque Filium,\nte utriusque Spiritum\ncredamus omni tempore.",
        "pr": "per te shi-Á-mus da PÁ-trem,\nnos-KÁ-mus ÁT-küe FI-li-um,\nte u-tri-US-küe SPI-ri-tum\nkre-DÁ-mus ÓM-ni TÉM-po-re."
      },
      {
        "pt": "Glorifiquemos a Deus Pai,\ne ao Filho que ressuscitou,\ne ao Santo Espírito de Deus,\npor infinitos séculos.\nAmém.",
        "la": "Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula.\nAmen.",
        "pr": "DÉ-o PÁ-tri sit GLÓ-ri-a,\net FI-li-o, küi‿a MÓR-tu-is\nsur-RÉK-sit, ak pa-RÁ-kli-to,\nin se-ku-LÓ-rum SÉ-ku-la.\nÁ-men."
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
        "pr": "re-DJI-na TCHÉ-li, le-TÁ-re, al-le-LU-ia.",
        "vr": "V"
      },
      {
        "pt": "Porque Aquele que merecestes trazer em vosso seio, aleluia,",
        "la": "Quia quem meruisti portare, alleluia,",
        "pr": "KÜI-a küem me-ru-IS-ti por-TÁ-re, al-le-LU-ia,",
        "vr": "R"
      },
      {
        "pt": "ressuscitou como disse, aleluia.",
        "la": "Resurrexit, sicut dixit, alleluia.",
        "pr": "re-sur-RÉK-sit, SI-cut DIK-sit, al-le-LU-ia.",
        "vr": "V"
      },
      {
        "pt": "Rogai por nós a Deus, aleluia.",
        "la": "Ora pro nobis Deum, alleluia.",
        "pr": "Ó-ra pro NÓ-bis DÉ-um, al-le-LU-ia.",
        "vr": "R"
      },
      {
        "pt": "Exultai e alegrai-Vos, ó Virgem Maria, aleluia.",
        "la": "Gaude et laetare, Virgo Maria, alleluia.",
        "pr": "GÁU-de‿et le-TÁ-re, VIR-djo ma-RI-a, al-le-LU-ia.",
        "vr": "V"
      },
      {
        "pt": "Pois o Senhor ressuscitou verdadeiramente, aleluia.",
        "la": "Quia surrexit Dominus vere, alleluia.",
        "pr": "KÜI-a sur-RÉK-sit DÓ-mi-nus VÉ-re, al-le-LU-ia.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "o-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que Vos dignastes alegrar o mundo com a Ressurreição do Vosso Filho, Nosso Senhor Jesus Cristo,",
        "la": "Deus, qui per resurrectionem Filii tui Domini nostri Iesu Christi mundum laetificare dignatus es:",
        "pr": "DÉ-us, küi per re-sur-rek-tsi-Ó-nem FI-li-i TU-i DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti MUN-dum le-ti-fi-KÁ-re di-NHÁ-tus es:"
      },
      {
        "pt": "concedei-nos, Vos suplicamos, a graça de alcançarmos pela proteção da Virgem Maria, Sua Mãe, as alegrias da vida eterna.",
        "la": "praesta, quaesumus, ut, per eius Genitricem Virginem Mariam, perpetuae capiamus gaudia vitae.",
        "pr": "PRÉS-ta, KÜÉ-zu-mus, ut, per É-ius dje-ni-TRI-tchem VIR-dji-nem ma-RI-am, per-PÉ-tu-e ka-pi-Á-mus GÁU-di-a VI-te."
      },
      {
        "pt": "Pelo mesmo Cristo Nosso Senhor. Amém.",
        "la": "Per eundem Christum Dominum nostrum. Amen.",
        "pr": "per e-UN-dem KRIS-tum DÓ-mi-num NÓS-trum. Á-men."
      },
      {
        "pt": "Glória ao Pai, ao Filho e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, et FI-li-o, et spi-RI-tu-i SÁNK-to.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-o, et nunk, et SÉM-per, et‿in SÉ-ku-la se-ku-LÓ-rum. Á-men.",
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
        "pr": "PÁN-dje, LIN-güa, glo-ri-Ó-zi\nKÓR-po-ris mis-TÉ-ri-um,\nsan-güi-NIS-küe pre-tsi-Ó-zi,\nküem‿in MUN-di PRÉ-tsi-um\nFRUK-tus VÉN-tris dje-ne-RÓ-zi\nreks ef-FU-dit DJÉN-tsi-um."
      },
      {
        "pt": "Dado a nós, nascido para nós,\nde uma Virgem Imaculada,\npassou sua vida neste mundo\nsemeando a Palavra (Boa Nova)\ne selou o tempo deste exílio\ncom entrega admirável.",
        "la": "Nobis datus, nobis natus\nex intacta Virgine,\net in mundo conversatus,\nsparso verbi semine,\nsui moras incolatus\nmiro clausit ordine.",
        "pr": "NÓ-bis DÁ-tus, NÓ-bis NÁ-tus\neks‿in-TÁK-ta VIR-dji-ne,\net‿in MUN-do kon-ver-SÁ-tus,\nSPÁR-so VÉR-bi SÉ-mi-ne,\nSU-i MÓ-ras in-ko-LÁ-tus\nMI-ro KLÁU-zit ÓR-di-ne."
      },
      {
        "pt": "Na noite da Última Ceia,\nreunido aos seus escolhidos,\ncumprindo toda a Lei,\nconforme o que foi prescrito,\ndeu-se, por suas próprias mãos,\ncomo alimento para todos eles.",
        "la": "In supremae nocte cenae\nrecumbens cum fratribus,\nobservata lege plene\ncibis in legalibus,\ncibum turbae duodenae\nse dat suis manibus.",
        "pr": "in su-PRÉ-me NÓK-te TCHÉ-ne\nre-KUM-bens kum FRÁ-tri-bus,\nob-ser-VÁ-ta LÉ-dje PLÉ-ne\nTCHI-bis in le-GÁ-li-bus,\nTCHI-bum TUR-be du-o-DÉ-ne\nse dat SU-is MÁ-ni-bus."
      },
      {
        "pt": "O Verbo é feito Carne no pão verdadeiro,\nconvertido pela Palavra,\ne o vinho puro se faz Sangue de Cristo.\nE se falha a razão (para reconhecer este mistério)\nbasta apenas a fé\npara confirmar (este mistério) num coração sincero.",
        "la": "Verbum caro panem verum\nverbo carnem efficit,\nfitque sanguis Christi merum,\net, si sensus deficit,\nad firmandum cor sincerum\nsola fides sufficit.",
        "pr": "VÉR-bum KÁ-ro PÁ-nem VÉ-rum\nVÉR-bo KÁR-nem ÉF-fi-tchit,\nFIT-küe SÁN-güis KRIS-ti MÉ-rum,\net, si SÉN-sus DÉ-fi-tchit,\nad fir-MÁN-dum kor sin-TCHÉ-rum\nSÓ-la FI-des SUF-fi-tchit."
      },
      {
        "secao": "Tantum Ergo",
        "secaoLatim": "Tantum ergo Sacramentum"
      },
      {
        "pt": "Tão sublime Sacramento\nveneramos prostrados:\ne que a antiga lei\nceda lugar ao novo rito;\na fé venha suprir\na fraqueza dos sentidos.",
        "la": "Tantum ergo Sacramentum\nveneremur cernui,\net antiquum documentum\nnovo cedat ritui;\npraestet fides supplementum\nsensuum defectui.",
        "pr": "TÁN-tum‿ÉR-go sa-kra-MÉN-tum\nve-ne-RÉ-mur TCHÉR-nu-i,\net‿an-TI-küum do-ku-MÉN-tum\nNÓ-vo TCHÉ-dat RI-tu-i;\nPRÉS-tet FI-des sup-ple-MÉN-tum\nSÉN-su-um de-FÉK-tu-i."
      },
      {
        "pt": "Ao Pai e ao Filho\nlouvor e glória,\nsaudação, honra, virtude\nassim como a bênção.\nAo que de ambos procede (Espírito Santo)\nsejam dados os mesmos louvores.\nAmém.",
        "la": "Genitori Genitoque\nlaus et iubilatio,\nsalus, honor, virtus quoque\nsit et benedictio;\nprocedenti ab utroque\ncompar sit laudatio.\nAmen.",
        "pr": "dje-ni-TÓ-ri dje-ni-TÓ-küe\nLÁUS et iu-bi-LÁ-tsi-o,\nSÁ-lus, Ó-nor, VIR-tus KÜÓ-küe\nsit et be-ne-DIK-tsi-o;\npro-tche-DÉN-ti‿ab‿u-TRÓ-küe\nKÓM-par sit lau-DÁ-tsi-o.\nÁ-men."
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
        "pr": "DÉ-us, PÁ-ter NÓS-ter, ÓF-fe-ro TI-bi TÓ-tum unk DI-em:"
      },
      {
        "pt": "minhas orações e obras, meus pensamentos e palavras, minhas alegrias e sofrimentos;",
        "la": "orationes et opera mea, cogitationes et verba mea, gaudia et dolores meos;",
        "pr": "o-ra-tsi-Ó-nes et‿Ó-pe-ra MÉ-a, ko-dji-ta-tsi-Ó-nes et VÉR-ba MÉ-a, GÁU-di-a‿et do-LÓ-res MÉ-os;"
      },
      {
        "pt": "todo o meu coração, com seus afetos e afeições;",
        "la": "totum cor meum cum suis affectibus et amoribus;",
        "pr": "TÓ-tum kor MÉ-um kum SU-is af-FÉK-ti-bus et‿a-MÓ-ri-bus;"
      },
      {
        "pt": "toda a minha alma e meu entendimento;",
        "la": "totam animam meam et intellectum meum;",
        "pr": "TÓ-tam Á-ni-mam MÉ-am et‿in-tel-LÉK-tum MÉ-um;"
      },
      {
        "pt": "todas as minhas penitências, sacrifícios e todo o meu amor.",
        "la": "omnes paenitentias, sacrificia et omnem amorem meum.",
        "pr": "ÓM-nes pe-ni-TÉN-tsi-as, sa-kri-FI-tchi-a‿et ÓM-nem a-MÓ-rem MÉ-um."
      },
      {
        "pt": "Ofereço-Vos tudo isso por meio das mãos maternais de Maria, minha querida Mãe,",
        "la": "Haec omnia tibi offero per maternas manus Mariae, carissimae Matris meae,",
        "pr": "ek‿ÓM-ni-a TI-bi ÓF-fe-ro per ma-TÉR-nas MÁ-nus ma-RI-e, ka-RIS-si-me MÁ-tris MÉ-e,"
      },
      {
        "pt": "pois sou inteiramente dela e pertenço a Jesus por suas mãos.",
        "la": "quia totus eius sum et per manus eius ad Iesum pertineo.",
        "pr": "KÜI-a TÓ-tus É-ius sum et per MÁ-nus É-ius ad IÉ-zum per-TI-ne-o."
      },
      {
        "pt": "Recebei este oferecimento em reparação de nossas ofensas",
        "la": "Suscipe hanc oblationem in reparationem offensionum nostrarum",
        "pr": "SU-shi-pe‿ank o-bla-tsi-Ó-nem in re-pa-ra-tsi-Ó-nem of-fen-si-Ó-num nos-TRÁ-rum"
      },
      {
        "pt": "e em união com o Coração de Vosso Filho, meu Amado Jesus Cristo,",
        "la": "et in unione cum Corde Filii tui, dilecti mei Iesu Christi,",
        "pr": "et‿in u-ni-Ó-ne kum KÓR-de FI-li-i TU-i, di-LÉK-ti MÉ-i IÉ-zu KRIS-ti,"
      },
      {
        "pt": "que continua a oferecer-Se a Vós na Eucaristia pela salvação do mundo.",
        "la": "qui in Eucharistia pro mundi salute tibi se offerre non desinit.",
        "pr": "küi‿in e-u-ka-RIS-ti-a pro MUN-di sa-LU-te TI-bi se of-FÉR-re non DÉ-zi-nit."
      },
      {
        "pt": "Confio à Santíssima Virgem a disposição dos frutos espirituais das minhas boas obras,",
        "la": "Beatissimae Virgini committo dispositionem fructuum spiritualium bonorum operum meorum,",
        "pr": "be-a-TIS-si-me VIR-dji-ni kom-MIT-to dis-po-zi-tsi-Ó-nem FRUK-tu-um spi-ri-tu-Á-li-um bo-NÓ-rum Ó-pe-rum me-Ó-rum,"
      },
      {
        "pt": "para que sejam aplicados segundo a Vossa santa vontade e para a Vossa maior glória.",
        "la": "ut secundum sanctam voluntatem tuam et ad maiorem gloriam tuam applicentur.",
        "pr": "ut se-KUN-dum SÁNK-tam vo-lun-TÁ-tem TU-am et‿ad ma-IÓ-rem GLÓ-ri-am TU-am ap-pli-TCHÉN-tur."
      },
      {
        "pt": "Espírito Santo, meu íntimo Amigo, que guiastes Jesus em sua missão terrena,",
        "la": "Spiritus Sancte, intime Amice mi, qui Iesum in terrena eius missione duxisti,",
        "pr": "SPI-ri-tus SÁNK-te, IN-ti-me a-MI-tche mi, küi IÉ-zum in ter-RÉ-na É-ius mis-si-Ó-ne duk-SIS-ti,"
      },
      {
        "pt": "sede meu guia, minha luz e meu amparo neste dia.",
        "la": "esto dux meus, lux mea et praesidium meum hodie.",
        "pr": "ÉS-to duks MÉ-us, luks MÉ-a‿et pre-ZI-di-um MÉ-um Ó-di-e."
      },
      {
        "pt": "Ensinai-me a escutar Vossa voz, a corresponder às Vossas inspirações",
        "la": "Doce me vocem tuam audire, inspirationibus tuis respondere",
        "pr": "DÓ-tche me VÓ-tchem TU-am au-DI-re, ins-pi-ra-tsi-Ó-ni-bus TU-is res-pon-DÉ-re"
      },
      {
        "pt": "e a ser testemunha do amor do Pai, seguindo os passos de Jesus.",
        "la": "et amoris Patris testem esse, vestigia Iesu sequendo.",
        "pr": "et‿a-MÓ-ris PÁ-tris TÉS-tem ÉS-se, ves-TI-dji-a IÉ-zu se-KÜÉN-do."
      },
      {
        "pt": "Com Maria, Mãe de Jesus, Mãe da Igreja e minha preciosa Mãe,",
        "la": "Cum Maria, Matre Iesu, Matre Ecclesiae et pretiosa Matre mea,",
        "pr": "kum ma-RI-a, MÁ-tre IÉ-zu, MÁ-tre e-KLÉ-zi-e‿et pre-tsi-Ó-za MÁ-tre MÉ-a,"
      },
      {
        "pt": "uni-me à missão de Vosso Filho e rezo especialmente pelas intenções que o Santo Padre confia à Igreja neste mês:",
        "la": "coniunge me missioni Filii tui, et praesertim oro pro intentionibus quas Summus Pontifex hoc mense Ecclesiae committit:",
        "pr": "kon-IUN-dje me mis-si-Ó-ni FI-li-i TU-i, et pre-ZÉR-tim Ó-ro pro in-ten-tsi-Ó-ni-bus küas SUM-mus pon-TI-feks ok MÉN-se e-KLÉ-zi-e kom-MIT-tit:"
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
        "pr": "o PI-e IÉ-zu, di-MIT-te NÓ-bis DÉ-bi-ta NÓS-tra, LI-be-ra nos ab I-nhe in-FÉR-ni, PÉR-duk in TCHÉ-lum ÓM-nes Á-ni-mas, pre-ZÉR-tim IL-las, küe MÁK-si-me in-DI-djent mi-ze-ri-KÓR-di-e TU-e."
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
        "pr": "SÁNK-tus DÉ-us, SÁNK-tus FÓR-tis, SÁNK-tus im-mor-TÁ-lis, mi-ze-RÉ-re NÓ-bis et to-TSI-us MUN-di."
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "pt": "Ó Sangue e Água que jorrastes do Coração de Jesus como fonte de misericórdia para nós, eu confio em Vós!",
        "la": "O Sanguis et Aqua, qui ex Corde Iesu ut fons misericordiae pro nobis scaturisti, confido in te!",
        "pr": "o SÁN-güis et‿Á-küa, küi eks KÓR-de IÉ-zu ut fons mi-ze-ri-KÓR-di-e pro NÓ-bis ska-tu-RIS-ti, kon-FI-do‿in te!"
      }
    ],
    "dezena": [
      {
        "pt": "Eterno Pai, eu Vos ofereço o Corpo e Sangue, Alma e Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.",
        "la": "Pater aeterne, offero tibi Corpus et Sanguinem, Animam et Divinitatem dilectissimi Filii tui, Domini nostri Iesu Christi, in propitiationem pro peccatis nostris et totius mundi.",
        "pr": "PÁ-ter e-TÉR-ne, ÓF-fe-ro TI-bi KÓR-pus et SÁN-güi-nem, Á-ni-mam et di-vi-ni-TÁ-tem di-lek-TIS-si-mi FI-li-i TU-i, DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, in pro-pi-tsi-a-tsi-Ó-nem pro pek-KÁ-tis NÓS-tris et to-TSI-us MUN-di."
      },
      {
        "pt": "Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.",
        "la": "Pro dolorosa eius passione, miserere nobis et totius mundi.",
        "pr": "pro do-lo-RÓ-za É-ius pas-si-Ó-ne, mi-ze-RÉ-re NÓ-bis et to-TSI-us MUN-di."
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
        "pr": "o IÉ-zu kru-tchi-FIK-se! ad PÉ-des TU-os pro-vo-LU-ti, of-FÉ-ri-mus TI-bi LÁ-kri-mas IL-li-us küe, tam kom-pa-tsi-ÉN-ti a-MÓ-re, te‿in VI-a do-lo-RÓ-za kal-VÁ-ri-e ko-mi-TÁ-ta‿est."
      },
      {
        "pt": "Fazei, ó bom Mestre, que nós saibamos aproveitar as lições que elas nos dão,",
        "la": "Fac, o bone Magister, ut lectiones quas ipsae nobis praebent in fructum convertere sciamus,",
        "pr": "fak, o BÓ-ne ma-DJIS-ter, ut lek-tsi-Ó-nes küas IP-se NÓ-bis PRÉ-bent in FRUK-tum kon-VÉR-te-re shi-Á-mus,"
      },
      {
        "pt": "para que, na terra, realizando a vossa santíssima vontade, possamos um dia, no céu, vos louvar por toda a eternidade. Amém.",
        "la": "ut, in terra sanctissimam voluntatem tuam implentes, te in caelo per omnem aeternitatem laudare aliquando possimus. Amen.",
        "pr": "ut, in TÉR-ra sank-TIS-si-mam vo-lun-TÁ-tem TU-am im-PLÉN-tes, te‿in TCHÉ-lo per ÓM-nem e-ter-ni-TÁ-tem lau-DÁ-re‿a-li-KÜÁN-do pos-SI-mus. Á-men."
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
        "pr": "o IÉ-zu, RÉS-pi-tche LÁ-kri-mas IL-li-us küe te MÁK-si-me‿in TÉR-ra DI-lek-sit, et MÁK-si-me‿in TCHÉ-lo DI-li-djit."
      },
      {
        "rotulo": "Nas contas pequenas"
      },
      {
        "pt": "Ó Jesus, atendei às nossas súplicas, pelas lágrimas de vossa Mãe Santíssima.",
        "la": "O Iesu, exaudi preces nostras per lacrimas sanctissimae Matris tuae.",
        "pr": "o IÉ-zu, ek-SÁU-di PRÉ-tches NÓS-tras per LÁ-kri-mas sank-TIS-si-me MÁ-tris TU-e."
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
        "pr": "o IÉ-zu, RÉS-pi-tche LÁ-kri-mas IL-li-us küe te MÁK-si-me‿in TÉR-ra DI-lek-sit, et MÁK-si-me‿in TCHÉ-lo DI-li-djit."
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
        "pr": "o ma-RI-a, MÁ-ter a-MÓ-ris, do-LÓ-rum et mi-ze-ri-KÓR-di-e, te SUP-pli-tches ro-GÁ-mus: PRÉ-tches TU-as NÓS-tris ad-IUN-dje,"
      },
      {
        "pt": "a fim de que Jesus, vosso divino Filho, a quem nos dirigimos em nome de vossas lágrimas maternas, atenda as nossas preces",
        "la": "ut Iesus, divinus Filius tuus, ad quem in nomine maternarum lacrimarum tuarum confugimus, preces nostras exaudiat,",
        "pr": "ut IÉ-zus, di-VI-nus FI-li-us TU-us, ad küem‿in NÓ-mi-ne ma-ter-NÁ-rum la-kri-MÁ-rum tu-Á-rum kon-FU-dji-mus, PRÉ-tches NÓS-tras ek-SÁU-di-at,"
      },
      {
        "pt": "e se digne conceder-nos, com as graças que lhe pedimos, a coroa da vida eterna. Amém.",
        "la": "et cum gratiis quas ab eo petimus, coronam vitae aeternae nobis largiri dignetur. Amen.",
        "pr": "et kum GRÁ-tsi-is küas ab‿É-o PÉ-ti-mus, ko-RÓ-nam VI-te e-TÉR-ne NÓ-bis lar-DJI-ri di-NHÉ-tur. Á-men."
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
        "pr": "ma-NHI-fi-kat\nÁ-ni-ma MÉ-a DÓ-mi-num,\net‿ek-sul-TÁ-vit SPI-ri-tus MÉ-us\nin DÉ-o sal-va-TÓ-re MÉ-o,"
      },
      {
        "pt": "pois ele viu a pequenez de sua serva,\ndesde agora as gerações hão de chamar-me de bendita.",
        "la": "quia respexit humilitatem ancillae suae.\nEcce enim ex hoc beatam me dicent omnes generationes,",
        "pr": "KÜI-a res-PÉK-sit u-mi-li-TÁ-tem an-TCHIL-le SU-e.\nÉT-tche‿É-nim eks‿ok be-Á-tam me DI-tchent ÓM-nes dje-ne-ra-tsi-Ó-nes,"
      },
      {
        "pt": "O Poderoso fez em mim maravilhas\ne Santo é o seu nome!",
        "la": "quia fecit mihi magna, qui potens est,\net sanctum nomen eius,",
        "pr": "KÜI-a FÉ-tchit MI-ki MÁ-nha, küi PÓ-tens est,\net SÁNK-tum NÓ-men É-ius,"
      },
      {
        "pt": "Seu amor, de geração em geração,\nchega a todos que o respeitam;",
        "la": "et misericordia eius in progenies et progenies\ntimentibus eum.",
        "pr": "et mi-ze-ri-KÓR-di-a‿É-ius in pro-DJÉ-ni-es et pro-DJÉ-ni-es\nti-MÉN-ti-bus É-um."
      },
      {
        "pt": "Demonstrou o poder de seu braço,\ndispersou os orgulhosos.",
        "la": "Fecit potentiam in brachio suo,\ndispersit superbos mente cordis sui;",
        "pr": "FÉ-tchit po-TÉN-tsi-am in BRÁ-ki-o SU-o,\ndis-PÉR-sit su-PÉR-bos MÉN-te KÓR-dis SU-i;"
      },
      {
        "pt": "Derrubou os poderosos de seus tronos\ne os humildes exaltou.",
        "la": "deposuit potentes de sede\net exaltavit humiles;",
        "pr": "de-PÓ-zu-it po-TÉN-tes de SÉ-de\net‿ek-sal-TÁ-vit U-mi-les;"
      },
      {
        "pt": "De bens saciou os famintos,\ne despediu, sem nada, os ricos.",
        "la": "esurientes implevit bonis\net divites dimisit inanes.",
        "pr": "e-zu-ri-ÉN-tes im-PLÉ-vit BÓ-nis\net DI-vi-tes di-MI-zit i-NÁ-nes."
      },
      {
        "pt": "Acolheu Israel, seu servidor,\nfiel ao seu amor,",
        "la": "Suscepit Israel puerum suum,\nrecordatus misericordiae,",
        "pr": "su-SHÉ-pit IZ-ra-el PU-e-rum SU-um,\nre-kor-DÁ-tus mi-ze-ri-KÓR-di-e,"
      },
      {
        "pt": "como havia prometido aos nossos pais,\nem favor de Abraão e de seus filhos para sempre.",
        "la": "sicut locutus est ad patres nostros,\nAbraham et semini eius in saecula.",
        "pr": "SI-cut lo-KU-tus‿est ad PÁ-tres NÓS-tros,\nÁ-bra-am et SÉ-mi-ni‿É-ius in SÉ-ku-la."
      },
      {
        "pt": "Glória ao Pai e ao Filho e ao Espírito Santo.\nComo era no princípio, agora e sempre. Amém.",
        "la": "Gloria Patri et Filio\net Spiritui Sancto.\nSicut erat in principio, et nunc et semper,\net in saecula saeculorum. Amen.",
        "pr": "GLÓ-ri-a PÁ-tri‿et FI-li-o\net spi-RI-tu-i SÁNK-to.\nSI-cut‿É-rat‿in prin-TCHI-pi-o, et nunk‿et SÉM-per,\net‿in SÉ-ku-la se-ku-LÓ-rum. Á-men."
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
        "pr": "VÉ-ni, SÁNK-te SPI-ri-tus,\nRÉ-ple tu-Ó-rum KÓR-da fi-DÉ-li-um,\net TU-i a-MÓ-ris in‿É-is I-nhem at-TCHÉN-de."
      },
      {
        "pt": "Enviai o Vosso Espírito e tudo será criado.",
        "la": "Emitte Spiritum tuum et creabuntur.",
        "pr": "e-MIT-te SPI-ri-tum TU-um et kre-a-BUN-tur.",
        "vr": "V"
      },
      {
        "pt": "E renovareis a face da terra.",
        "la": "Et renovabis faciem terrae.",
        "pr": "et re-no-VÁ-bis FÁ-tchi-em TÉR-re.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "o-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo,",
        "la": "Deus, qui corda fidelium Sancti Spiritus illustratione docuisti,",
        "pr": "DÉ-us, küi KÓR-da fi-DÉ-li-um SÁNK-ti SPI-ri-tus il-lus-tra-tsi-Ó-ne do-KÜIS-ti,"
      },
      {
        "pt": "fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos da sua consolação.",
        "la": "da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere.",
        "pr": "da NÓ-bis in‿e-Ó-dem SPI-ri-tu RÉK-ta SÁ-pe-re, et de‿É-ius SÉM-per kon-so-la-tsi-Ó-ne gau-DÉ-re."
      },
      {
        "pt": "Por Cristo Senhor Nosso. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "per KRIS-tum DÓ-mi-num NÓS-trum. Á-men."
      },
      {
        "secao": "Vinde, Espírito Criador",
        "secaoLatim": "Veni, Creator Spiritus"
      },
      {
        "pt": "Vinde, Espírito Criador,\nvisitai as almas dos Vossos,\nenchei de graça celestial\nos corações que criastes.",
        "la": "Veni, Creator Spiritus,\nmentes tuorum visita,\nimple superna gratia,\nquae tu creasti pectora.",
        "pr": "VÉ-ni, kre-Á-tor SPI-ri-tus,\nMÉN-tes tu-Ó-rum VI-zi-ta,\nIM-ple su-PÉR-na GRÁ-tsi-a,\nküe tu kre-ÁS-ti PÉK-to-ra."
      },
      {
        "pt": "Sois o Divino Consolador,\no dom do Deus Altíssimo,\nfonte viva, o fogo, a caridade,\na unção dos espirituais.",
        "la": "Qui diceris Paraclitus,\ndonum Dei altissimi,\nfons vivus, ignis, caritas,\net spiritalis unctio.",
        "pr": "küi DI-tche-ris pa-RÁ-kli-tus,\nDÓ-num DÉ-i al-TIS-si-mi,\nfons VI-vus, I-nhis, KÁ-ri-tas,\net spi-ri-TÁ-lis UNK-tsi-o."
      },
      {
        "pt": "Com os Vossos sete dons,\nsois o dedo da direita de Deus,\nsolene promessa do Pai,\ninspirando nossas palavras.",
        "la": "Tu septiformis munere,\ndextrae Dei tu digitus,\ntu rite promissum Patris,\nsermone ditans guttura.",
        "pr": "tu sep-ti-FÓR-mis MU-ne-re,\nDÉKS-tre DÉ-i tu DI-dji-tus,\ntu RI-te pro-MIS-sum PÁ-tris,\nser-MÓ-ne DI-tans GUT-tu-ra."
      },
      {
        "pt": "Acendei a luz nos sentidos;\ninsuflai o amor nos corações,\namparai na constante virtude\na nossa carne enfraquecida.",
        "la": "Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.",
        "pr": "at-TCHÉN-de LU-men SÉN-si-bus,\nin-FUN-de‿a-MÓ-rem KÓR-di-bus,\nin-FIR-ma NÓS-tri KÓR-po-ris\nvir-TU-te FIR-mans PÉR-pe-ti."
      },
      {
        "pt": "Afastai para longe o inimigo,\ntrazei-nos prontamente a paz;\nassim guiados por Vós\nevitaremos todo o mal.",
        "la": "Hostem repellas longius,\npacemque dones protinus;\nductore sic te praevio\nvitemus omne noxium.",
        "pr": "ÓS-tem re-PÉL-las LÓN-dji-us,\npa-TCHÉM-küe DÓ-nes PRÓ-ti-nus;\nduk-TÓ-re sik te PRÉ-vi-o\nvi-TÉ-mus ÓM-ne NÓK-si-um."
      },
      {
        "pt": "Por Vós explicar-se-á o Pai,\ne conheceremos o Filho;\ndai-nos crer sempre em Vós,\nEspírito do Pai e do Filho.",
        "la": "Per te sciamus da Patrem,\nnoscamus atque Filium,\nteque utriusque Spiritum\ncredamus omni tempore.",
        "pr": "per te shi-Á-mus da PÁ-trem,\nnos-KÁ-mus ÁT-küe FI-li-um,\nTÉ-küe u-tri-US-küe SPI-ri-tum\nkre-DÁ-mus ÓM-ni TÉM-po-re."
      },
      {
        "pt": "Glória ao Pai, Senhor,\nao Filho que ressuscitou,\nassim como ao Consolador,\npor todos os séculos. Amém.",
        "la": "Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula.\nAmen.",
        "pr": "DÉ-o PÁ-tri sit GLÓ-ri-a,\net FI-li-o, küi‿a MÓR-tu-is\nsur-RÉK-sit, ak pa-RÁ-kli-to,\nin se-ku-LÓ-rum SÉ-ku-la.\nÁ-men."
      },
      {
        "pt": "Enviai, Senhor, o vosso Espírito e tudo será criado.",
        "la": "Emitte Spiritum tuum et creabuntur.",
        "pr": "e-MIT-te SPI-ri-tum TU-um et kre-a-BUN-tur.",
        "vr": "V"
      },
      {
        "pt": "E renovareis a face da terra.",
        "la": "Et renovabis faciem terrae.",
        "pr": "et re-no-VÁ-bis FÁ-tchi-em TÉR-re.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "o-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que ilustrastes os corações dos fiéis com as luzes do Espírito Santo,",
        "la": "Deus, qui corda fidelium Sancti Spiritus illustratione docuisti,",
        "pr": "DÉ-us, küi KÓR-da fi-DÉ-li-um SÁNK-ti SPI-ri-tus il-lus-tra-tsi-Ó-ne do-KÜIS-ti,"
      },
      {
        "pt": "dai-nos, pelo mesmo Espírito, procurar o que é reto, e nos alegrarmos sempre com a sua consolação.",
        "la": "da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere.",
        "pr": "da NÓ-bis in‿e-Ó-dem SPI-ri-tu RÉK-ta SÁ-pe-re, et de‿É-ius SÉM-per kon-so-la-tsi-Ó-ne gau-DÉ-re."
      },
      {
        "pt": "Por Jesus Cristo Nosso Senhor. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "per KRIS-tum DÓ-mi-num NÓS-trum. Á-men."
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
        "pr": "Á-ni-ma ma-RI-e, sank-TI-fi-ka me."
      },
      {
        "pt": "Coração de Maria, inflamai-me.",
        "la": "Cor Mariae, inflamma me.",
        "pr": "kor ma-RI-e, in-FLÁM-ma me."
      },
      {
        "pt": "Mãos de Maria, amparai-me.",
        "la": "Manus Mariae, sustenta me.",
        "pr": "MÁ-nus ma-RI-e, sus-TÉN-ta me."
      },
      {
        "pt": "Olhos imaculados de Maria, olhai-me.",
        "la": "Oculi immaculati Mariae, respicite me.",
        "pr": "Ó-ku-li‿im-ma-ku-LÁ-ti ma-RI-e, res-PI-tchi-te me."
      },
      {
        "pt": "Lábios de Maria, falai-me.",
        "la": "Labia Mariae, loquimini mihi.",
        "pr": "LÁ-bi-a ma-RI-e, lo-KÜI-mi-ni MI-ki."
      },
      {
        "pt": "Dores de Maria, fortalecei-me.",
        "la": "Dolores Mariae, confortate me.",
        "pr": "do-LÓ-res ma-RI-e, kon-for-TÁ-te me."
      },
      {
        "pt": "Ó doce Maria, atendei-me.",
        "la": "O dulcis Maria, exaudi me.",
        "pr": "o DUL-tchis ma-RI-a, ek-SÁU-di me."
      },
      {
        "pt": "No coração de Jesus, escondei-me.",
        "la": "In Corde Iesu absconde me.",
        "pr": "in KÓR-de IÉ-zu abs-KÓN-de me."
      },
      {
        "pt": "Não permitais que de vós me afaste.",
        "la": "Ne permittas me a te separari.",
        "pr": "ne per-MIT-tas me‿a te se-pa-RÁ-ri."
      },
      {
        "pt": "Dos meus inimigos, defendei-me.",
        "la": "Ab inimicis meis defende me.",
        "pr": "ab‿i-ni-MI-tchis MÉ-is de-FÉN-de me."
      },
      {
        "pt": "Na hora da morte, chamai-me",
        "la": "In hora mortis meae voca me",
        "pr": "in Ó-ra MÓR-tis MÉ-e VÓ-ka me"
      },
      {
        "pt": "e levai-me para o meu querido Jesus,",
        "la": "et duc me ad dilectum meum Iesum,",
        "pr": "et duk me ad di-LÉK-tum MÉ-um IÉ-zum,"
      },
      {
        "pt": "para convosco O amar e louvar",
        "la": "ut tecum eum amem et laudem",
        "pr": "ut TÉ-kum É-um Á-mem et LÁU-dem"
      },
      {
        "pt": "por todos os séculos dos séculos.",
        "la": "in saecula saeculorum.",
        "pr": "in SÉ-ku-la se-ku-LÓ-rum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men."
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
        "pr": "Á-ni-ma KRIS-ti, sank-TI-fi-ka me."
      },
      {
        "pt": "Corpo de Cristo, salvai-me.",
        "la": "Corpus Christi, salva me.",
        "pr": "KÓR-pus KRIS-ti, SÁL-va me."
      },
      {
        "pt": "Sangue de Cristo, inebriai-me.",
        "la": "Sanguis Christi, inebria me.",
        "pr": "SÁN-güis KRIS-ti, i-NÉ-bri-a me."
      },
      {
        "pt": "Água do lado de Cristo, lavai-me.",
        "la": "Aqua lateris Christi, lava me.",
        "pr": "Á-küa LÁ-te-ris KRIS-ti, LÁ-va me."
      },
      {
        "pt": "Paixão de Cristo, confortai-me.",
        "la": "Passio Christi, conforta me.",
        "pr": "PÁS-si-o KRIS-ti, kon-FÓR-ta me."
      },
      {
        "pt": "Ó bom Jesus, ouvi-me.",
        "la": "O bone Iesu, exaudi me.",
        "pr": "o BÓ-ne IÉ-zu, ek-SÁU-di me."
      },
      {
        "pt": "Dentro de Vossas chagas, escondei-me.",
        "la": "Intra tua vulnera absconde me.",
        "pr": "IN-tra TU-a VUL-ne-ra abs-KÓN-de me."
      },
      {
        "pt": "Não permitais que me separe de Vós.",
        "la": "Ne permittas me separari a te.",
        "pr": "ne per-MIT-tas me se-pa-RÁ-ri‿a te."
      },
      {
        "pt": "Do espírito maligno, defendei-me.",
        "la": "Ab hoste maligno defende me.",
        "pr": "ab‿ÓS-te ma-LI-nho de-FÉN-de me."
      },
      {
        "pt": "Na hora da morte, chamai-me",
        "la": "In hora mortis meae voca me.",
        "pr": "in Ó-ra MÓR-tis MÉ-e VÓ-ka me."
      },
      {
        "pt": "e mandai-me ir para Vós,",
        "la": "Et iube me venire ad te,",
        "pr": "et IU-be me ve-NI-re‿ad te,"
      },
      {
        "pt": "para que com os vossos Santos Vos louve",
        "la": "ut cum Sanctis tuis laudem te",
        "pr": "ut kum SÁNK-tis TU-is LÁU-dem te"
      },
      {
        "pt": "por todos os séculos dos séculos.",
        "la": "in saecula saeculorum.",
        "pr": "in SÉ-ku-la se-ku-LÓ-rum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men."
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
        "pr": "a-DÓ-ro te de-VÓ-te, LÁ-tens DÉ-i-tas,\nküe sub is fi-GU-ris VÉ-re LÁ-ti-tas:\nTI-bi se kor MÉ-um TÓ-tum su-BI-i-tchit,\nKÜI-a te kon-TÉM-plans TÓ-tum DÉ-fi-tchit."
      },
      {
        "pt": "A vista, o tato, o gosto falham com relação a Vós,\nmas, somente em vos ouvir, em tudo creio.\nCreio em tudo aquilo que disse o Filho de Deus,\nnada mais verdadeiro que esta Palavra de Verdade.",
        "la": "Visus, tactus, gustus in te fallitur,\nsed auditu solo tuto creditur;\ncredo quidquid dixit Dei Filius:\nnil hoc verbo veritatis verius.",
        "pr": "VI-zus, TÁK-tus, GUS-tus in te FÁL-li-tur,\nsed au-DI-tu SÓ-lo TU-to KRÉ-di-tur;\nKRÉ-do KÜID-küid DIK-sit DÉ-i FI-li-us:\nnil ok VÉR-bo ve-ri-TÁ-tis VÉ-ri-us."
      },
      {
        "pt": "Na cruz, estava oculta somente a vossa Divindade,\nmas aqui, oculta-se também a vossa Humanidade.\nEu, contudo, crendo e professando ambas,\npeço aquilo que pediu o ladrão arrependido.",
        "la": "In cruce latebat sola Deitas,\nat hic latet simul et humanitas;\nambo tamen credens atque confitens,\npeto quod petivit latro paenitens.",
        "pr": "in KRU-tche la-TÉ-bat SÓ-la DÉ-i-tas,\nat ik LÁ-tet SI-mul et u-MÁ-ni-tas;\nÁM-bo TÁ-men KRÉ-dens ÁT-küe KÓN-fi-tens,\nPÉ-to küod pe-TI-vit LÁ-tro PÉ-ni-tens."
      },
      {
        "pt": "Não vejo, como Tomé, as vossas chagas;\nentretanto, vos confesso meu Senhor e meu Deus.\nFazei que eu sempre creia mais em Vós,\nem vós esperar e vos amar.",
        "la": "Plagas, sicut Thomas, non intueor;\nDeum tamen meum te confiteor;\nfac me tibi semper magis credere,\nin te spem habere, te diligere.",
        "pr": "PLÁ-gas, SI-cut TÓ-mas, non in-TU-e-or;\nDÉ-um TÁ-men MÉ-um te kon-FI-te-or;\nfak me TI-bi SÉM-per MÁ-djis KRÉ-de-re,\nin te spem a-BÉ-re, te di-LI-dje-re."
      },
      {
        "pt": "Ó memorial da morte do Senhor,\nPão vivo que dá vida aos homens,\nfazei que minha alma viva de Vós,\ne que a ela seja sempre doce este saber.",
        "la": "O memoriale mortis Domini!\nPanis vivus, vitam praestans homini,\npraesta meae menti de te vivere\net te illi semper dulce sapere.",
        "pr": "o me-mo-ri-Á-le MÓR-tis DÓ-mi-ni!\nPÁ-nis VI-vus, VI-tam PRÉS-tans Ó-mi-ni,\nPRÉS-ta MÉ-e MÉN-ti de te VI-ve-re\net te IL-li SÉM-per DUL-tche SÁ-pe-re."
      },
      {
        "pt": "Senhor Jesus, bondoso pelicano,\nlava-me, eu que sou imundo, em teu sangue,\npois que uma única gota faz salvar\ntodo o mundo e apagar todo pecado.",
        "la": "Pie pellicane, Iesu Domine,\nme immundum munda tuo sanguine,\ncuius una stilla salvum facere\ntotum mundum quit ab omni scelere.",
        "pr": "PI-e pel-li-KÁ-ne, IÉ-zu DÓ-mi-ne,\nme‿im-MUN-dum MUN-da TU-o SÁN-güi-ne,\nKU-ius U-na STIL-la SÁL-vum FÁ-tche-re\nTÓ-tum MUN-dum küit ab‿ÓM-ni SHÉ-le-re."
      },
      {
        "pt": "Ó Jesus, que velado agora vejo,\npeço que se realize aquilo que tanto desejo:\nque eu veja claramente vossa face revelada,\nque eu seja feliz contemplando a vossa glória.\nAmém.",
        "la": "Iesu, quem velatum nunc aspicio,\noro fiat illud quod tam sitio:\nut te revelata cernens facie,\nvisu sim beatus tuae gloriae.\nAmen.",
        "pr": "IÉ-zu, küem ve-LÁ-tum nunk‿as-PI-tchi-o,\nÓ-ro FI-at IL-lud küod tam SI-tsi-o:\nut te re-ve-LÁ-ta TCHÉR-nens FÁ-tchi-e,\nVI-zu sim be-Á-tus TU-e GLÓ-ri-e.\nÁ-men."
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
        "pr": "en‿É-go, o BÓ-ne‿et dul-TCHIS-si-me IÉ-zu, ÁN-te kons-PÉK-tum TU-um DJÉ-ni-bus me pro-VÓL-vo, ak MÁK-si-mo Á-ni-mi ar-DÓ-re te Ó-ro‿ÁT-küe ob-TÉS-tor,"
      },
      {
        "pt": "que vos digneis gravar em meu coração os mais vivos sentimentos de fé, de esperança e de caridade, de verdadeiro arrependimento de meus pecados e vontade firmíssima de me emendar,",
        "la": "ut meum in cor vividos fidei, spei et caritatis sensus, atque veram peccatorum meorum paenitentiam, eaque emendandi firmissimam voluntatem velis imprimere;",
        "pr": "ut MÉ-um in kor VI-vi-dos FI-de-i, SPÉ-i‿et ka-ri-TÁ-tis SÉN-sus, ÁT-küe VÉ-ram pek-ka-TÓ-rum me-Ó-rum pe-ni-TÉN-tsi-am, e-Á-küe e-men-DÁN-di fir-MIS-si-mam vo-lun-TÁ-tem VÉ-lis im-PRI-me-re;"
      },
      {
        "pt": "enquanto com sincero afeto e íntima dor de coração considero e medito em vossas cinco chagas,",
        "la": "dum magno animi affectu et dolore tua quinque vulnera mecum ipse considero ac mente contemplor,",
        "pr": "dum MÁ-nho Á-ni-mi af-FÉK-tu‿et do-LÓ-re TU-a KÜIN-küe VUL-ne-ra MÉ-kum IP-se kon-SI-de-ro‿ak MÉN-te kon-TÉM-plor,"
      },
      {
        "pt": "tendo bem presentes aquelas palavras que o Profeta Davi já dizia de Vós, ó bom Jesus:",
        "la": "illud prae oculis habens, quod iam in ore ponebat tuo David propheta de te, o bone Iesu:",
        "pr": "IL-lud pre‿Ó-ku-lis Á-bens, küod iam in‿Ó-re po-NÉ-bat TU-o DÁ-vid pro-FÉ-ta de te, o BÓ-ne IÉ-zu:"
      },
      {
        "pt": "“Transpassaram minhas mãos e meus pés, e contaram todos os meus ossos” (cf. Sl 22,16b-17b).",
        "la": "“Foderunt manus meas et pedes meos: dinumeraverunt omnia ossa mea.”",
        "pr": "fo-DÉ-runt MÁ-nus MÉ-as et PÉ-des MÉ-os: di-nu-me-ra-VÉ-runt ÓM-ni-a ÓS-sa MÉ-a."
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
        "pr": "SÁNK-ta‿et im-ma-ku-LÁ-ta VIR-djo, NUL-la VÉR-ba LÁU-de TU-a DI-nha sunt:\nper te re-TCHÉ-pi-mus sal-va-TÓ-rem MUN-di, IÉ-zum KRIS-tum, DÓ-mi-num NÓS-trum."
      },
      {
        "rotulo": "Oferecimento"
      },
      {
        "pt": "Ó piedosíssima Virgem Maria, purificai nossos lábios e nossos corações, para que possamos, dignamente, recitar a coroa de vossas alegrias.",
        "la": "O piissima Virgo Maria, munda labia et corda nostra, ut coronam gaudiorum tuorum digne recitare valeamus.",
        "pr": "o pi-IS-si-ma VIR-djo ma-RI-a, MUN-da LÁ-bi-a‿et KÓR-da NÓS-tra, ut ko-RÓ-nam gau-di-Ó-rum tu-Ó-rum DI-nhe re-tchi-TÁ-re va-le-Á-mus."
      },
      {
        "pt": "Nós vo-la oferecemos, para gloriar-vos, para implorar vosso auxílio, pelas necessidades da Igreja e de nosso País, para satisfazer em tudo a justiça divina.",
        "la": "Eam tibi offerimus ad te glorificandam, ad auxilium tuum implorandum, pro necessitatibus Ecclesiae et patriae nostrae, et ut divinae iustitiae in omnibus satisfaciamus.",
        "pr": "É-am TI-bi of-FÉ-ri-mus ad te glo-ri-fi-KÁN-dam, ad‿auk-SI-li-um TU-um im-plo-RÁN-dum, pro ne-tches-si-TÁ-ti-bus e-KLÉ-zi-e‿et PÁ-tri-e NÓS-tre, et ut di-VI-ne ius-TI-tsi-e‿in ÓM-ni-bus sa-tis-fa-tchi-Á-mus."
      },
      {
        "pt": "Nós nos unimos a todas as intenções do Sagrado Coração de Jesus e do vosso Coração Imaculado.",
        "la": "Omnibus intentionibus Sacri Cordis Iesu et Immaculati Cordis tui nos coniungimus.",
        "pr": "ÓM-ni-bus in-ten-tsi-Ó-ni-bus SÁ-kri KÓR-dis IÉ-zu‿et im-ma-ku-LÁ-ti KÓR-dis TU-i nos kon-IUN-dji-mus."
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
        "pr": "me-mo-RÁ-re, o pi-IS-si-ma VIR-djo ma-RI-a, non ÉS-se au-DI-tum a SÉ-ku-lo, KÜÉM-küam ad TU-a kur-RÉN-tem pre-ZI-di-a, TU-a im-plo-RÁN-tem auk-SI-li-a, TU-a pe-TÉN-tem suf-FRÁ-dji-a, ÉS-se de-re-LIK-tum."
      },
      {
        "pt": "Animado eu, pois, de igual confiança, a Vós, Virgem entre todas singular, como a Mãe recorro, de Vós me valho, e, gemendo sob o peso dos meus pecados, me prostro aos Vossos pés.",
        "la": "Ego tali animatus confidentia, ad te, Virgo virginum, Mater, curro, ad te venio, coram te gemens peccator assisto.",
        "pr": "É-go TÁ-li a-ni-MÁ-tus kon-fi-DÉN-tsi-a, ad te, VIR-djo VIR-dji-num, MÁ-ter, KUR-ro, ad te VÉ-ni-o, KÓ-ram te DJÉ-mens pek-KÁ-tor as-SIS-to."
      },
      {
        "pt": "Não desprezeis as minhas súplicas, ó Mãe do Filho de Deus humanado, mas dignai-Vos de as ouvir propícia e de me alcançar o que Vos rogo. Amém.",
        "la": "Noli, Mater Verbi, verba mea despicere, sed audi propitia et exaudi. Amen.",
        "pr": "NÓ-li, MÁ-ter VÉR-bi, VÉR-ba MÉ-a des-PI-tche-re, sed ÁU-di pro-PI-tsi-a‿et ek-SÁU-di. Á-men."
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
        "pr": "al-TIS-si-me, om-NI-po-tens, BÓ-ne DÓ-mi-ne,\nTU-e sunt LÁU-des, GLÓ-ri-a‿et Ó-nor et‿ÓM-nis be-ne-DIK-tsi-o.\nTI-bi SÓ-li, al-TIS-si-me, kon-VÉ-ni-unt,\net NUL-lus Ó-mo DI-nhus est te no-mi-NÁ-re."
      },
      {
        "pt": "Louvado sejas, meu Senhor, com todas as tuas criaturas,\nespecialmente o nobre irmão sol,\nque faz o dia e com ele nos ilumina.\nÉ belo e radiante num grande esplendor:\ncarrega a tua face.",
        "la": "Laudatus sis, mi Domine, cum universis creaturis tuis,\npraesertim domino fratre sole,\nqui dies est, et illuminas nos per ipsum.\nEt ipse pulcher et radians cum magno splendore:\nde te, Altissime, gerit significationem.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-ne, kum u-ni-VÉR-sis kre-a-TU-ris TU-is,\npre-ZÉR-tim DÓ-mi-no FRÁ-tre SÓ-le,\nküi DI-es est, et‿il-LU-mi-nas nos per IP-sum.\net IP-se PUL-ker et RÁ-di-ans kum MÁ-nho splen-DÓ-re:\nde te, al-TIS-si-me, DJÉ-rit si-nhi-fi-ka-tsi-Ó-nem."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela irmã lua e as estrelas,\nque no céu formaste, claras e preciosas e belas.",
        "la": "Laudatus sis, mi Domine, per sororem lunam et stellas:\nin caelo formasti illas claras et pretiosas et pulchras.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-ne, per so-RÓ-rem LU-nam et STÉL-las:\nin TCHÉ-lo for-MÁS-ti IL-las KLÁ-ras et pre-tsi-Ó-zas et PUL-kras."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelo irmão vento,\npelo ar nublado e sereno e todo o clima,\ndonde tiram sustento as tuas criaturas.",
        "la": "Laudatus sis, mi Domine, per fratrem ventum\net per aerem et nubilum et serenum et omne tempus,\nper quod creaturis tuis das sustentamentum.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-ne, per FRÁ-trem VÉN-tum\net per Á-e-rem et NU-bi-lum et se-RÉ-num et‿ÓM-ne TÉM-pus,\nper küod kre-a-TU-ris TU-is das sus-ten-ta-MÉN-tum."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela irmã água,\nque é muito útil e humilde e preciosa e casta.",
        "la": "Laudatus sis, mi Domine, per sororem aquam,\nquae multum utilis est et humilis et pretiosa et casta.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-ne, per so-RÓ-rem Á-küam,\nküe MUL-tum U-ti-lis est et‿U-mi-lis et pre-tsi-Ó-za‿et KÁS-ta."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelo irmão fogo,\ncom que a noite se alumia,\npois ele é belo e alegre e vigoroso e forte.",
        "la": "Laudatus sis, mi Domine, per fratrem ignem,\nper quem illuminas noctem:\net ipse pulcher est et iucundus et robustus et fortis.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-ne, per FRÁ-trem I-nhem,\nper küem il-LU-mi-nas NÓK-tem:\net IP-se PUL-ker est et iu-KUN-dus et ro-BUS-tus et FÓR-tis."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela nossa irmã mãe terra,\nque nos sustenta e governa\ne produz diversos frutos com flores furta-cores e ervas.",
        "la": "Laudatus sis, mi Domine, per sororem nostram matrem terram,\nquae nos sustentat et gubernat,\net producit diversos fructus cum coloratis floribus et herba.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-ne, per so-RÓ-rem NÓS-tram MÁ-trem TÉR-ram,\nküe nos sus-TÉN-tat et gu-BÉR-nat,\net pro-DU-tchit di-VÉR-sos FRUK-tus kum ko-lo-RÁ-tis FLÓ-ri-bus et‿ÉR-ba."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelos que perdoam por teu amor\ne suportam doenças e aflições.\nFelizes aqueles que as sustentam em paz,\npois por ti, Altíssimo, serão coroados.",
        "la": "Laudatus sis, mi Domine, per illos qui parcunt propter amorem tuum\net sustinent infirmitatem et tribulationem.\nBeati qui ea sustinebunt in pace,\nquia a te, Altissime, coronabuntur.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-ne, per IL-los küi PÁR-kunt PRÓP-ter a-MÓ-rem TU-um\net SUS-ti-nent in-fir-mi-TÁ-tem et tri-bu-la-tsi-Ó-nem.\nbe-Á-ti küi‿É-a sus-ti-NÉ-bunt in PÁ-tche,\nKÜI-a‿a te, al-TIS-si-me, ko-ro-na-BUN-tur."
      },
      {
        "pt": "Louvado sejas, meu Senhor, por nossa irmã a morte corporal,\nda qual ninguém que vive pode escapar.\nAi daqueles que morrem em pecados mortais,\nfelizes os que ela achar na tua santíssima vontade,\npois a morte segunda não lhes fará mal.",
        "la": "Laudatus sis, mi Domine, per sororem nostram mortem corporalem,\nquam nullus homo vivens potest effugere:\nvae illis qui morientur in peccatis mortalibus;\nbeati quos inveniet in tuis sanctissimis voluntatibus,\nquia mors secunda non faciet illis malum.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-ne, per so-RÓ-rem NÓS-tram MÓR-tem kor-po-RÁ-lem,\nküam NUL-lus Ó-mo VI-vens PÓ-test ef-FU-dje-re:\nve IL-lis küi mo-ri-ÉN-tur in pek-KÁ-tis mor-TÁ-li-bus;\nbe-Á-ti küos in-VÉ-ni-et in TU-is sank-TIS-si-mis vo-lun-TÁ-ti-bus,\nKÜI-a mors se-KUN-da non FÁ-tchi-et IL-lis MÁ-lum."
      },
      {
        "pt": "Louvai e bendizei ao meu Senhor,\ne agradecei e servi-o com toda humildade.",
        "la": "Laudate et benedicite Domino meo et gratias agite\net servite ei cum magna humilitate.",
        "pr": "lau-DÁ-te‿et be-ne-DI-tchi-te DÓ-mi-no MÉ-o‿et GRÁ-tsi-as Á-dji-te\net ser-VI-te‿É-i kum MÁ-nha u-mi-li-TÁ-te."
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
        "pr": "MÁ-ter mi-ZÉ-ri-kors, SÉM-per NÓ-bis in me-MÓ-ri-am RÉ-vo-ka do-LÓ-res FI-li-i TU-i IÉ-zu."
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
        "pr": "in NÓ-mi-ne PÁ-tris, et FI-li-i, et SPI-ri-tus SÁNK-ti. Á-men."
      },
      {
        "rotulo": "Oferecimento"
      },
      {
        "pt": "Meu Deus, eu Vos ofereço este Terço para Vossa glória, para honrar a Vossa Santa Mãe, a Virgem Santíssima, para partilhar e meditar o seu sofrimento.",
        "la": "Deus meus, offero tibi hanc coronam ad gloriam tuam, ad honorandam sanctam Matrem tuam, beatissimam Virginem, ut eius dolores participem et mediter.",
        "pr": "DÉ-us MÉ-us, ÓF-fe-ro TI-bi ank ko-RÓ-nam ad GLÓ-ri-am TU-am, ad o-no-RÁN-dam SÁNK-tam MÁ-trem TU-am, be-a-TIS-si-mam VIR-dji-nem, ut É-ius do-LÓ-res par-TI-tchi-pem et MÉ-di-ter."
      },
      {
        "pt": "Humildemente Vos peço que me concedais o verdadeiro arrependimento de todos os meus pecados.",
        "la": "Humiliter te rogo ut mihi veram omnium peccatorum meorum paenitentiam concedas.",
        "pr": "u-MI-li-ter te RÓ-go ut MI-ki VÉ-ram ÓM-ni-um pek-ka-TÓ-rum me-Ó-rum pe-ni-TÉN-tsi-am kon-TCHÉ-das."
      },
      {
        "pt": "Dai-me sabedoria e humildade, para que possa receber todas as indulgências contidas nesta oração.",
        "la": "Da mihi sapientiam et humilitatem, ut omnes indulgentias huic orationi adnexas consequi valeam.",
        "pr": "da MI-ki sa-pi-ÉN-tsi-am et u-mi-li-TÁ-tem, ut‿ÓM-nes in-dul-GÉN-tsi-as U-ik o-ra-tsi-Ó-ni ad-NÉK-sas KÓN-se-küi va-LÉ-am."
      },
      {
        "rotulo": "Ato de contrição"
      },
      {
        "pt": "Ó meu Deus, estou muito arrependido de Vos ter ofendido e detesto todos os meus pecados,",
        "la": "Deus meus, vehementer me paenitet te offendisse, et omnia peccata mea detestor,",
        "pr": "DÉ-us MÉ-us, ve-e-MÉN-ter me PÉ-ni-tet te of-fen-DIS-se, et‿ÓM-ni-a pek-KÁ-ta MÉ-a de-TÉS-tor,"
      },
      {
        "pt": "porque temo a perda do Céu e as dores do Inferno, mas sobretudo porque ofendem a Vós, meu Deus, que sois todo bom e merecedor de todo o meu amor.",
        "la": "quia caeli amissionem et inferni poenas timeo, sed praesertim quia te offendunt, Deus meus, qui es omnino bonus et omni amore meo dignus.",
        "pr": "KÜI-a TCHÉ-li a-mis-si-Ó-nem et‿in-FÉR-ni PÉ-nas TI-me-o, sed pre-ZÉR-tim KÜI-a te of-FÉN-dunt, DÉ-us MÉ-us, küi es‿ÓM-ni-no BÓ-nus et‿ÓM-ni a-MÓ-re MÉ-o DI-nhus."
      },
      {
        "pt": "Resolvo firmemente, com a ajuda da Vossa graça, confessar os meus pecados, fazer penitência e emendar a minha vida. Amém.",
        "la": "Firmiter propono, adiuvante gratia tua, peccata mea confiteri, paenitentiam agere et vitam meam emendare. Amen.",
        "pr": "FIR-mi-ter pro-PÓ-no, ad-iu-VÁN-te GRÁ-tsi-a TU-a, pek-KÁ-ta MÉ-a kon-fi-TÉ-ri, pe-ni-TÉN-tsi-am Á-dje-re‿et VI-tam MÉ-am e-men-DÁ-re. Á-men."
      },
      {
        "incluir": "ave-maria",
        "vezes": "3 vezes"
      },
      {
        "pt": "Mãe Misericordiosa, lembrai-nos sempre as Dores do vosso Filho Jesus.",
        "la": "Mater misericors, semper nobis in memoriam revoca dolores Filii tui Iesu.",
        "pr": "MÁ-ter mi-ZÉ-ri-kors, SÉM-per NÓ-bis in me-MÓ-ri-am RÉ-vo-ka do-LÓ-res FI-li-i TU-i IÉ-zu."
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
        "pr": "re-DJI-na MÁR-ti-rum, kor TU-um MUL-tum PÁS-sum‿est. RÓ-go te, per MÉ-ri-ta la-kri-MÁ-rum küas is TÉM-po-ri-bus ter-ri-BI-li-bus et do-lo-RÓ-zis fu-DIS-ti,"
      },
      {
        "pt": "que me alcanceis, a mim e a todos os pecadores do mundo, a graça da sinceridade e do arrependimento completo. Amém.",
        "la": "ut mihi et omnibus mundi peccatoribus gratiam sinceritatis et plenae paenitentiae impetres. Amen.",
        "pr": "ut MI-ki‿et ÓM-ni-bus MUN-di pek-ka-TÓ-ri-bus GRÁ-tsi-am sin-tche-ri-TÁ-tis et PLÉ-ne pe-ni-TÉN-tsi-e‿IM-pe-tres. Á-men."
      },
      {
        "pt": "Maria, que foi concebida sem pecado e que sofreu por nós, rogai por nós.",
        "la": "Maria, sine peccato concepta, quae pro nobis passa es, ora pro nobis.",
        "pr": "ma-RI-a, SI-ne pek-KÁ-to kon-TCHÉP-ta, küe pro NÓ-bis PÁS-sa‿es, Ó-ra pro NÓ-bis."
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "pt": "Em nome do Pai, do Filho e do Espírito Santo. Amém.",
        "la": "In nomine Patris, et Filii, et Spiritus Sancti. Amen.",
        "pr": "in NÓ-mi-ne PÁ-tris, et FI-li-i, et SPI-ri-tus SÁNK-ti. Á-men."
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
        "pr": "sub TU-um pre-ZI-di-um kon-FU-dji-mus, SÁNK-ta DÉ-i dje-NÉ-triks;"
      },
      {
        "pt": "não desprezeis as nossas súplicas em nossas necessidades;",
        "la": "nostras deprecationes ne despicias in necessitatibus nostris;",
        "pr": "NÓS-tras de-pre-ka-tsi-Ó-nes ne des-PI-tchi-as‿in ne-tches-si-TÁ-ti-bus NÓS-tris;"
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta.",
        "pr": "sed‿a pe-RI-cu-lis KUNK-tis LI-be-ra nos SÉM-per, VIR-djo glo-ri-Ó-za‿et be-ne-DIK-ta."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men.",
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
        "pr": "TU-us TÓ-tus‿É-go sum, et‿ÓM-ni-a MÉ-a TU-a sunt."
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
        "pr": "o-RÉ-mus pro pon-TI-fi-tche NÓS-tro le-Ó-ne.",
        "vr": "V"
      },
      {
        "pt": "Que o Senhor o conserve, lhe dê vida, o faça feliz na terra e não o entregue à vontade de seus inimigos.",
        "la": "Dominus conservet eum, et vivificet eum, et beatum faciat eum in terra, et non tradat eum in animam inimicorum eius.",
        "pr": "DÓ-mi-nus kon-SÉR-vet É-um, et vi-VI-fi-tchet É-um, et be-Á-tum FÁ-tchi-at É-um in TÉR-ra, et non TRÁ-dat É-um in Á-ni-mam i-ni-mi-KÓ-rum É-ius.",
        "vr": "R"
      },
      {
        "pt": "Tu és Pedro.",
        "la": "Tu es Petrus.",
        "pr": "tu es PÉ-trus.",
        "vr": "V"
      },
      {
        "pt": "E sobre esta pedra edificarei a minha Igreja.",
        "la": "Et super hanc petram aedificabo Ecclesiam meam.",
        "pr": "et SU-per ank PÉ-tram e-di-fi-KÁ-bo e-KLÉ-zi-am MÉ-am.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "o-RÉ-mus."
      },
      {
        "pt": "Ó Deus, pastor e guia de todos os fiéis, olhai benignamente para o vosso servo Leão, que quisestes colocar à frente da vossa Igreja como pastor.",
        "la": "Deus, omnium fidelium pastor et rector, famulum tuum Leonem, quem pastorem Ecclesiae tuae praeesse voluisti, propitius respice:",
        "pr": "DÉ-us, ÓM-ni-um fi-DÉ-li-um PÁS-tor et RÉK-tor, FÁ-mu-lum TU-um le-Ó-nem, küem pas-TÓ-rem e-KLÉ-zi-e TU-e pre-ÉS-se vo-lu-IS-ti, pro-PI-tsi-us RÉS-pi-tche:"
      },
      {
        "pt": "Concedei-lhe, nós vos pedimos, que, por sua palavra e exemplo, faça progredir na virtude aqueles que lhe foram confiados,",
        "la": "da ei, quaesumus, verbo et exemplo, quibus praeest, proficere:",
        "pr": "da É-i, KÜÉ-zu-mus, VÉR-bo‿et ek-SÉM-plo, KÜI-bus PRÉ-est, pro-FI-tche-re:"
      },
      {
        "pt": "para que alcance a vida eterna juntamente com o rebanho que lhe foi confiado.",
        "la": "ut ad vitam, una cum grege sibi credito, perveniat sempiternam.",
        "pr": "ut ad VI-tam, U-na kum GRÉ-dje SI-bi KRÉ-di-to, per-VÉ-ni-at sem-pi-TÉR-nam."
      },
      {
        "pt": "Por Cristo, nosso Senhor.",
        "la": "Per Christum, Dominum nostrum.",
        "pr": "per KRIS-tum, DÓ-mi-num NÓS-trum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men.",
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
        "pr": "me-MÉN-to, o mi-ze-ri-kor-DIS-si-me IÉ-zu, te PÁ-trem ÉS-se be-ni-NHIS-si-mum et ÉR-ga FI-li-os TU-os te-NÉR-ri-mum."
      },
      {
        "pt": "Certo de vosso infinito amor, entrego-me ao Vosso coração, com alegria e doce confiança em minhas súplicas, segundo vossas palavras:",
        "la": "Infiniti amoris tui certus, Cordi tuo me trado, cum gaudio et dulci fiducia in precibus meis, secundum verba tua:",
        "pr": "in-fi-NI-ti a-MÓ-ris TU-i TCHÉR-tus, KÓR-di TU-o me TRÁ-do, kum GÁU-di-o‿et DUL-tchi fi-DU-tchi-a‿in PRÉ-tchi-bus MÉ-is, se-KUN-dum VÉR-ba TU-a:"
      },
      {
        "pt": "“Pedi e recebereis. Buscai e achareis. Batei e abrir-se-vos-á.”",
        "la": "“Petite, et accipietis; quaerite, et invenietis; pulsate, et aperietur vobis.”",
        "pr": "PÉ-ti-te, et at-tchi-pi-É-tis; KÜÉ-ri-te, et in-ve-ni-É-tis; pul-SÁ-te, et a-pe-ri-É-tur VÓ-bis."
      },
      {
        "pt": "Eu bato, procuro e peço esta graça que me é tão necessária, pela intenção de Maria, minha Mãe e Senhora.",
        "la": "Ego pulso, quaero et peto hanc gratiam mihi tam necessariam, ad intentionem Mariae, Matris et Dominae meae.",
        "pr": "É-go PUL-so, KÜÉ-ro et PÉ-to ank GRÁ-tsi-am MI-ki tam ne-tches-SÁ-ri-am, ad in-ten-tsi-Ó-nem ma-RI-e, MÁ-tris et DÓ-mi-ne MÉ-e."
      },
      {
        "pt": "Tudo para maior glória de Deus e bem de vossos filhos. Amém.",
        "la": "Omnia ad maiorem Dei gloriam et filiorum tuorum bonum. Amen.",
        "pr": "ÓM-ni-a ad ma-IÓ-rem DÉ-i GLÓ-ri-am et fi-li-Ó-rum tu-Ó-rum BÓ-num. Á-men."
      },
      {
        "rotulo": "Jaculatória"
      },
      {
        "pt": "Sagrado Coração de Jesus, eu confio em vós.",
        "la": "Sacratissimum Cor Iesu, in te confido.",
        "pr": "sa-kra-TIS-si-mum kor IÉ-zu, in te kon-FI-do."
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
        "pr": "a-PÉ-ri-am LÁ-bi-a MÉ-a\nde RÉ-bus lu-GU-bri-bus,\nut suf-fra-GÁ-ri VÁ-le-am\nfi-DÉ-li-bus de-FUNK-tis."
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-to MI-ki pro-PI-tsi-us,\nsal-VÁ-tor MUN-di,\net a-ni-MÁ-bus SÁNK-tis\nde LÁ-ku pro-FUN-do."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a te\nPRÓMP-tam sa-LU-tem,\npre-ZÉR-tim IL-lis\nküe KU-re NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut per te,\nIÉ-zu, SUM-mum BÓ-num,\niam re-küi-ÉS-kant\nin e-TÉR-num. Á-men."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Cristo\nEm vossa Paixão,\nRedentor das almas\nDos filhos de Adão.",
        "la": "Salve, Christe,\nin tua Passione,\nRedemptor animarum\nfiliorum Adae.",
        "pr": "SÁL-ve, KRIS-te,\nin TU-a pas-si-Ó-ne,\nre-DÉMP-tor a-ni-MÁ-rum\nfi-li-Ó-rum Á-de."
      },
      {
        "pt": "Por tal benefício\nPúblico e notório,\nSocorrei as almas\nLá no Purgatório.",
        "la": "Per tantum beneficium,\npublicum et notum,\nsubveni animabus\nquae sunt in Purgatorio.",
        "pr": "per TÁN-tum be-ne-FI-tchi-um,\nPU-bli-kum et NÓ-tum,\nSUB-ve-ni a-ni-MÁ-bus\nküe sunt in pur-ga-TÓ-ri-o."
      },
      {
        "pt": "Não entreis com elas,\nSenhor, em juízo,\nPara que não tenham\nTotal prejuízo.",
        "la": "Ne intres cum illis,\nDomine, in iudicium,\nne patiantur\nplenum detrimentum.",
        "pr": "ne IN-tres kum IL-lis,\nDÓ-mi-ne, in iu-DI-tchi-um,\nne PÁ-tsi-an-tur\nPLÉ-num de-tri-MÉN-tum."
      },
      {
        "pt": "Porque na presença\nDo Crucificado,\nNenhum dos viventes\nÉ justificado.",
        "la": "Quia in conspectu\nCrucifixi\nnemo viventium\niustificatur.",
        "pr": "KÜI-a in kons-PÉK-tu\nkru-tchi-FIK-si\nNÉ-mo vi-VÉN-tsi-um\nius-ti-fi-KÁ-tur."
      },
      {
        "pt": "Pelo sacrifício\nDa Sagrada Missa,\nNão useis com elas\nDa vossa justiça.",
        "la": "Per sacrificium\nsacrae Missae\nne utaris cum illis\niustitia tua.",
        "pr": "per sa-kri-FI-tchi-um\nSÁ-kre MIS-se\nne U-ta-ris kum IL-lis\nius-TI-tsi-a TU-a."
      },
      {
        "pt": "Com as tristes almas,\nMeu Senhor, usai\nDas misericórdias\nDe Deus, vosso Pai.",
        "la": "Cum animabus tristibus,\nDomine mi, utere\nmisericordiis\nDei Patris tui.",
        "pr": "kum a-ni-MÁ-bus TRIS-ti-bus,\nDÓ-mi-ne mi, U-te-re\nmi-ze-ri-KÓR-di-is\nDÉ-i PÁ-tris TU-i."
      },
      {
        "pt": "Vós sois o Cordeiro\nTodo ensanguentado,\nPara o bem das almas\nTão sacrificado.",
        "la": "Tu es Agnus\ntotus cruentatus,\npro bono animarum\ntam immolatus.",
        "pr": "tu es Á-nhus\nTÓ-tus kru-en-TÁ-tus,\npro BÓ-no a-ni-MÁ-rum\ntam im-mo-LÁ-tus."
      },
      {
        "pt": "Supra o vosso Sangue,\nPrecioso e Santo,\nO dever das almas,\nQue padecem tanto.",
        "la": "Suppleat Sanguis tuus,\npretiosus et sanctus,\ndebitum animarum\nquae tantum patiuntur.",
        "pr": "SUP-ple-at SÁN-güis TU-us,\npre-tsi-Ó-zus et SÁNK-tus,\nDÉ-bi-tum a-ni-MÁ-rum\nküe TÁN-tum pa-tsi-UN-tur."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ro-DJÉ-mus DÉ-um\nLU-tchem e-TÉR-nam\npro I-is küi DÓR-mi-unt\nin KRIS-to IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-ne DÉ-us mi,\nank de-pre-ka-tsi-Ó-nem\npro a-ni-MÁ-bus\nküe sunt in pur-ga-TÓ-ri-o."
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
        "pr": "om-NI-po-tens et mi-ZÉ-ri-kors DÉ-us et DÓ-mi-ne NÓS-ter, su-PRÉ-me do-mi-NÁ-tor vi-VÓ-rum et mor-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "per in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, et per MÁ-nha MÉ-ri-ta SÉM-per VIR-dji-nis ma-RI-e, MÁ-tris É-ius, et per ÓM-ni-a MÉ-ri-ta be-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kon-TCHÉ-de pro-PI-tsi-us VÉ-ni-am pe-NÁ-rum küas MÉ-rent Á-ni-me fi-DÉ-li-um de-funk-TÓ-rum, pro KÜI-bus as PRÉ-tches FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-te et in mi-ze-ri-KÓR-di-a TU-a su-SHÉP-te, e-TÉR-na GLÓ-ri-a FRU-i VÁ-le-ant, per ÓM-ni-a SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "secao": "Prima (Laudes)",
        "secaoLatim": "Ad Primam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-to MI-ki pro-PI-tsi-us,\nsal-VÁ-tor MUN-di,\net a-ni-MÁ-bus SÁNK-tis\nde LÁ-ku pro-FUN-do."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a te\nPRÓMP-tam sa-LU-tem,\npre-ZÉR-tim IL-lis\nküe KU-re NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut per te,\nIÉ-zu, SUM-mum BÓ-num,\niam re-küi-ÉS-kant\nin e-TÉR-num. Á-men."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Excelso\nSenhor compassivo,\nDas almas que penam\nEntre o fogo vivo.",
        "la": "Salve, excelse\nDomine misericors\nanimarum quae puniuntur\nin igne vivo.",
        "pr": "SÁL-ve, eks-TCHÉL-se\nDÓ-mi-ne mi-ZÉ-ri-kors\na-ni-MÁ-rum küe pu-ni-UN-tur\nin I-nhe VI-vo."
      },
      {
        "pt": "Segundo Batismo,\nLhes dai, meu Senhor,\nBatismo de fogo\nPurificador.",
        "la": "Secundum baptisma\nda eis, Domine mi,\nbaptisma ignis\npurificantis.",
        "pr": "se-KUN-dum bap-TIS-ma\nda É-is, DÓ-mi-ne mi,\nbap-TIS-ma I-nhis\npu-ri-fi-KÁN-tis."
      },
      {
        "pt": "Como em Babilônia\nOs três inocentes,\nSó de vós se lembram\nNas chamas ardentes.",
        "la": "Sicut in Babylone\ntres innocentes,\ntui solius memores sunt\nin flammis ardentibus.",
        "pr": "SI-kut in ba-bi-LÓ-ne\ntres in-no-TCHÉN-tes,\nTU-i so-LI-us MÉ-mo-res sunt\nin FLÁM-mis ar-DÉN-ti-bus."
      },
      {
        "pt": "Só a vossa clemência\nAs pode remir\nDo fogo que arde\nSem as consumir.",
        "la": "Sola clementia tua\neas potest redimere\nab igne qui ardet\nnec eas consumit.",
        "pr": "SÓ-la kle-MÉN-tsi-a TU-a\nÉ-as PÓ-test re-DI-me-re\nab I-nhe küi ÁR-det\nnek É-as kon-SU-mit."
      },
      {
        "pt": "Fogo que formastes\nCom tais predicados\nPara expiação\nDos nossos pecados.",
        "la": "Ignis quem formasti\ntalibus virtutibus\nad expiationem\npeccatorum nostrorum.",
        "pr": "I-nhis küem for-MÁS-ti\nTÁ-li-bus vir-TU-ti-bus\nad eks-pi-a-tsi-Ó-nem\npek-ka-TÓ-rum nos-TRÓ-rum."
      },
      {
        "pt": "Muito mais ativo\nQue o calor do sol,\nPior que uma frágua,\nQue um vivo crisol.",
        "la": "Multo acrior\nquam calor solis,\npeior quam fornax,\nquam ardens crucibulum.",
        "pr": "MUL-to Á-kri-or\nküam KÁ-lor SÓ-lis,\nPÉ-ior küam FÓR-naks,\nküam ÁR-dens kru-TCHI-bu-lum."
      },
      {
        "pt": "Supra o vosso Sangue,\nQue é tão meritório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\nqui tam meritorius est,\ndebitum animarum\nquae sunt in Purgatorio.",
        "pr": "SUP-ple-at SÁN-güis TU-us,\nküi tam me-ri-TÓ-ri-us est,\nDÉ-bi-tum a-ni-MÁ-rum\nküe sunt in pur-ga-TÓ-ri-o."
      },
      {
        "pt": "Aplacai das chamas\nTambém o calor,\nDaquele tremendo\nFogo expiador.",
        "la": "Mitiga flammarum\netiam ardorem\nillius tremendi\nignis expiantis.",
        "pr": "MI-ti-ga flam-MÁ-rum\nÉ-tsi-am ar-DÓ-rem\nil-LI-us tre-MÉN-di\nI-nhis eks-pi-ÁN-tis."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ro-DJÉ-mus DÉ-um\nLU-tchem e-TÉR-nam\npro I-is küi DÓR-mi-unt\nin KRIS-to IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-ne DÉ-us mi,\nank de-pre-ka-tsi-Ó-nem\npro a-ni-MÁ-bus\nküe sunt in pur-ga-TÓ-ri-o."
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
        "pr": "om-NI-po-tens et mi-ZÉ-ri-kors DÉ-us et DÓ-mi-ne NÓS-ter, su-PRÉ-me do-mi-NÁ-tor vi-VÓ-rum et mor-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "per in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, et per MÁ-nha MÉ-ri-ta SÉM-per VIR-dji-nis ma-RI-e, MÁ-tris É-ius, et per ÓM-ni-a MÉ-ri-ta be-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kon-TCHÉ-de pro-PI-tsi-us VÉ-ni-am pe-NÁ-rum küas MÉ-rent Á-ni-me fi-DÉ-li-um de-funk-TÓ-rum, pro KÜI-bus as PRÉ-tches FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-te et in mi-ze-ri-KÓR-di-a TU-a su-SHÉP-te, e-TÉR-na GLÓ-ri-a FRU-i VÁ-le-ant, per ÓM-ni-a SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "secao": "Terça",
        "secaoLatim": "Ad Tertiam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-to MI-ki pro-PI-tsi-us,\nsal-VÁ-tor MUN-di,\net a-ni-MÁ-bus SÁNK-tis\nde LÁ-ku pro-FUN-do."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a te\nPRÓMP-tam sa-LU-tem,\npre-ZÉR-tim IL-lis\nküe KU-re NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut per te,\nIÉ-zu, SUM-mum BÓ-num,\niam re-küi-ÉS-kant\nin e-TÉR-num. Á-men."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Pai\nDe misericórdia,\nOnde resplandece\nA paz e a concórdia.",
        "la": "Salve, Pater\nmisericordiae,\nin quo resplendet\npax et concordia.",
        "pr": "SÁL-ve, PÁ-ter\nmi-ze-ri-KÓR-di-e,\nin küo res-PLÉN-det\npaks et kon-KÓR-di-a."
      },
      {
        "pt": "Por tal excelência\nQue em vós adoramos,\nSocorrei as almas,\nPor quem suplicamos.",
        "la": "Per tantam excellentiam\nquam in te adoramus,\nsubveni animabus\npro quibus supplicamus.",
        "pr": "per TÁN-tam eks-tchel-LÉN-tsi-am\nküam in te a-do-RÁ-mus,\nSUB-ve-ni a-ni-MÁ-bus\npro KÜI-bus sup-pli-KÁ-mus."
      },
      {
        "pt": "Tão aferrolhadas,\nComo Manassés,\nMover não podem\nSuas mãos nem pés.",
        "la": "Tam vinctae,\nsicut Manasses,\nmovere non possunt\nmanus neque pedes.",
        "pr": "tam VINK-te,\nSI-kut ma-NÁS-ses,\nmo-VÉ-re non PÓS-sunt\nMÁ-nus NÉ-küe PÉ-des."
      },
      {
        "pt": "Privadas de verem\nAo grande Adonai,\nSeu eterno Rei,\nSeu divino Pai.",
        "la": "Privatae visione\nmagni Adonai,\nRegis sui aeterni,\nPatris sui divini.",
        "pr": "pri-VÁ-te vi-zi-Ó-ne\nMÁ-nhi a-do-NÁ-i,\nRÉ-djis SU-i e-TÉR-ni,\nPÁ-tris SU-i di-VI-ni."
      },
      {
        "pt": "Mais penalizadas\nDo que Absalão,\nPor já não gozarem\nDe Deus a visão.",
        "la": "Magis afflictae\nquam Absalom,\nquia nondum fruuntur\nDei visione.",
        "pr": "MÁ-djis af-FLIK-te\nküam ÁB-sa-lom,\nKÜI-a NÓN-dum fru-UN-tur\nDÉ-i vi-zi-Ó-ne."
      },
      {
        "pt": "Como o Santo Jó,\nTão amargamente\nLágrimas derramam\nPara Deus somente.",
        "la": "Sicut sanctus Iob,\ntam amare\nlacrimas fundunt\nad Deum solum.",
        "pr": "SI-kut SÁNK-tus iob,\ntam a-MÁ-re\nLÁ-kri-mas FUN-dunt\nad DÉ-um SÓ-lum."
      },
      {
        "pt": "Qual o Rei Profeta,\nSeus olhos aflitos\nEstão já enfermos\nPor falta de espírito.",
        "la": "Sicut Rex Propheta,\noculi earum afflicti\niam languent\nprae defectu spiritus.",
        "pr": "SI-kut reks pro-FÉ-ta,\nÓ-ku-li e-Á-rum af-FLIK-ti\niam LÁN-güent\npre de-FÉK-tu SPI-ri-tus."
      },
      {
        "pt": "Médico divino,\nSó vossa virtude\nPode dar às almas\nEterna saúde.",
        "la": "Medice divine,\nsola virtus tua\npotest animabus dare\naeternam salutem.",
        "pr": "MÉ-di-tche di-VI-ne,\nSÓ-la VIR-tus TU-a\nPÓ-test a-ni-MÁ-bus DÁ-re\ne-TÉR-nam sa-LU-tem."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ro-DJÉ-mus DÉ-um\nLU-tchem e-TÉR-nam\npro I-is küi DÓR-mi-unt\nin KRIS-to IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-ne DÉ-us mi,\nank de-pre-ka-tsi-Ó-nem\npro a-ni-MÁ-bus\nküe sunt in pur-ga-TÓ-ri-o."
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
        "pr": "om-NI-po-tens et mi-ZÉ-ri-kors DÉ-us et DÓ-mi-ne NÓS-ter, su-PRÉ-me do-mi-NÁ-tor vi-VÓ-rum et mor-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "per in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, et per MÁ-nha MÉ-ri-ta SÉM-per VIR-dji-nis ma-RI-e, MÁ-tris É-ius, et per ÓM-ni-a MÉ-ri-ta be-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kon-TCHÉ-de pro-PI-tsi-us VÉ-ni-am pe-NÁ-rum küas MÉ-rent Á-ni-me fi-DÉ-li-um de-funk-TÓ-rum, pro KÜI-bus as PRÉ-tches FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-te et in mi-ze-ri-KÓR-di-a TU-a su-SHÉP-te, e-TÉR-na GLÓ-ri-a FRU-i VÁ-le-ant, per ÓM-ni-a SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "secao": "Sexta",
        "secaoLatim": "Ad Sextam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-to MI-ki pro-PI-tsi-us,\nsal-VÁ-tor MUN-di,\net a-ni-MÁ-bus SÁNK-tis\nde LÁ-ku pro-FUN-do."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a te\nPRÓMP-tam sa-LU-tem,\npre-ZÉR-tim IL-lis\nküe KU-re NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut per te,\nIÉ-zu, SUM-mum BÓ-num,\niam re-küi-ÉS-kant\nin e-TÉR-num. Á-men."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, nosso\nDivino Mecenas,\nProtetor das almas\nQue estão entre penas.",
        "la": "Salve, noster\ndivine Maecenas,\nprotector animarum\nquae sunt in poenis.",
        "pr": "SÁL-ve, NÓS-ter\ndi-VI-ne me-TCHÉ-nas,\npro-TÉK-tor a-ni-MÁ-rum\nküe sunt in PÉ-nis."
      },
      {
        "pt": "Vós sois nosso irmão\nPela humanidade,\nNosso advogado\nCom a divindade.",
        "la": "Tu es frater noster\nper humanitatem,\nadvocatus noster\napud divinitatem.",
        "pr": "tu es FRÁ-ter NÓS-ter\nper u-ma-ni-TÁ-tem,\nad-vo-KÁ-tus NÓS-ter\nÁ-pud di-vi-ni-TÁ-tem."
      },
      {
        "pt": "Derramai mil graças\nDessas vossas mãos\nSobre aquelas almas\nDos nossos irmãos.",
        "la": "Effunde mille gratias\nde manibus tuis\nsuper illas animas\nfratrum nostrorum.",
        "pr": "ef-FUN-de MIL-le GRÁ-tsi-as\nde MÁ-ni-bus TU-is\nSU-per IL-las Á-ni-mas\nFRÁ-trum nos-TRÓ-rum."
      },
      {
        "pt": "Obrai, pois, com elas,\nJá com brevidade,\nUm gasto estupendo\nDe vossa bondade.",
        "la": "Fac ergo cum illis,\niam sine mora,\nstupendam largitionem\nbonitatis tuae.",
        "pr": "fak ÉR-go kum IL-lis,\niam SI-ne MÓ-ra,\nstu-PÉN-dam lar-dji-tsi-Ó-nem\nbo-ni-TÁ-tis TU-e."
      },
      {
        "pt": "Apressai as horas,\nChegai os momentos\nDe finalizarem\nSeus grandes tormentos.",
        "la": "Accelera horas,\nappropinqua momenta\nquibus finiantur\nmagna tormenta earum.",
        "pr": "at-TCHÉ-le-ra Ó-ras,\nap-pro-PIN-küa mo-MÉN-ta\nKÜI-bus fi-ni-ÁN-tur\nMÁ-nha tor-MÉN-ta e-Á-rum."
      },
      {
        "pt": "Não vos recordeis\nDos tempos passados,\nQuando cometeram\nSeus grandes pecados.",
        "la": "Ne recorderis\ntemporum praeteritorum,\nquando commiserunt\npeccata sua magna.",
        "pr": "ne re-kor-DÉ-ris\nTÉM-po-rum pre-te-ri-TÓ-rum,\nKÜÁN-do kom-mi-ZÉ-runt\npek-KÁ-ta SU-a MÁ-nha."
      },
      {
        "pt": "Supra o vosso Sangue,\nTão satisfatório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\ntam satisfactorius,\ndebitum animarum\nquae sunt in Purgatorio.",
        "pr": "SUP-ple-at SÁN-güis TU-us,\ntam sa-tis-fak-TÓ-ri-us,\nDÉ-bi-tum a-ni-MÁ-rum\nküe sunt in pur-ga-TÓ-ri-o."
      },
      {
        "pt": "Acabai as vossas\nCorreções fraternas,\nPara que já gozem\nDelícias eternas.",
        "la": "Perfice tuas\ncorrectiones fraternas,\nut iam fruantur\ndeliciis aeternis.",
        "pr": "PÉR-fi-tche TU-as\nkor-rek-tsi-Ó-nes fra-TÉR-nas,\nut iam fru-ÁN-tur\nde-LI-tchi-is e-TÉR-nis."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ro-DJÉ-mus DÉ-um\nLU-tchem e-TÉR-nam\npro I-is küi DÓR-mi-unt\nin KRIS-to IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-ne DÉ-us mi,\nank de-pre-ka-tsi-Ó-nem\npro a-ni-MÁ-bus\nküe sunt in pur-ga-TÓ-ri-o."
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
        "pr": "om-NI-po-tens et mi-ZÉ-ri-kors DÉ-us et DÓ-mi-ne NÓS-ter, su-PRÉ-me do-mi-NÁ-tor vi-VÓ-rum et mor-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "per in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, et per MÁ-nha MÉ-ri-ta SÉM-per VIR-dji-nis ma-RI-e, MÁ-tris É-ius, et per ÓM-ni-a MÉ-ri-ta be-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kon-TCHÉ-de pro-PI-tsi-us VÉ-ni-am pe-NÁ-rum küas MÉ-rent Á-ni-me fi-DÉ-li-um de-funk-TÓ-rum, pro KÜI-bus as PRÉ-tches FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-te et in mi-ze-ri-KÓR-di-a TU-a su-SHÉP-te, e-TÉR-na GLÓ-ri-a FRU-i VÁ-le-ant, per ÓM-ni-a SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "secao": "Noa",
        "secaoLatim": "Ad Nonam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-to MI-ki pro-PI-tsi-us,\nsal-VÁ-tor MUN-di,\net a-ni-MÁ-bus SÁNK-tis\nde LÁ-ku pro-FUN-do."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a te\nPRÓMP-tam sa-LU-tem,\npre-ZÉR-tim IL-lis\nküe KU-re NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut per te,\nIÉ-zu, SUM-mum BÓ-num,\niam re-küi-ÉS-kant\nin e-TÉR-num. Á-men."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Cristo,\nPastor piedoso\nDas almas benditas\nDo lago penoso.",
        "la": "Salve, Christe,\nPastor pie\nanimarum benedictarum\nlacus poenalis.",
        "pr": "SÁL-ve, KRIS-te,\nPÁS-tor PI-e\na-ni-MÁ-rum be-ne-dik-TÁ-rum\nLÁ-kus pe-NÁ-lis."
      },
      {
        "pt": "Libertai as almas,\nPastor sempiterno,\nDaquele lugar\nJunto do inferno.",
        "la": "Libera animas,\nPastor sempiterne,\nab illo loco\niuxta infernum.",
        "pr": "LI-be-ra Á-ni-mas,\nPÁS-tor sem-pi-TÉR-ne,\nab IL-lo LÓ-ko\nIUKS-ta in-FÉR-num."
      },
      {
        "pt": "Qualquer dessas almas,\nQue pena terá!\nPorque no inferno\nQuem vos louvará?",
        "la": "Quaelibet harum animarum\nquam poenam habebit!\nNam in inferno\nquis te laudabit?",
        "pr": "küe-LI-bet Á-rum a-ni-MÁ-rum\nküam PÉ-nam a-BÉ-bit!\nnam in in-FÉR-no\nküis te lau-DÁ-bit?"
      },
      {
        "pt": "Nestas tristes almas,\nSenhor, acabai\nOs justos castigos\nDe Deus, vosso Pai.",
        "la": "In his animabus tristibus,\nDomine, fini\niusta supplicia\nDei Patris tui.",
        "pr": "in is a-ni-MÁ-bus TRIS-ti-bus,\nDÓ-mi-ne, FI-ni\nIUS-ta sup-PLI-tchi-a\nDÉ-i PÁ-tris TU-i."
      },
      {
        "pt": "Supra vosso Sangue,\nTão satisfatório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\ntam satisfactorius,\ndebitum animarum\nquae sunt in Purgatorio.",
        "pr": "SUP-ple-at SÁN-güis TU-us,\ntam sa-tis-fak-TÓ-ri-us,\nDÉ-bi-tum a-ni-MÁ-rum\nküe sunt in pur-ga-TÓ-ri-o."
      },
      {
        "pt": "Quebrai, meu Jesus,\nPoderoso e forte,\nAquelas prisões\nDos laços da morte.",
        "la": "Frange, Iesu mi,\npotens et fortis,\nillos carceres\nvinculorum mortis.",
        "pr": "FRÁN-dje, IÉ-zu mi,\nPÓ-tens et FÓR-tis,\nIL-los KÁR-tche-res\nvin-ku-LÓ-rum MÓR-tis."
      },
      {
        "pt": "Seja o vosso braço\nO libertador\nDas almas que penam\nEm tanto rigor.",
        "la": "Sit brachium tuum\nliberator\nanimarum quae puniuntur\nin tanto rigore.",
        "pr": "sit BRÁ-ki-um TU-um\nli-be-RÁ-tor\na-ni-MÁ-rum küe pu-ni-UN-tur\nin TÁN-to ri-GÓ-re."
      },
      {
        "pt": "Por vós finalize,\nJesus soberano,\nNestas tristes almas\nA pena do dano.",
        "la": "Per te finiatur,\nIesu summe,\nin his animabus tristibus\npoena damni.",
        "pr": "per te fi-ni-Á-tur,\nIÉ-zu SUM-me,\nin is a-ni-MÁ-bus TRIS-ti-bus\nPÉ-na DÁM-ni."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ro-DJÉ-mus DÉ-um\nLU-tchem e-TÉR-nam\npro I-is küi DÓR-mi-unt\nin KRIS-to IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-ne DÉ-us mi,\nank de-pre-ka-tsi-Ó-nem\npro a-ni-MÁ-bus\nküe sunt in pur-ga-TÓ-ri-o."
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
        "pr": "om-NI-po-tens et mi-ZÉ-ri-kors DÉ-us et DÓ-mi-ne NÓS-ter, su-PRÉ-me do-mi-NÁ-tor vi-VÓ-rum et mor-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "per in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, et per MÁ-nha MÉ-ri-ta SÉM-per VIR-dji-nis ma-RI-e, MÁ-tris É-ius, et per ÓM-ni-a MÉ-ri-ta be-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kon-TCHÉ-de pro-PI-tsi-us VÉ-ni-am pe-NÁ-rum küas MÉ-rent Á-ni-me fi-DÉ-li-um de-funk-TÓ-rum, pro KÜI-bus as PRÉ-tches FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-te et in mi-ze-ri-KÓR-di-a TU-a su-SHÉP-te, e-TÉR-na GLÓ-ri-a FRU-i VÁ-le-ant, per ÓM-ni-a SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "secao": "Vésperas",
        "secaoLatim": "Ad Vesperas"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-to MI-ki pro-PI-tsi-us,\nsal-VÁ-tor MUN-di,\net a-ni-MÁ-bus SÁNK-tis\nde LÁ-ku pro-FUN-do."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a te\nPRÓMP-tam sa-LU-tem,\npre-ZÉR-tim IL-lis\nküe KU-re NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut per te,\nIÉ-zu, SUM-mum BÓ-num,\niam re-küi-ÉS-kant\nin e-TÉR-num. Á-men."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Filho\nDo Onipotente,\nCom as tristes almas,\nSempre tão clemente.",
        "la": "Salve, Fili\nOmnipotentis,\ncum animabus tristibus\nsemper tam clemens.",
        "pr": "SÁL-ve, FI-li\nom-ni-po-TÉN-tis,\nkum a-ni-MÁ-bus TRIS-ti-bus\nSÉM-per tam KLÉ-mens."
      },
      {
        "pt": "Tende compaixão\nDessas tristes almas,\nQue estão padecendo\nRigorosas chamas.",
        "la": "Miserere\nharum animarum tristium,\nquae patiuntur\nflammas rigorosas.",
        "pr": "mi-ze-RÉ-re\nÁ-rum a-ni-MÁ-rum TRIS-ti-um,\nküe pa-tsi-UN-tur\nFLÁM-mas ri-go-RÓ-zas."
      },
      {
        "pt": "Bem como as escuras\nDo rico avarento,\nPadecem as almas\nOutro igual tormento.",
        "la": "Sicut in tenebris\ndives avarus,\npatiuntur animae\nsimile tormentum.",
        "pr": "SI-kut in TÉ-ne-bris\nDI-ves a-VÁ-rus,\npa-tsi-UN-tur Á-ni-me\nSI-mi-le tor-MÉN-tum."
      },
      {
        "pt": "Assim como cervos\nDos vales e montes,\nQuando sequiosos\nProcuram as fontes.",
        "la": "Sicut cervi\nvallium et montium,\ncum sitiunt,\nfontes requirunt;",
        "pr": "SI-kut TCHÉR-vi\nVÁL-li-um et MÓN-tsi-um,\nkum SI-tsi-unt,\nFÓN-tes re-KÜI-runt;"
      },
      {
        "pt": "Assim mesmo as almas\nQuerem excessivas\nSó a vós, meu Deus,\nFontes d’águas vivas.",
        "la": "ita et animae\nvehementer desiderant\nte solum, Deus meus,\nfontem aquae vivae.",
        "pr": "I-ta et Á-ni-me\nve-e-MÉN-ter de-ZI-de-rant\nte SÓ-lum, DÉ-us MÉ-us,\nFÓN-tem Á-küe VI-ve."
      },
      {
        "pt": "Mandai-lhes propício\nAs águas da graça,\nPara melhorarem\nDaquela desgraça.",
        "la": "Mitte eis propitius\naquas gratiae,\nut releventur\nab illa miseria.",
        "pr": "MIT-te É-is pro-PI-tsi-us\nÁ-küas GRÁ-tsi-e,\nut re-le-VÉN-tur\nab IL-la mi-ZÉ-ri-a."
      },
      {
        "pt": "O perdão das almas,\nSenhor, alcançai\nDas misericórdias\nDe Deus, vosso Pai.",
        "la": "Veniam animarum,\nDomine, impetra\na misericordiis\nDei Patris tui.",
        "pr": "VÉ-ni-am a-ni-MÁ-rum,\nDÓ-mi-ne, IM-pe-tra\na mi-ze-ri-KÓR-di-is\nDÉ-i PÁ-tris TU-i."
      },
      {
        "pt": "Vosso Sangue seja\nPropiciatório,\nDe Deus para as almas\nLá no Purgatório.",
        "la": "Sanguis tuus sit\npropitiatorium\napud Deum pro animabus\nquae sunt in Purgatorio.",
        "pr": "SÁN-güis TU-us sit\npro-pi-tsi-a-TÓ-ri-um\nÁ-pud DÉ-um pro a-ni-MÁ-bus\nküe sunt in pur-ga-TÓ-ri-o."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ro-DJÉ-mus DÉ-um\nLU-tchem e-TÉR-nam\npro I-is küi DÓR-mi-unt\nin KRIS-to IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-ne DÉ-us mi,\nank de-pre-ka-tsi-Ó-nem\npro a-ni-MÁ-bus\nküe sunt in pur-ga-TÓ-ri-o."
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
        "pr": "om-NI-po-tens et mi-ZÉ-ri-kors DÉ-us et DÓ-mi-ne NÓS-ter, su-PRÉ-me do-mi-NÁ-tor vi-VÓ-rum et mor-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "per in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, et per MÁ-nha MÉ-ri-ta SÉM-per VIR-dji-nis ma-RI-e, MÁ-tris É-ius, et per ÓM-ni-a MÉ-ri-ta be-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kon-TCHÉ-de pro-PI-tsi-us VÉ-ni-am pe-NÁ-rum küas MÉ-rent Á-ni-me fi-DÉ-li-um de-funk-TÓ-rum, pro KÜI-bus as PRÉ-tches FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-te et in mi-ze-ri-KÓR-di-a TU-a su-SHÉP-te, e-TÉR-na GLÓ-ri-a FRU-i VÁ-le-ant, per ÓM-ni-a SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "secao": "Completas",
        "secaoLatim": "Ad Completorium"
      },
      {
        "pt": "Converta-nos Deus,\nA nós todos juntos,\nPara sufragarmos\nOs fiéis defuntos.",
        "la": "Convertat nos Deus,\nomnes simul,\nut suffragemur\nfidelibus defunctis.",
        "pr": "kon-VÉR-tat nos DÉ-us,\nÓM-nes SI-mul,\nut suf-fra-DJÉ-mur\nfi-DÉ-li-bus de-FUNK-tis."
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-to MI-ki pro-PI-tsi-us,\nsal-VÁ-tor MUN-di,\net a-ni-MÁ-bus SÁNK-tis\nde LÁ-ku pro-FUN-do."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a te\nPRÓMP-tam sa-LU-tem,\npre-ZÉR-tim IL-lis\nküe KU-re NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut per te,\nIÉ-zu, SUM-mum BÓ-num,\niam re-küi-ÉS-kant\nin e-TÉR-num. Á-men."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Esposo\nDas almas fiéis\nQue estão padecendo\nTormentos cruéis.",
        "la": "Salve, Sponse\nanimarum fidelium\nquae patiuntur\ntormenta crudelia.",
        "pr": "SÁL-ve, SPÓN-se\na-ni-MÁ-rum fi-DÉ-li-um\nküe pa-tsi-UN-tur\ntor-MÉN-ta kru-DÉ-li-a."
      },
      {
        "pt": "Olhai compassivo\nPara as fadigas\nDessas que não são\nVossas inimigas.",
        "la": "Respice misericors\nlabores\nharum quae non sunt\ninimicae tuae.",
        "pr": "RÉS-pi-tche mi-ZÉ-ri-kors\nla-BÓ-res\nÁ-rum küe non sunt\ni-ni-MI-tche TU-e."
      },
      {
        "pt": "Mesmo assim vos amam\nEm tal padecer,\nSem aqueles toques\nDe doce prazer.",
        "la": "Etiam sic te amant\nin tali passione,\nsine illis tactibus\ndulcis delectationis.",
        "pr": "É-tsi-am sik te Á-mant\nin TÁ-li pas-si-Ó-ne,\nSI-ne IL-lis tak-TI-bus\nDUL-tchis de-lek-ta-tsi-Ó-nis."
      },
      {
        "pt": "Como as virgens loucas\nForam imprudentes,\nPerdoai as suas\nAções negligentes.",
        "la": "Sicut virgines fatuae\nimprudentes fuerunt,\nignosce earum\nactionibus negligentibus.",
        "pr": "SI-kut VIR-dji-nes FÁ-tu-e\nim-pru-DÉN-tes fu-É-runt,\ni-NHÓ-she e-Á-rum\nak-tsi-Ó-ni-bus ne-gli-DJÉN-ti-bus."
      },
      {
        "pt": "Celebrai depressa\nAs núpcias eternas\nCom aquelas almas\nHumildes e ternas.",
        "la": "Celebra cito\nnuptias aeternas\ncum illis animabus\nhumilibus et teneris.",
        "pr": "TCHÉ-le-bra TCHI-to\nNUP-tsi-as e-TÉR-nas\nkum IL-lis a-ni-MÁ-bus\nu-MI-li-bus et TÉ-ne-ris."
      },
      {
        "pt": "Conduzi-as logo\nÀ feliz herança\nDa vossa suprema\nBem-aventurança.",
        "la": "Duc eas mox\nad felicem hereditatem\ntuae supremae\nbeatitudinis.",
        "pr": "duk É-as moks\nad fe-LI-tchem e-re-di-TÁ-tem\nTU-e su-PRÉ-me\nbe-a-ti-TU-di-nis."
      },
      {
        "pt": "Transportai-as já,\nSem mais dilação,\nPara os tabernáculos\nDa santa Sião.",
        "la": "Transfer eas iam,\nsine ulla dilatione,\nin tabernacula\nsanctae Sion.",
        "pr": "TRÁNS-fer É-as iam,\nSI-ne UL-la di-la-tsi-Ó-ne,\nin ta-ber-NÁ-ku-la\nSÁNK-te SI-on."
      },
      {
        "pt": "Por vós gozem elas\nSem maior detença\nOs doces efeitos\nDa vossa presença.",
        "la": "Per te fruantur\nsine longiore mora\ndulcibus effectibus\npraesentiae tuae.",
        "pr": "per te fru-ÁN-tur\nSI-ne lon-dji-Ó-re MÓ-ra\nDUL-tchi-bus ef-FÉK-ti-bus\npre-ZÉN-tsi-e TU-e."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "ro-DJÉ-mus DÉ-um\nLU-tchem e-TÉR-nam\npro I-is küi DÓR-mi-unt\nin KRIS-to IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-ne DÉ-us mi,\nank de-pre-ka-tsi-Ó-nem\npro a-ni-MÁ-bus\nküe sunt in pur-ga-TÓ-ri-o."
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
        "pr": "om-NI-po-tens et mi-ZÉ-ri-kors DÉ-us et DÓ-mi-ne NÓS-ter, su-PRÉ-me do-mi-NÁ-tor vi-VÓ-rum et mor-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "per in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, et per MÁ-nha MÉ-ri-ta SÉM-per VIR-dji-nis ma-RI-e, MÁ-tris É-ius, et per ÓM-ni-a MÉ-ri-ta be-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kon-TCHÉ-de pro-PI-tsi-us VÉ-ni-am pe-NÁ-rum küas MÉ-rent Á-ni-me fi-DÉ-li-um de-funk-TÓ-rum, pro KÜI-bus as PRÉ-tches FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-te et in mi-ze-ri-KÓR-di-a TU-a su-SHÉP-te, e-TÉR-na GLÓ-ri-a FRU-i VÁ-le-ant, per ÓM-ni-a SÉ-ku-la se-ku-LÓ-rum. Á-men."
      },
      {
        "secao": "Oferecimento",
        "secaoLatim": "Commendatio"
      },
      {
        "pt": "Nós vos oferecemos,\nÓ bom Deus propício,\nPelas tristes almas,\nEste breve ofício.",
        "la": "Offerimus tibi,\no bone Deus propitie,\npro animabus tristibus\nhoc breve officium.",
        "pr": "of-FÉ-ri-mus TI-bi,\no BÓ-ne DÉ-us pro-PI-tsi-e,\npro a-ni-MÁ-bus TRIS-ti-bus\nok BRÉ-ve of-FI-tchi-um."
      },
      {
        "pt": "Vós que sabeis tudo\nQuanto nós pensamos,\nBem sabeis que almas\nHoje sufragamos.",
        "la": "Tu qui scis omnia\nquae cogitamus,\nbene scis pro quibus animabus\nhodie suffragamur.",
        "pr": "tu küi shis ÓM-ni-a\nküe ko-dji-TÁ-mus,\nBÉ-ne shis pro KÜI-bus a-ni-MÁ-bus\nÓ-di-e suf-fra-GÁ-mur."
      },
      {
        "pt": "Participem todas\nPor vossa bondade,\nConforme a justiça\nE a caridade.",
        "la": "Participes sint omnes\nper bonitatem tuam,\nsecundum iustitiam\net caritatem.",
        "pr": "par-TI-tchi-pes sint ÓM-nes\nper bo-ni-TÁ-tem TU-am,\nse-KUN-dum ius-TI-tsi-am\net ka-ri-TÁ-tem."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nEm paz já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\nin pace iam requiescant\nin aeternum. Amen.",
        "pr": "ut per te,\nIÉ-zu, SUM-mum BÓ-num,\nin PÁ-tche iam re-küi-ÉS-kant\nin e-TÉR-num. Á-men."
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
        "pr": "RÉ-küi-em e-TÉR-nam DÓ-na É-is, DÓ-mi-ne,\net luks per-PÉ-tu-a LU-tche-at É-is.",
        "vr": "V"
      },
      {
        "pt": "Descansem em paz. Amém.",
        "la": "Requiescant in pace. Amen.",
        "pr": "re-küi-ÉS-kant in PÁ-tche. Á-men.",
        "vr": "R"
      },
      {
        "rotulo": "Oração de Santa Gertrudes"
      },
      {
        "pt": "Eterno Pai, eu vos ofereço o preciosíssimo Sangue de vosso divino Filho Jesus, em união com todas as Santas Missas celebradas hoje em todo o mundo,",
        "la": "Pater aeterne, offero tibi pretiosissimum Sanguinem divini Filii tui Iesu, in unione cum omnibus sanctis Missis hodie in toto mundo celebratis,",
        "pr": "PÁ-ter e-TÉR-ne, ÓF-fe-ro TI-bi pre-tsi-o-ZIS-si-mum SÁN-güi-nem di-VI-ni FI-li-i TU-i IÉ-zu, in u-ni-Ó-ne kum ÓM-ni-bus SÁNK-tis MIS-sis Ó-di-e in TÓ-to MUN-do tche-le-BRÁ-tis,"
      },
      {
        "pt": "pelas almas do Purgatório, pelos pecadores em toda parte, pelos pecadores da Igreja universal, pelos de minha casa e pelos meus vizinhos. Amém.",
        "la": "pro animabus in Purgatorio, pro peccatoribus ubique, pro peccatoribus in universali Ecclesia, pro iis qui sunt in domo mea et pro vicinis meis. Amen.",
        "pr": "pro a-ni-MÁ-bus in pur-ga-TÓ-ri-o, pro pek-ka-TÓ-ri-bus u-BI-küe, pro pek-ka-TÓ-ri-bus in u-ni-ver-SÁ-li ek-KLÉ-zi-a, pro I-is küi sunt in DÓ-mo MÉ-a et pro vi-TCHI-nis MÉ-is. Á-men."
      },
      {
        "rotulo": "Intenção final"
      },
      {
        "pt": "Senhor Deus, recebei estas orações em favor de todos os fiéis defuntos. Lembrai-vos daqueles que partiram desta vida e concedei-lhes, por vossa misericórdia, o perdão, a purificação e a entrada na alegria eterna.",
        "la": "Domine Deus, suscipe has preces pro omnibus fidelibus defunctis. Recordare eorum qui ex hac vita migraverunt, et concede eis, pro tua misericordia, veniam, purificationem et ingressum in gaudium aeternum.",
        "pr": "DÓ-mi-ne DÉ-us, SU-shi-pe as PRÉ-tches pro ÓM-ni-bus fi-DÉ-li-bus de-FUNK-tis. re-kor-DÁ-re e-Ó-rum küi eks ak VI-ta mi-gra-VÉ-runt, et kon-TCHÉ-de É-is, pro TU-a mi-ze-ri-KÓR-di-a, VÉ-ni-am, pu-ri-fi-ka-tsi-Ó-nem et in-GRÉS-sum in GÁU-di-um e-TÉR-num."
      },
      {
        "pt": "Pela intercessão da Santíssima Virgem Maria, de São José e de todos os santos, acolhei em vosso Reino aqueles que adormeceram na esperança da ressurreição.",
        "la": "Intercedente beatissima Virgine Maria, sancto Ioseph et omnibus Sanctis, suscipe in regnum tuum eos qui in spe resurrectionis obdormierunt.",
        "pr": "in-ter-tche-DÉN-te be-a-TIS-si-ma VIR-dji-ne ma-RI-a, SÁNK-to IÓ-zef et ÓM-ni-bus SÁNK-tis, SU-shi-pe in RÉ-nhum TU-um É-os küi in spe re-zur-rek-tsi-Ó-nis ob-dor-mi-É-runt."
      },
      {
        "pt": "Que as almas dos fiéis defuntos, pela misericórdia de Deus, descansem em paz. Amém.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace. Amen.",
        "pr": "fi-DÉ-li-um Á-ni-me per mi-ze-ri-KÓR-di-am DÉ-i re-küi-ÉS-kant in PÁ-tche. Á-men."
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
        "pr": "be-ne-DI-tchi-te.",
        "vr": "V"
      },
      {
        "pt": "Abençoai.",
        "la": "Benedicite.",
        "pr": "be-ne-DI-tchi-te.",
        "vr": "R"
      },
      {
        "pt": "Os olhos de todos esperam em Vós, Senhor.",
        "la": "Oculi omnium in te sperant, Domine.",
        "pr": "Ó-ku-li ÓM-ni-um in te SPÉ-rant, DÓ-mi-ne.",
        "vr": "V"
      },
      {
        "pt": "E Vós lhes dais o alimento no tempo oportuno.",
        "la": "Et tu das illis escam in tempore opportuno.",
        "pr": "et tu das IL-lis ÉS-kam in TÉM-po-re op-por-TU-no.",
        "vr": "R"
      },
      {
        "pt": "Abri a Vossa mão.",
        "la": "Aperis tu manum tuam.",
        "pr": "Á-pe-ris tu MÁ-num TU-am.",
        "vr": "V"
      },
      {
        "pt": "E saciai todos os seres vivos com a Vossa bênção.",
        "la": "Et imples omne animal benedictione.",
        "pr": "et IM-ples ÓM-ne Á-ni-mal be-ne-dik-tsi-Ó-ne.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "o-RÉ-mus."
      },
      {
        "pt": "Abençoai, Senhor, a nós e a estes dons que vamos receber de Vossa generosidade. Por Cristo, nosso Senhor.",
        "la": "Benedic, Domine, nos et haec tua dona, quae de tua largitate sumus sumpturi. Per Christum Dominum nostrum.",
        "pr": "BÉ-ne-dik, DÓ-mi-ne, nos et ek TU-a DÓ-na, küe de TU-a lar-dji-TÁ-te SU-mus sump-TU-ri. per KRIS-tum DÓ-mi-num NÓS-trum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men.",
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
        "pr": "Á-dji-mus TI-bi GRÁ-tsi-as, om-NI-po-tens DÉ-us, pro u-ni-VÉR-sis be-ne-FI-tchi-is TU-is.",
        "vr": "V"
      },
      {
        "pt": "Vós que viveis e reinais pelos séculos dos séculos. Amém.",
        "la": "Qui vivis et regnas in saecula saeculorum. Amen.",
        "pr": "küi VI-vis et RÉ-nhas in SÉ-ku-la se-ku-LÓ-rum. Á-men.",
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
        "pr": "ÁN-dje-le DÉ-i, küi KUS-tos es MÉ-i,"
      },
      {
        "pt": "se a ti me confiou a piedade divina,",
        "la": "me tibi commissum pietate superna",
        "pr": "me TI-bi kom-MIS-sum pi-e-TÁ-te su-PÉR-na"
      },
      {
        "pt": "sempre me rege, me guarda, me governa e ilumina. Amém.",
        "la": "illumina, custodi, rege et guberna. Amen.",
        "pr": "il-LU-mi-na, kus-TÓ-di, RÉ-dje et gu-BÉR-na. Á-men."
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
        "pr": "MÁ-ter MÉ-a, re-DJI-na et DÓ-mi-na, DÓ-mi-na NÓS-tra gra-tsi-Á-rum;"
      },
      {
        "pt": "todos os santos anjos, especialmente o meu santo Anjo da Guarda;",
        "la": "omnes sancti Angeli, praesertim sancte Angele Custos meus;",
        "pr": "ÓM-nes SÁNK-ti ÁN-dje-li, pre-ZÉR-tim SÁNK-te ÁN-dje-le KUS-tos MÉ-us;"
      },
      {
        "pt": "todos os santos e santas de Deus, especialmente São Francisco de Assis, Santa Clara de Assis, São Padre Pio, São João da Cruz, Santa Teresa de Ávila, Santa Teresinha do Menino Jesus,",
        "la": "omnes Sancti et Sanctae Dei, praesertim sancte Francisce Assisiensis, sancta Clara Assisiensis, sancte Pie a Pietrelcina, sancte Ioannes a Cruce, sancta Teresia Abulensis, sancta Teresia a Iesu Infante,",
        "pr": "ÓM-nes SÁNK-ti et SÁNK-te DÉ-i, pre-ZÉR-tim SÁNK-te fran-TCHI-she as-si-zi-ÉN-sis, SÁNK-ta KLÁ-ra as-si-zi-ÉN-sis, SÁNK-te PI-e a pi-e-trel-TCHI-na, SÁNK-te io-ÁN-nes a KRU-tche, SÁNK-ta te-RÉ-zi-a a-bu-LÉN-sis, SÁNK-ta te-RÉ-zi-a a IÉ-zu in-FÁN-te,"
      },
      {
        "pt": "São João Maria Vianney, Santo Antônio de Pádua, São John Henry Newman, São Carlo Acutis, Santa Filomena e Santa Gemma Galgani;",
        "la": "sancte Ioannes Maria Vianney, sancte Antoni Patavine, sancte Ioannes Henrice Neuman, sancte Carole Acutis, sancta Philumena et sancta Gemma Galgani;",
        "pr": "SÁNK-te io-ÁN-nes ma-RI-a vi-ÁN-ne-i, SÁNK-te an-TÓ-ni pa-ta-VI-ne, SÁNK-te io-ÁN-nes en-RI-tche NÉ-u-man, SÁNK-te KÁ-ro-le a-KU-tis, SÁNK-ta fi-lu-MÉ-na et SÁNK-ta DJÉM-ma gal-GÁ-ni;"
      },
      {
        "pt": "todos os santos mártires, bem como os santos anônimos e desconhecidos, que contemplam a face de Deus;",
        "la": "omnes sancti Martyres, necnon sancti ignoti et incogniti, qui faciem Dei contemplantur;",
        "pr": "ÓM-nes SÁNK-ti MÁR-ti-res, NÉK-non SÁNK-ti i-NHÓ-ti et in-KÓ-nhi-ti, küi FÁ-tchi-em DÉ-i kon-tem-PLÁN-tur;"
      },
      {
        "pt": "São José e todas as santas almas do Purgatório:",
        "la": "sancte Ioseph et omnes sanctae animae in Purgatorio:",
        "pr": "SÁNK-te IÓ-zef et ÓM-nes SÁNK-te Á-ni-me in pur-ga-TÓ-ri-o:"
      },
      {
        "pt": "Rogai por mim!",
        "la": "Orate pro me!",
        "pr": "o-RÁ-te pro me!",
        "destaque": true
      },
      {
        "pt": "Pelas mãos santíssimas da Virgem Maria, apresentai minhas súplicas à Santíssima Trindade: Deus Pai, Deus Filho e Deus Espírito Santo.",
        "la": "Per sanctissimas manus Virginis Mariae, preces meas offerte sanctissimae Trinitati: Deo Patri, Deo Filio et Deo Spiritui Sancto.",
        "pr": "per sank-TIS-si-mas MÁ-nus VIR-dji-nis ma-RI-e, PRÉ-tches MÉ-as of-FÉR-te sank-TIS-si-me tri-ni-TÁ-ti: DÉ-o PÁ-tri, DÉ-o FI-li-o et DÉ-o spi-RI-tu-i SÁNK-to."
      },
      {
        "pt": "Que, apesar de minha miséria, fraqueza e indignidade, pela infinita misericórdia divina, eu alcance a graça de me tornar santo.",
        "la": "Ut, non obstante miseria, infirmitate et indignitate mea, per infinitam misericordiam divinam, gratiam consequar ut sanctus fiam.",
        "pr": "ut, non obs-TÁN-te mi-ZÉ-ri-a, in-fir-mi-TÁ-te et in-di-nhi-TÁ-te MÉ-a, per in-fi-NI-tam mi-ze-ri-KÓR-di-am di-VI-nam, GRÁ-tsi-am KÓN-se-küar ut SÁNK-tus FI-am."
      },
      {
        "pt": "Senhor, fazei-me santo, ainda que me custe a vida.",
        "la": "Domine, fac me sanctum, etiam si mihi vita constet.",
        "pr": "DÓ-mi-ne, fak me SÁNK-tum, É-tsi-am si MI-ki VI-ta KÓNS-tet.",
        "destaque": true
      },
      {
        "pt": "Que eu não anteponha coisa alguma à vossa vontade, não me aparte jamais de vossa graça e, perseverando até o fim, alcance a santidade para a qual me chamastes.",
        "la": "Ut nihil voluntati tuae anteponam, numquam a gratia tua recedam, et, usque in finem perseverans, sanctitatem consequar ad quam me vocasti.",
        "pr": "ut NI-kil vo-lun-TÁ-ti TU-e an-te-PÓ-nam, NUM-küam a GRÁ-tsi-a TU-a re-TCHÉ-dam, et, US-küe in FI-nem per-se-VÉ-rans, sank-ti-TÁ-tem KÓN-se-küar ad küam me vo-KÁS-ti."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-men."
      }
    ]
  }
];
