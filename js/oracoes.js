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
        pr: "pêr SI-nhum KRU-tchis"
      },
      {
        pt: "livrai-nos, Deus, Nosso Senhor, dos nossos inimigos.",
        la: "de inimicis nostris libera nos, Deus noster.",
        pr: "dê‿i-ni-MI-tchis NÓS-tris LI-bê-ra nôs, DÉ-us NÓS-têr."
      },
      {
        pt: "Em nome do Pai e do Filho e do Espírito Santo.",
        la: "In nomine Patris, et Filii, et Spiritus Sancti.",
        pr: "in NÓ-mi-nê PÁ-tris, êt FI-li-i, êt SPI-ri-tus SÁNK-ti."
      },
      {
        pt: "Amém.",
        la: "Amen.",
        pr: "Á-mên."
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
        "pr": "PÁ-têr NÓS-têr, küi‿ÉS in TCHÉ-lis,"
      },
      {
        "pt": "santificado seja o vosso nome;",
        "la": "sanctificetur nomen tuum.",
        "pr": "sank-ti-fi-TCHÉ-tur NÔ-mên TU-um."
      },
      {
        "pt": "venha a nós o vosso reino;",
        "la": "Adveniat regnum tuum.",
        "pr": "ad-VÊ-ni-at RÊ-nhum TU-um."
      },
      {
        "pt": "seja feita a vossa vontade,",
        "la": "Fiat voluntas tua,",
        "pr": "FI-at vô-LUN-tas TU-a,"
      },
      {
        "pt": "assim na terra como no céu.",
        "la": "sicut in caelo et in terra.",
        "pr": "SI-kut‿in TCHÉ-lô‿ét‿in TÉR-ra."
      },
      {
        "pt": "O pão nosso de cada dia nos dai hoje;",
        "la": "Panem nostrum quotidianum da nobis hodie;",
        "pr": "PÁ-nêm NÓS-trum küô-ti-di-Á-num DÁ NÓ-bis Ó-di-ê;"
      },
      {
        "pt": "perdoai-nos as nossas ofensas,",
        "la": "et dimitte nobis debita nostra,",
        "pr": "ét di-MIT-tê NÓ-bis DÉ-bi-ta NÓS-tra,"
      },
      {
        "pt": "assim como nós perdoamos a quem nos tem ofendido;",
        "la": "sicut et nos dimittimus debitoribus nostris;",
        "pr": "SI-kut‿ét nôs di-MIT-ti-mus dê-bi-TÓ-ri-bus NÓS-tris;"
      },
      {
        "pt": "e não nos deixeis cair em tentação,",
        "la": "et ne nos inducas in tentationem,",
        "pr": "ét nê nôs in-DU-kas‿in tên-ta-tsi-Ó-nêm,"
      },
      {
        "pt": "mas livrai-nos do mal.",
        "la": "sed libera nos a malo.",
        "pr": "sêd LI-bê-ra nôs‿a MÁ-lô."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên."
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
        pr: "Á-vê ma-RI-a, GRÁ-tsi-a PLÊ-na,"
      },
      {
        pt: "o Senhor é convosco;",
        la: "Dominus tecum.",
        pr: "DÓ-mi-nus TÉ-kum."
      },
      {
        pt: "bendita sois vós entre as mulheres,",
        la: "Benedicta tu in mulieribus,",
        pr: "bê-nê-DIK-ta TU‿in mu-li-É-ri-bus,"
      },
      {
        pt: "e bendito é o fruto do vosso ventre, Jesus.",
        la: "et benedictus fructus ventris tui, Iesus.",
        pr: "ét bê-nê-DIK-tus FRUK-tus VÊN-tris TU-i, IÉ-zus."
      },
      {
        pt: "Santa Maria, Mãe de Deus,",
        la: "Sancta Maria, Mater Dei,",
        pr: "SÁNK-ta ma-RI-a, MÁ-têr DÊ-i,"
      },
      {
        pt: "rogai por nós, pecadores,",
        la: "ora pro nobis peccatoribus,",
        pr: "Ó-ra prô NÓ-bis pêk-ka-TÓ-ri-bus,"
      },
      {
        pt: "agora e na hora da nossa morte.",
        la: "nunc et in hora mortis nostrae.",
        pr: "nunk‿ét‿in Ó-ra MÓR-tis NÓS-trê."
      },
      {
        pt: "Amém.",
        la: "Amen.",
        pr: "Á-mên."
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
        pr: "GLÓ-ri-a PÁ-tri, êt FI-li-ô, êt spi-RI-tu-i SÁNK-tô."
      },
      {
        pt: "Como era no princípio, agora e sempre,",
        la: "Sicut erat in principio, et nunc, et semper,",
        pr: "SI-cut‿É-rat‿in prin-TCHI-pi-ô, êt nunk, êt SÊM-pêr,"
      },
      {
        pt: "pelos séculos dos séculos. Amém.",
        la: "et in saecula saeculorum. Amen.",
        pr: "êt‿in SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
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
        pr: "KRÉ-dô‿in DÉ-um PÁ-trêm ôm-ni-pô-TÊN-têm,"
      },
      {
        pt: "criador do céu e da terra;",
        la: "Creatorem caeli et terrae.",
        pr: "krê-a-TÓ-rêm TCHÉ-li‿êt TÉR-rê."
      },
      {
        pt: "e em Jesus Cristo, seu único Filho, nosso Senhor;",
        la: "Et in Iesum Christum, Filium eius unicum, Dominum nostrum,",
        pr: "êt‿in IÉ-zum KRIS-tum, FI-li-um É-ius U-ni-kum, DÓ-mi-num NÓS-trum,"
      },
      {
        pt: "que foi concebido pelo poder do Espírito Santo;",
        la: "qui conceptus est de Spiritu Sancto,",
        pr: "küi kôn-TCHÉP-tus‿êst dê SPI-ri-tu SÁNK-tô,"
      },
      {
        pt: "nasceu da Virgem Maria;",
        la: "natus ex Maria Virgine,",
        pr: "NÁ-tus‿êks ma-RI-a VIR-dji-nê,"
      },
      {
        pt: "padeceu sob Pôncio Pilatos,",
        la: "passus sub Pontio Pilato,",
        pr: "PÁS-sus sub PÔN-tsi-ô pi-LÁ-tô,"
      },
      {
        pt: "foi crucificado, morto e sepultado;",
        la: "crucifixus, mortuus, et sepultus,",
        pr: "kru-tchi-FIK-sus, MÓR-tu-us, êt sê-PUL-tus,"
      },
      {
        pt: "desceu à mansão dos mortos;",
        la: "descendit ad inferos,",
        pr: "dê-SHÊN-dit ad‿IN-fê-rôs,"
      },
      {
        pt: "ressuscitou ao terceiro dia;",
        la: "tertia die resurrexit a mortuis,",
        pr: "TÉR-tsi-a DI-ê rê-sur-RÉK-sit‿a MÓR-tu-is,"
      },
      {
        pt: "subiu aos céus;",
        la: "ascendit ad caelos,",
        pr: "a-SHÊN-dit ad TCHÉ-lôs,"
      },
      {
        pt: "está sentado à direita de Deus Pai todo-poderoso,",
        la: "sedet ad dexteram Dei Patris omnipotentis,",
        pr: "SÉ-dêt ad DÉKS-tê-ram DÉ-i PÁ-tris ôm-ni-pô-TÊN-tis,"
      },
      {
        pt: "donde há de vir a julgar os vivos e os mortos.",
        la: "inde venturus est iudicare vivos et mortuos.",
        pr: "IN-dê vên-TU-rus‿êst iu-di-KÁ-rê VI-vôs êt MÓR-tu-ôs."
      },
      {
        pt: "Creio no Espírito Santo,",
        la: "Credo in Spiritum Sanctum,",
        pr: "KRÉ-dô‿in SPI-ri-tum SÁNK-tum,"
      },
      {
        pt: "na santa Igreja católica,",
        la: "sanctam Ecclesiam catholicam,",
        pr: "SÁNK-tam ê-KLÉ-zi-am ka-TÓ-li-kam,"
      },
      {
        pt: "na comunhão dos santos,",
        la: "sanctorum communionem,",
        pr: "sank-TÓ-rum kôm-mu-ni-Ó-nêm,"
      },
      {
        pt: "na remissão dos pecados,",
        la: "remissionem peccatorum,",
        pr: "rê-mis-si-Ó-nêm pêk-ka-TÓ-rum,"
      },
      {
        pt: "na ressurreição da carne,",
        la: "carnis resurrectionem,",
        pr: "KÁR-nis rê-sur-rêk-tsi-Ó-nêm,"
      },
      {
        pt: "na vida eterna. Amém.",
        la: "vitam aeternam. Amen.",
        pr: "VI-tam ê-TÉR-nam. Á-mên."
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
        pr: "SÁL-vê, rê-DJI-na, MÁ-têr mi-zê-ri-KÓR-di-ê,"
      },
      {
        pt: "vida, doçura e esperança nossa, salve!",
        la: "vita, dulcedo, et spes nostra, salve.",
        pr: "VI-ta, dul-TCHÉ-dô, êt spês NÓS-tra, SÁL-vê."
      },
      {
        pt: "A vós bradamos, os degredados filhos de Eva.",
        la: "Ad te clamamus, exsules filii Hevae.",
        pr: "ad‿tê kla-MÁ-mus, ÉK-su-lês FI-li-i É-vê."
      },
      {
        pt: "A vós suspiramos, gemendo e chorando neste vale de lágrimas.",
        la: "Ad te suspiramus, gementes et flentes in hac lacrimarum valle.",
        pr: "ad‿tê sus-pi-RÁ-mus, djê-MÊN-tês êt FLÊN-tês in‿ÁK la-kri-MÁ-rum VÁL-lê."
      },
      {
        pt: "Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei.",
        la: "Eia, ergo, advocata nostra, illos tuos misericordes oculos ad nos converte.",
        pr: "É-ia, ÉR-gô, ad-vô-KÁ-ta NÓS-tra, IL-lôs TU-ôs mi-zê-ri-KÓR-dês Ó-ku-lôs ad nôs KÔN-vêr-tê."
      },
      {
        pt: "E depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre.",
        la: "Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende.",
        pr: "êt IÉ-zum, bê-nê-DIK-tum FRUK-tum VÊN-tris TU-i, NÓ-bis pôst‿ÓK êk-SI-li-um ôs-TÊN-dê."
      },
      {
        pt: "Ó clemente, ó piedosa, ó doce sempre Virgem Maria.",
        la: "O clemens, O pia, O dulcis Virgo Maria.",
        pr: "ô KLÉ-mêns, ô PI-a, ô DUL-tchis VIR-djô ma-RI-a."
      },
      {
        pt: "Rogai por nós, santa Mãe de Deus.",
        la: "Ora pro nobis, sancta Dei Genetrix.",
        pr: "Ó-ra prô NÓ-bis, SÁNK-ta DÉ-i djê-NÉ-triks.",
        vr: "V"
      },
      {
        pt: "Para que sejamos dignos das promessas de Cristo.",
        la: "Ut digni efficiamur promissionibus Christi.",
        pr: "ut DI-nhi êf-fi-tchi-Á-mur prô-mis-si-Ó-ni-bus KRIS-ti.",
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
        "pr": "ÁN-gê-lus DÓ-mi-ni nun-tsi-Á-vit ma-RI-ê.",
        "vr": "V"
      },
      {
        "pt": "E ela concebeu do Espírito Santo.",
        "la": "Et concepit de Spiritu Sancto.",
        "pr": "ét kôn-TCHÉ-pit dê SPI-ri-tu SÁNK-tô.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Eis aqui a serva do Senhor.",
        "la": "Ecce ancilla Domini.",
        "pr": "ÉT-tchê‿an-TCHIL-la DÓ-mi-ni.",
        "vr": "V"
      },
      {
        "pt": "Faça-se em mim segundo a vossa palavra.",
        "la": "Fiat mihi secundum verbum tuum.",
        "pr": "FI-at MI-ki sê-KUN-dum VÉR-bum TU-um.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "E o Verbo se fez carne.",
        "la": "Et Verbum caro factum est.",
        "pr": "ét VÉR-bum KÁ-rô FÁK-tum‿êst.",
        "vr": "V"
      },
      {
        "pt": "E habitou entre nós.",
        "la": "Et habitavit in nobis.",
        "pr": "ét‿a-bi-TÁ-vit‿in NÓ-bis.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "pr": "Ó-ra prô NÓ-bis, SÁNK-ta DÊ-i djê-NÉ-triks.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "pr": "ut DI-nhi êf-fi-tchi-Á-mur prô-mis-si-Ó-ni-bus KRIS-ti.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ô-RÉ-mus."
      },
      {
        "pt": "Infundi, Senhor, como vos pedimos, a vossa graça em nossas almas,",
        "la": "Gratiam tuam, quaesumus, Domine, mentibus nostris infunde;",
        "pr": "GRÁ-tsi-am TU-am, KÜÉ-zu-mus, DÓ-mi-nê, MÊN-ti-bus NÓS-tris in-FUN-dê;"
      },
      {
        "pt": "para que nós, que pela anunciação do Anjo conhecemos a encarnação de Jesus Cristo, vosso Filho,",
        "la": "ut qui, Angelo nuntiante, Christi Filii tui incarnationem cognovimus,",
        "pr": "ut küi, ÁN-gê-lô nun-tsi-ÁN-tê, KRIS-ti FI-li-i TU-i in-kar-na-tsi-Ó-nêm kô-NHÓ-vi-mus,"
      },
      {
        "pt": "por sua paixão e morte na cruz sejamos conduzidos à glória da ressurreição.",
        "la": "per passionem eius et crucem ad resurrectionis gloriam perducamur.",
        "pr": "pêr pas-si-Ó-nêm É-ius ét KRU-tchêm ad rê-sur-rêk-tsi-Ó-nis GLÓ-ri-am pêr-du-KÁ-mur."
      },
      {
        "pt": "Pelo mesmo Cristo, Senhor nosso. Amém.",
        "la": "Per eundem Christum Dominum nostrum. Amen.",
        "pr": "pêr ê-UN-dêm KRIS-tum DÓ-mi-num NÓS-trum. Á-mên."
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
        "pr": "Á-vê MÁ-ris STÉL-la,\nDÊ-i MÁ-têr ÁL-ma,"
      },
      {
        "pt": "e sempre Virgem,\nfeliz porta do céu.",
        "la": "atque semper Virgo,\nfelix caeli porta.",
        "pr": "ÁT-küê SÊM-pêr VIR-djô,\nFÉ-liks TCHÉ-li PÓR-ta."
      },
      {
        "pt": "Recebendo aquele Ave\nda boca de Gabriel,",
        "la": "Sumens illud Ave\nGabrielis ore,",
        "pr": "SU-mêns IL-lud Á-vê\nga-bri-É-lis Ó-rê,"
      },
      {
        "pt": "firma-nos na paz,\nmudando o nome de Eva.",
        "la": "funda nos in pace,\nmutans Evae nomen.",
        "pr": "FUN-da nôs‿in PÁ-tchê,\nMU-tans É-vê NÓ-mên."
      },
      {
        "pt": "Rompe as cadeias dos réus,\ndá luz aos cegos,",
        "la": "Solve vincla reis,\nprofer lumen caecis,",
        "pr": "SÓL-vê VIN-kla RÉ-is,\nPRÓ-fêr LU-mên TCHÉ-tchis,"
      },
      {
        "pt": "afasta os nossos males,\npede para nós todo bem.",
        "la": "mala nostra pelle,\nbona cuncta posce.",
        "pr": "MÁ-la NÓS-tra PÉL-lê,\nBÓ-na KUNK-ta PÓ-shê."
      },
      {
        "pt": "Mostra que és mãe:\nreceba por ti as preces",
        "la": "Monstra te esse matrem,\nsumat per te preces,",
        "pr": "MÔNS-tra tê‿ÉS-sê MÁ-trêm,\nSU-mat pêr tê PRÉ-tchês,"
      },
      {
        "pt": "aquele que, por nós nascido,\nquis ser teu Filho.",
        "la": "qui pro nobis natus\ntulit esse tuus.",
        "pr": "küi prô NÓ-bis NÁ-tus\nTU-lit ÉS-sê TU-us."
      },
      {
        "pt": "Virgem singular,\nmansa entre todas,",
        "la": "Virgo singularis,\ninter omnes mitis,",
        "pr": "VIR-djô sin-gu-LÁ-ris,\nIN-têr ÔM-nês MI-tis,"
      },
      {
        "pt": "a nós, livres das culpas,\nfaze-nos mansos e castos.",
        "la": "nos culpis solutos\nmites fac et castos.",
        "pr": "nôs KUL-pis sô-LU-tôs\nMI-tês fak‿ét KÁS-tôs."
      },
      {
        "pt": "Dá-nos vida pura,\nprepara caminho seguro,",
        "la": "Vitam praesta puram,\niter para tutum,",
        "pr": "VI-tam PRÉS-ta PU-ram,\nI-têr PÁ-ra TU-tum,"
      },
      {
        "pt": "para que, vendo Jesus,\nsempre nos alegremos juntos.",
        "la": "ut videntes Iesum\nsemper collaetemur.",
        "pr": "ut vi-DÊN-tês IÉ-zum\nSÊM-pêr kôl-lê-TÉ-mur."
      },
      {
        "pt": "Louvor a Deus Pai,\nglória ao Cristo altíssimo,",
        "la": "Sit laus Deo Patri,\nsummo Christo decus,",
        "pr": "sit LÁUS DÉ-ô PÁ-tri,\nSUM-mô KRIS-tô DÉ-kus,"
      },
      {
        "pt": "e ao Espírito Santo:\naos três, uma só honra. Amém.",
        "la": "Spiritui Sancto,\ntribus honor unus. Amen.",
        "pr": "spi-RI-tu-i SÁNK-tô,\nTRI-bus Ó-nôr U-nus. Á-mên."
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
        "pr": "KI-ri-ê, ê-LÉ-i-sôn."
      },
      {
        "pt": "Cristo, tende piedade de nós.",
        "la": "Christe, eleison.",
        "pr": "KRIS-tê, ê-LÉ-i-sôn."
      },
      {
        "pt": "Senhor, tende piedade de nós.",
        "la": "Kyrie, eleison.",
        "pr": "KI-ri-ê, ê-LÉ-i-sôn."
      },
      {
        "pt": "Cristo, ouvi-nos.",
        "la": "Christe, audi nos.",
        "pr": "KRIS-tê, ÁU-di nôs."
      },
      {
        "pt": "Cristo, atendei-nos.",
        "la": "Christe, exaudi nos.",
        "pr": "KRIS-tê, êk-SÁU-di nôs."
      },
      {
        "pt": "Deus Pai do céu, tende piedade de nós.",
        "la": "Pater de caelis, Deus, miserere nobis.",
        "pr": "PÁ-têr dê TCHÉ-lis, DÉ-us, mi-zê-RÉ-rê NÓ-bis."
      },
      {
        "pt": "Deus Filho, Redentor do mundo, tende piedade de nós.",
        "la": "Fili, Redemptor mundi, Deus, miserere nobis.",
        "pr": "FI-li, rê-DÊMP-tôr MUN-di, DÉ-us, mi-zê-RÉ-rê NÓ-bis."
      },
      {
        "pt": "Deus Espírito Santo, tende piedade de nós.",
        "la": "Spiritus Sancte, Deus, miserere nobis.",
        "pr": "SPI-ri-tus SÁNK-tê, DÉ-us, mi-zê-RÉ-rê NÓ-bis."
      },
      {
        "pt": "Santíssima Trindade, que sois um só Deus, tende piedade de nós.",
        "la": "Sancta Trinitas, unus Deus, miserere nobis.",
        "pr": "SÁNK-ta TRI-ni-tas, U-nus DÉ-us, mi-zê-RÉ-rê NÓ-bis."
      },
      {
        "pt": "Santa Maria, rogai por nós.",
        "la": "Sancta Maria, ora pro nobis.",
        "pr": "SÁNK-ta ma-RI-a, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Santa Mãe de Deus, rogai por nós.",
        "la": "Sancta Dei Genetrix, ora pro nobis.",
        "pr": "SÁNK-ta DÊ-i djê-NÉ-triks, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Santa Virgem das virgens, rogai por nós.",
        "la": "Sancta Virgo virginum, ora pro nobis.",
        "pr": "SÁNK-ta VIR-djô VIR-dji-num, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe de Cristo, rogai por nós.",
        "la": "Mater Christi, ora pro nobis.",
        "pr": "MÁ-têr KRIS-ti, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe da Igreja, rogai por nós.",
        "la": "Mater Ecclesiae, ora pro nobis.",
        "pr": "MÁ-têr ê-KLÉ-zi-ê, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe de misericórdia, rogai por nós.",
        "la": "Mater misericordiae, ora pro nobis.",
        "pr": "MÁ-têr mi-zê-ri-KÓR-di-ê, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe da divina graça, rogai por nós.",
        "la": "Mater divinae gratiae, ora pro nobis.",
        "pr": "MÁ-têr di-VI-nê GRÁ-tsi-ê, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe da esperança, rogai por nós.",
        "la": "Mater spei, ora pro nobis.",
        "pr": "MÁ-têr SPÉ-i, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe puríssima, rogai por nós.",
        "la": "Mater purissima, ora pro nobis.",
        "pr": "MÁ-têr pu-RIS-si-ma, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe castíssima, rogai por nós.",
        "la": "Mater castissima, ora pro nobis.",
        "pr": "MÁ-têr kas-TIS-si-ma, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe sempre virgem, rogai por nós.",
        "la": "Mater inviolata, ora pro nobis.",
        "pr": "MÁ-têr in-vi-ô-LÁ-ta, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe imaculada, rogai por nós.",
        "la": "Mater intemerata, ora pro nobis.",
        "pr": "MÁ-têr in-tê-mê-RÁ-ta, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe amável, rogai por nós.",
        "la": "Mater amabilis, ora pro nobis.",
        "pr": "MÁ-têr a-MÁ-bi-lis, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe admirável, rogai por nós.",
        "la": "Mater admirabilis, ora pro nobis.",
        "pr": "MÁ-têr ad-mi-RÁ-bi-lis, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe do bom conselho, rogai por nós.",
        "la": "Mater boni consilii, ora pro nobis.",
        "pr": "MÁ-têr BÓ-ni kôn-SI-li-i, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe do Criador, rogai por nós.",
        "la": "Mater Creatoris, ora pro nobis.",
        "pr": "MÁ-têr krê-a-TÓ-ris, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Mãe do Salvador, rogai por nós.",
        "la": "Mater Salvatoris, ora pro nobis.",
        "pr": "MÁ-têr sal-va-TÓ-ris, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Virgem prudentíssima, rogai por nós.",
        "la": "Virgo prudentissima, ora pro nobis.",
        "pr": "VIR-djô pru-dên-TIS-si-ma, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Virgem venerável, rogai por nós.",
        "la": "Virgo veneranda, ora pro nobis.",
        "pr": "VIR-djô vê-nê-RÁN-da, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Virgem louvável, rogai por nós.",
        "la": "Virgo praedicanda, ora pro nobis.",
        "pr": "VIR-djô prê-di-KÁN-da, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Virgem poderosa, rogai por nós.",
        "la": "Virgo potens, ora pro nobis.",
        "pr": "VIR-djô PÓ-têns, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Virgem clemente, rogai por nós.",
        "la": "Virgo clemens, ora pro nobis.",
        "pr": "VIR-djô KLÉ-mêns, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Virgem fiel, rogai por nós.",
        "la": "Virgo fidelis, ora pro nobis.",
        "pr": "VIR-djô fi-DÉ-lis, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Espelho de justiça, rogai por nós.",
        "la": "Speculum iustitiae, ora pro nobis.",
        "pr": "SPÉ-ku-lum ius-TI-tsi-ê, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Sede da sabedoria, rogai por nós.",
        "la": "Sedes sapientiae, ora pro nobis.",
        "pr": "SÉ-dês sa-pi-ÊN-tsi-ê, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Causa da nossa alegria, rogai por nós.",
        "la": "Causa nostrae laetitiae, ora pro nobis.",
        "pr": "KÁU-za NÓS-trê lê-TI-tsi-ê, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Vaso espiritual, rogai por nós.",
        "la": "Vas spirituale, ora pro nobis.",
        "pr": "vas spi-ri-tu-Á-lê, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Vaso honorífico, rogai por nós.",
        "la": "Vas honorabile, ora pro nobis.",
        "pr": "vas ô-nô-RÁ-bi-lê, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Vaso insigne de devoção, rogai por nós.",
        "la": "Vas insigne devotionis, ora pro nobis.",
        "pr": "vas in-SI-nhê dê-vô-tsi-Ó-nis, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rosa mística, rogai por nós.",
        "la": "Rosa mystica, ora pro nobis.",
        "pr": "RÓ-za MIS-ti-ka, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Torre de Davi, rogai por nós.",
        "la": "Turris Davidica, ora pro nobis.",
        "pr": "TUR-ris da-VI-di-ka, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Torre de marfim, rogai por nós.",
        "la": "Turris eburnea, ora pro nobis.",
        "pr": "TUR-ris ê-BUR-nê-a, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Casa de ouro, rogai por nós.",
        "la": "Domus aurea, ora pro nobis.",
        "pr": "DÓ-mus ÁU-rê-a, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Arca da aliança, rogai por nós.",
        "la": "Foederis arca, ora pro nobis.",
        "pr": "FÉ-dê-ris ÁR-ka, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Porta do céu, rogai por nós.",
        "la": "Ianua caeli, ora pro nobis.",
        "pr": "IÁ-nu-a TCHÉ-li, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Estrela da manhã, rogai por nós.",
        "la": "Stella matutina, ora pro nobis.",
        "pr": "STÉL-la ma-tu-TI-na, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Saúde dos enfermos, rogai por nós.",
        "la": "Salus infirmorum, ora pro nobis.",
        "pr": "SÁ-lus in-fir-MÓ-rum, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Refúgio dos pecadores, rogai por nós.",
        "la": "Refugium peccatorum, ora pro nobis.",
        "pr": "rê-FU-dji-um pêk-ka-TÓ-rum, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Conforto dos migrantes, rogai por nós.",
        "la": "Solacium migrantium, ora pro nobis.",
        "pr": "sô-LÁ-tsi-um mi-GRÁN-tsi-um, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Consoladora dos aflitos, rogai por nós.",
        "la": "Consolatrix afflictorum, ora pro nobis.",
        "pr": "kôn-sô-LÁ-triks a-flik-TÓ-rum, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Auxílio dos cristãos, rogai por nós.",
        "la": "Auxilium Christianorum, ora pro nobis.",
        "pr": "auk-SI-li-um kris-ti-a-NÓ-rum, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha dos Anjos, rogai por nós.",
        "la": "Regina Angelorum, ora pro nobis.",
        "pr": "rê-DJI-na an-djê-LÓ-rum, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha dos Patriarcas, rogai por nós.",
        "la": "Regina Patriarcharum, ora pro nobis.",
        "pr": "rê-DJI-na pa-tri-ar-KÁ-rum, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha dos Profetas, rogai por nós.",
        "la": "Regina Prophetarum, ora pro nobis.",
        "pr": "rê-DJI-na prô-fê-TÁ-rum, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha dos Apóstolos, rogai por nós.",
        "la": "Regina Apostolorum, ora pro nobis.",
        "pr": "rê-DJI-na a-pôs-tô-LÓ-rum, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha dos Mártires, rogai por nós.",
        "la": "Regina Martyrum, ora pro nobis.",
        "pr": "rê-DJI-na MÁR-ti-rum, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha dos Confessores, rogai por nós.",
        "la": "Regina Confessorum, ora pro nobis.",
        "pr": "rê-DJI-na kôn-fês-SÓ-rum, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha das Virgens, rogai por nós.",
        "la": "Regina Virginum, ora pro nobis.",
        "pr": "rê-DJI-na VIR-dji-num, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha de todos os Santos, rogai por nós.",
        "la": "Regina Sanctorum omnium, ora pro nobis.",
        "pr": "rê-DJI-na sank-TÓ-rum ÔM-ni-um, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha concebida sem pecado original, rogai por nós.",
        "la": "Regina sine labe originali concepta, ora pro nobis.",
        "pr": "rê-DJI-na SI-nê LÁ-bê ô-ri-dji-NÁ-lê kôn-TCHÉP-ta, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha assunta ao céu, rogai por nós.",
        "la": "Regina in caelum assumpta, ora pro nobis.",
        "pr": "rê-DJI-na in TCHÉ-lum as-SUMP-ta, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha do sacratíssimo Rosário, rogai por nós.",
        "la": "Regina sacratissimi Rosarii, ora pro nobis.",
        "pr": "rê-DJI-na sa-kra-TIS-si-mi rô-ZÁ-ri-i, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha da família, rogai por nós.",
        "la": "Regina familiae, ora pro nobis.",
        "pr": "rê-DJI-na fa-MI-li-ê, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Rainha da paz, rogai por nós.",
        "la": "Regina pacis, ora pro nobis.",
        "pr": "rê-DJI-na PÁ-tchis, Ó-ra prô NÓ-bis."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, perdoai-nos, Senhor.",
        "la": "Agnus Dei, qui tollis peccata mundi, parce nobis, Domine.",
        "pr": "Á-nhus DÊ-i, küi TÓL-lis pêk-KÁ-ta MUN-di, PÁR-tchê NÓ-bis, DÓ-mi-nê."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, ouvi-nos, Senhor.",
        "la": "Agnus Dei, qui tollis peccata mundi, exaudi nos, Domine.",
        "pr": "Á-nhus DÊ-i, küi TÓL-lis pêk-KÁ-ta MUN-di, êk-SÁU-di nôs, DÓ-mi-nê."
      },
      {
        "pt": "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade de nós.",
        "la": "Agnus Dei, qui tollis peccata mundi, miserere nobis.",
        "pr": "Á-nhus DÊ-i, küi TÓL-lis pêk-KÁ-ta MUN-di, mi-zê-RÉ-rê NÓ-bis."
      },
      {
        "pt": "Rogai por nós, santa Mãe de Deus.",
        "la": "Ora pro nobis, sancta Dei Genetrix.",
        "pr": "Ó-ra prô NÓ-bis, SÁNK-ta DÊ-i djê-NÉ-triks.",
        "vr": "V"
      },
      {
        "pt": "Para que sejamos dignos das promessas de Cristo.",
        "la": "Ut digni efficiamur promissionibus Christi.",
        "pr": "ut DI-nhi êf-fi-tchi-Á-mur prô-mis-si-Ó-ni-bus KRIS-ti.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ô-RÉ-mus."
      },
      {
        "pt": "Concedei a vossos servos, nós vos pedimos, Senhor Deus, perpétua saúde de alma e de corpo;",
        "la": "Concede nos famulos tuos, quaesumus, Domine Deus, perpetua mentis et corporis sanitate gaudere:",
        "pr": "kôn-TCHÉ-dê nôs FÁ-mu-lôs TU-ôs, KÜÉ-zu-mus, DÓ-mi-nê DÉ-us, pêr-PÉ-tu-a MÊN-tis ét KÓR-pô-ris sa-ni-TÁ-tê gau-DÉ-rê:"
      },
      {
        "pt": "e, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria,",
        "la": "et gloriosa beatae Mariae semper Virginis intercessione,",
        "pr": "ét glô-ri-Ó-za bê-Á-tê ma-RI-ê SÊM-pêr VIR-dji-nis in-têr-tchês-si-Ó-nê,"
      },
      {
        "pt": "livrai-nos da presente tristeza e dai-nos gozar da eterna alegria.",
        "la": "a praesenti liberari tristitia, et aeterna perfrui laetitia.",
        "pr": "a prê-ZÊN-ti li-bê-RÁ-ri tris-TI-tsi-a, ét ê-TÉR-na PÉR-fru-i lê-TI-tsi-a."
      },
      {
        "pt": "Por Cristo, Senhor nosso. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "pêr KRIS-tum DÓ-mi-num NÓS-trum. Á-mên."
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
        "pr": "di-NHÁ-rê mê lau-DÁ-rê tê, VIR-djô sa-KRÁ-ta.",
        "vr": "V"
      },
      {
        "pt": "Dai-me valor contra os vossos inimigos.",
        "la": "Da mihi virtutem contra hostes tuos.",
        "pr": "da MI-ki vir-TU-têm KÔN-tra ÓS-tês TU-ôs.",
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
        "pr": "bê-Á-ta‿ês, VIR-djô ma-RI-a, küê DÓ-mi-num pôr-TÁS-ti, krê-a-TÓ-rêm MUN-di; djê-nu-IS-ti küi tê FÉ-tchit, ét‿in ê-TÉR-num pêr-MÁ-nês VIR-djô."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Ó Santa e imaculada virgindade, não sei com que louvores Vos possa exaltar; pois quem os céus não puderam conter, Vós O levastes em vosso seio.",
        "la": "O sancta et immaculata virginitas, quibus te laudibus efferam nescio: quia quem caeli capere non poterant, tuo gremio contulisti.",
        "pr": "ô SÁNK-ta‿ét im-ma-ku-LÁ-ta vir-DJI-ni-tas, KÜI-bus tê LÁU-di-bus ÉF-fê-ram NÉ-shi-ô: KÜI-a küêm TCHÉ-li KÁ-pê-rê nôn PÓ-tê-rant, TU-ô GRÉ-mi-ô kôn-tu-LIS-ti."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Sois toda formosa, Virgem Maria, e não há mancha original em vós.",
        "la": "Tota pulchra es, Virgo Maria, et macula originalis non est in te.",
        "pr": "TÓ-ta PUL-kra‿ês, VIR-djô ma-RI-a, ét MÁ-ku-la ô-ri-dji-NÁ-lis nôn‿êst‿in tê."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Possuís, ó Virgem Maria, tantos privilégios, quantas são as estrelas no céu.",
        "la": "Plura habes, o Virgo, privilegia quam sidera caelum.",
        "pr": "PLU-ra‿Á-bês, ô VIR-djô, pri-vi-LÉ-dji-a küam SI-dê-ra TCHÉ-lum."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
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
        "pr": "GLÓ-ri-a TI-bi, im-pê-RÁ-triks tchê-LÓ-rum: duk nôs TÉ-kum ad GÁU-di-a pa-ra-DI-zi."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, tesoureira das graças do Senhor, dai-nos parte no vosso tesouro.",
        "la": "Gloria tibi, thesauraria gratiarum Domini: fac nos participes thesauri tui.",
        "pr": "GLÓ-ri-a TI-bi, tê-zau-RÁ-ri-a gra-tsi-Á-rum DÓ-mi-ni: fak nôs par-TI-tchi-pês tê-ZÁU-ri TU-i."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, medianeira entre Deus e os homens, tornai-nos propício o Todo-poderoso.",
        "la": "Gloria tibi, mediatrix inter Deum et hominem: fac nobis propitium Omnipotentem.",
        "pr": "GLÓ-ri-a TI-bi, mê-di-Á-triks IN-têr DÉ-um ét‿Ó-mi-nêm: fak NÓ-bis prô-PI-tsi-um ôm-ni-pô-TÊN-têm."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, que esmagais as heresias e o demônio: sede nossa guia piedosa.",
        "la": "Gloria tibi, quae haereses et daemones conteris: esto nobis pia dux.",
        "pr": "GLÓ-ri-a TI-bi, küê É-rê-zês ét DÉ-mô-nês KÔN-tê-ris: ÉS-tô NÓ-bis PI-a duks."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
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
        "pr": "GLÓ-ri-a TI-bi, rê-FU-dji-um pêk-ka-TÓ-rum: in-têr-TCHÉ-dê prô NÓ-bis ad DÓ-mi-num."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, Mãe dos órfãos; fazei que nos seja propício o Pai Todo-Poderoso.",
        "la": "Gloria tibi, orphanorum mater: fac nobis propitium Patrem omnipotentem.",
        "pr": "GLÓ-ri-a TI-bi, ôr-fa-NÓ-rum MÁ-têr: fak NÓ-bis prô-PI-tsi-um PÁ-trêm ôm-ni-pô-TÊN-têm."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, alegria dos justos; conduzi-nos convosco às alegrias do céu.",
        "la": "Gloria tibi, laetitia iustorum: duc nos tecum ad gaudia caeli.",
        "pr": "GLÓ-ri-a TI-bi, lê-TI-tsi-a ius-TÓ-rum: duk nôs TÉ-kum ad GÁU-di-a TCHÉ-li."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
        "vr": "R"
      },
      {
        "rubrica": "Ave Maria…"
      },
      {
        "pt": "Glória a Vós, nossa auxiliadora mui prestimosa na vida e na morte; conduzi-nos convosco para o reino do céu.",
        "la": "Gloria tibi, in vita et in morte promptissima adiutrix: duc nos tecum ad regnum caeli.",
        "pr": "GLÓ-ri-a TI-bi, in VI-ta‿ét‿in MÓR-tê prômp-TIS-si-ma ad-IU-triks: duk nôs TÉ-kum ad RÉ-nhum TCHÉ-li."
      },
      {
        "pt": "Alegrai-Vos, Virgem Maria.",
        "la": "Gaude, Maria Virgo.",
        "pr": "GÁU-dê, ma-RI-a VIR-djô.",
        "vr": "V"
      },
      {
        "pt": "Alegrai-Vos mil vezes.",
        "la": "Gaude millies.",
        "pr": "GÁU-dê MIL-li-ês.",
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
        "pr": "ô-RÉ-mus."
      },
      {
        "pt": "Ave, Maria, Filha de Deus Pai;\nAve, Maria, Mãe de Deus Filho;",
        "la": "Ave, Maria, Filia Dei Patris;\nAve, Maria, Mater Dei Filii;",
        "pr": "Á-vê, ma-RI-a, FI-li-a DÊ-i PÁ-tris;\nÁ-vê, ma-RI-a, MÁ-têr DÊ-i FI-li-i;"
      },
      {
        "pt": "Ave, Maria, Esposa do Espírito Santo;\nAve, Maria, templo da Santíssima Trindade;",
        "la": "Ave, Maria, Sponsa Spiritus Sancti;\nAve, Maria, Templum totius Trinitatis;",
        "pr": "Á-vê, ma-RI-a, SPÔN-sa SPI-ri-tus SÁNK-ti;\nÁ-vê, ma-RI-a, TÊM-plum tô-TSI-us tri-ni-TÁ-tis;"
      },
      {
        "pt": "Ave, Maria, Senhora minha, meu bem, meu amor, Rainha do meu coração,",
        "la": "Ave, Maria, Domina mea, bonum meum, dilectio mea, regina cordis mei,",
        "pr": "Á-vê, ma-RI-a, DÓ-mi-na MÉ-a, BÓ-num MÉ-um, di-LÉK-tsi-ô MÉ-a, rê-DJI-na KÓR-dis MÉ-i,"
      },
      {
        "pt": "Mãe, vida, doçura e esperança minha mui querida, meu coração e minha alma.",
        "la": "mater, vita, dulcedo et spes mea carissima, cor meum et anima mea!",
        "pr": "MÁ-têr, VI-ta, dul-TCHÉ-dô‿ét spês MÉ-a ka-RIS-si-ma, kôr MÉ-um ét‿Á-ni-ma MÉ-a!"
      },
      {
        "pt": "Sou todo vosso, e tudo o que possuo é vosso, ó Virgem sobre todos bendita.",
        "la": "Sum totus tuus, et omnia mea tua sunt, o Virgo super omnia benedicta.",
        "pr": "sum TÓ-tus TU-us, ét‿ÔM-ni-a MÉ-a TU-a sunt, ô VIR-djô SU-pêr ÔM-ni-a bê-nê-DIK-ta."
      },
      {
        "pt": "Esteja, pois, em mim a vossa alma para engrandecer o Senhor;",
        "la": "Sit ergo in me anima tua ut magnificet Dominum;",
        "pr": "sit‿ÉR-gô‿in mê Á-ni-ma TU-a ut ma-NHI-fi-tchêt DÓ-mi-num;"
      },
      {
        "pt": "esteja em mim vosso espírito para rejubilar em Deus.",
        "la": "sit in me spiritus tuus ut exsultet in Deo.",
        "pr": "sit‿in mê SPI-ri-tus TU-us ut êk-SUL-têt‿in DÉ-ô."
      },
      {
        "pt": "Colocai-Vos, ó Virgem fiel, como selo sobre o meu coração,",
        "la": "Pone te, o Virgo fidelis, ut signaculum super cor meum,",
        "pr": "PÓ-nê tê, ô VIR-djô fi-DÉ-lis, ut si-NHÁ-ku-lum SU-pêr kôr MÉ-um,"
      },
      {
        "pt": "para que, em Vós e por Vós, seja eu achado fiel a Deus.",
        "la": "ut in te et per te Deo fidelis inveniar.",
        "pr": "ut‿in tê‿ét pêr tê DÉ-ô fi-DÉ-lis in-VÉ-ni-ar."
      },
      {
        "pt": "Concedei, ó Mãe de misericórdia, que me encontre no número daqueles",
        "la": "Da, o Mater misericordiae, ut inter illos numerer",
        "pr": "da, ô MÁ-têr mi-zê-ri-KÓR-di-ê, ut‿IN-têr IL-lôs NU-mê-rêr"
      },
      {
        "pt": "que amais, ensinais, guiais, sustentais e protegeis como filhos.",
        "la": "quos tamquam filios amas, doces, dirigis, foves et protegis.",
        "pr": "küôs TÁM-küam FI-li-ôs Á-mas, DÓ-tchês, DI-ri-djis, FÓ-vês ét PRÓ-tê-djis."
      },
      {
        "pt": "Fazei que, por vosso amor, despreze todas as consolações da terra e aspire só às celestes;",
        "la": "Fac ut amore tui despiciam omnes terrenas consolationes et solis caelestibus inhaeream,",
        "pr": "fak ut‿a-MÓ-rê TU-i dês-PI-tchi-am ÔM-nês têr-RÉ-nas kôn-sô-la-tsi-Ó-nês ét SÓ-lis tchê-LÉS-ti-bus i-NÉ-rê-am,"
      },
      {
        "pt": "até que, para glória do Pai, Jesus Cristo, vosso Filho, seja formado em mim, pelo Espírito Santo, vosso Esposo fidelíssimo, e por Vós, sua Esposa mui fiel.",
        "la": "donec per Spiritum Sanctum, fidelissimum Sponsum tuum, et per te, fidelissimam ipsius sponsam, formetur in me Iesus Christus ad gloriam Patris.",
        "pr": "DÓ-nêk pêr SPI-ri-tum SÁNK-tum, fi-dê-LIS-si-mum SPÔN-sum TU-um, ét pêr tê, fi-dê-LIS-si-mam ip-SI-us SPÔN-sam, fôr-MÉ-tur‿in mê IÉ-zus KRIS-tus ad GLÓ-ri-am PÁ-tris."
      },
      {
        "pt": "Assim seja.",
        "la": "Amen.",
        "pr": "Á-mên."
      },
      {
        "secao": "À vossa proteção",
        "secaoLatim": "Sub tuum praesidium"
      },
      {
        "pt": "À vossa proteção recorremos, santa Mãe de Deus;",
        "la": "Sub tuum praesidium confugimus, sancta Dei Genetrix;",
        "pr": "sub TU-um prê-ZI-di-um kôn-FU-dji-mus, SÁNK-ta DÊ-i djê-NÉ-triks;"
      },
      {
        "pt": "não desprezeis as nossas súplicas em nossas necessidades;",
        "la": "nostras deprecationes ne despicias in necessitatibus nostris;",
        "pr": "NÓS-tras dê-prê-ka-tsi-Ó-nês nê dês-PI-tchi-as‿in nê-tchês-si-TÁ-ti-bus NÓS-tris;"
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Amém.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta. Amen.",
        "pr": "sêd‿a pê-RI-cu-lis KUNK-tis LI-bê-ra nôs SÊM-pêr, VIR-djô glô-ri-Ó-za‿ét bê-nê-DIK-ta. Á-mên."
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
        "pr": "Á-vê, FI-li-a DÊ-i PÁ-tris!\nÁ-vê, MÁ-têr DÊ-i FI-li-i!\nÁ-vê, SPÔN-sa SPI-ri-tus SÁNK-ti!\nÁ-vê, sa-KRÁ-ri-um tô-TSI-us tri-ni-TÁ-tis!"
      },
      {
        "secao": "Matinas",
        "secaoLatim": "Ad Matutinum"
      },
      {
        "pt": "Eia, meus lábios, anunciai agora os louvores e os elogios da bem-aventurada Virgem.",
        "la": "Eia, mea labia, nunc annuntiate laudes et praeconia Virginis beatae.",
        "pr": "É-ia, MÉ-a LÁ-bi-a, nunk‿an-nun-tsi-Á-tê LÁU-dês ét prê-KÓ-ni-a VIR-dji-nis bê-Á-tê."
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÊN-dê.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mê dê MÁ-nu ÓS-ti-um pô-TÊN-têr dê-FÊN-dê.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, ét FI-li-ô, ét spi-RI-tu-i SÁNK-tô.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-ô, ét nunk, ét SÊM-pêr, ét‿in SÉ-ku-la sê-ku-LÓ-rum. Á-mên.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Senhora do mundo,\nRainha dos céus;\nsalve, Virgem das virgens,\nestrela da manhã.",
        "la": "Salve, mundi Domina,\ncaelorum Regina:\nSalve, Virgo virginum,\nstella matutina.",
        "pr": "SÁL-vê, MUN-di DÓ-mi-na,\ntchê-LÓ-rum rê-DJI-na:\nSÁL-vê, VIR-djô VIR-dji-num,\nSTÉL-la ma-tu-TI-na."
      },
      {
        "pt": "Salve, cheia de graça,\nclara de luz divina;\nem auxílio do mundo,\nSenhora, apressai-vos.",
        "la": "Salve, plena gratia,\nclara luce divina.\nMundi in auxilium,\nDomina, festina.",
        "pr": "SÁL-vê, PLÊ-na GRÁ-tsi-a,\nKLÁ-ra LU-tchê di-VI-na.\nMUN-di‿in‿auk-SI-li-um,\nDÓ-mi-na, fês-TI-na."
      },
      {
        "pt": "Desde a eternidade o Senhor\nvos predestinou\npara Mãe do Verbo unigênito,\npelo qual criou",
        "la": "Ab aeterno Dominus\nte praeordinavit\nmatrem unigeniti\nVerbi, quo creavit",
        "pr": "ab‿ê-TÉR-nô DÓ-mi-nus\ntê prê-ôr-di-NÁ-vit\nMÁ-trêm u-ni-DJÉ-ni-ti\nVÉR-bi, küô krê-Á-vit"
      },
      {
        "pt": "a terra, o mar e os céus;\ne vos adornou, formosa,\ncomo sua Esposa, vós que\nem Adão não pecastes.\nAmém.",
        "la": "terram, pontum, aethera,\nte pulchram ornavit\nsibi Sponsam, quae\nin Adam non peccavit.\nAmen.",
        "pr": "TÉR-ram, PÔN-tum, É-tê-ra,\ntê PUL-kram ôr-NÁ-vit\nSI-bi SPÔN-sam, küê\nin‿Á-dam nôn pêk-KÁ-vit.\nÁ-mên."
      },
      {
        "pt": "Deus a escolheu e a predestinou.",
        "la": "Elegit eam Deus, et praeelegit eam.",
        "pr": "ê-LÉ-djit‿É-am DÉ-us, ét prê‿ê-LÉ-djit‿É-am.",
        "vr": "V"
      },
      {
        "pt": "Fê-la habitar em seu tabernáculo.",
        "la": "In tabernaculo suo habitare fecit eam.",
        "pr": "in ta-bêr-NÁ-ku-lô SU-ô a-bi-TÁ-rê FÉ-tchit‿É-am.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, rê-DJI-na tchê-LÓ-rum, MÁ-têr DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, ét MUN-di DÓ-mi-na, küê NUL-lum dê-rê-LIN-küis, ét NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tchê mê, DÓ-mi-na, klê-MÊN-têr Ó-ku-lô pi-ê-TÁ-tis, ét‿IM-pê-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pêk-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam ét‿im-ma-ku-LÁ-tam kôn-tchêp-tsi-Ó-nêm dê-VÓ-tô‿af-FÉK-tu RÉ-kô-lô, ê-TÉR-nê‿in fu-TU-rum bê-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-sô, küêm VIR-djô pê-pê-RIS-ti, dô-NÁN-tê DÓ-mi-nô NÓS-trô IÉ-zu KRIS-tô: küi kum PÁ-trê‿ét SÁNK-tô SPI-ri-tu VI-vit ét RÉ-nhat, in tri-ni-TÁ-tê pêr-FÉK-ta, DÉ-us, in SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bê-nê-di-KÁ-mus DÓ-mi-nô.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ô GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-mê pêr mi-zê-ri-KÓR-di-am DÊ-i rê-küi-ÉS-kant‿in PÁ-tchê.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên.",
        "vr": "R"
      },
      {
        "secao": "Prima (Laudes)",
        "secaoLatim": "Ad Primam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÊN-dê.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mê dê MÁ-nu ÓS-ti-um pô-TÊN-têr dê-FÊN-dê.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, ét FI-li-ô, ét spi-RI-tu-i SÁNK-tô.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-ô, ét nunk, ét SÊM-pêr, ét‿in SÉ-ku-la sê-ku-LÓ-rum. Á-mên.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem sábia,\ncasa consagrada a Deus,\nadornada com a coluna de sete partes\ne com a mesa.",
        "la": "Salve, Virgo sapiens,\ndomus Deo dicata,\ncolumna septemplici\nmensaque exornata.",
        "pr": "SÁL-vê, VIR-djô SÁ-pi-êns,\nDÓ-mus DÉ-ô di-KÁ-ta,\nkô-LUM-na sêp-TÊM-pli-tchi\nMÊN-sa-küê‿êk-sôr-NÁ-ta."
      },
      {
        "pt": "Preservada de todo\no contágio do mundo;\nsanta desde sempre no seio\nda mãe de quem nascestes.",
        "la": "Ab omni contagio\nmundi praeservata.\nSemper sancta in utero\nmatris, ex qua nata.",
        "pr": "ab‿ÔM-ni kôn-TÁ-dji-ô\nMUN-di prê-zêr-VÁ-ta.\nSÊM-pêr SÁNK-ta‿in‿U-tê-rô\nMÁ-tris, êks küa NÁ-ta."
      },
      {
        "pt": "Vós sois a Mãe dos viventes\ne a porta dos santos,\nnova estrela de Jacó,\nSenhora dos anjos.",
        "la": "Tu Mater viventium,\net porta es sanctorum.\nNova stella Iacob,\nDomina angelorum.",
        "pr": "tu MÁ-têr vi-VÊN-tsi-um,\nét PÓR-ta‿ês sank-TÓ-rum.\nNÓ-va STÉL-la IÁ-kôb,\nDÓ-mi-na an-djê-LÓ-rum."
      },
      {
        "pt": "Terrível ao demônio\ncomo exército em ordem de batalha,\nsede o porto e o refúgio\ndos cristãos.\nAmém.",
        "la": "Zabulo terribilis\nacies castrorum.\nPortus et refugium\nsis Christianorum.\nAmen.",
        "pr": "DZÁ-bu-lô têr-RI-bi-lis\nÁ-tchi-ês kas-TRÓ-rum.\nPÓR-tus ét rê-FU-dji-um\nsis kris-ti-a-NÓ-rum.\nÁ-mên."
      },
      {
        "pt": "Ele mesmo a criou no Espírito Santo.",
        "la": "Ipse creavit illam in Spiritu Sancto.",
        "pr": "IP-sê krê-Á-vit IL-lam in SPI-ri-tu SÁNK-tô.",
        "vr": "V"
      },
      {
        "pt": "E a derramou sobre todas as suas obras.",
        "la": "Et effudit illam super omnia opera sua.",
        "pr": "ét‿êf-FU-dit IL-lam SU-pêr ÔM-ni-a Ó-pê-ra SU-a.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, rê-DJI-na tchê-LÓ-rum, MÁ-têr DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, ét MUN-di DÓ-mi-na, küê NUL-lum dê-rê-LIN-küis, ét NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tchê mê, DÓ-mi-na, klê-MÊN-têr Ó-ku-lô pi-ê-TÁ-tis, ét‿IM-pê-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pêk-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam ét‿im-ma-ku-LÁ-tam kôn-tchêp-tsi-Ó-nêm dê-VÓ-tô‿af-FÉK-tu RÉ-kô-lô, ê-TÉR-nê‿in fu-TU-rum bê-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-sô, küêm VIR-djô pê-pê-RIS-ti, dô-NÁN-tê DÓ-mi-nô NÓS-trô IÉ-zu KRIS-tô: küi kum PÁ-trê‿ét SÁNK-tô SPI-ri-tu VI-vit ét RÉ-nhat, in tri-ni-TÁ-tê pêr-FÉK-ta, DÉ-us, in SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bê-nê-di-KÁ-mus DÓ-mi-nô.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ô GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-mê pêr mi-zê-ri-KÓR-di-am DÊ-i rê-küi-ÉS-kant‿in PÁ-tchê.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên.",
        "vr": "R"
      },
      {
        "secao": "Terça",
        "secaoLatim": "Ad Tertiam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÊN-dê.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mê dê MÁ-nu ÓS-ti-um pô-TÊN-têr dê-FÊN-dê.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, ét FI-li-ô, ét spi-RI-tu-i SÁNK-tô.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-ô, ét nunk, ét SÊM-pêr, ét‿in SÉ-ku-la sê-ku-LÓ-rum. Á-mên.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, arca da aliança,\ntrono de Salomão,\nbelo arco-íris do céu,\nsarça da visão.",
        "la": "Salve, arca foederis,\nthronus Salomonis,\narcus pulcher aetheris,\nrubus visionis.",
        "pr": "SÁL-vê, ÁR-ka FÉ-dê-ris,\nTRÓ-nus sa-lô-MÓ-nis,\nÁR-kus PUL-kêr É-tê-ris,\nRU-bus vi-zi-Ó-nis."
      },
      {
        "pt": "Vara que floresce do rebento,\nvelo de Gedeão,\nporta fechada da divindade\ne favo de Sansão.",
        "la": "Virga frondens germinis,\nvellus Gedeonis,\nporta clausa numinis,\nfavusque Samsonis.",
        "pr": "VIR-ga FRÔN-dêns DJÉR-mi-nis,\nVÉL-lus djê-dê-Ó-nis,\nPÓR-ta KLÁU-sa NU-mi-nis,\nfa-VUS-küê sam-SÓ-nis."
      },
      {
        "pt": "Convinha que um Filho tão nobre\npreservasse\nda mancha original\nda mãe Eva",
        "la": "Decebat tam nobilem\nnatum praecavere\nab originali\nlabe matris Evae.",
        "pr": "dê-TCHÉ-bat tam NÓ-bi-lêm\nNÁ-tum prê-ka-VÉ-rê\nab‿ô-ri-dji-NÁ-lê\nLÁ-bê MÁ-tris É-vê."
      },
      {
        "pt": "a Mãe santa que verdadeiramente\nescolhera para si,\nnão permitindo de modo algum\nque estivesse sujeita a culpa alguma.\nAmém.",
        "la": "Almam, quam elegerat,\nGenetricem vere,\nnulli prorsus sinens\nculpae subiacere.\nAmen.",
        "pr": "ÁL-mam, küam‿ê-LÉ-djê-rat,\ndjê-nê-TRI-tchêm VÉ-rê,\nNUL-li PRÓR-sus SI-nêns\nKUL-pê sub-ia-TCHÉ-rê.\nÁ-mên."
      },
      {
        "pt": "Eu habito nas alturas.",
        "la": "Ego in altissimis habito.",
        "pr": "É-gô‿in‿al-TIS-si-mis Á-bi-tô.",
        "vr": "V"
      },
      {
        "pt": "E o meu trono está numa coluna de nuvem.",
        "la": "Et thronus meus in columna nubis.",
        "pr": "ét TRÓ-nus MÉ-us in kô-LUM-na NU-bis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, rê-DJI-na tchê-LÓ-rum, MÁ-têr DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, ét MUN-di DÓ-mi-na, küê NUL-lum dê-rê-LIN-küis, ét NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tchê mê, DÓ-mi-na, klê-MÊN-têr Ó-ku-lô pi-ê-TÁ-tis, ét‿IM-pê-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pêk-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam ét‿im-ma-ku-LÁ-tam kôn-tchêp-tsi-Ó-nêm dê-VÓ-tô‿af-FÉK-tu RÉ-kô-lô, ê-TÉR-nê‿in fu-TU-rum bê-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-sô, küêm VIR-djô pê-pê-RIS-ti, dô-NÁN-tê DÓ-mi-nô NÓS-trô IÉ-zu KRIS-tô: küi kum PÁ-trê‿ét SÁNK-tô SPI-ri-tu VI-vit ét RÉ-nhat, in tri-ni-TÁ-tê pêr-FÉK-ta, DÉ-us, in SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bê-nê-di-KÁ-mus DÓ-mi-nô.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ô GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-mê pêr mi-zê-ri-KÓR-di-am DÊ-i rê-küi-ÉS-kant‿in PÁ-tchê.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên.",
        "vr": "R"
      },
      {
        "secao": "Sexta",
        "secaoLatim": "Ad Sextam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÊN-dê.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mê dê MÁ-nu ÓS-ti-um pô-TÊN-têr dê-FÊN-dê.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, ét FI-li-ô, ét spi-RI-tu-i SÁNK-tô.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-ô, ét nunk, ét SÊM-pêr, ét‿in SÉ-ku-la sê-ku-LÓ-rum. Á-mên.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem Mãe,\ntemplo da Trindade,\nalegria dos anjos,\nmorada da pureza.",
        "la": "Salve, Virgo puerpera,\ntemplum Trinitatis,\nangelorum gaudium,\ncella puritatis.",
        "pr": "SÁL-vê, VIR-djô pu-ÉR-pê-ra,\nTÊM-plum tri-ni-TÁ-tis,\nan-djê-LÓ-rum GÁU-di-um,\nTCHÉL-la pu-ri-TÁ-tis."
      },
      {
        "pt": "Consolo dos aflitos,\njardim de delícias,\npalmeira da paciência,\ncedro da castidade.",
        "la": "Solamen moerentium,\nhortus voluptatis,\npalma patientiae,\ncedrus castitatis.",
        "pr": "sô-LÁ-mên mê-RÊN-tsi-um,\nÓR-tus vô-lup-TÁ-tis,\nPÁL-ma pa-tsi-ÊN-tsi-ê,\nTCHÉ-drus kas-ti-TÁ-tis."
      },
      {
        "pt": "Sois terra bendita\ne sacerdotal,\nsanta e isenta\nda culpa original.",
        "la": "Terra es benedicta\net sacerdotalis,\nsancta et immunis\nculpae originalis.",
        "pr": "TÉR-ra‿ês bê-nê-DIK-ta\nét sa-tchêr-dô-TÁ-lis,\nSÁNK-ta‿ét im-MU-nis\nKUL-pê ô-ri-dji-NÁ-lis."
      },
      {
        "pt": "Cidade do Altíssimo,\nporta oriental:\nem vós está toda a graça,\nó Virgem singular.\nAmém.",
        "la": "Civitas Altissimi,\nporta orientalis:\nin te est omnis gratia,\nVirgo singularis.\nAmen.",
        "pr": "TCHI-vi-tas al-TIS-si-mi,\nPÓR-ta‿ô-ri-ên-TÁ-lis:\nin tê‿êst ÔM-nis GRÁ-tsi-a,\nVIR-djô sin-gu-LÁ-ris.\nÁ-mên."
      },
      {
        "pt": "Como o lírio entre os espinhos,",
        "la": "Sicut lilium inter spinas,",
        "pr": "SI-cut LI-li-um IN-têr SPI-nas,",
        "vr": "V"
      },
      {
        "pt": "assim é a minha amiga entre as filhas de Adão.",
        "la": "sic amica mea inter filias Adae.",
        "pr": "sik‿a-MI-ka MÉ-a IN-têr FI-li-as Á-dê.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, rê-DJI-na tchê-LÓ-rum, MÁ-têr DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, ét MUN-di DÓ-mi-na, küê NUL-lum dê-rê-LIN-küis, ét NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tchê mê, DÓ-mi-na, klê-MÊN-têr Ó-ku-lô pi-ê-TÁ-tis, ét‿IM-pê-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pêk-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam ét‿im-ma-ku-LÁ-tam kôn-tchêp-tsi-Ó-nêm dê-VÓ-tô‿af-FÉK-tu RÉ-kô-lô, ê-TÉR-nê‿in fu-TU-rum bê-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-sô, küêm VIR-djô pê-pê-RIS-ti, dô-NÁN-tê DÓ-mi-nô NÓS-trô IÉ-zu KRIS-tô: küi kum PÁ-trê‿ét SÁNK-tô SPI-ri-tu VI-vit ét RÉ-nhat, in tri-ni-TÁ-tê pêr-FÉK-ta, DÉ-us, in SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bê-nê-di-KÁ-mus DÓ-mi-nô.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ô GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-mê pêr mi-zê-ri-KÓR-di-am DÊ-i rê-küi-ÉS-kant‿in PÁ-tchê.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên.",
        "vr": "R"
      },
      {
        "secao": "Noa",
        "secaoLatim": "Ad Nonam"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÊN-dê.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mê dê MÁ-nu ÓS-ti-um pô-TÊN-têr dê-FÊN-dê.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, ét FI-li-ô, ét spi-RI-tu-i SÁNK-tô.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-ô, ét nunk, ét SÊM-pêr, ét‿in SÉ-ku-la sê-ku-LÓ-rum. Á-mên.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, cidade de refúgio,\ntorre de Davi\nfortificada com baluartes\ne ornada de armas.",
        "la": "Salve, urbs refugii,\nturrisque munita\nDavid, propugnaculis\narmisque insignita.",
        "pr": "SÁL-vê, urbs rê-FU-dji-i,\ntur-RIS-küê mu-NI-ta\nDÁ-vid, prô-pug-NÁ-ku-lis\nar-MIS-küê‿in-si-NHI-ta."
      },
      {
        "pt": "Na vossa conceição,\nabrasada de caridade,\no poder do dragão\nfoi por vós esmagado.",
        "la": "In conceptione\ncaritate ignita\ndraconis potestas\nest a te contrita.",
        "pr": "in kôn-tchêp-tsi-Ó-nê\nka-ri-TÁ-tê‿i-NHI-ta\ndra-KÓ-nis pô-TÉS-tas\nêst‿a tê kôn-TRI-ta."
      },
      {
        "pt": "Ó mulher forte\ne Judite invencível!\nBela virgem Abisag,\nque aqueceis o verdadeiro Davi!",
        "la": "O mulier fortis,\net invicta Iudith!\nPulchra Abisag virgo\nverum fovens David!",
        "pr": "ô MU-li-êr FÓR-tis,\nét‿in-VIK-ta IU-dit!\nPUL-kra‿a-BI-zag VIR-djô\nVÉ-rum FÓ-vêns DÁ-vid!"
      },
      {
        "pt": "Raquel trouxe em seu seio\no salvador do Egito;\no Salvador do mundo\nMaria o trouxe.\nAmém.",
        "la": "Rachel curatorem\nAegypti gestavit:\nSalvatorem mundi\nMaria portavit.\nAmen.",
        "pr": "RÁ-kêl ku-ra-TÓ-rêm\nê-DJIP-ti djês-TÁ-vit:\nsal-va-TÓ-rêm MUN-di\nma-RI-a pôr-TÁ-vit.\nÁ-mên."
      },
      {
        "pt": "Sois toda formosa, minha amiga.",
        "la": "Tota pulchra es, amica mea.",
        "pr": "TÓ-ta PUL-kra‿ês, a-MI-ka MÉ-a.",
        "vr": "V"
      },
      {
        "pt": "E a mancha original nunca esteve em vós.",
        "la": "Et macula originalis numquam fuit in te.",
        "pr": "ét MÁ-ku-la ô-ri-dji-NÁ-lis NUN-küam FU-it‿in tê.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, rê-DJI-na tchê-LÓ-rum, MÁ-têr DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, ét MUN-di DÓ-mi-na, küê NUL-lum dê-rê-LIN-küis, ét NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tchê mê, DÓ-mi-na, klê-MÊN-têr Ó-ku-lô pi-ê-TÁ-tis, ét‿IM-pê-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pêk-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam ét‿im-ma-ku-LÁ-tam kôn-tchêp-tsi-Ó-nêm dê-VÓ-tô‿af-FÉK-tu RÉ-kô-lô, ê-TÉR-nê‿in fu-TU-rum bê-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-sô, küêm VIR-djô pê-pê-RIS-ti, dô-NÁN-tê DÓ-mi-nô NÓS-trô IÉ-zu KRIS-tô: küi kum PÁ-trê‿ét SÁNK-tô SPI-ri-tu VI-vit ét RÉ-nhat, in tri-ni-TÁ-tê pêr-FÉK-ta, DÉ-us, in SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bê-nê-di-KÁ-mus DÓ-mi-nô.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ô GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-mê pêr mi-zê-ri-KÓR-di-am DÊ-i rê-küi-ÉS-kant‿in PÁ-tchê.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên.",
        "vr": "R"
      },
      {
        "secao": "Vésperas",
        "secaoLatim": "Ad Vesperas"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÊN-dê.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mê dê MÁ-nu ÓS-ti-um pô-TÊN-têr dê-FÊN-dê.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, ét FI-li-ô, ét spi-RI-tu-i SÁNK-tô.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-ô, ét nunk, ét SÊM-pêr, ét‿in SÉ-ku-la sê-ku-LÓ-rum. Á-mên.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, relógio\nno qual o sol retrocedeu\ndez linhas:\no Verbo se encarna.",
        "la": "Salve, horologium,\nquo retrogradiatur\nsol in decem lineis;\nVerbum incarnatur.",
        "pr": "SÁL-vê, ô-rô-LÓ-dji-um,\nküô rê-trô-gra-di-Á-tur\nsôl in DÉ-tchêm LI-nê-is;\nVÉR-bum in-kar-NÁ-tur."
      },
      {
        "pt": "Para que o homem seja elevado\ndos abismos às alturas,\no Imenso se faz\num pouco menor que os anjos.",
        "la": "Homo ut ab inferis\nad summa attollatur,\nimmensus ab angelis\npaulo minoratur.",
        "pr": "Ó-mô‿ut‿ab‿IN-fê-ris\nad SUM-ma‿at-tôl-LÁ-tur,\nim-MÊN-sus ab‿ÁN-djê-lis\nPÁU-lô mi-nô-RÁ-tur."
      },
      {
        "pt": "Com os raios deste Sol\nMaria resplandece;\naurora que se levanta,\nbrilha em sua conceição.",
        "la": "Solis huius radiis\nMaria coruscat;\nconsurgens aurora\nin conceptu micat.",
        "pr": "SÓ-lis U-ius RÁ-di-is\nma-RI-a kô-RUS-kat;\nkôn-SUR-djêns au-RÓ-ra\nin kôn-TCHÉP-tu MI-kat."
      },
      {
        "pt": "Lírio entre os espinhos,\nque esmaga a cabeça\nda serpente; bela como a lua,\nilumina os que andam errantes.\nAmém.",
        "la": "Lilium inter spinas,\nquae serpentis conterit\ncaput: pulchra ut luna\nerrantes collustrat.\nAmen.",
        "pr": "LI-li-um IN-têr SPI-nas,\nküê sêr-PÊN-tis KÔN-tê-rit\nKÁ-put: PUL-kra‿ut LU-na\nêr-RÁN-tês kôl-LUS-trat.\nÁ-mên."
      },
      {
        "pt": "Eu fiz nascer nos céus uma luz que não se apaga.",
        "la": "Ego feci in caelis ut oriretur lumen indeficiens.",
        "pr": "É-gô FÉ-tchi‿in TCHÉ-lis ut‿ô-ri-RÉ-tur LU-mên in-dê-FI-tchi-êns.",
        "vr": "V"
      },
      {
        "pt": "E como uma névoa cobri toda a terra.",
        "la": "Et quasi nebula texi omnem terram.",
        "pr": "ét KÜÁ-zi NÉ-bu-la TÉK-si ÔM-nêm TÉR-ram.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, rê-DJI-na tchê-LÓ-rum, MÁ-têr DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, ét MUN-di DÓ-mi-na, küê NUL-lum dê-rê-LIN-küis, ét NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tchê mê, DÓ-mi-na, klê-MÊN-têr Ó-ku-lô pi-ê-TÁ-tis, ét‿IM-pê-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pêk-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam ét‿im-ma-ku-LÁ-tam kôn-tchêp-tsi-Ó-nêm dê-VÓ-tô‿af-FÉK-tu RÉ-kô-lô, ê-TÉR-nê‿in fu-TU-rum bê-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-sô, küêm VIR-djô pê-pê-RIS-ti, dô-NÁN-tê DÓ-mi-nô NÓS-trô IÉ-zu KRIS-tô: küi kum PÁ-trê‿ét SÁNK-tô SPI-ri-tu VI-vit ét RÉ-nhat, in tri-ni-TÁ-tê pêr-FÉK-ta, DÉ-us, in SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bê-nê-di-KÁ-mus DÓ-mi-nô.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ô GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-mê pêr mi-zê-ri-KÓR-di-am DÊ-i rê-küi-ÉS-kant‿in PÁ-tchê.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên.",
        "vr": "R"
      },
      {
        "secao": "Completas",
        "secaoLatim": "Ad Completorium"
      },
      {
        "pt": "Converta-nos, Senhora, Jesus Cristo, vosso Filho, aplacado por vossas preces.",
        "la": "Convertat nos, Domina, tuis precibus placatus Iesus Christus Filius tuus.",
        "pr": "kôn-VÉR-tat nôs, DÓ-mi-na, TU-is PRÉ-tchi-bus pla-KÁ-tus IÉ-zus KRIS-tus FI-li-us TU-us.",
        "vr": "V"
      },
      {
        "pt": "E afaste de nós a sua ira.",
        "la": "Et avertat iram suam a nobis.",
        "pr": "ét‿a-VÉR-tat I-ram SU-am a NÓ-bis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, vinde em meu auxílio.",
        "la": "Domina, in adiutorium meum intende.",
        "pr": "DÓ-mi-na, in‿ad-iu-TÓ-ri-um MÉ-um in-TÊN-dê.",
        "vr": "V"
      },
      {
        "pt": "Defendei-me com poder da mão dos inimigos.",
        "la": "Me de manu hostium potenter defende.",
        "pr": "mê dê MÁ-nu ÓS-ti-um pô-TÊN-têr dê-FÊN-dê.",
        "vr": "R"
      },
      {
        "pt": "Glória ao Pai, e ao Filho, e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, ét FI-li-ô, ét spi-RI-tu-i SÁNK-tô.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-ô, ét nunk, ét SÊM-pêr, ét‿in SÉ-ku-la sê-ku-LÓ-rum. Á-mên.",
        "vr": "R"
      },
      {
        "rubrica": "Hino"
      },
      {
        "pt": "Salve, Virgem florescente,\nMãe sem mancha,\nRainha de clemência,\ncoroada de estrelas.",
        "la": "Salve, Virgo florens,\nMater illibata,\nRegina clementiae,\nstellis coronata.",
        "pr": "SÁL-vê, VIR-djô FLÓ-rêns,\nMÁ-têr il-li-BÁ-ta,\nrê-DJI-na klê-MÊN-tsi-ê,\nSTÉL-lis kô-rô-NÁ-ta."
      },
      {
        "pt": "Acima de todos os anjos,\npura e imaculada,\nestais à direita do Rei,\ncom veste de ouro.",
        "la": "Super omnes angelos\npura, immaculata,\natque ad regis dexteram\nstans veste deaurata.",
        "pr": "SU-pêr ÔM-nês ÁN-djê-lôs\nPU-ra, im-ma-ku-LÁ-ta,\nÁT-küê‿ad RÉ-djis DÉKS-tê-ram\nstans VÉS-tê dê-au-RÁ-ta."
      },
      {
        "pt": "Por vós, Mãe da graça,\ndoce esperança dos culpados,\nrefulgente estrela do mar,\nporto dos náufragos,",
        "la": "Per te, Mater gratiae,\ndulcis spes reorum,\nfulgens stella maris,\nportus naufragorum.",
        "pr": "pêr tê, MÁ-têr GRÁ-tsi-ê,\nDUL-tchis spês rê-Ó-rum,\nFUL-djêns STÉL-la MÁ-ris,\nPÓR-tus nau-fra-GÓ-rum."
      },
      {
        "pt": "porta do céu aberta,\nsaúde dos enfermos,\npossamos ver o Rei\nna corte dos santos.\nAmém.",
        "la": "Patens caeli ianua,\nsalus infirmorum,\nvideamus Regem\nin aula sanctorum.\nAmen.",
        "pr": "PÁ-têns TCHÉ-li IÁ-nu-a,\nSÁ-lus in-fir-MÓ-rum,\nvi-dê-Á-mus RÉ-djêm\nin‿ÁU-la sank-TÓ-rum.\nÁ-mên."
      },
      {
        "pt": "Óleo derramado é o vosso nome, Maria.",
        "la": "Oleum effusum, Maria, nomen tuum.",
        "pr": "Ó-lê-um êf-FU-zum, ma-RI-a, NÓ-mên TU-um.",
        "vr": "V"
      },
      {
        "pt": "Os vossos servos vos amaram muito.",
        "la": "Servi tui dilexerunt te nimis.",
        "pr": "SÉR-vi TU-i di-lêk-SÉ-runt tê NI-mis.",
        "vr": "R"
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "rubrica": "Oração"
      },
      {
        "pt": "Santa Maria, rainha dos céus, mãe de nosso Senhor Jesus Cristo, senhora do mundo, que a nenhum pecador desamparais e nem desprezais,",
        "la": "Sancta Maria, Regina caelorum, Mater Domini nostri Iesu Christi, et mundi Domina, quae nullum derelinquis, et nullum despicis:",
        "pr": "SÁNK-ta ma-RI-a, rê-DJI-na tchê-LÓ-rum, MÁ-têr DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, ét MUN-di DÓ-mi-na, küê NUL-lum dê-rê-LIN-küis, ét NUL-lum DÉS-pi-tchis:"
      },
      {
        "pt": "ponde, senhora, em mim os olhos de vossa piedade e alcançai de vosso amado filho o perdão de todos os meus pecados,",
        "la": "respice me, Domina, clementer oculo pietatis, et impetra mihi apud tuum dilectum Filium cunctorum veniam peccatorum:",
        "pr": "RÉS-pi-tchê mê, DÓ-mi-na, klê-MÊN-têr Ó-ku-lô pi-ê-TÁ-tis, ét‿IM-pê-tra MI-ki Á-pud TU-um di-LÉK-tum FI-li-um kunk-TÓ-rum VÉ-ni-am pêk-ka-TÓ-rum:"
      },
      {
        "pt": "para que eu, que agora venero com devoção vossa Santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança,",
        "la": "ut qui nunc tuam sanctam et immaculatam conceptionem devoto affectu recolo, aeternae in futurum beatitudinis bravium capiam,",
        "pr": "ut küi nunk TU-am SÁNK-tam ét‿im-ma-ku-LÁ-tam kôn-tchêp-tsi-Ó-nêm dê-VÓ-tô‿af-FÉK-tu RÉ-kô-lô, ê-TÉR-nê‿in fu-TU-rum bê-a-ti-TU-di-nis BRÁ-vi-um KÁ-pi-am,"
      },
      {
        "pt": "pelo merecimento de vosso bendito Filho Jesus Cristo, nosso Senhor, que com o Pai e o Espírito Santo vive e reina para sempre. Amém.",
        "la": "ipso, quem virgo peperisti, donante Domino nostro Iesu Christo: qui cum Patre et Sancto Spiritu vivit et regnat, in Trinitate perfecta, Deus, in saecula saeculorum. Amen.",
        "pr": "IP-sô, küêm VIR-djô pê-pê-RIS-ti, dô-NÁN-tê DÓ-mi-nô NÓS-trô IÉ-zu KRIS-tô: küi kum PÁ-trê‿ét SÁNK-tô SPI-ri-tu VI-vit ét RÉ-nhat, in tri-ni-TÁ-tê pêr-FÉK-ta, DÉ-us, in SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "pt": "Senhora, protegei a minha oração.",
        "la": "Domina, protege orationem meam.",
        "pr": "DÓ-mi-na, PRÓ-tê-djê ô-ra-tsi-Ó-nêm MÉ-am.",
        "vr": "V"
      },
      {
        "pt": "E chegue até vós o meu clamor.",
        "la": "Et clamor meus ad te veniat.",
        "pr": "ét KLÁ-môr MÉ-us ad tê VÉ-ni-at.",
        "vr": "R"
      },
      {
        "pt": "Bendigamos ao Senhor.",
        "la": "Benedicamus Domino.",
        "pr": "bê-nê-di-KÁ-mus DÓ-mi-nô.",
        "vr": "V"
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ô GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "As almas dos fiéis, pela misericórdia de Deus, descansem em paz.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace.",
        "pr": "fi-DÉ-li-um Á-ni-mê pêr mi-zê-ri-KÓR-di-am DÊ-i rê-küi-ÉS-kant‿in PÁ-tchê.",
        "vr": "V"
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên.",
        "vr": "R"
      },
      {
        "secao": "Oferecimento",
        "secaoLatim": "Ad Commendationem"
      },
      {
        "pt": "Suplicantes vos oferecemos,\nó Virgem piedosa,\nestes louvores:\nfazei que no caminho\nnos conduzais com feliz percurso,\ne na agonia\nnos assistais,\nó doce Maria. Amém.",
        "la": "Supplices offerimus\ntibi, Virgo pia,\nhaec laudum praeconia:\nfac nos ut in via\nducas cursu prospero,\net in agonia\ntu nobis assiste,\nO dulcis Maria. Amen.",
        "pr": "SUP-pli-tchês ôf-FÉ-ri-mus\nTI-bi, VIR-djô PI-a,\nêk LÁU-dum prê-KÓ-ni-a:\nfak nôs ut‿in VI-a\nDU-kas KUR-su PRÓS-pê-rô,\nét‿in‿a-gô-NI-a\ntu NÓ-bis as-SIS-tê,\nô DUL-tchis ma-RI-a. Á-mên."
      },
      {
        "pt": "Graças a Deus.",
        "la": "Deo gratias.",
        "pr": "DÉ-ô GRÁ-tsi-as.",
        "vr": "R"
      },
      {
        "pt": "Esta é a vara na qual não houve nem o nó da culpa original, nem a casca da culpa atual.",
        "la": "Ant. Haec est virga in qua nec nodus originalis, nec cortex actualis culpae fuit.",
        "pr": "êk‿êst VIR-ga‿in küa nêk NÓ-dus ô-ri-dji-NÁ-lis, nêk KÓR-têks ak-tu-Á-lis KUL-pê FU-it."
      },
      {
        "pt": "Na vossa Conceição, ó Virgem, fostes imaculada.",
        "la": "In conceptione tua, Virgo, immaculata fuisti.",
        "pr": "in kôn-tchêp-tsi-Ó-nê TU-a, VIR-djô, im-ma-ku-LÁ-ta fu-IS-ti.",
        "vr": "V"
      },
      {
        "pt": "Rogai por nós ao Pai, cujo Filho destes à luz.",
        "la": "Ora pro nobis Patrem, cuius Filium peperisti.",
        "pr": "Ó-ra prô NÓ-bis PÁ-trêm, KU-ius FI-li-um pê-pê-RIS-ti.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ô-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que pela Imaculada Conceição da Virgem preparastes uma digna morada para o vosso Filho,",
        "la": "Deus, qui per immaculatam Virginis Conceptionem dignum Filio tuo habitaculum praeparasti:",
        "pr": "DÉ-us, küi pêr im-ma-ku-LÁ-tam VIR-dji-nis kôn-tchêp-tsi-Ó-nêm DI-nhum FI-li-ô TU-ô a-bi-TÁ-ku-lum prê-pa-RÁS-ti:"
      },
      {
        "pt": "nós vos pedimos: vós que, pela morte prevista desse mesmo Filho, a preservastes de toda mancha,",
        "la": "quaesumus, ut qui ex morte eiusdem Filii tui praevisa eam ab omni labe praeservasti,",
        "pr": "KÜÉ-zu-mus, ut küi êks MÓR-tê ê-IUS-dêm FI-li-i TU-i prê-VI-za‿É-am ab‿ÔM-ni LÁ-bê prê-zêr-VÁS-ti,"
      },
      {
        "pt": "concedei-nos também, por sua intercessão, chegar até vós purificados. Pelo mesmo Cristo, Senhor nosso. Amém.",
        "la": "nos quoque mundos eius intercessione ad te pervenire concedas. Per eundem Christum Dominum nostrum. Amen.",
        "pr": "nôs KÜÓ-küê MUN-dôs É-ius in-têr-tchês-si-Ó-nê ad tê pêr-vê-NI-rê kôn-TCHÉ-das. pêr ê-UN-dêm KRIS-tum DÓ-mi-num NÓS-trum. Á-mên."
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
        "pr": "STÁ-bat MÁ-têr dô-lô-RÓ-za\nIUKS-ta KRU-tchêm la-kri-MÓ-za,\ndum pên-DÉ-bat FI-li-us."
      },
      {
        "pt": "Sua alma soluçante,\ninconsolável e angustiada\nera atravessada por um punhal.",
        "la": "Cuius animam gementem,\ncontristatam et dolentem\npertransivit gladius.",
        "pr": "KU-ius Á-ni-mam djê-MÊN-têm,\nkôn-tris-TÁ-tam ét dô-LÊN-têm\npêr-tran-SI-vit GLÁ-di-us."
      },
      {
        "pt": "Ó, quão triste e aflita\nestava a bendita mãe\ndo Filho Unigênito!",
        "la": "O quam tristis et afflicta\nfuit illa benedicta\nMater Unigeniti!",
        "pr": "ô küam TRIS-tis ét‿af-FLIK-ta\nFU-it IL-la bê-nê-DIK-ta\nMÁ-têr u-ni-DJÉ-ni-ti!"
      },
      {
        "pt": "Transpassada de dor,\nchorava, vendo\no tormento do seu Filho.",
        "la": "Quae maerebat et dolebat\net tremebat, cum videbat\nNati poenas incliti.",
        "pr": "küê mê-RÉ-bat ét dô-LÉ-bat\nét trê-MÉ-bat, kum vi-DÉ-bat\nNÁ-ti PÉ-nas IN-kli-ti."
      },
      {
        "pt": "Quem poderia não se entristecer\nao contemplar a Mãe de Cristo\nsofrendo tanto suplício?",
        "la": "Quis est homo qui non fleret,\nMatrem Christi si videret\nin tanto supplicio?",
        "pr": "küis‿êst‿Ó-mô küi nôn FLÉ-rêt,\nMÁ-trêm KRIS-ti si vi-DÉ-rêt\nin TÁN-tô sup-PLI-tchi-ô?"
      },
      {
        "pt": "Quem poderia conter as lágrimas\nvendo a mãe de Cristo\ndolorida junto ao seu Filho?",
        "la": "Quis non posset contristari\npiam Matrem contemplari\ndolentem cum Filio?",
        "pr": "küis nôn PÓS-sêt kôn-tris-TÁ-ri\nPI-am MÁ-trêm kôn-têm-PLÁ-ri\ndô-LÊN-têm kum FI-li-ô?"
      },
      {
        "pt": "Pelos pecados do seu povo\nEla viu Jesus no tormento,\nflagelado por seus súditos.",
        "la": "Pro peccatis suae gentis\nIesum vidit in tormentis\net flagellis subditum.",
        "pr": "prô pêk-KÁ-tis SU-ê DJÊN-tis\nIÉ-zum VI-dit in tôr-MÊN-tis\nét fla-DJÉL-lis SUB-di-tum."
      },
      {
        "pt": "Viu seu doce Filho\nmorrendo desolado\nao entregar seu espírito.",
        "la": "Vidit suum dulcem Natum\nmorientem desolatum,\ndum emisit spiritum.",
        "pr": "VI-dit SU-um DUL-tchêm NÁ-tum\nmô-ri-ÊN-têm dê-zô-LÁ-tum,\ndum‿ê-MI-zit SPI-ri-tum."
      },
      {
        "pt": "Ó mãe, fonte de amor,\nfaz-me sentir toda a tua dor\npara que eu chore contigo.",
        "la": "Eia, Mater, fons amoris,\nme sentire vim doloris\nfac, ut tecum lugeam.",
        "pr": "É-ia, MÁ-têr, fôns a-MÓ-ris,\nmê sên-TI-rê vim dô-LÓ-ris\nfak, ut TÉ-kum LU-djê-am."
      },
      {
        "pt": "Faz com que meu coração arda\nno amor a Cristo Senhor\npara que possa consolá-lo.",
        "la": "Fac, ut ardeat cor meum\nin amando Christum Deum,\nut sibi complaceam.",
        "pr": "fak, ut ÁR-dê-at kôr MÉ-um\nin‿a-MÁN-dô KRIS-tum DÉ-um,\nut SI-bi kôm-PLÁ-tchê-am."
      },
      {
        "pt": "Mãe Santa, marca profundamente\nno meu coração\nas chagas do teu Filho crucificado.",
        "la": "Sancta Mater, istud agas,\nCrucifixi fige plagas\ncordi meo valide.",
        "pr": "SÁNK-ta MÁ-têr, IS-tud‿Á-gas,\nkru-tchi-FIK-si FI-djê PLÁ-gas\nKÓR-di MÉ-ô VÁ-li-dê."
      },
      {
        "pt": "Por mim, teu Filho coberto de chagas\nquis sofrer seus tormentos,\nquero compartilhá-los.",
        "la": "Tui Nati vulnerati,\ntam dignati pro me pati,\npoenas mecum divide.",
        "pr": "TU-i NÁ-ti vul-nê-RÁ-ti,\ntam di-NHÁ-ti prô mê PÁ-ti,\nPÉ-nas MÉ-kum DI-vi-dê."
      },
      {
        "pt": "Faz com que eu chore\ne que carregue com Ele a sua cruz\nenquanto dure a minha existência.",
        "la": "Fac me vere tecum flere,\nCrucifixo condolere,\ndonec ego vixero.",
        "pr": "fak mê VÉ-rê TÉ-kum FLÉ-rê,\nkru-tchi-FIK-sô kôn-dô-LÉ-rê,\nDÓ-nêk‿É-gô VIK-sê-rô."
      },
      {
        "pt": "Quero estar em pé\nao teu lado, junto à cruz\nchorando junto a ti.",
        "la": "Iuxta crucem tecum stare,\nte libenter sociare\nin planctu desidero.",
        "pr": "IUKS-ta KRU-tchêm TÉ-kum STÁ-rê,\ntê li-BÊN-têr sô-tchi-Á-rê\nin PLÁNK-tu dê-ZI-dê-rô."
      },
      {
        "pt": "Virgem das virgens notável,\nnão sejas rigorosa comigo,\ndeixa-me chorar junto a ti.",
        "la": "Virgo virginum praeclara,\nmihi iam non sis amara,\nfac me tecum plangere.",
        "pr": "VIR-djô VIR-dji-num prê-KLÁ-ra,\nMI-ki iam nôn sis‿a-MÁ-ra,\nfak mê TÉ-kum PLÁN-djê-rê."
      },
      {
        "pt": "Faz com que eu compartilhe a morte de Cristo\nque participe da sua paixão\ne que rememore suas chagas.",
        "la": "Fac, ut portem Christi mortem,\npassionis eius sortem,\net plagas recolere.",
        "pr": "fak, ut PÓR-têm KRIS-ti MÓR-têm,\npas-si-Ó-nis É-ius SÓR-têm,\nét PLÁ-gas rê-KÓ-lê-rê."
      },
      {
        "pt": "Faz com que me firam suas feridas,\nque sofra o padecimento da cruz\npelo amor do teu Filho.",
        "la": "Fac me plagis vulnerari,\ncruce hac inebriari\nob amorem Filii.",
        "pr": "fak mê PLÁ-gis vul-nê-RÁ-ri,\nKRU-tchê‿ak‿i-nê-bri-Á-ri\nôb‿a-MÓ-rêm FI-li-i."
      },
      {
        "pt": "Inflamado e elevado pelas chamas,\nseja defendido por ti, ó Virgem,\nno dia do Juízo Final.",
        "la": "Inflammatus et accensus,\nper te, Virgo, sim defensus\nin die iudicii.",
        "pr": "in-flam-MÁ-tus ét‿at-TCHÊN-sus,\npêr tê, VIR-djô, sim dê-FÊN-sus\nin DI-ê iu-DI-tchi-i."
      },
      {
        "pt": "Faz com que eu seja custodiado pela cruz,\nfortalecido pela morte de Cristo\ne confortado pela graça.",
        "la": "Fac me cruce custodiri,\nmorte Christi praemuniri,\nconfoveri gratia.",
        "pr": "fak mê KRU-tchê kus-tô-DI-ri,\nMÓR-tê KRIS-ti prê-mu-NI-ri,\nkôn-fô-VÉ-ri GRÁ-tsi-a."
      },
      {
        "pt": "Quando o corpo morrer,\nfaz com que minha alma alcance\na glória do Paraíso. Amém.",
        "la": "Quando corpus morietur,\nfac, ut animae donetur\nparadisi gloria. Amen.",
        "pr": "KÜÁN-dô KÓR-pus mô-ri-É-tur,\nfak, ut‿Á-ni-mê dô-NÉ-tur\npa-ra-DI-zi GLÓ-ri-a. Á-mên."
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
        "pr": "tê DÉ-um lau-DÁ-mus:\ntê DÓ-mi-num kôn-fi-TÉ-mur.\ntê ê-TÉR-num PÁ-trêm\nÔM-nis TÉR-ra vê-nê-RÁ-tur."
      },
      {
        "pt": "A vós cantam os anjos,\nos céus e seus poderes:\nSois Santo, Santo, Santo,\nSenhor, Deus do universo!",
        "la": "Tibi omnes angeli,\ntibi caeli et universae potestates:\ntibi cherubim et seraphim\nincessabili voce proclamant:\nSanctus, Sanctus, Sanctus\nDominus Deus Sabaoth.",
        "pr": "TI-bi ÔM-nês ÁN-djê-li,\nTI-bi TCHÉ-li‿ét‿u-ni-VÉR-sê pô-tês-TÁ-tês:\nTI-bi KÉ-ru-bim ét SÉ-ra-fim\nin-tchês-SÁ-bi-li VÓ-tchê prô-KLÁ-mant:\nSÁNK-tus, SÁNK-tus, SÁNK-tus\nDÓ-mi-nus DÉ-us SÁ-ba-ôt."
      },
      {
        "pt": "Proclamam céus e terra\na vossa imensa glória.\nA vós celebra o coro\nglorioso dos Apóstolos,",
        "la": "Pleni sunt caeli et terra\nmaiestatis gloriae tuae.\nTe gloriosus\nApostolorum chorus,",
        "pr": "PLÊ-ni sunt TCHÉ-li‿ét TÉR-ra\nma-iês-TÁ-tis GLÓ-ri-ê TU-ê.\ntê glô-ri-Ó-zus\na-pôs-tô-LÓ-rum KÓ-rus,"
      },
      {
        "pt": "vos louva dos Profetas\na nobre multidão\ne o luminoso exército\ndos vossos santos Mártires.",
        "la": "te prophetarum\nlaudabilis numerus,\nte martyrum candidatus\nlaudat exercitus.",
        "pr": "tê prô-fê-TÁ-rum\nlau-DÁ-bi-lis NU-mê-rus,\ntê MÁR-ti-rum kan-di-DÁ-tus\nLÁU-dat êk-SÉR-tchi-tus."
      },
      {
        "pt": "A vós por toda a terra\nproclama a Santa Igreja,\nó Pai onipotente,\nde imensa majestade,",
        "la": "Te per orbem terrarum\nsancta confitetur Ecclesia,\nPatrem\nimmensae maiestatis;",
        "pr": "tê pêr ÓR-bêm têr-RÁ-rum\nSÁNK-ta kôn-fi-TÉ-tur ê-KLÉ-zi-a,\nPÁ-trêm\nim-MÊN-sê ma-iês-TÁ-tis;"
      },
      {
        "pt": "e adora juntamente\no vosso Filho único,\nDeus vivo e verdadeiro,\ne ao vosso Santo Espírito.",
        "la": "venerandum tuum verum\net unicum Filium;\nSanctum quoque\nParaclitum Spiritum.",
        "pr": "vê-nê-RÁN-dum TU-um VÉ-rum\nét‿U-ni-kum FI-li-um;\nSÁNK-tum KÜÓ-küê\npa-RÁ-kli-tum SPI-ri-tum."
      },
      {
        "pt": "Ó Cristo, Rei da glória,\ndo Pai eterno Filho,\nnascestes duma Virgem,\na fim de nos salvar.",
        "la": "Tu rex gloriae,\nChriste.\nTu Patris\nsempiternus es Filius.\nTu, ad liberandum suscepturus hominem,\nnon horruisti Virginis uterum.",
        "pr": "tu rêks GLÓ-ri-ê,\nKRIS-tê.\ntu PÁ-tris\nsêm-pi-TÉR-nus ês FI-li-us.\ntu, ad li-bê-RÁN-dum su-shêp-TU-rus Ó-mi-nêm,\nnôn ôr-ru-IS-ti VIR-dji-nis U-tê-rum."
      },
      {
        "pt": "Sofrendo vós a morte,\nda morte triunfastes,\nabrindo aos que têm fé\ndos céus o reino eterno.",
        "la": "Tu, devicto mortis aculeo,\naperuisti credentibus regna caelorum.",
        "pr": "tu, dê-VIK-tô MÓR-tis a-KU-lê-ô,\na-pê-ru-IS-ti krê-DÊN-ti-bus RÉ-nha tchê-LÓ-rum."
      },
      {
        "pt": "Sentastes à direita\nde Deus, do Pai na glória.\nNós cremos que de novo\nvireis como juiz.",
        "la": "Tu ad dexteram Dei sedes,\nin gloria Patris.\nIudex crederis\nesse venturus.",
        "pr": "tu ad DÉKS-tê-ram DÊ-i SÉ-dês,\nin GLÓ-ri-a PÁ-tris.\nIU-dêks KRÉ-dê-ris\nÉS-sê vên-TU-rus."
      },
      {
        "pt": "Portanto, vos pedimos:\nsalvai os vossos servos,\nque vós, Senhor, remistes\ncom sangue precioso.",
        "la": "Te ergo quaesumus, tuis famulis subveni,\nquos pretioso sanguine redemisti.",
        "pr": "tê‿ÉR-gô KÜÉ-zu-mus, TU-is FÁ-mu-lis SUB-vê-ni,\nküôs prê-tsi-Ó-zô SÁN-güi-nê rê-dê-MIS-ti."
      },
      {
        "pt": "Fazei-nos ser contados,\nSenhor, vos suplicamos,\nem meio a vossos santos\nna vossa eterna glória.",
        "la": "Aeterna fac cum sanctis tuis\nin gloria numerari.",
        "pr": "ê-TÉR-na fak kum SÁNK-tis TU-is\nin GLÓ-ri-a nu-mê-RÁ-ri."
      },
      {
        "pt": "Salvai o vosso povo.\nSenhor, abençoai-o.\nRegei-nos e guardai-nos\naté a vida eterna.",
        "la": "Salvum fac populum tuum, Domine,\net benedic hereditati tuae.\nEt rege eos,\net extolle illos usque in aeternum.",
        "pr": "SÁL-vum fak PÓ-pu-lum TU-um, DÓ-mi-nê,\nét BÉ-nê-dik ê-rê-di-TÁ-ti TU-ê.\nét RÉ-djê‿É-ôs,\nét‿êks-TÓL-lê IL-lôs US-küê‿in‿ê-TÉR-num."
      },
      {
        "pt": "Senhor, em cada dia,\nfiéis, vos bendizemos,\nlouvamos vosso nome\nagora e pelos séculos.",
        "la": "Per singulos dies\nbenedicimus te;\net laudamus nomen tuum in saeculum,\net in saeculum saeculi.",
        "pr": "pêr SIN-gu-lôs DI-ês\nbê-nê-DI-tchi-mus tê;\nét lau-DÁ-mus NÓ-mên TU-um in SÉ-ku-lum,\nét‿in SÉ-ku-lum SÉ-ku-li."
      },
      {
        "pt": "Dignai-vos, neste dia,\nguardar-nos do pecado.\nSenhor, tende piedade\nde nós, que a vós clamamos.",
        "la": "Dignare, Domine, die isto\nsine peccato nos custodire.\nMiserere nostri, Domine,\nmiserere nostri.",
        "pr": "di-NHÁ-rê, DÓ-mi-nê, DI-ê IS-tô\nSI-nê pêk-KÁ-tô nôs kus-tô-DI-rê.\nmi-zê-RÉ-rê NÓS-tri, DÓ-mi-nê,\nmi-zê-RÉ-rê NÓS-tri."
      },
      {
        "pt": "Que desça sobre nós,\nSenhor, a vossa graça,\nporque em vós pusemos\na nossa confiança.",
        "la": "Fiat misericordia tua, Domine, super nos,\nquemadmodum speravimus in te.",
        "pr": "FI-at mi-zê-ri-KÓR-di-a TU-a, DÓ-mi-nê, SU-pêr nôs,\nküê-MÁD-mô-dum spê-RÁ-vi-mus in tê."
      },
      {
        "pt": "Fazei que eu, para sempre,\nnão seja envergonhado:\nEm vós, Senhor, confio,\nsois vós minha esperança!",
        "la": "In te, Domine, speravi:\nnon confundar in aeternum.",
        "pr": "in tê, DÓ-mi-nê, spê-RÁ-vi:\nnôn kôn-FUN-dar in‿ê-TÉR-num."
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
        "pr": "VÉ-ni, krê-Á-tôr SPI-ri-tus,\nMÊN-tês tu-Ó-rum VI-zi-ta,\nIM-plê su-PÉR-na GRÁ-tsi-a,\nküê tu krê-ÁS-ti PÉK-tô-ra."
      },
      {
        "pt": "Vós sois chamado o Intercessor,\ndo Deus excelso o dom sem par,\na fonte viva, o fogo, o amor,\na unção divina e salutar.",
        "la": "Qui diceris Paraclitus,\ndonum Dei altissimi,\nfons vivus, ignis, caritas,\net spiritalis unctio.",
        "pr": "küi DI-tchê-ris pa-RÁ-kli-tus,\nDÓ-num DÊ-i al-TIS-si-mi,\nfôns VI-vus, I-nhis, KÁ-ri-tas,\nét spi-ri-TÁ-lis UNK-tsi-ô."
      },
      {
        "pt": "Sois doador dos sete dons\ne sois poder na mão do Pai,\npor Ele prometido a nós,\npor nós seus feitos proclamai.",
        "la": "Tu septiformis munere,\ndextrae Dei tu digitus,\ntu rite promissum Patris,\nsermone ditans guttura.",
        "pr": "tu sêp-ti-FÓR-mis MU-nê-rê,\nDÉKS-trê DÊ-i tu DI-dji-tus,\ntu RI-tê prô-MIS-sum PÁ-tris,\nsêr-MÓ-nê DI-tans GUT-tu-ra."
      },
      {
        "pt": "A nossa mente iluminai,\nos corações enchei de amor,\nnossa fraqueza encorajai,\nqual força eterna e protetor.",
        "la": "Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.",
        "pr": "at-TCHÊN-dê LU-mên SÊN-si-bus,\nin-FUN-dê‿a-MÓ-rêm KÓR-di-bus,\nin-FIR-ma NÓS-tri KÓR-pô-ris\nvir-TU-tê FIR-mans PÉR-pê-ti."
      },
      {
        "pt": "Nosso inimigo repeli,\ne concedei-nos vossa paz;\nse pela graça nos guiais,\no mal deixamos para trás.",
        "la": "Hostem repellas longius,\npacemque dones protinus;\nductore sic te praevio\nvitemus omne noxium.",
        "pr": "ÓS-têm rê-PÉL-las LÔN-dji-us,\npa-TCHÊM-küê DÓ-nês PRÓ-ti-nus;\nduk-TÓ-rê sik tê PRÉ-vi-ô\nvi-TÉ-mus ÔM-nê NÓK-si-um."
      },
      {
        "pt": "Ao Pai e ao Filho Salvador\npor vós possamos conhecer;\nque procedeis do seu amor\nfazei-nos sempre firmes crer.",
        "la": "Per te sciamus da Patrem,\nnoscamus atque Filium,\nte utriusque Spiritum\ncredamus omni tempore.",
        "pr": "pêr tê shi-Á-mus da PÁ-trêm,\nnôs-KÁ-mus ÁT-küê FI-li-um,\ntê u-tri-US-küê SPI-ri-tum\nkrê-DÁ-mus ÔM-ni TÊM-pô-rê."
      },
      {
        "pt": "Glorifiquemos a Deus Pai,\ne ao Filho que ressuscitou,\ne ao Santo Espírito de Deus,\npor infinitos séculos.\nAmém.",
        "la": "Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula.\nAmen.",
        "pr": "DÉ-ô PÁ-tri sit GLÓ-ri-a,\nét FI-li-ô, küi‿a MÓR-tu-is\nsur-RÉK-sit, ak pa-RÁ-kli-tô,\nin sê-ku-LÓ-rum SÉ-ku-la.\nÁ-mên."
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
        "pr": "rê-DJI-na TCHÉ-li, lê-TÁ-rê, al-lê-LU-ia.",
        "vr": "V"
      },
      {
        "pt": "Porque Aquele que merecestes trazer em vosso seio, aleluia,",
        "la": "Quia quem meruisti portare, alleluia,",
        "pr": "KÜI-a küêm mê-ru-IS-ti pôr-TÁ-rê, al-lê-LU-ia,",
        "vr": "R"
      },
      {
        "pt": "ressuscitou como disse, aleluia.",
        "la": "Resurrexit, sicut dixit, alleluia.",
        "pr": "rê-sur-RÉK-sit, SI-cut DIK-sit, al-lê-LU-ia.",
        "vr": "V"
      },
      {
        "pt": "Rogai por nós a Deus, aleluia.",
        "la": "Ora pro nobis Deum, alleluia.",
        "pr": "Ó-ra prô NÓ-bis DÉ-um, al-lê-LU-ia.",
        "vr": "R"
      },
      {
        "pt": "Exultai e alegrai-Vos, ó Virgem Maria, aleluia.",
        "la": "Gaude et laetare, Virgo Maria, alleluia.",
        "pr": "GÁU-dê‿ét lê-TÁ-rê, VIR-djô ma-RI-a, al-lê-LU-ia.",
        "vr": "V"
      },
      {
        "pt": "Pois o Senhor ressuscitou verdadeiramente, aleluia.",
        "la": "Quia surrexit Dominus vere, alleluia.",
        "pr": "KÜI-a sur-RÉK-sit DÓ-mi-nus VÉ-rê, al-lê-LU-ia.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ô-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que Vos dignastes alegrar o mundo com a Ressurreição do Vosso Filho, Nosso Senhor Jesus Cristo,",
        "la": "Deus, qui per resurrectionem Filii tui Domini nostri Iesu Christi mundum laetificare dignatus es:",
        "pr": "DÉ-us, küi pêr rê-sur-rêk-tsi-Ó-nêm FI-li-i TU-i DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti MUN-dum lê-ti-fi-KÁ-rê di-NHÁ-tus ês:"
      },
      {
        "pt": "concedei-nos, Vos suplicamos, a graça de alcançarmos pela proteção da Virgem Maria, Sua Mãe, as alegrias da vida eterna.",
        "la": "praesta, quaesumus, ut, per eius Genitricem Virginem Mariam, perpetuae capiamus gaudia vitae.",
        "pr": "PRÉS-ta, KÜÉ-zu-mus, ut, pêr É-ius djê-ni-TRI-tchêm VIR-dji-nêm ma-RI-am, pêr-PÉ-tu-ê ka-pi-Á-mus GÁU-di-a VI-tê."
      },
      {
        "pt": "Pelo mesmo Cristo Nosso Senhor. Amém.",
        "la": "Per eundem Christum Dominum nostrum. Amen.",
        "pr": "pêr ê-UN-dêm KRIS-tum DÓ-mi-num NÓS-trum. Á-mên."
      },
      {
        "pt": "Glória ao Pai, ao Filho e ao Espírito Santo.",
        "la": "Gloria Patri, et Filio, et Spiritui Sancto.",
        "pr": "GLÓ-ri-a PÁ-tri, ét FI-li-ô, ét spi-RI-tu-i SÁNK-tô.",
        "vr": "V"
      },
      {
        "pt": "Como era no princípio, agora e sempre. Amém.",
        "la": "Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
        "pr": "SI-cut‿É-rat‿in prin-TCHI-pi-ô, ét nunk, ét SÊM-pêr, ét‿in SÉ-ku-la sê-ku-LÓ-rum. Á-mên.",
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
        "pr": "PÁN-djê, LIN-güa, glô-ri-Ó-zi\nKÓR-pô-ris mis-TÉ-ri-um,\nsan-güi-NIS-küê prê-tsi-Ó-zi,\nküêm‿in MUN-di PRÉ-tsi-um\nFRUK-tus VÊN-tris djê-nê-RÓ-zi\nrêks êf-FU-dit DJÊN-tsi-um."
      },
      {
        "pt": "Dado a nós, nascido para nós,\nde uma Virgem Imaculada,\npassou sua vida neste mundo\nsemeando a Palavra (Boa Nova)\ne selou o tempo deste exílio\ncom entrega admirável.",
        "la": "Nobis datus, nobis natus\nex intacta Virgine,\net in mundo conversatus,\nsparso verbi semine,\nsui moras incolatus\nmiro clausit ordine.",
        "pr": "NÓ-bis DÁ-tus, NÓ-bis NÁ-tus\nêks‿in-TÁK-ta VIR-dji-nê,\nét‿in MUN-dô kôn-vêr-SÁ-tus,\nSPÁR-sô VÉR-bi SÉ-mi-nê,\nSU-i MÓ-ras in-kô-LÁ-tus\nMI-rô KLÁU-zit ÓR-di-nê."
      },
      {
        "pt": "Na noite da Última Ceia,\nreunido aos seus escolhidos,\ncumprindo toda a Lei,\nconforme o que foi prescrito,\ndeu-se, por suas próprias mãos,\ncomo alimento para todos eles.",
        "la": "In supremae nocte cenae\nrecumbens cum fratribus,\nobservata lege plene\ncibis in legalibus,\ncibum turbae duodenae\nse dat suis manibus.",
        "pr": "in su-PRÉ-mê NÓK-tê TCHÉ-nê\nrê-KUM-bêns kum FRÁ-tri-bus,\nôb-sêr-VÁ-ta LÉ-djê PLÊ-nê\nTCHI-bis in lê-GÁ-li-bus,\nTCHI-bum TUR-bê du-ô-DÉ-nê\nsê dat SU-is MÁ-ni-bus."
      },
      {
        "pt": "O Verbo é feito Carne no pão verdadeiro,\nconvertido pela Palavra,\ne o vinho puro se faz Sangue de Cristo.\nE se falha a razão (para reconhecer este mistério)\nbasta apenas a fé\npara confirmar (este mistério) num coração sincero.",
        "la": "Verbum caro panem verum\nverbo carnem efficit,\nfitque sanguis Christi merum,\net, si sensus deficit,\nad firmandum cor sincerum\nsola fides sufficit.",
        "pr": "VÉR-bum KÁ-rô PÁ-nêm VÉ-rum\nVÉR-bô KÁR-nêm ÉF-fi-tchit,\nFIT-küê SÁN-güis KRIS-ti MÉ-rum,\nét, si SÊN-sus DÉ-fi-tchit,\nad fir-MÁN-dum kôr sin-TCHÉ-rum\nSÓ-la FI-dês SUF-fi-tchit."
      },
      {
        "secao": "Tantum Ergo",
        "secaoLatim": "Tantum ergo Sacramentum"
      },
      {
        "pt": "Tão sublime Sacramento\nveneramos prostrados:\ne que a antiga lei\nceda lugar ao novo rito;\na fé venha suprir\na fraqueza dos sentidos.",
        "la": "Tantum ergo Sacramentum\nveneremur cernui,\net antiquum documentum\nnovo cedat ritui;\npraestet fides supplementum\nsensuum defectui.",
        "pr": "TÁN-tum‿ÉR-gô sa-kra-MÊN-tum\nvê-nê-RÉ-mur TCHÉR-nu-i,\nét‿an-TI-küum dô-ku-MÊN-tum\nNÓ-vô TCHÉ-dat RI-tu-i;\nPRÉS-têt FI-dês sup-plê-MÊN-tum\nSÊN-su-um dê-FÉK-tu-i."
      },
      {
        "pt": "Ao Pai e ao Filho\nlouvor e glória,\nsaudação, honra, virtude\nassim como a bênção.\nAo que de ambos procede (Espírito Santo)\nsejam dados os mesmos louvores.\nAmém.",
        "la": "Genitori Genitoque\nlaus et iubilatio,\nsalus, honor, virtus quoque\nsit et benedictio;\nprocedenti ab utroque\ncompar sit laudatio.\nAmen.",
        "pr": "djê-ni-TÓ-ri djê-ni-TÓ-küê\nLÁUS ét iu-bi-LÁ-tsi-ô,\nSÁ-lus, Ó-nôr, VIR-tus KÜÓ-küê\nsit ét bê-nê-DIK-tsi-ô;\nprô-tchê-DÊN-ti‿ab‿u-TRÓ-küê\nKÔM-par sit lau-DÁ-tsi-ô.\nÁ-mên."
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
        "pr": "DÉ-us, PÁ-têr NÓS-têr, ÓF-fê-rô TI-bi TÓ-tum unk DI-êm:"
      },
      {
        "pt": "minhas orações e obras, meus pensamentos e palavras, minhas alegrias e sofrimentos;",
        "la": "orationes et opera mea, cogitationes et verba mea, gaudia et dolores meos;",
        "pr": "ô-ra-tsi-Ó-nês ét‿Ó-pê-ra MÉ-a, kô-dji-ta-tsi-Ó-nês ét VÉR-ba MÉ-a, GÁU-di-a‿ét dô-LÓ-rês MÉ-ôs;"
      },
      {
        "pt": "todo o meu coração, com seus afetos e afeições;",
        "la": "totum cor meum cum suis affectibus et amoribus;",
        "pr": "TÓ-tum kôr MÉ-um kum SU-is af-FÉK-ti-bus ét‿a-MÓ-ri-bus;"
      },
      {
        "pt": "toda a minha alma e meu entendimento;",
        "la": "totam animam meam et intellectum meum;",
        "pr": "TÓ-tam Á-ni-mam MÉ-am ét‿in-têl-LÉK-tum MÉ-um;"
      },
      {
        "pt": "todas as minhas penitências, sacrifícios e todo o meu amor.",
        "la": "omnes paenitentias, sacrificia et omnem amorem meum.",
        "pr": "ÔM-nês pê-ni-TÊN-tsi-as, sa-kri-FI-tchi-a‿ét ÔM-nêm a-MÓ-rêm MÉ-um."
      },
      {
        "pt": "Ofereço-Vos tudo isso por meio das mãos maternais de Maria, minha querida Mãe,",
        "la": "Haec omnia tibi offero per maternas manus Mariae, carissimae Matris meae,",
        "pr": "êk‿ÔM-ni-a TI-bi ÓF-fê-rô pêr ma-TÉR-nas MÁ-nus ma-RI-ê, ka-RIS-si-mê MÁ-tris MÉ-ê,"
      },
      {
        "pt": "pois sou inteiramente dela e pertenço a Jesus por suas mãos.",
        "la": "quia totus eius sum et per manus eius ad Iesum pertineo.",
        "pr": "KÜI-a TÓ-tus É-ius sum ét pêr MÁ-nus É-ius ad IÉ-zum pêr-TI-nê-ô."
      },
      {
        "pt": "Recebei este oferecimento em reparação de nossas ofensas",
        "la": "Suscipe hanc oblationem in reparationem offensionum nostrarum",
        "pr": "SU-shi-pê‿ank ô-bla-tsi-Ó-nêm in rê-pa-ra-tsi-Ó-nêm ôf-fên-si-Ó-num nôs-TRÁ-rum"
      },
      {
        "pt": "e em união com o Coração de Vosso Filho, meu Amado Jesus Cristo,",
        "la": "et in unione cum Corde Filii tui, dilecti mei Iesu Christi,",
        "pr": "ét‿in u-ni-Ó-nê kum KÓR-dê FI-li-i TU-i, di-LÉK-ti MÉ-i IÉ-zu KRIS-ti,"
      },
      {
        "pt": "que continua a oferecer-Se a Vós na Eucaristia pela salvação do mundo.",
        "la": "qui in Eucharistia pro mundi salute tibi se offerre non desinit.",
        "pr": "küi‿in ê-u-ka-RIS-ti-a prô MUN-di sa-LU-tê TI-bi sê ôf-FÉR-rê nôn DÉ-zi-nit."
      },
      {
        "pt": "Confio à Santíssima Virgem a disposição dos frutos espirituais das minhas boas obras,",
        "la": "Beatissimae Virgini committo dispositionem fructuum spiritualium bonorum operum meorum,",
        "pr": "bê-a-TIS-si-mê VIR-dji-ni kôm-MIT-tô dis-pô-zi-tsi-Ó-nêm FRUK-tu-um spi-ri-tu-Á-li-um bô-NÓ-rum Ó-pê-rum mê-Ó-rum,"
      },
      {
        "pt": "para que sejam aplicados segundo a Vossa santa vontade e para a Vossa maior glória.",
        "la": "ut secundum sanctam voluntatem tuam et ad maiorem gloriam tuam applicentur.",
        "pr": "ut sê-KUN-dum SÁNK-tam vô-lun-TÁ-têm TU-am ét‿ad ma-IÓ-rêm GLÓ-ri-am TU-am ap-pli-TCHÊN-tur."
      },
      {
        "pt": "Espírito Santo, meu íntimo Amigo, que guiastes Jesus em sua missão terrena,",
        "la": "Spiritus Sancte, intime Amice mi, qui Iesum in terrena eius missione duxisti,",
        "pr": "SPI-ri-tus SÁNK-tê, IN-ti-mê a-MI-tchê mi, küi IÉ-zum in têr-RÉ-na É-ius mis-si-Ó-nê duk-SIS-ti,"
      },
      {
        "pt": "sede meu guia, minha luz e meu amparo neste dia.",
        "la": "esto dux meus, lux mea et praesidium meum hodie.",
        "pr": "ÉS-tô duks MÉ-us, luks MÉ-a‿ét prê-ZI-di-um MÉ-um Ó-di-ê."
      },
      {
        "pt": "Ensinai-me a escutar Vossa voz, a corresponder às Vossas inspirações",
        "la": "Doce me vocem tuam audire, inspirationibus tuis respondere",
        "pr": "DÓ-tchê mê VÓ-tchêm TU-am au-DI-rê, ins-pi-ra-tsi-Ó-ni-bus TU-is rês-pôn-DÉ-rê"
      },
      {
        "pt": "e a ser testemunha do amor do Pai, seguindo os passos de Jesus.",
        "la": "et amoris Patris testem esse, vestigia Iesu sequendo.",
        "pr": "ét‿a-MÓ-ris PÁ-tris TÉS-têm ÉS-sê, vês-TI-dji-a IÉ-zu sê-KÜÊN-dô."
      },
      {
        "pt": "Com Maria, Mãe de Jesus, Mãe da Igreja e minha preciosa Mãe,",
        "la": "Cum Maria, Matre Iesu, Matre Ecclesiae et pretiosa Matre mea,",
        "pr": "kum ma-RI-a, MÁ-trê IÉ-zu, MÁ-trê ê-KLÉ-zi-ê‿ét prê-tsi-Ó-za MÁ-trê MÉ-a,"
      },
      {
        "pt": "uni-me à missão de Vosso Filho e rezo especialmente pelas intenções que o Santo Padre confia à Igreja neste mês:",
        "la": "coniunge me missioni Filii tui, et praesertim oro pro intentionibus quas Summus Pontifex hoc mense Ecclesiae committit:",
        "pr": "kôn-IUN-djê mê mis-si-Ó-ni FI-li-i TU-i, ét prê-ZÉR-tim Ó-rô prô in-tên-tsi-Ó-ni-bus küas SUM-mus pôn-TI-fêks ôk MÊN-sê ê-KLÉ-zi-ê kôm-MIT-tit:"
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
        "pr": "ô PI-ê IÉ-zu, di-MIT-tê NÓ-bis DÉ-bi-ta NÓS-tra, LI-bê-ra nôs ab I-nhê in-FÉR-ni, PÉR-duk in TCHÉ-lum ÔM-nês Á-ni-mas, prê-ZÉR-tim IL-las, küê MÁK-si-mê in-DI-djênt mi-zê-ri-KÓR-di-ê TU-ê."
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
        "pr": "SÁNK-tus DÉ-us, SÁNK-tus FÓR-tis, SÁNK-tus im-môr-TÁ-lis, mi-zê-RÉ-rê NÓ-bis ét tô-TSI-us MUN-di."
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "pt": "Ó Sangue e Água que jorrastes do Coração de Jesus como fonte de misericórdia para nós, eu confio em Vós!",
        "la": "O Sanguis et Aqua, qui ex Corde Iesu ut fons misericordiae pro nobis scaturisti, confido in te!",
        "pr": "ô SÁN-güis ét‿Á-küa, küi êks KÓR-dê IÉ-zu ut fôns mi-zê-ri-KÓR-di-ê prô NÓ-bis ska-tu-RIS-ti, kôn-FI-dô‿in tê!"
      }
    ],
    "dezena": [
      {
        "pt": "Eterno Pai, eu Vos ofereço o Corpo e Sangue, Alma e Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.",
        "la": "Pater aeterne, offero tibi Corpus et Sanguinem, Animam et Divinitatem dilectissimi Filii tui, Domini nostri Iesu Christi, in propitiationem pro peccatis nostris et totius mundi.",
        "pr": "PÁ-têr ê-TÉR-nê, ÓF-fê-rô TI-bi KÓR-pus ét SÁN-güi-nêm, Á-ni-mam ét di-vi-ni-TÁ-têm di-lêk-TIS-si-mi FI-li-i TU-i, DÓ-mi-ni NÓS-tri IÉ-zu KRIS-ti, in prô-pi-tsi-a-tsi-Ó-nêm prô pêk-KÁ-tis NÓS-tris ét tô-TSI-us MUN-di."
      },
      {
        "pt": "Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.",
        "la": "Pro dolorosa eius passione, miserere nobis et totius mundi.",
        "pr": "prô dô-lô-RÓ-za É-ius pas-si-Ó-nê, mi-zê-RÉ-rê NÓ-bis ét tô-TSI-us MUN-di."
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
        "pr": "ô IÉ-zu kru-tchi-FIK-sê! ad PÉ-dês TU-ôs prô-vô-LU-ti, ôf-FÉ-ri-mus TI-bi LÁ-kri-mas IL-li-us küê, tam kôm-pa-tsi-ÊN-ti a-MÓ-rê, tê‿in VI-a dô-lô-RÓ-za kal-VÁ-ri-ê kô-mi-TÁ-ta‿êst."
      },
      {
        "pt": "Fazei, ó bom Mestre, que nós saibamos aproveitar as lições que elas nos dão,",
        "la": "Fac, o bone Magister, ut lectiones quas ipsae nobis praebent in fructum convertere sciamus,",
        "pr": "fak, ô BÓ-nê ma-DJIS-têr, ut lêk-tsi-Ó-nês küas IP-sê NÓ-bis PRÉ-bênt in FRUK-tum kôn-VÉR-tê-rê shi-Á-mus,"
      },
      {
        "pt": "para que, na terra, realizando a vossa santíssima vontade, possamos um dia, no céu, vos louvar por toda a eternidade. Amém.",
        "la": "ut, in terra sanctissimam voluntatem tuam implentes, te in caelo per omnem aeternitatem laudare aliquando possimus. Amen.",
        "pr": "ut, in TÉR-ra sank-TIS-si-mam vô-lun-TÁ-têm TU-am im-PLÊN-tês, tê‿in TCHÉ-lô pêr ÔM-nêm ê-têr-ni-TÁ-têm lau-DÁ-rê‿a-li-KÜÁN-dô pôs-SI-mus. Á-mên."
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
        "pr": "ô IÉ-zu, RÉS-pi-tchê LÁ-kri-mas IL-li-us küê tê MÁK-si-mê‿in TÉR-ra DI-lêk-sit, ét MÁK-si-mê‿in TCHÉ-lô DI-li-djit."
      },
      {
        "rotulo": "Nas contas pequenas"
      },
      {
        "pt": "Ó Jesus, atendei às nossas súplicas, pelas lágrimas de vossa Mãe Santíssima.",
        "la": "O Iesu, exaudi preces nostras per lacrimas sanctissimae Matris tuae.",
        "pr": "ô IÉ-zu, êk-SÁU-di PRÉ-tchês NÓS-tras pêr LÁ-kri-mas sank-TIS-si-mê MÁ-tris TU-ê."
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
        "pr": "ô IÉ-zu, RÉS-pi-tchê LÁ-kri-mas IL-li-us küê tê MÁK-si-mê‿in TÉR-ra DI-lêk-sit, ét MÁK-si-mê‿in TCHÉ-lô DI-li-djit."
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
        "pr": "ô ma-RI-a, MÁ-têr a-MÓ-ris, dô-LÓ-rum ét mi-zê-ri-KÓR-di-ê, tê SUP-pli-tchês rô-GÁ-mus: PRÉ-tchês TU-as NÓS-tris ad-IUN-djê,"
      },
      {
        "pt": "a fim de que Jesus, vosso divino Filho, a quem nos dirigimos em nome de vossas lágrimas maternas, atenda as nossas preces",
        "la": "ut Iesus, divinus Filius tuus, ad quem in nomine maternarum lacrimarum tuarum confugimus, preces nostras exaudiat,",
        "pr": "ut IÉ-zus, di-VI-nus FI-li-us TU-us, ad küêm‿in NÓ-mi-nê ma-têr-NÁ-rum la-kri-MÁ-rum tu-Á-rum kôn-FU-dji-mus, PRÉ-tchês NÓS-tras êk-SÁU-di-at,"
      },
      {
        "pt": "e se digne conceder-nos, com as graças que lhe pedimos, a coroa da vida eterna. Amém.",
        "la": "et cum gratiis quas ab eo petimus, coronam vitae aeternae nobis largiri dignetur. Amen.",
        "pr": "ét kum GRÁ-tsi-is küas ab‿É-ô PÉ-ti-mus, kô-RÓ-nam VI-tê ê-TÉR-nê NÓ-bis lar-DJI-ri di-NHÉ-tur. Á-mên."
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
        "pr": "ma-NHI-fi-kat\nÁ-ni-ma MÉ-a DÓ-mi-num,\nét‿êk-sul-TÁ-vit SPI-ri-tus MÉ-us\nin DÉ-ô sal-va-TÓ-rê MÉ-ô,"
      },
      {
        "pt": "pois ele viu a pequenez de sua serva,\ndesde agora as gerações hão de chamar-me de bendita.",
        "la": "quia respexit humilitatem ancillae suae.\nEcce enim ex hoc beatam me dicent omnes generationes,",
        "pr": "KÜI-a rês-PÉK-sit u-mi-li-TÁ-têm an-TCHIL-lê SU-ê.\nÉT-tchê‿É-nim êks‿ôk bê-Á-tam mê DI-tchênt ÔM-nês djê-nê-ra-tsi-Ó-nês,"
      },
      {
        "pt": "O Poderoso fez em mim maravilhas\ne Santo é o seu nome!",
        "la": "quia fecit mihi magna, qui potens est,\net sanctum nomen eius,",
        "pr": "KÜI-a FÉ-tchit MI-ki MÁ-nha, küi PÓ-têns êst,\nét SÁNK-tum NÓ-mên É-ius,"
      },
      {
        "pt": "Seu amor, de geração em geração,\nchega a todos que o respeitam;",
        "la": "et misericordia eius in progenies et progenies\ntimentibus eum.",
        "pr": "ét mi-zê-ri-KÓR-di-a‿É-ius in prô-DJÉ-ni-ês ét prô-DJÉ-ni-ês\nti-MÊN-ti-bus É-um."
      },
      {
        "pt": "Demonstrou o poder de seu braço,\ndispersou os orgulhosos.",
        "la": "Fecit potentiam in brachio suo,\ndispersit superbos mente cordis sui;",
        "pr": "FÉ-tchit pô-TÊN-tsi-am in BRÁ-ki-ô SU-ô,\ndis-PÉR-sit su-PÉR-bôs MÊN-tê KÓR-dis SU-i;"
      },
      {
        "pt": "Derrubou os poderosos de seus tronos\ne os humildes exaltou.",
        "la": "deposuit potentes de sede\net exaltavit humiles;",
        "pr": "dê-PÓ-zu-it pô-TÊN-tês dê SÉ-dê\nét‿êk-sal-TÁ-vit U-mi-lês;"
      },
      {
        "pt": "De bens saciou os famintos,\ne despediu, sem nada, os ricos.",
        "la": "esurientes implevit bonis\net divites dimisit inanes.",
        "pr": "ê-zu-ri-ÊN-tês im-PLÉ-vit BÓ-nis\nét DI-vi-tês di-MI-zit i-NÁ-nês."
      },
      {
        "pt": "Acolheu Israel, seu servidor,\nfiel ao seu amor,",
        "la": "Suscepit Israel puerum suum,\nrecordatus misericordiae,",
        "pr": "su-SHÉ-pit IZ-ra-êl PU-ê-rum SU-um,\nrê-kôr-DÁ-tus mi-zê-ri-KÓR-di-ê,"
      },
      {
        "pt": "como havia prometido aos nossos pais,\nem favor de Abraão e de seus filhos para sempre.",
        "la": "sicut locutus est ad patres nostros,\nAbraham et semini eius in saecula.",
        "pr": "SI-cut lô-KU-tus‿êst ad PÁ-três NÓS-trôs,\nÁ-bra-am ét SÉ-mi-ni‿É-ius in SÉ-ku-la."
      },
      {
        "pt": "Glória ao Pai e ao Filho e ao Espírito Santo.\nComo era no princípio, agora e sempre. Amém.",
        "la": "Gloria Patri et Filio\net Spiritui Sancto.\nSicut erat in principio, et nunc et semper,\net in saecula saeculorum. Amen.",
        "pr": "GLÓ-ri-a PÁ-tri‿ét FI-li-ô\nét spi-RI-tu-i SÁNK-tô.\nSI-cut‿É-rat‿in prin-TCHI-pi-ô, ét nunk‿ét SÊM-pêr,\nét‿in SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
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
        "pr": "VÉ-ni, SÁNK-tê SPI-ri-tus,\nRÉ-plê tu-Ó-rum KÓR-da fi-DÉ-li-um,\nét TU-i a-MÓ-ris in‿É-is I-nhêm at-TCHÊN-dê."
      },
      {
        "pt": "Enviai o Vosso Espírito e tudo será criado.",
        "la": "Emitte Spiritum tuum et creabuntur.",
        "pr": "ê-MIT-tê SPI-ri-tum TU-um ét krê-a-BUN-tur.",
        "vr": "V"
      },
      {
        "pt": "E renovareis a face da terra.",
        "la": "Et renovabis faciem terrae.",
        "pr": "ét rê-nô-VÁ-bis FÁ-tchi-êm TÉR-rê.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ô-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo,",
        "la": "Deus, qui corda fidelium Sancti Spiritus illustratione docuisti,",
        "pr": "DÉ-us, küi KÓR-da fi-DÉ-li-um SÁNK-ti SPI-ri-tus il-lus-tra-tsi-Ó-nê dô-KÜIS-ti,"
      },
      {
        "pt": "fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos da sua consolação.",
        "la": "da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere.",
        "pr": "da NÓ-bis in‿ê-Ó-dêm SPI-ri-tu RÉK-ta SÁ-pê-rê, ét dê‿É-ius SÊM-pêr kôn-sô-la-tsi-Ó-nê gau-DÉ-rê."
      },
      {
        "pt": "Por Cristo Senhor Nosso. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "pêr KRIS-tum DÓ-mi-num NÓS-trum. Á-mên."
      },
      {
        "secao": "Vinde, Espírito Criador",
        "secaoLatim": "Veni, Creator Spiritus"
      },
      {
        "pt": "Vinde, Espírito Criador,\nvisitai as almas dos Vossos,\nenchei de graça celestial\nos corações que criastes.",
        "la": "Veni, Creator Spiritus,\nmentes tuorum visita,\nimple superna gratia,\nquae tu creasti pectora.",
        "pr": "VÉ-ni, krê-Á-tôr SPI-ri-tus,\nMÊN-tês tu-Ó-rum VI-zi-ta,\nIM-plê su-PÉR-na GRÁ-tsi-a,\nküê tu krê-ÁS-ti PÉK-tô-ra."
      },
      {
        "pt": "Sois o Divino Consolador,\no dom do Deus Altíssimo,\nfonte viva, o fogo, a caridade,\na unção dos espirituais.",
        "la": "Qui diceris Paraclitus,\ndonum Dei altissimi,\nfons vivus, ignis, caritas,\net spiritalis unctio.",
        "pr": "küi DI-tchê-ris pa-RÁ-kli-tus,\nDÓ-num DÊ-i al-TIS-si-mi,\nfôns VI-vus, I-nhis, KÁ-ri-tas,\nét spi-ri-TÁ-lis UNK-tsi-ô."
      },
      {
        "pt": "Com os Vossos sete dons,\nsois o dedo da direita de Deus,\nsolene promessa do Pai,\ninspirando nossas palavras.",
        "la": "Tu septiformis munere,\ndextrae Dei tu digitus,\ntu rite promissum Patris,\nsermone ditans guttura.",
        "pr": "tu sêp-ti-FÓR-mis MU-nê-rê,\nDÉKS-trê DÊ-i tu DI-dji-tus,\ntu RI-tê prô-MIS-sum PÁ-tris,\nsêr-MÓ-nê DI-tans GUT-tu-ra."
      },
      {
        "pt": "Acendei a luz nos sentidos;\ninsuflai o amor nos corações,\namparai na constante virtude\na nossa carne enfraquecida.",
        "la": "Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.",
        "pr": "at-TCHÊN-dê LU-mên SÊN-si-bus,\nin-FUN-dê‿a-MÓ-rêm KÓR-di-bus,\nin-FIR-ma NÓS-tri KÓR-pô-ris\nvir-TU-tê FIR-mans PÉR-pê-ti."
      },
      {
        "pt": "Afastai para longe o inimigo,\ntrazei-nos prontamente a paz;\nassim guiados por Vós\nevitaremos todo o mal.",
        "la": "Hostem repellas longius,\npacemque dones protinus;\nductore sic te praevio\nvitemus omne noxium.",
        "pr": "ÓS-têm rê-PÉL-las LÔN-dji-us,\npa-TCHÊM-küê DÓ-nês PRÓ-ti-nus;\nduk-TÓ-rê sik tê PRÉ-vi-ô\nvi-TÉ-mus ÔM-nê NÓK-si-um."
      },
      {
        "pt": "Por Vós explicar-se-á o Pai,\ne conheceremos o Filho;\ndai-nos crer sempre em Vós,\nEspírito do Pai e do Filho.",
        "la": "Per te sciamus da Patrem,\nnoscamus atque Filium,\nteque utriusque Spiritum\ncredamus omni tempore.",
        "pr": "pêr tê shi-Á-mus da PÁ-trêm,\nnôs-KÁ-mus ÁT-küê FI-li-um,\nTÉ-küê u-tri-US-küê SPI-ri-tum\nkrê-DÁ-mus ÔM-ni TÊM-pô-rê."
      },
      {
        "pt": "Glória ao Pai, Senhor,\nao Filho que ressuscitou,\nassim como ao Consolador,\npor todos os séculos. Amém.",
        "la": "Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula.\nAmen.",
        "pr": "DÉ-ô PÁ-tri sit GLÓ-ri-a,\nét FI-li-ô, küi‿a MÓR-tu-is\nsur-RÉK-sit, ak pa-RÁ-kli-tô,\nin sê-ku-LÓ-rum SÉ-ku-la.\nÁ-mên."
      },
      {
        "pt": "Enviai, Senhor, o vosso Espírito e tudo será criado.",
        "la": "Emitte Spiritum tuum et creabuntur.",
        "pr": "ê-MIT-tê SPI-ri-tum TU-um ét krê-a-BUN-tur.",
        "vr": "V"
      },
      {
        "pt": "E renovareis a face da terra.",
        "la": "Et renovabis faciem terrae.",
        "pr": "ét rê-nô-VÁ-bis FÁ-tchi-êm TÉR-rê.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ô-RÉ-mus."
      },
      {
        "pt": "Ó Deus, que ilustrastes os corações dos fiéis com as luzes do Espírito Santo,",
        "la": "Deus, qui corda fidelium Sancti Spiritus illustratione docuisti,",
        "pr": "DÉ-us, küi KÓR-da fi-DÉ-li-um SÁNK-ti SPI-ri-tus il-lus-tra-tsi-Ó-nê dô-KÜIS-ti,"
      },
      {
        "pt": "dai-nos, pelo mesmo Espírito, procurar o que é reto, e nos alegrarmos sempre com a sua consolação.",
        "la": "da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere.",
        "pr": "da NÓ-bis in‿ê-Ó-dêm SPI-ri-tu RÉK-ta SÁ-pê-rê, ét dê‿É-ius SÊM-pêr kôn-sô-la-tsi-Ó-nê gau-DÉ-rê."
      },
      {
        "pt": "Por Jesus Cristo Nosso Senhor. Amém.",
        "la": "Per Christum Dominum nostrum. Amen.",
        "pr": "pêr KRIS-tum DÓ-mi-num NÓS-trum. Á-mên."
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
        "pr": "Á-ni-ma ma-RI-ê, sank-TI-fi-ka mê."
      },
      {
        "pt": "Coração de Maria, inflamai-me.",
        "la": "Cor Mariae, inflamma me.",
        "pr": "kôr ma-RI-ê, in-FLÁM-ma mê."
      },
      {
        "pt": "Mãos de Maria, amparai-me.",
        "la": "Manus Mariae, sustenta me.",
        "pr": "MÁ-nus ma-RI-ê, sus-TÊN-ta mê."
      },
      {
        "pt": "Olhos imaculados de Maria, olhai-me.",
        "la": "Oculi immaculati Mariae, respicite me.",
        "pr": "Ó-ku-li‿im-ma-ku-LÁ-ti ma-RI-ê, rês-PI-tchi-tê mê."
      },
      {
        "pt": "Lábios de Maria, falai-me.",
        "la": "Labia Mariae, loquimini mihi.",
        "pr": "LÁ-bi-a ma-RI-ê, lô-KÜI-mi-ni MI-ki."
      },
      {
        "pt": "Dores de Maria, fortalecei-me.",
        "la": "Dolores Mariae, confortate me.",
        "pr": "dô-LÓ-rês ma-RI-ê, kôn-fôr-TÁ-tê mê."
      },
      {
        "pt": "Ó doce Maria, atendei-me.",
        "la": "O dulcis Maria, exaudi me.",
        "pr": "ô DUL-tchis ma-RI-a, êk-SÁU-di mê."
      },
      {
        "pt": "No coração de Jesus, escondei-me.",
        "la": "In Corde Iesu absconde me.",
        "pr": "in KÓR-dê IÉ-zu abs-KÔN-dê mê."
      },
      {
        "pt": "Não permitais que de vós me afaste.",
        "la": "Ne permittas me a te separari.",
        "pr": "nê pêr-MIT-tas mê‿a tê sê-pa-RÁ-ri."
      },
      {
        "pt": "Dos meus inimigos, defendei-me.",
        "la": "Ab inimicis meis defende me.",
        "pr": "ab‿i-ni-MI-tchis MÉ-is dê-FÊN-dê mê."
      },
      {
        "pt": "Na hora da morte, chamai-me",
        "la": "In hora mortis meae voca me",
        "pr": "in Ó-ra MÓR-tis MÉ-ê VÓ-ka mê"
      },
      {
        "pt": "e levai-me para o meu querido Jesus,",
        "la": "et duc me ad dilectum meum Iesum,",
        "pr": "ét duk mê ad di-LÉK-tum MÉ-um IÉ-zum,"
      },
      {
        "pt": "para convosco O amar e louvar",
        "la": "ut tecum eum amem et laudem",
        "pr": "ut TÉ-kum É-um Á-mêm ét LÁU-dêm"
      },
      {
        "pt": "por todos os séculos dos séculos.",
        "la": "in saecula saeculorum.",
        "pr": "in SÉ-ku-la sê-ku-LÓ-rum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên."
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
        "pr": "Á-ni-ma KRIS-ti, sank-TI-fi-ka mê."
      },
      {
        "pt": "Corpo de Cristo, salvai-me.",
        "la": "Corpus Christi, salva me.",
        "pr": "KÓR-pus KRIS-ti, SÁL-va mê."
      },
      {
        "pt": "Sangue de Cristo, inebriai-me.",
        "la": "Sanguis Christi, inebria me.",
        "pr": "SÁN-güis KRIS-ti, i-NÉ-bri-a mê."
      },
      {
        "pt": "Água do lado de Cristo, lavai-me.",
        "la": "Aqua lateris Christi, lava me.",
        "pr": "Á-küa LÁ-tê-ris KRIS-ti, LÁ-va mê."
      },
      {
        "pt": "Paixão de Cristo, confortai-me.",
        "la": "Passio Christi, conforta me.",
        "pr": "PÁS-si-ô KRIS-ti, kôn-FÓR-ta mê."
      },
      {
        "pt": "Ó bom Jesus, ouvi-me.",
        "la": "O bone Iesu, exaudi me.",
        "pr": "ô BÓ-nê IÉ-zu, êk-SÁU-di mê."
      },
      {
        "pt": "Dentro de Vossas chagas, escondei-me.",
        "la": "Intra tua vulnera absconde me.",
        "pr": "IN-tra TU-a VUL-nê-ra abs-KÔN-dê mê."
      },
      {
        "pt": "Não permitais que me separe de Vós.",
        "la": "Ne permittas me separari a te.",
        "pr": "nê pêr-MIT-tas mê sê-pa-RÁ-ri‿a tê."
      },
      {
        "pt": "Do espírito maligno, defendei-me.",
        "la": "Ab hoste maligno defende me.",
        "pr": "ab‿ÓS-tê ma-LI-nhô dê-FÊN-dê mê."
      },
      {
        "pt": "Na hora da morte, chamai-me",
        "la": "In hora mortis meae voca me.",
        "pr": "in Ó-ra MÓR-tis MÉ-ê VÓ-ka mê."
      },
      {
        "pt": "e mandai-me ir para Vós,",
        "la": "Et iube me venire ad te,",
        "pr": "ét IU-bê mê vê-NI-rê‿ad tê,"
      },
      {
        "pt": "para que com os vossos Santos Vos louve",
        "la": "ut cum Sanctis tuis laudem te",
        "pr": "ut kum SÁNK-tis TU-is LÁU-dêm tê"
      },
      {
        "pt": "por todos os séculos dos séculos.",
        "la": "in saecula saeculorum.",
        "pr": "in SÉ-ku-la sê-ku-LÓ-rum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên."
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
        "pr": "a-DÓ-rô tê dê-VÓ-tê, LÁ-têns DÉ-i-tas,\nküê sub is fi-GU-ris VÉ-rê LÁ-ti-tas:\nTI-bi sê kôr MÉ-um TÓ-tum su-BI-i-tchit,\nKÜI-a tê kôn-TÊM-plans TÓ-tum DÉ-fi-tchit."
      },
      {
        "pt": "A vista, o tato, o gosto falham com relação a Vós,\nmas, somente em vos ouvir, em tudo creio.\nCreio em tudo aquilo que disse o Filho de Deus,\nnada mais verdadeiro que esta Palavra de Verdade.",
        "la": "Visus, tactus, gustus in te fallitur,\nsed auditu solo tuto creditur;\ncredo quidquid dixit Dei Filius:\nnil hoc verbo veritatis verius.",
        "pr": "VI-zus, TÁK-tus, GUS-tus in tê FÁL-li-tur,\nsêd au-DI-tu SÓ-lô TU-tô KRÉ-di-tur;\nKRÉ-dô KÜID-küid DIK-sit DÊ-i FI-li-us:\nnil ôk VÉR-bô vê-ri-TÁ-tis VÉ-ri-us."
      },
      {
        "pt": "Na cruz, estava oculta somente a vossa Divindade,\nmas aqui, oculta-se também a vossa Humanidade.\nEu, contudo, crendo e professando ambas,\npeço aquilo que pediu o ladrão arrependido.",
        "la": "In cruce latebat sola Deitas,\nat hic latet simul et humanitas;\nambo tamen credens atque confitens,\npeto quod petivit latro paenitens.",
        "pr": "in KRU-tchê la-TÉ-bat SÓ-la DÉ-i-tas,\nat ik LÁ-têt SI-mul ét u-MÁ-ni-tas;\nÁM-bô TÁ-mên KRÉ-dêns ÁT-küê KÔN-fi-têns,\nPÉ-tô küôd pê-TI-vit LÁ-trô PÉ-ni-têns."
      },
      {
        "pt": "Não vejo, como Tomé, as vossas chagas;\nentretanto, vos confesso meu Senhor e meu Deus.\nFazei que eu sempre creia mais em Vós,\nem vós esperar e vos amar.",
        "la": "Plagas, sicut Thomas, non intueor;\nDeum tamen meum te confiteor;\nfac me tibi semper magis credere,\nin te spem habere, te diligere.",
        "pr": "PLÁ-gas, SI-cut TÓ-mas, nôn in-TU-ê-ôr;\nDÉ-um TÁ-mên MÉ-um tê kôn-FI-tê-ôr;\nfak mê TI-bi SÊM-pêr MÁ-djis KRÉ-dê-rê,\nin tê spêm a-BÉ-rê, tê di-LI-djê-rê."
      },
      {
        "pt": "Ó memorial da morte do Senhor,\nPão vivo que dá vida aos homens,\nfazei que minha alma viva de Vós,\ne que a ela seja sempre doce este saber.",
        "la": "O memoriale mortis Domini!\nPanis vivus, vitam praestans homini,\npraesta meae menti de te vivere\net te illi semper dulce sapere.",
        "pr": "ô mê-mô-ri-Á-lê MÓR-tis DÓ-mi-ni!\nPÁ-nis VI-vus, VI-tam PRÉS-tans Ó-mi-ni,\nPRÉS-ta MÉ-ê MÊN-ti dê tê VI-vê-rê\nét tê IL-li SÊM-pêr DUL-tchê SÁ-pê-rê."
      },
      {
        "pt": "Senhor Jesus, bondoso pelicano,\nlava-me, eu que sou imundo, em teu sangue,\npois que uma única gota faz salvar\ntodo o mundo e apagar todo pecado.",
        "la": "Pie pellicane, Iesu Domine,\nme immundum munda tuo sanguine,\ncuius una stilla salvum facere\ntotum mundum quit ab omni scelere.",
        "pr": "PI-ê pêl-li-KÁ-nê, IÉ-zu DÓ-mi-nê,\nmê‿im-MUN-dum MUN-da TU-ô SÁN-güi-nê,\nKU-ius U-na STIL-la SÁL-vum FÁ-tchê-rê\nTÓ-tum MUN-dum küit ab‿ÔM-ni SHÉ-lê-rê."
      },
      {
        "pt": "Ó Jesus, que velado agora vejo,\npeço que se realize aquilo que tanto desejo:\nque eu veja claramente vossa face revelada,\nque eu seja feliz contemplando a vossa glória.\nAmém.",
        "la": "Iesu, quem velatum nunc aspicio,\noro fiat illud quod tam sitio:\nut te revelata cernens facie,\nvisu sim beatus tuae gloriae.\nAmen.",
        "pr": "IÉ-zu, küêm vê-LÁ-tum nunk‿as-PI-tchi-ô,\nÓ-rô FI-at IL-lud küôd tam SI-tsi-ô:\nut tê rê-vê-LÁ-ta TCHÉR-nêns FÁ-tchi-ê,\nVI-zu sim bê-Á-tus TU-ê GLÓ-ri-ê.\nÁ-mên."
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
        "pr": "ên‿É-gô, ô BÓ-nê‿ét dul-TCHIS-si-mê IÉ-zu, ÁN-tê kôns-PÉK-tum TU-um DJÉ-ni-bus mê prô-VÓL-vô, ak MÁK-si-mô Á-ni-mi ar-DÓ-rê tê Ó-rô‿ÁT-küê ôb-TÉS-tôr,"
      },
      {
        "pt": "que vos digneis gravar em meu coração os mais vivos sentimentos de fé, de esperança e de caridade, de verdadeiro arrependimento de meus pecados e vontade firmíssima de me emendar,",
        "la": "ut meum in cor vividos fidei, spei et caritatis sensus, atque veram peccatorum meorum paenitentiam, eaque emendandi firmissimam voluntatem velis imprimere;",
        "pr": "ut MÉ-um in kôr VI-vi-dôs FI-dê-i, SPÉ-i‿ét ka-ri-TÁ-tis SÊN-sus, ÁT-küê VÉ-ram pêk-ka-TÓ-rum mê-Ó-rum pê-ni-TÊN-tsi-am, ê-Á-küê ê-mên-DÁN-di fir-MIS-si-mam vô-lun-TÁ-têm VÉ-lis im-PRI-mê-rê;"
      },
      {
        "pt": "enquanto com sincero afeto e íntima dor de coração considero e medito em vossas cinco chagas,",
        "la": "dum magno animi affectu et dolore tua quinque vulnera mecum ipse considero ac mente contemplor,",
        "pr": "dum MÁ-nhô Á-ni-mi af-FÉK-tu‿ét dô-LÓ-rê TU-a KÜIN-küê VUL-nê-ra MÉ-kum IP-sê kôn-SI-dê-rô‿ak MÊN-tê kôn-TÊM-plôr,"
      },
      {
        "pt": "tendo bem presentes aquelas palavras que o Profeta Davi já dizia de Vós, ó bom Jesus:",
        "la": "illud prae oculis habens, quod iam in ore ponebat tuo David propheta de te, o bone Iesu:",
        "pr": "IL-lud prê‿Ó-ku-lis Á-bêns, küôd iam in‿Ó-rê pô-NÉ-bat TU-ô DÁ-vid prô-FÉ-ta dê tê, ô BÓ-nê IÉ-zu:"
      },
      {
        "pt": "“Transpassaram minhas mãos e meus pés, e contaram todos os meus ossos” (cf. Sl 22,16b-17b).",
        "la": "“Foderunt manus meas et pedes meos: dinumeraverunt omnia ossa mea.”",
        "pr": "fô-DÉ-runt MÁ-nus MÉ-as ét PÉ-dês MÉ-ôs: di-nu-mê-ra-VÉ-runt ÔM-ni-a ÓS-sa MÉ-a."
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
        "pr": "SÁNK-ta‿ét im-ma-ku-LÁ-ta VIR-djô, NUL-la VÉR-ba LÁU-dê TU-a DI-nha sunt:\npêr tê rê-TCHÉ-pi-mus sal-va-TÓ-rêm MUN-di, IÉ-zum KRIS-tum, DÓ-mi-num NÓS-trum."
      },
      {
        "rotulo": "Oferecimento"
      },
      {
        "pt": "Ó piedosíssima Virgem Maria, purificai nossos lábios e nossos corações, para que possamos, dignamente, recitar a coroa de vossas alegrias.",
        "la": "O piissima Virgo Maria, munda labia et corda nostra, ut coronam gaudiorum tuorum digne recitare valeamus.",
        "pr": "ô pi-IS-si-ma VIR-djô ma-RI-a, MUN-da LÁ-bi-a‿ét KÓR-da NÓS-tra, ut kô-RÓ-nam gau-di-Ó-rum tu-Ó-rum DI-nhê rê-tchi-TÁ-rê va-lê-Á-mus."
      },
      {
        "pt": "Nós vo-la oferecemos, para gloriar-vos, para implorar vosso auxílio, pelas necessidades da Igreja e de nosso País, para satisfazer em tudo a justiça divina.",
        "la": "Eam tibi offerimus ad te glorificandam, ad auxilium tuum implorandum, pro necessitatibus Ecclesiae et patriae nostrae, et ut divinae iustitiae in omnibus satisfaciamus.",
        "pr": "É-am TI-bi ôf-FÉ-ri-mus ad tê glô-ri-fi-KÁN-dam, ad‿auk-SI-li-um TU-um im-plô-RÁN-dum, prô nê-tchês-si-TÁ-ti-bus ê-KLÉ-zi-ê‿ét PÁ-tri-ê NÓS-trê, ét ut di-VI-nê ius-TI-tsi-ê‿in ÔM-ni-bus sa-tis-fa-tchi-Á-mus."
      },
      {
        "pt": "Nós nos unimos a todas as intenções do Sagrado Coração de Jesus e do vosso Coração Imaculado.",
        "la": "Omnibus intentionibus Sacri Cordis Iesu et Immaculati Cordis tui nos coniungimus.",
        "pr": "ÔM-ni-bus in-tên-tsi-Ó-ni-bus SÁ-kri KÓR-dis IÉ-zu‿ét im-ma-ku-LÁ-ti KÓR-dis TU-i nôs kôn-IUN-dji-mus."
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
        "pr": "mê-mô-RÁ-rê, ô pi-IS-si-ma VIR-djô ma-RI-a, nôn ÉS-sê au-DI-tum a SÉ-ku-lô, KÜÊM-küam ad TU-a kur-RÊN-têm prê-ZI-di-a, TU-a im-plô-RÁN-têm auk-SI-li-a, TU-a pê-TÊN-têm suf-FRÁ-dji-a, ÉS-sê dê-rê-LIK-tum."
      },
      {
        "pt": "Animado eu, pois, de igual confiança, a Vós, Virgem entre todas singular, como a Mãe recorro, de Vós me valho, e, gemendo sob o peso dos meus pecados, me prostro aos Vossos pés.",
        "la": "Ego tali animatus confidentia, ad te, Virgo virginum, Mater, curro, ad te venio, coram te gemens peccator assisto.",
        "pr": "É-gô TÁ-li a-ni-MÁ-tus kôn-fi-DÊN-tsi-a, ad tê, VIR-djô VIR-dji-num, MÁ-têr, KUR-rô, ad tê VÉ-ni-ô, KÓ-ram tê DJÉ-mêns pêk-KÁ-tôr as-SIS-tô."
      },
      {
        "pt": "Não desprezeis as minhas súplicas, ó Mãe do Filho de Deus humanado, mas dignai-Vos de as ouvir propícia e de me alcançar o que Vos rogo. Amém.",
        "la": "Noli, Mater Verbi, verba mea despicere, sed audi propitia et exaudi. Amen.",
        "pr": "NÓ-li, MÁ-têr VÉR-bi, VÉR-ba MÉ-a dês-PI-tchê-rê, sêd ÁU-di prô-PI-tsi-a‿ét êk-SÁU-di. Á-mên."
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
        "pr": "al-TIS-si-mê, ôm-NI-pô-têns, BÓ-nê DÓ-mi-nê,\nTU-ê sunt LÁU-dês, GLÓ-ri-a‿ét Ó-nôr ét‿ÔM-nis bê-nê-DIK-tsi-ô.\nTI-bi SÓ-li, al-TIS-si-mê, kôn-VÉ-ni-unt,\nét NUL-lus Ó-mô DI-nhus êst tê nô-mi-NÁ-rê."
      },
      {
        "pt": "Louvado sejas, meu Senhor, com todas as tuas criaturas,\nespecialmente o nobre irmão sol,\nque faz o dia e com ele nos ilumina.\nÉ belo e radiante num grande esplendor:\ncarrega a tua face.",
        "la": "Laudatus sis, mi Domine, cum universis creaturis tuis,\npraesertim domino fratre sole,\nqui dies est, et illuminas nos per ipsum.\nEt ipse pulcher et radians cum magno splendore:\nde te, Altissime, gerit significationem.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-nê, kum u-ni-VÉR-sis krê-a-TU-ris TU-is,\nprê-ZÉR-tim DÓ-mi-nô FRÁ-trê SÓ-lê,\nküi DI-ês êst, ét‿il-LU-mi-nas nôs pêr IP-sum.\nét IP-sê PUL-kêr ét RÁ-di-ans kum MÁ-nhô splên-DÓ-rê:\ndê tê, al-TIS-si-mê, DJÉ-rit si-nhi-fi-ka-tsi-Ó-nêm."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela irmã lua e as estrelas,\nque no céu formaste, claras e preciosas e belas.",
        "la": "Laudatus sis, mi Domine, per sororem lunam et stellas:\nin caelo formasti illas claras et pretiosas et pulchras.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-nê, pêr sô-RÓ-rêm LU-nam ét STÉL-las:\nin TCHÉ-lô fôr-MÁS-ti IL-las KLÁ-ras ét prê-tsi-Ó-zas ét PUL-kras."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelo irmão vento,\npelo ar nublado e sereno e todo o clima,\ndonde tiram sustento as tuas criaturas.",
        "la": "Laudatus sis, mi Domine, per fratrem ventum\net per aerem et nubilum et serenum et omne tempus,\nper quod creaturis tuis das sustentamentum.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-nê, pêr FRÁ-trêm VÊN-tum\nét pêr Á-ê-rêm ét NU-bi-lum ét sê-RÉ-num ét‿ÔM-nê TÊM-pus,\npêr küôd krê-a-TU-ris TU-is das sus-tên-ta-MÊN-tum."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela irmã água,\nque é muito útil e humilde e preciosa e casta.",
        "la": "Laudatus sis, mi Domine, per sororem aquam,\nquae multum utilis est et humilis et pretiosa et casta.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-nê, pêr sô-RÓ-rêm Á-küam,\nküê MUL-tum U-ti-lis êst ét‿U-mi-lis ét prê-tsi-Ó-za‿ét KÁS-ta."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelo irmão fogo,\ncom que a noite se alumia,\npois ele é belo e alegre e vigoroso e forte.",
        "la": "Laudatus sis, mi Domine, per fratrem ignem,\nper quem illuminas noctem:\net ipse pulcher est et iucundus et robustus et fortis.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-nê, pêr FRÁ-trêm I-nhêm,\npêr küêm il-LU-mi-nas NÓK-têm:\nét IP-sê PUL-kêr êst ét iu-KUN-dus ét rô-BUS-tus ét FÓR-tis."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pela nossa irmã mãe terra,\nque nos sustenta e governa\ne produz diversos frutos com flores furta-cores e ervas.",
        "la": "Laudatus sis, mi Domine, per sororem nostram matrem terram,\nquae nos sustentat et gubernat,\net producit diversos fructus cum coloratis floribus et herba.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-nê, pêr sô-RÓ-rêm NÓS-tram MÁ-trêm TÉR-ram,\nküê nôs sus-TÊN-tat ét gu-BÉR-nat,\nét prô-DU-tchit di-VÉR-sôs FRUK-tus kum kô-lô-RÁ-tis FLÓ-ri-bus ét‿ÉR-ba."
      },
      {
        "pt": "Louvado sejas, meu Senhor, pelos que perdoam por teu amor\ne suportam doenças e aflições.\nFelizes aqueles que as sustentam em paz,\npois por ti, Altíssimo, serão coroados.",
        "la": "Laudatus sis, mi Domine, per illos qui parcunt propter amorem tuum\net sustinent infirmitatem et tribulationem.\nBeati qui ea sustinebunt in pace,\nquia a te, Altissime, coronabuntur.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-nê, pêr IL-lôs küi PÁR-kunt PRÓP-têr a-MÓ-rêm TU-um\nét SUS-ti-nênt in-fir-mi-TÁ-têm ét tri-bu-la-tsi-Ó-nêm.\nbê-Á-ti küi‿É-a sus-ti-NÉ-bunt in PÁ-tchê,\nKÜI-a‿a tê, al-TIS-si-mê, kô-rô-na-BUN-tur."
      },
      {
        "pt": "Louvado sejas, meu Senhor, por nossa irmã a morte corporal,\nda qual ninguém que vive pode escapar.\nAi daqueles que morrem em pecados mortais,\nfelizes os que ela achar na tua santíssima vontade,\npois a morte segunda não lhes fará mal.",
        "la": "Laudatus sis, mi Domine, per sororem nostram mortem corporalem,\nquam nullus homo vivens potest effugere:\nvae illis qui morientur in peccatis mortalibus;\nbeati quos inveniet in tuis sanctissimis voluntatibus,\nquia mors secunda non faciet illis malum.",
        "pr": "lau-DÁ-tus sis, mi DÓ-mi-nê, pêr sô-RÓ-rêm NÓS-tram MÓR-têm kôr-pô-RÁ-lêm,\nküam NUL-lus Ó-mô VI-vêns PÓ-têst êf-FU-djê-rê:\nvê IL-lis küi mô-ri-ÊN-tur in pêk-KÁ-tis môr-TÁ-li-bus;\nbê-Á-ti küôs in-VÉ-ni-êt in TU-is sank-TIS-si-mis vô-lun-TÁ-ti-bus,\nKÜI-a môrs sê-KUN-da nôn FÁ-tchi-êt IL-lis MÁ-lum."
      },
      {
        "pt": "Louvai e bendizei ao meu Senhor,\ne agradecei e servi-o com toda humildade.",
        "la": "Laudate et benedicite Domino meo et gratias agite\net servite ei cum magna humilitate.",
        "pr": "lau-DÁ-tê‿ét bê-nê-DI-tchi-tê DÓ-mi-nô MÉ-ô‿ét GRÁ-tsi-as Á-dji-tê\nét sêr-VI-tê‿É-i kum MÁ-nha u-mi-li-TÁ-tê."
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
        "pr": "MÁ-têr mi-ZÉ-ri-kôrs, SÊM-pêr NÓ-bis in mê-MÓ-ri-am RÉ-vô-ka dô-LÓ-rês FI-li-i TU-i IÉ-zu."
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
        "pr": "in NÓ-mi-nê PÁ-tris, ét FI-li-i, ét SPI-ri-tus SÁNK-ti. Á-mên."
      },
      {
        "rotulo": "Oferecimento"
      },
      {
        "pt": "Meu Deus, eu Vos ofereço este Terço para Vossa glória, para honrar a Vossa Santa Mãe, a Virgem Santíssima, para partilhar e meditar o seu sofrimento.",
        "la": "Deus meus, offero tibi hanc coronam ad gloriam tuam, ad honorandam sanctam Matrem tuam, beatissimam Virginem, ut eius dolores participem et mediter.",
        "pr": "DÉ-us MÉ-us, ÓF-fê-rô TI-bi ank kô-RÓ-nam ad GLÓ-ri-am TU-am, ad ô-nô-RÁN-dam SÁNK-tam MÁ-trêm TU-am, bê-a-TIS-si-mam VIR-dji-nêm, ut É-ius dô-LÓ-rês par-TI-tchi-pêm ét MÉ-di-têr."
      },
      {
        "pt": "Humildemente Vos peço que me concedais o verdadeiro arrependimento de todos os meus pecados.",
        "la": "Humiliter te rogo ut mihi veram omnium peccatorum meorum paenitentiam concedas.",
        "pr": "u-MI-li-têr tê RÓ-gô ut MI-ki VÉ-ram ÔM-ni-um pêk-ka-TÓ-rum mê-Ó-rum pê-ni-TÊN-tsi-am kôn-TCHÉ-das."
      },
      {
        "pt": "Dai-me sabedoria e humildade, para que possa receber todas as indulgências contidas nesta oração.",
        "la": "Da mihi sapientiam et humilitatem, ut omnes indulgentias huic orationi adnexas consequi valeam.",
        "pr": "da MI-ki sa-pi-ÊN-tsi-am ét u-mi-li-TÁ-têm, ut‿ÔM-nês in-dul-GÊN-tsi-as U-ik ô-ra-tsi-Ó-ni ad-NÉK-sas KÔN-sê-küi va-LÉ-am."
      },
      {
        "rotulo": "Ato de contrição"
      },
      {
        "pt": "Ó meu Deus, estou muito arrependido de Vos ter ofendido e detesto todos os meus pecados,",
        "la": "Deus meus, vehementer me paenitet te offendisse, et omnia peccata mea detestor,",
        "pr": "DÉ-us MÉ-us, vê-ê-MÊN-têr mê PÉ-ni-têt tê ôf-fên-DIS-sê, ét‿ÔM-ni-a pêk-KÁ-ta MÉ-a dê-TÉS-tôr,"
      },
      {
        "pt": "porque temo a perda do Céu e as dores do Inferno, mas sobretudo porque ofendem a Vós, meu Deus, que sois todo bom e merecedor de todo o meu amor.",
        "la": "quia caeli amissionem et inferni poenas timeo, sed praesertim quia te offendunt, Deus meus, qui es omnino bonus et omni amore meo dignus.",
        "pr": "KÜI-a TCHÉ-li a-mis-si-Ó-nêm ét‿in-FÉR-ni PÉ-nas TI-mê-ô, sêd prê-ZÉR-tim KÜI-a tê ôf-FÊN-dunt, DÉ-us MÉ-us, küi ês‿ÔM-ni-nô BÓ-nus ét‿ÔM-ni a-MÓ-rê MÉ-ô DI-nhus."
      },
      {
        "pt": "Resolvo firmemente, com a ajuda da Vossa graça, confessar os meus pecados, fazer penitência e emendar a minha vida. Amém.",
        "la": "Firmiter propono, adiuvante gratia tua, peccata mea confiteri, paenitentiam agere et vitam meam emendare. Amen.",
        "pr": "FIR-mi-têr prô-PÓ-nô, ad-iu-VÁN-tê GRÁ-tsi-a TU-a, pêk-KÁ-ta MÉ-a kôn-fi-TÉ-ri, pê-ni-TÊN-tsi-am Á-djê-rê‿ét VI-tam MÉ-am ê-mên-DÁ-rê. Á-mên."
      },
      {
        "incluir": "ave-maria",
        "vezes": "3 vezes"
      },
      {
        "pt": "Mãe Misericordiosa, lembrai-nos sempre as Dores do vosso Filho Jesus.",
        "la": "Mater misericors, semper nobis in memoriam revoca dolores Filii tui Iesu.",
        "pr": "MÁ-têr mi-ZÉ-ri-kôrs, SÊM-pêr NÓ-bis in mê-MÓ-ri-am RÉ-vô-ka dô-LÓ-rês FI-li-i TU-i IÉ-zu."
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
        "pr": "rê-DJI-na MÁR-ti-rum, kôr TU-um MUL-tum PÁS-sum‿êst. RÓ-gô tê, pêr MÉ-ri-ta la-kri-MÁ-rum küas is TÊM-pô-ri-bus têr-ri-BI-li-bus ét dô-lô-RÓ-zis fu-DIS-ti,"
      },
      {
        "pt": "que me alcanceis, a mim e a todos os pecadores do mundo, a graça da sinceridade e do arrependimento completo. Amém.",
        "la": "ut mihi et omnibus mundi peccatoribus gratiam sinceritatis et plenae paenitentiae impetres. Amen.",
        "pr": "ut MI-ki‿ét ÔM-ni-bus MUN-di pêk-ka-TÓ-ri-bus GRÁ-tsi-am sin-tchê-ri-TÁ-tis ét PLÊ-nê pê-ni-TÊN-tsi-ê‿IM-pê-três. Á-mên."
      },
      {
        "pt": "Maria, que foi concebida sem pecado e que sofreu por nós, rogai por nós.",
        "la": "Maria, sine peccato concepta, quae pro nobis passa es, ora pro nobis.",
        "pr": "ma-RI-a, SI-nê pêk-KÁ-tô kôn-TCHÉP-ta, küê prô NÓ-bis PÁS-sa‿ês, Ó-ra prô NÓ-bis."
      },
      {
        "rubrica": "(3 vezes)",
        "vezes": true
      },
      {
        "pt": "Em nome do Pai, do Filho e do Espírito Santo. Amém.",
        "la": "In nomine Patris, et Filii, et Spiritus Sancti. Amen.",
        "pr": "in NÓ-mi-nê PÁ-tris, ét FI-li-i, ét SPI-ri-tus SÁNK-ti. Á-mên."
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
        "pr": "sub TU-um prê-ZI-di-um kôn-FU-dji-mus, SÁNK-ta DÊ-i djê-NÉ-triks;"
      },
      {
        "pt": "não desprezeis as nossas súplicas em nossas necessidades;",
        "la": "nostras deprecationes ne despicias in necessitatibus nostris;",
        "pr": "NÓS-tras dê-prê-ka-tsi-Ó-nês nê dês-PI-tchi-as‿in nê-tchês-si-TÁ-ti-bus NÓS-tris;"
      },
      {
        "pt": "mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita.",
        "la": "sed a periculis cunctis libera nos semper, Virgo gloriosa et benedicta.",
        "pr": "sêd‿a pê-RI-cu-lis KUNK-tis LI-bê-ra nôs SÊM-pêr, VIR-djô glô-ri-Ó-za‿ét bê-nê-DIK-ta."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên.",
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
        "pr": "TU-us TÓ-tus‿É-gô sum, ét‿ÔM-ni-a MÉ-a TU-a sunt."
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
        "pr": "ô-RÉ-mus prô pôn-TI-fi-tchê NÓS-trô lê-Ó-nê.",
        "vr": "V"
      },
      {
        "pt": "Que o Senhor o conserve, lhe dê vida, o faça feliz na terra e não o entregue à vontade de seus inimigos.",
        "la": "Dominus conservet eum, et vivificet eum, et beatum faciat eum in terra, et non tradat eum in animam inimicorum eius.",
        "pr": "DÓ-mi-nus kôn-SÉR-vêt É-um, ét vi-VI-fi-tchêt É-um, ét bê-Á-tum FÁ-tchi-at É-um in TÉR-ra, ét nôn TRÁ-dat É-um in Á-ni-mam i-ni-mi-KÓ-rum É-ius.",
        "vr": "R"
      },
      {
        "pt": "Tu és Pedro.",
        "la": "Tu es Petrus.",
        "pr": "tu ês PÉ-trus.",
        "vr": "V"
      },
      {
        "pt": "E sobre esta pedra edificarei a minha Igreja.",
        "la": "Et super hanc petram aedificabo Ecclesiam meam.",
        "pr": "ét SU-pêr ank PÉ-tram ê-di-fi-KÁ-bô ê-KLÉ-zi-am MÉ-am.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ô-RÉ-mus."
      },
      {
        "pt": "Ó Deus, pastor e guia de todos os fiéis, olhai benignamente para o vosso servo Leão, que quisestes colocar à frente da vossa Igreja como pastor.",
        "la": "Deus, omnium fidelium pastor et rector, famulum tuum Leonem, quem pastorem Ecclesiae tuae praeesse voluisti, propitius respice:",
        "pr": "DÉ-us, ÔM-ni-um fi-DÉ-li-um PÁS-tôr ét RÉK-tôr, FÁ-mu-lum TU-um lê-Ó-nêm, küêm pas-TÓ-rêm ê-KLÉ-zi-ê TU-ê prê-ÉS-sê vô-lu-IS-ti, prô-PI-tsi-us RÉS-pi-tchê:"
      },
      {
        "pt": "Concedei-lhe, nós vos pedimos, que, por sua palavra e exemplo, faça progredir na virtude aqueles que lhe foram confiados,",
        "la": "da ei, quaesumus, verbo et exemplo, quibus praeest, proficere:",
        "pr": "da É-i, KÜÉ-zu-mus, VÉR-bô‿ét êk-SÊM-plô, KÜI-bus PRÉ-êst, prô-FI-tchê-rê:"
      },
      {
        "pt": "para que alcance a vida eterna juntamente com o rebanho que lhe foi confiado.",
        "la": "ut ad vitam, una cum grege sibi credito, perveniat sempiternam.",
        "pr": "ut ad VI-tam, U-na kum GRÉ-djê SI-bi KRÉ-di-tô, pêr-VÉ-ni-at sêm-pi-TÉR-nam."
      },
      {
        "pt": "Por Cristo, nosso Senhor.",
        "la": "Per Christum, Dominum nostrum.",
        "pr": "pêr KRIS-tum, DÓ-mi-num NÓS-trum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên.",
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
        "pr": "mê-MÊN-tô, ô mi-zê-ri-kôr-DIS-si-mê IÉ-zu, tê PÁ-trêm ÉS-sê bê-ni-NHIS-si-mum ét ÉR-ga FI-li-ôs TU-ôs tê-NÉR-ri-mum."
      },
      {
        "pt": "Certo de vosso infinito amor, entrego-me ao Vosso coração, com alegria e doce confiança em minhas súplicas, segundo vossas palavras:",
        "la": "Infiniti amoris tui certus, Cordi tuo me trado, cum gaudio et dulci fiducia in precibus meis, secundum verba tua:",
        "pr": "in-fi-NI-ti a-MÓ-ris TU-i TCHÉR-tus, KÓR-di TU-ô mê TRÁ-dô, kum GÁU-di-ô‿ét DUL-tchi fi-DU-tchi-a‿in PRÉ-tchi-bus MÉ-is, sê-KUN-dum VÉR-ba TU-a:"
      },
      {
        "pt": "“Pedi e recebereis. Buscai e achareis. Batei e abrir-se-vos-á.”",
        "la": "“Petite, et accipietis; quaerite, et invenietis; pulsate, et aperietur vobis.”",
        "pr": "PÉ-ti-tê, ét at-tchi-pi-É-tis; KÜÉ-ri-tê, ét in-vê-ni-É-tis; pul-SÁ-tê, ét a-pê-ri-É-tur VÓ-bis."
      },
      {
        "pt": "Eu bato, procuro e peço esta graça que me é tão necessária, pela intenção de Maria, minha Mãe e Senhora.",
        "la": "Ego pulso, quaero et peto hanc gratiam mihi tam necessariam, ad intentionem Mariae, Matris et Dominae meae.",
        "pr": "É-gô PUL-sô, KÜÉ-rô ét PÉ-tô ank GRÁ-tsi-am MI-ki tam nê-tchês-SÁ-ri-am, ad in-tên-tsi-Ó-nêm ma-RI-ê, MÁ-tris ét DÓ-mi-nê MÉ-ê."
      },
      {
        "pt": "Tudo para maior glória de Deus e bem de vossos filhos. Amém.",
        "la": "Omnia ad maiorem Dei gloriam et filiorum tuorum bonum. Amen.",
        "pr": "ÔM-ni-a ad ma-IÓ-rêm DÊ-i GLÓ-ri-am ét fi-li-Ó-rum tu-Ó-rum BÓ-num. Á-mên."
      },
      {
        "rotulo": "Jaculatória"
      },
      {
        "pt": "Sagrado Coração de Jesus, eu confio em vós.",
        "la": "Sacratissimum Cor Iesu, in te confido.",
        "pr": "sa-kra-TIS-si-mum kôr IÉ-zu, in tê kôn-FI-dô."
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
        "pr": "a-PÉ-ri-am LÁ-bi-a MÉ-a\ndê RÉ-bus lu-GU-bri-bus,\nut suf-fra-GÁ-ri VÁ-lê-am\nfi-DÉ-li-bus dê-FUNK-tis."
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tô MI-ki prô-PI-tsi-us,\nsal-VÁ-tôr MUN-di,\nét a-ni-MÁ-bus SÁNK-tis\ndê LÁ-ku prô-FUN-dô."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a tê\nPRÔMP-tam sa-LU-têm,\nprê-ZÉR-tim IL-lis\nküê KU-rê NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pêr tê,\nIÉ-zu, SUM-mum BÓ-num,\niam rê-küi-ÉS-kant\nin ê-TÉR-num. Á-mên."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Cristo\nEm vossa Paixão,\nRedentor das almas\nDos filhos de Adão.",
        "la": "Salve, Christe,\nin tua Passione,\nRedemptor animarum\nfiliorum Adae.",
        "pr": "SÁL-vê, KRIS-tê,\nin TU-a pas-si-Ó-nê,\nrê-DÊMP-tôr a-ni-MÁ-rum\nfi-li-Ó-rum Á-dê."
      },
      {
        "pt": "Por tal benefício\nPúblico e notório,\nSocorrei as almas\nLá no Purgatório.",
        "la": "Per tantum beneficium,\npublicum et notum,\nsubveni animabus\nquae sunt in Purgatorio.",
        "pr": "pêr TÁN-tum bê-nê-FI-tchi-um,\nPU-bli-kum ét NÓ-tum,\nSUB-vê-ni a-ni-MÁ-bus\nküê sunt in pur-ga-TÓ-ri-ô."
      },
      {
        "pt": "Não entreis com elas,\nSenhor, em juízo,\nPara que não tenham\nTotal prejuízo.",
        "la": "Ne intres cum illis,\nDomine, in iudicium,\nne patiantur\nplenum detrimentum.",
        "pr": "nê IN-três kum IL-lis,\nDÓ-mi-nê, in iu-DI-tchi-um,\nnê PÁ-tsi-an-tur\nPLÊ-num dê-tri-MÊN-tum."
      },
      {
        "pt": "Porque na presença\nDo Crucificado,\nNenhum dos viventes\nÉ justificado.",
        "la": "Quia in conspectu\nCrucifixi\nnemo viventium\niustificatur.",
        "pr": "KÜI-a in kôns-PÉK-tu\nkru-tchi-FIK-si\nNÉ-mô vi-VÊN-tsi-um\nius-ti-fi-KÁ-tur."
      },
      {
        "pt": "Pelo sacrifício\nDa Sagrada Missa,\nNão useis com elas\nDa vossa justiça.",
        "la": "Per sacrificium\nsacrae Missae\nne utaris cum illis\niustitia tua.",
        "pr": "pêr sa-kri-FI-tchi-um\nSÁ-krê MIS-sê\nnê U-ta-ris kum IL-lis\nius-TI-tsi-a TU-a."
      },
      {
        "pt": "Com as tristes almas,\nMeu Senhor, usai\nDas misericórdias\nDe Deus, vosso Pai.",
        "la": "Cum animabus tristibus,\nDomine mi, utere\nmisericordiis\nDei Patris tui.",
        "pr": "kum a-ni-MÁ-bus TRIS-ti-bus,\nDÓ-mi-nê mi, U-tê-rê\nmi-zê-ri-KÓR-di-is\nDÊ-i PÁ-tris TU-i."
      },
      {
        "pt": "Vós sois o Cordeiro\nTodo ensanguentado,\nPara o bem das almas\nTão sacrificado.",
        "la": "Tu es Agnus\ntotus cruentatus,\npro bono animarum\ntam immolatus.",
        "pr": "tu ês Á-nhus\nTÓ-tus kru-ên-TÁ-tus,\nprô BÓ-nô a-ni-MÁ-rum\ntam im-mô-LÁ-tus."
      },
      {
        "pt": "Supra o vosso Sangue,\nPrecioso e Santo,\nO dever das almas,\nQue padecem tanto.",
        "la": "Suppleat Sanguis tuus,\npretiosus et sanctus,\ndebitum animarum\nquae tantum patiuntur.",
        "pr": "SUP-plê-at SÁN-güis TU-us,\nprê-tsi-Ó-zus ét SÁNK-tus,\nDÉ-bi-tum a-ni-MÁ-rum\nküê TÁN-tum pa-tsi-UN-tur."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "rô-DJÉ-mus DÉ-um\nLU-tchêm ê-TÉR-nam\nprô I-is küi DÓR-mi-unt\nin KRIS-tô IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-nê DÉ-us mi,\nank dê-prê-ka-tsi-Ó-nêm\nprô a-ni-MÁ-bus\nküê sunt in pur-ga-TÓ-ri-ô."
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
        "pr": "ôm-NI-pô-têns ét mi-ZÉ-ri-kôrs DÉ-us ét DÓ-mi-nê NÓS-têr, su-PRÉ-mê dô-mi-NÁ-tôr vi-VÓ-rum ét môr-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pêr in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, ét pêr MÁ-nha MÉ-ri-ta SÊM-pêr VIR-dji-nis ma-RI-ê, MÁ-tris É-ius, ét pêr ÔM-ni-a MÉ-ri-ta bê-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kôn-TCHÉ-dê prô-PI-tsi-us VÉ-ni-am pê-NÁ-rum küas MÉ-rênt Á-ni-mê fi-DÉ-li-um dê-funk-TÓ-rum, prô KÜI-bus as PRÉ-tchês FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-tê ét in mi-zê-ri-KÓR-di-a TU-a su-SHÉP-tê, ê-TÉR-na GLÓ-ri-a FRU-i VÁ-lê-ant, pêr ÔM-ni-a SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "secao": "Prima (Laudes)",
        "secaoLatim": "Ad Primam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tô MI-ki prô-PI-tsi-us,\nsal-VÁ-tôr MUN-di,\nét a-ni-MÁ-bus SÁNK-tis\ndê LÁ-ku prô-FUN-dô."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a tê\nPRÔMP-tam sa-LU-têm,\nprê-ZÉR-tim IL-lis\nküê KU-rê NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pêr tê,\nIÉ-zu, SUM-mum BÓ-num,\niam rê-küi-ÉS-kant\nin ê-TÉR-num. Á-mên."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Excelso\nSenhor compassivo,\nDas almas que penam\nEntre o fogo vivo.",
        "la": "Salve, excelse\nDomine misericors\nanimarum quae puniuntur\nin igne vivo.",
        "pr": "SÁL-vê, êks-TCHÉL-sê\nDÓ-mi-nê mi-ZÉ-ri-kôrs\na-ni-MÁ-rum küê pu-ni-UN-tur\nin I-nhê VI-vô."
      },
      {
        "pt": "Segundo Batismo,\nLhes dai, meu Senhor,\nBatismo de fogo\nPurificador.",
        "la": "Secundum baptisma\nda eis, Domine mi,\nbaptisma ignis\npurificantis.",
        "pr": "sê-KUN-dum bap-TIS-ma\nda É-is, DÓ-mi-nê mi,\nbap-TIS-ma I-nhis\npu-ri-fi-KÁN-tis."
      },
      {
        "pt": "Como em Babilônia\nOs três inocentes,\nSó de vós se lembram\nNas chamas ardentes.",
        "la": "Sicut in Babylone\ntres innocentes,\ntui solius memores sunt\nin flammis ardentibus.",
        "pr": "SI-kut in ba-bi-LÓ-nê\ntrês in-nô-TCHÊN-tês,\nTU-i sô-LI-us MÉ-mô-rês sunt\nin FLÁM-mis ar-DÊN-ti-bus."
      },
      {
        "pt": "Só a vossa clemência\nAs pode remir\nDo fogo que arde\nSem as consumir.",
        "la": "Sola clementia tua\neas potest redimere\nab igne qui ardet\nnec eas consumit.",
        "pr": "SÓ-la klê-MÊN-tsi-a TU-a\nÉ-as PÓ-têst rê-DI-mê-rê\nab I-nhê küi ÁR-dêt\nnêk É-as kôn-SU-mit."
      },
      {
        "pt": "Fogo que formastes\nCom tais predicados\nPara expiação\nDos nossos pecados.",
        "la": "Ignis quem formasti\ntalibus virtutibus\nad expiationem\npeccatorum nostrorum.",
        "pr": "I-nhis küêm fôr-MÁS-ti\nTÁ-li-bus vir-TU-ti-bus\nad êks-pi-a-tsi-Ó-nêm\npêk-ka-TÓ-rum nôs-TRÓ-rum."
      },
      {
        "pt": "Muito mais ativo\nQue o calor do sol,\nPior que uma frágua,\nQue um vivo crisol.",
        "la": "Multo acrior\nquam calor solis,\npeior quam fornax,\nquam ardens crucibulum.",
        "pr": "MUL-tô Á-kri-ôr\nküam KÁ-lôr SÓ-lis,\nPÉ-iôr küam FÓR-naks,\nküam ÁR-dêns kru-TCHI-bu-lum."
      },
      {
        "pt": "Supra o vosso Sangue,\nQue é tão meritório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\nqui tam meritorius est,\ndebitum animarum\nquae sunt in Purgatorio.",
        "pr": "SUP-plê-at SÁN-güis TU-us,\nküi tam mê-ri-TÓ-ri-us êst,\nDÉ-bi-tum a-ni-MÁ-rum\nküê sunt in pur-ga-TÓ-ri-ô."
      },
      {
        "pt": "Aplacai das chamas\nTambém o calor,\nDaquele tremendo\nFogo expiador.",
        "la": "Mitiga flammarum\netiam ardorem\nillius tremendi\nignis expiantis.",
        "pr": "MI-ti-ga flam-MÁ-rum\nÉ-tsi-am ar-DÓ-rêm\nil-LI-us trê-MÊN-di\nI-nhis êks-pi-ÁN-tis."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "rô-DJÉ-mus DÉ-um\nLU-tchêm ê-TÉR-nam\nprô I-is küi DÓR-mi-unt\nin KRIS-tô IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-nê DÉ-us mi,\nank dê-prê-ka-tsi-Ó-nêm\nprô a-ni-MÁ-bus\nküê sunt in pur-ga-TÓ-ri-ô."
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
        "pr": "ôm-NI-pô-têns ét mi-ZÉ-ri-kôrs DÉ-us ét DÓ-mi-nê NÓS-têr, su-PRÉ-mê dô-mi-NÁ-tôr vi-VÓ-rum ét môr-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pêr in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, ét pêr MÁ-nha MÉ-ri-ta SÊM-pêr VIR-dji-nis ma-RI-ê, MÁ-tris É-ius, ét pêr ÔM-ni-a MÉ-ri-ta bê-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kôn-TCHÉ-dê prô-PI-tsi-us VÉ-ni-am pê-NÁ-rum küas MÉ-rênt Á-ni-mê fi-DÉ-li-um dê-funk-TÓ-rum, prô KÜI-bus as PRÉ-tchês FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-tê ét in mi-zê-ri-KÓR-di-a TU-a su-SHÉP-tê, ê-TÉR-na GLÓ-ri-a FRU-i VÁ-lê-ant, pêr ÔM-ni-a SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "secao": "Terça",
        "secaoLatim": "Ad Tertiam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tô MI-ki prô-PI-tsi-us,\nsal-VÁ-tôr MUN-di,\nét a-ni-MÁ-bus SÁNK-tis\ndê LÁ-ku prô-FUN-dô."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a tê\nPRÔMP-tam sa-LU-têm,\nprê-ZÉR-tim IL-lis\nküê KU-rê NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pêr tê,\nIÉ-zu, SUM-mum BÓ-num,\niam rê-küi-ÉS-kant\nin ê-TÉR-num. Á-mên."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Pai\nDe misericórdia,\nOnde resplandece\nA paz e a concórdia.",
        "la": "Salve, Pater\nmisericordiae,\nin quo resplendet\npax et concordia.",
        "pr": "SÁL-vê, PÁ-têr\nmi-zê-ri-KÓR-di-ê,\nin küô rês-PLÊN-dêt\npaks ét kôn-KÓR-di-a."
      },
      {
        "pt": "Por tal excelência\nQue em vós adoramos,\nSocorrei as almas,\nPor quem suplicamos.",
        "la": "Per tantam excellentiam\nquam in te adoramus,\nsubveni animabus\npro quibus supplicamus.",
        "pr": "pêr TÁN-tam êks-tchêl-LÊN-tsi-am\nküam in tê a-dô-RÁ-mus,\nSUB-vê-ni a-ni-MÁ-bus\nprô KÜI-bus sup-pli-KÁ-mus."
      },
      {
        "pt": "Tão aferrolhadas,\nComo Manassés,\nMover não podem\nSuas mãos nem pés.",
        "la": "Tam vinctae,\nsicut Manasses,\nmovere non possunt\nmanus neque pedes.",
        "pr": "tam VINK-tê,\nSI-kut ma-NÁS-sês,\nmô-VÉ-rê nôn PÓS-sunt\nMÁ-nus NÉ-küê PÉ-dês."
      },
      {
        "pt": "Privadas de verem\nAo grande Adonai,\nSeu eterno Rei,\nSeu divino Pai.",
        "la": "Privatae visione\nmagni Adonai,\nRegis sui aeterni,\nPatris sui divini.",
        "pr": "pri-VÁ-tê vi-zi-Ó-nê\nMÁ-nhi a-dô-NÁ-i,\nRÉ-djis SU-i ê-TÉR-ni,\nPÁ-tris SU-i di-VI-ni."
      },
      {
        "pt": "Mais penalizadas\nDo que Absalão,\nPor já não gozarem\nDe Deus a visão.",
        "la": "Magis afflictae\nquam Absalom,\nquia nondum fruuntur\nDei visione.",
        "pr": "MÁ-djis af-FLIK-tê\nküam ÁB-sa-lôm,\nKÜI-a NÔN-dum fru-UN-tur\nDÊ-i vi-zi-Ó-nê."
      },
      {
        "pt": "Como o Santo Jó,\nTão amargamente\nLágrimas derramam\nPara Deus somente.",
        "la": "Sicut sanctus Iob,\ntam amare\nlacrimas fundunt\nad Deum solum.",
        "pr": "SI-kut SÁNK-tus iôb,\ntam a-MÁ-rê\nLÁ-kri-mas FUN-dunt\nad DÉ-um SÓ-lum."
      },
      {
        "pt": "Qual o Rei Profeta,\nSeus olhos aflitos\nEstão já enfermos\nPor falta de espírito.",
        "la": "Sicut Rex Propheta,\noculi earum afflicti\niam languent\nprae defectu spiritus.",
        "pr": "SI-kut rêks prô-FÉ-ta,\nÓ-ku-li ê-Á-rum af-FLIK-ti\niam LÁN-güênt\nprê dê-FÉK-tu SPI-ri-tus."
      },
      {
        "pt": "Médico divino,\nSó vossa virtude\nPode dar às almas\nEterna saúde.",
        "la": "Medice divine,\nsola virtus tua\npotest animabus dare\naeternam salutem.",
        "pr": "MÉ-di-tchê di-VI-nê,\nSÓ-la VIR-tus TU-a\nPÓ-têst a-ni-MÁ-bus DÁ-rê\nê-TÉR-nam sa-LU-têm."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "rô-DJÉ-mus DÉ-um\nLU-tchêm ê-TÉR-nam\nprô I-is küi DÓR-mi-unt\nin KRIS-tô IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-nê DÉ-us mi,\nank dê-prê-ka-tsi-Ó-nêm\nprô a-ni-MÁ-bus\nküê sunt in pur-ga-TÓ-ri-ô."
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
        "pr": "ôm-NI-pô-têns ét mi-ZÉ-ri-kôrs DÉ-us ét DÓ-mi-nê NÓS-têr, su-PRÉ-mê dô-mi-NÁ-tôr vi-VÓ-rum ét môr-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pêr in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, ét pêr MÁ-nha MÉ-ri-ta SÊM-pêr VIR-dji-nis ma-RI-ê, MÁ-tris É-ius, ét pêr ÔM-ni-a MÉ-ri-ta bê-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kôn-TCHÉ-dê prô-PI-tsi-us VÉ-ni-am pê-NÁ-rum küas MÉ-rênt Á-ni-mê fi-DÉ-li-um dê-funk-TÓ-rum, prô KÜI-bus as PRÉ-tchês FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-tê ét in mi-zê-ri-KÓR-di-a TU-a su-SHÉP-tê, ê-TÉR-na GLÓ-ri-a FRU-i VÁ-lê-ant, pêr ÔM-ni-a SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "secao": "Sexta",
        "secaoLatim": "Ad Sextam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tô MI-ki prô-PI-tsi-us,\nsal-VÁ-tôr MUN-di,\nét a-ni-MÁ-bus SÁNK-tis\ndê LÁ-ku prô-FUN-dô."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a tê\nPRÔMP-tam sa-LU-têm,\nprê-ZÉR-tim IL-lis\nküê KU-rê NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pêr tê,\nIÉ-zu, SUM-mum BÓ-num,\niam rê-küi-ÉS-kant\nin ê-TÉR-num. Á-mên."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, nosso\nDivino Mecenas,\nProtetor das almas\nQue estão entre penas.",
        "la": "Salve, noster\ndivine Maecenas,\nprotector animarum\nquae sunt in poenis.",
        "pr": "SÁL-vê, NÓS-têr\ndi-VI-nê mê-TCHÉ-nas,\nprô-TÉK-tôr a-ni-MÁ-rum\nküê sunt in PÉ-nis."
      },
      {
        "pt": "Vós sois nosso irmão\nPela humanidade,\nNosso advogado\nCom a divindade.",
        "la": "Tu es frater noster\nper humanitatem,\nadvocatus noster\napud divinitatem.",
        "pr": "tu ês FRÁ-têr NÓS-têr\npêr u-ma-ni-TÁ-têm,\nad-vô-KÁ-tus NÓS-têr\nÁ-pud di-vi-ni-TÁ-têm."
      },
      {
        "pt": "Derramai mil graças\nDessas vossas mãos\nSobre aquelas almas\nDos nossos irmãos.",
        "la": "Effunde mille gratias\nde manibus tuis\nsuper illas animas\nfratrum nostrorum.",
        "pr": "êf-FUN-dê MIL-lê GRÁ-tsi-as\ndê MÁ-ni-bus TU-is\nSU-pêr IL-las Á-ni-mas\nFRÁ-trum nôs-TRÓ-rum."
      },
      {
        "pt": "Obrai, pois, com elas,\nJá com brevidade,\nUm gasto estupendo\nDe vossa bondade.",
        "la": "Fac ergo cum illis,\niam sine mora,\nstupendam largitionem\nbonitatis tuae.",
        "pr": "fak ÉR-gô kum IL-lis,\niam SI-nê MÓ-ra,\nstu-PÊN-dam lar-dji-tsi-Ó-nêm\nbô-ni-TÁ-tis TU-ê."
      },
      {
        "pt": "Apressai as horas,\nChegai os momentos\nDe finalizarem\nSeus grandes tormentos.",
        "la": "Accelera horas,\nappropinqua momenta\nquibus finiantur\nmagna tormenta earum.",
        "pr": "at-TCHÉ-lê-ra Ó-ras,\nap-prô-PIN-küa mô-MÊN-ta\nKÜI-bus fi-ni-ÁN-tur\nMÁ-nha tôr-MÊN-ta ê-Á-rum."
      },
      {
        "pt": "Não vos recordeis\nDos tempos passados,\nQuando cometeram\nSeus grandes pecados.",
        "la": "Ne recorderis\ntemporum praeteritorum,\nquando commiserunt\npeccata sua magna.",
        "pr": "nê rê-kôr-DÉ-ris\nTÊM-pô-rum prê-tê-ri-TÓ-rum,\nKÜÁN-dô kôm-mi-ZÉ-runt\npêk-KÁ-ta SU-a MÁ-nha."
      },
      {
        "pt": "Supra o vosso Sangue,\nTão satisfatório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\ntam satisfactorius,\ndebitum animarum\nquae sunt in Purgatorio.",
        "pr": "SUP-plê-at SÁN-güis TU-us,\ntam sa-tis-fak-TÓ-ri-us,\nDÉ-bi-tum a-ni-MÁ-rum\nküê sunt in pur-ga-TÓ-ri-ô."
      },
      {
        "pt": "Acabai as vossas\nCorreções fraternas,\nPara que já gozem\nDelícias eternas.",
        "la": "Perfice tuas\ncorrectiones fraternas,\nut iam fruantur\ndeliciis aeternis.",
        "pr": "PÉR-fi-tchê TU-as\nkôr-rêk-tsi-Ó-nês fra-TÉR-nas,\nut iam fru-ÁN-tur\ndê-LI-tchi-is ê-TÉR-nis."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "rô-DJÉ-mus DÉ-um\nLU-tchêm ê-TÉR-nam\nprô I-is küi DÓR-mi-unt\nin KRIS-tô IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-nê DÉ-us mi,\nank dê-prê-ka-tsi-Ó-nêm\nprô a-ni-MÁ-bus\nküê sunt in pur-ga-TÓ-ri-ô."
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
        "pr": "ôm-NI-pô-têns ét mi-ZÉ-ri-kôrs DÉ-us ét DÓ-mi-nê NÓS-têr, su-PRÉ-mê dô-mi-NÁ-tôr vi-VÓ-rum ét môr-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pêr in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, ét pêr MÁ-nha MÉ-ri-ta SÊM-pêr VIR-dji-nis ma-RI-ê, MÁ-tris É-ius, ét pêr ÔM-ni-a MÉ-ri-ta bê-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kôn-TCHÉ-dê prô-PI-tsi-us VÉ-ni-am pê-NÁ-rum küas MÉ-rênt Á-ni-mê fi-DÉ-li-um dê-funk-TÓ-rum, prô KÜI-bus as PRÉ-tchês FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-tê ét in mi-zê-ri-KÓR-di-a TU-a su-SHÉP-tê, ê-TÉR-na GLÓ-ri-a FRU-i VÁ-lê-ant, pêr ÔM-ni-a SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "secao": "Noa",
        "secaoLatim": "Ad Nonam"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tô MI-ki prô-PI-tsi-us,\nsal-VÁ-tôr MUN-di,\nét a-ni-MÁ-bus SÁNK-tis\ndê LÁ-ku prô-FUN-dô."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a tê\nPRÔMP-tam sa-LU-têm,\nprê-ZÉR-tim IL-lis\nküê KU-rê NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pêr tê,\nIÉ-zu, SUM-mum BÓ-num,\niam rê-küi-ÉS-kant\nin ê-TÉR-num. Á-mên."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Cristo,\nPastor piedoso\nDas almas benditas\nDo lago penoso.",
        "la": "Salve, Christe,\nPastor pie\nanimarum benedictarum\nlacus poenalis.",
        "pr": "SÁL-vê, KRIS-tê,\nPÁS-tôr PI-ê\na-ni-MÁ-rum bê-nê-dik-TÁ-rum\nLÁ-kus pê-NÁ-lis."
      },
      {
        "pt": "Libertai as almas,\nPastor sempiterno,\nDaquele lugar\nJunto do inferno.",
        "la": "Libera animas,\nPastor sempiterne,\nab illo loco\niuxta infernum.",
        "pr": "LI-bê-ra Á-ni-mas,\nPÁS-tôr sêm-pi-TÉR-nê,\nab IL-lô LÓ-kô\nIUKS-ta in-FÉR-num."
      },
      {
        "pt": "Qualquer dessas almas,\nQue pena terá!\nPorque no inferno\nQuem vos louvará?",
        "la": "Quaelibet harum animarum\nquam poenam habebit!\nNam in inferno\nquis te laudabit?",
        "pr": "küê-LI-bêt Á-rum a-ni-MÁ-rum\nküam PÉ-nam a-BÉ-bit!\nnam in in-FÉR-nô\nküis tê lau-DÁ-bit?"
      },
      {
        "pt": "Nestas tristes almas,\nSenhor, acabai\nOs justos castigos\nDe Deus, vosso Pai.",
        "la": "In his animabus tristibus,\nDomine, fini\niusta supplicia\nDei Patris tui.",
        "pr": "in is a-ni-MÁ-bus TRIS-ti-bus,\nDÓ-mi-nê, FI-ni\nIUS-ta sup-PLI-tchi-a\nDÊ-i PÁ-tris TU-i."
      },
      {
        "pt": "Supra vosso Sangue,\nTão satisfatório,\nO dever das almas\nLá no Purgatório.",
        "la": "Suppleat Sanguis tuus,\ntam satisfactorius,\ndebitum animarum\nquae sunt in Purgatorio.",
        "pr": "SUP-plê-at SÁN-güis TU-us,\ntam sa-tis-fak-TÓ-ri-us,\nDÉ-bi-tum a-ni-MÁ-rum\nküê sunt in pur-ga-TÓ-ri-ô."
      },
      {
        "pt": "Quebrai, meu Jesus,\nPoderoso e forte,\nAquelas prisões\nDos laços da morte.",
        "la": "Frange, Iesu mi,\npotens et fortis,\nillos carceres\nvinculorum mortis.",
        "pr": "FRÁN-djê, IÉ-zu mi,\nPÓ-têns ét FÓR-tis,\nIL-lôs KÁR-tchê-rês\nvin-ku-LÓ-rum MÓR-tis."
      },
      {
        "pt": "Seja o vosso braço\nO libertador\nDas almas que penam\nEm tanto rigor.",
        "la": "Sit brachium tuum\nliberator\nanimarum quae puniuntur\nin tanto rigore.",
        "pr": "sit BRÁ-ki-um TU-um\nli-bê-RÁ-tôr\na-ni-MÁ-rum küê pu-ni-UN-tur\nin TÁN-tô ri-GÓ-rê."
      },
      {
        "pt": "Por vós finalize,\nJesus soberano,\nNestas tristes almas\nA pena do dano.",
        "la": "Per te finiatur,\nIesu summe,\nin his animabus tristibus\npoena damni.",
        "pr": "pêr tê fi-ni-Á-tur,\nIÉ-zu SUM-mê,\nin is a-ni-MÁ-bus TRIS-ti-bus\nPÉ-na DÁM-ni."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "rô-DJÉ-mus DÉ-um\nLU-tchêm ê-TÉR-nam\nprô I-is küi DÓR-mi-unt\nin KRIS-tô IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-nê DÉ-us mi,\nank dê-prê-ka-tsi-Ó-nêm\nprô a-ni-MÁ-bus\nküê sunt in pur-ga-TÓ-ri-ô."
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
        "pr": "ôm-NI-pô-têns ét mi-ZÉ-ri-kôrs DÉ-us ét DÓ-mi-nê NÓS-têr, su-PRÉ-mê dô-mi-NÁ-tôr vi-VÓ-rum ét môr-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pêr in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, ét pêr MÁ-nha MÉ-ri-ta SÊM-pêr VIR-dji-nis ma-RI-ê, MÁ-tris É-ius, ét pêr ÔM-ni-a MÉ-ri-ta bê-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kôn-TCHÉ-dê prô-PI-tsi-us VÉ-ni-am pê-NÁ-rum küas MÉ-rênt Á-ni-mê fi-DÉ-li-um dê-funk-TÓ-rum, prô KÜI-bus as PRÉ-tchês FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-tê ét in mi-zê-ri-KÓR-di-a TU-a su-SHÉP-tê, ê-TÉR-na GLÓ-ri-a FRU-i VÁ-lê-ant, pêr ÔM-ni-a SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "secao": "Vésperas",
        "secaoLatim": "Ad Vesperas"
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tô MI-ki prô-PI-tsi-us,\nsal-VÁ-tôr MUN-di,\nét a-ni-MÁ-bus SÁNK-tis\ndê LÁ-ku prô-FUN-dô."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a tê\nPRÔMP-tam sa-LU-têm,\nprê-ZÉR-tim IL-lis\nküê KU-rê NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pêr tê,\nIÉ-zu, SUM-mum BÓ-num,\niam rê-küi-ÉS-kant\nin ê-TÉR-num. Á-mên."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Filho\nDo Onipotente,\nCom as tristes almas,\nSempre tão clemente.",
        "la": "Salve, Fili\nOmnipotentis,\ncum animabus tristibus\nsemper tam clemens.",
        "pr": "SÁL-vê, FI-li\nôm-ni-pô-TÊN-tis,\nkum a-ni-MÁ-bus TRIS-ti-bus\nSÊM-pêr tam KLÉ-mêns."
      },
      {
        "pt": "Tende compaixão\nDessas tristes almas,\nQue estão padecendo\nRigorosas chamas.",
        "la": "Miserere\nharum animarum tristium,\nquae patiuntur\nflammas rigorosas.",
        "pr": "mi-zê-RÉ-rê\nÁ-rum a-ni-MÁ-rum TRIS-ti-um,\nküê pa-tsi-UN-tur\nFLÁM-mas ri-gô-RÓ-zas."
      },
      {
        "pt": "Bem como as escuras\nDo rico avarento,\nPadecem as almas\nOutro igual tormento.",
        "la": "Sicut in tenebris\ndives avarus,\npatiuntur animae\nsimile tormentum.",
        "pr": "SI-kut in TÉ-nê-bris\nDI-vês a-VÁ-rus,\npa-tsi-UN-tur Á-ni-mê\nSI-mi-lê tôr-MÊN-tum."
      },
      {
        "pt": "Assim como cervos\nDos vales e montes,\nQuando sequiosos\nProcuram as fontes.",
        "la": "Sicut cervi\nvallium et montium,\ncum sitiunt,\nfontes requirunt;",
        "pr": "SI-kut TCHÉR-vi\nVÁL-li-um ét MÔN-tsi-um,\nkum SI-tsi-unt,\nFÔN-tês rê-KÜI-runt;"
      },
      {
        "pt": "Assim mesmo as almas\nQuerem excessivas\nSó a vós, meu Deus,\nFontes d’águas vivas.",
        "la": "ita et animae\nvehementer desiderant\nte solum, Deus meus,\nfontem aquae vivae.",
        "pr": "I-ta ét Á-ni-mê\nvê-ê-MÊN-têr dê-ZI-dê-rant\ntê SÓ-lum, DÉ-us MÉ-us,\nFÔN-têm Á-küê VI-vê."
      },
      {
        "pt": "Mandai-lhes propício\nAs águas da graça,\nPara melhorarem\nDaquela desgraça.",
        "la": "Mitte eis propitius\naquas gratiae,\nut releventur\nab illa miseria.",
        "pr": "MIT-tê É-is prô-PI-tsi-us\nÁ-küas GRÁ-tsi-ê,\nut rê-lê-VÊN-tur\nab IL-la mi-ZÉ-ri-a."
      },
      {
        "pt": "O perdão das almas,\nSenhor, alcançai\nDas misericórdias\nDe Deus, vosso Pai.",
        "la": "Veniam animarum,\nDomine, impetra\na misericordiis\nDei Patris tui.",
        "pr": "VÉ-ni-am a-ni-MÁ-rum,\nDÓ-mi-nê, IM-pê-tra\na mi-zê-ri-KÓR-di-is\nDÊ-i PÁ-tris TU-i."
      },
      {
        "pt": "Vosso Sangue seja\nPropiciatório,\nDe Deus para as almas\nLá no Purgatório.",
        "la": "Sanguis tuus sit\npropitiatorium\napud Deum pro animabus\nquae sunt in Purgatorio.",
        "pr": "SÁN-güis TU-us sit\nprô-pi-tsi-a-TÓ-ri-um\nÁ-pud DÉ-um prô a-ni-MÁ-bus\nküê sunt in pur-ga-TÓ-ri-ô."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "rô-DJÉ-mus DÉ-um\nLU-tchêm ê-TÉR-nam\nprô I-is küi DÓR-mi-unt\nin KRIS-tô IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-nê DÉ-us mi,\nank dê-prê-ka-tsi-Ó-nêm\nprô a-ni-MÁ-bus\nküê sunt in pur-ga-TÓ-ri-ô."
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
        "pr": "ôm-NI-pô-têns ét mi-ZÉ-ri-kôrs DÉ-us ét DÓ-mi-nê NÓS-têr, su-PRÉ-mê dô-mi-NÁ-tôr vi-VÓ-rum ét môr-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pêr in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, ét pêr MÁ-nha MÉ-ri-ta SÊM-pêr VIR-dji-nis ma-RI-ê, MÁ-tris É-ius, ét pêr ÔM-ni-a MÉ-ri-ta bê-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kôn-TCHÉ-dê prô-PI-tsi-us VÉ-ni-am pê-NÁ-rum küas MÉ-rênt Á-ni-mê fi-DÉ-li-um dê-funk-TÓ-rum, prô KÜI-bus as PRÉ-tchês FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-tê ét in mi-zê-ri-KÓR-di-a TU-a su-SHÉP-tê, ê-TÉR-na GLÓ-ri-a FRU-i VÁ-lê-ant, pêr ÔM-ni-a SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "secao": "Completas",
        "secaoLatim": "Ad Completorium"
      },
      {
        "pt": "Converta-nos Deus,\nA nós todos juntos,\nPara sufragarmos\nOs fiéis defuntos.",
        "la": "Convertat nos Deus,\nomnes simul,\nut suffragemur\nfidelibus defunctis.",
        "pr": "kôn-VÉR-tat nôs DÉ-us,\nÔM-nês SI-mul,\nut suf-fra-DJÉ-mur\nfi-DÉ-li-bus dê-FUNK-tis."
      },
      {
        "pt": "Sede em meu favor,\nSalvador do mundo,\nE das almas santas,\nDo lago profundo.",
        "la": "Esto mihi propitius,\nSalvator mundi,\net animabus sanctis\nde lacu profundo.",
        "pr": "ÉS-tô MI-ki prô-PI-tsi-us,\nsal-VÁ-tôr MUN-di,\nét a-ni-MÁ-bus SÁNK-tis\ndê LÁ-ku prô-FUN-dô."
      },
      {
        "pt": "Nós vos pedimos\nPronta salvação,\nPreferindo aquelas\nDa nossa atenção.",
        "la": "Petimus a te\npromptam salutem,\npraesertim illis\nquae curae nobis sunt.",
        "pr": "PÉ-ti-mus a tê\nPRÔMP-tam sa-LU-têm,\nprê-ZÉR-tim IL-lis\nküê KU-rê NÓ-bis sunt."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nElas já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\niam requiescant\nin aeternum. Amen.",
        "pr": "ut pêr tê,\nIÉ-zu, SUM-mum BÓ-num,\niam rê-küi-ÉS-kant\nin ê-TÉR-num. Á-mên."
      },
      {
        "rotulo": "Hino"
      },
      {
        "pt": "Deus vos salve, Esposo\nDas almas fiéis\nQue estão padecendo\nTormentos cruéis.",
        "la": "Salve, Sponse\nanimarum fidelium\nquae patiuntur\ntormenta crudelia.",
        "pr": "SÁL-vê, SPÔN-sê\na-ni-MÁ-rum fi-DÉ-li-um\nküê pa-tsi-UN-tur\ntôr-MÊN-ta kru-DÉ-li-a."
      },
      {
        "pt": "Olhai compassivo\nPara as fadigas\nDessas que não são\nVossas inimigas.",
        "la": "Respice misericors\nlabores\nharum quae non sunt\ninimicae tuae.",
        "pr": "RÉS-pi-tchê mi-ZÉ-ri-kôrs\nla-BÓ-rês\nÁ-rum küê nôn sunt\ni-ni-MI-tchê TU-ê."
      },
      {
        "pt": "Mesmo assim vos amam\nEm tal padecer,\nSem aqueles toques\nDe doce prazer.",
        "la": "Etiam sic te amant\nin tali passione,\nsine illis tactibus\ndulcis delectationis.",
        "pr": "É-tsi-am sik tê Á-mant\nin TÁ-li pas-si-Ó-nê,\nSI-nê IL-lis tak-TI-bus\nDUL-tchis dê-lêk-ta-tsi-Ó-nis."
      },
      {
        "pt": "Como as virgens loucas\nForam imprudentes,\nPerdoai as suas\nAções negligentes.",
        "la": "Sicut virgines fatuae\nimprudentes fuerunt,\nignosce earum\nactionibus negligentibus.",
        "pr": "SI-kut VIR-dji-nês FÁ-tu-ê\nim-pru-DÊN-tês fu-É-runt,\ni-NHÓ-shê ê-Á-rum\nak-tsi-Ó-ni-bus nê-gli-DJÊN-ti-bus."
      },
      {
        "pt": "Celebrai depressa\nAs núpcias eternas\nCom aquelas almas\nHumildes e ternas.",
        "la": "Celebra cito\nnuptias aeternas\ncum illis animabus\nhumilibus et teneris.",
        "pr": "TCHÉ-lê-bra TCHI-tô\nNUP-tsi-as ê-TÉR-nas\nkum IL-lis a-ni-MÁ-bus\nu-MI-li-bus ét TÉ-nê-ris."
      },
      {
        "pt": "Conduzi-as logo\nÀ feliz herança\nDa vossa suprema\nBem-aventurança.",
        "la": "Duc eas mox\nad felicem hereditatem\ntuae supremae\nbeatitudinis.",
        "pr": "duk É-as môks\nad fê-LI-tchêm ê-rê-di-TÁ-têm\nTU-ê su-PRÉ-mê\nbê-a-ti-TU-di-nis."
      },
      {
        "pt": "Transportai-as já,\nSem mais dilação,\nPara os tabernáculos\nDa santa Sião.",
        "la": "Transfer eas iam,\nsine ulla dilatione,\nin tabernacula\nsanctae Sion.",
        "pr": "TRÁNS-fêr É-as iam,\nSI-nê UL-la di-la-tsi-Ó-nê,\nin ta-bêr-NÁ-ku-la\nSÁNK-tê SI-ôn."
      },
      {
        "pt": "Por vós gozem elas\nSem maior detença\nOs doces efeitos\nDa vossa presença.",
        "la": "Per te fruantur\nsine longiore mora\ndulcibus effectibus\npraesentiae tuae.",
        "pr": "pêr tê fru-ÁN-tur\nSI-nê lôn-dji-Ó-rê MÓ-ra\nDUL-tchi-bus êf-FÉK-ti-bus\nprê-ZÊN-tsi-ê TU-ê."
      },
      {
        "pt": "Peçamos a Deus\nA eterna luz,\nPara os que já dormem\nEm Cristo Jesus.",
        "la": "Rogemus Deum\nlucem aeternam\npro iis qui dormiunt\nin Christo Iesu.",
        "pr": "rô-DJÉ-mus DÉ-um\nLU-tchêm ê-TÉR-nam\nprô I-is küi DÓR-mi-unt\nin KRIS-tô IÉ-zu."
      },
      {
        "pt": "Ouvi, meu bom Deus,\nO deprecatório,\nEm favor das almas\nLá no Purgatório.",
        "la": "Audi, bone Deus mi,\nhanc deprecationem\npro animabus\nquae sunt in Purgatorio.",
        "pr": "ÁU-di, BÓ-nê DÉ-us mi,\nank dê-prê-ka-tsi-Ó-nêm\nprô a-ni-MÁ-bus\nküê sunt in pur-ga-TÓ-ri-ô."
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
        "pr": "ôm-NI-pô-têns ét mi-ZÉ-ri-kôrs DÉ-us ét DÓ-mi-nê NÓS-têr, su-PRÉ-mê dô-mi-NÁ-tôr vi-VÓ-rum ét môr-tu-Ó-rum,"
      },
      {
        "pt": "pelos merecimentos infinitos do vosso Unigênito Filho, e também pelos grandes merecimentos da sempre Virgem Maria, sua Mãe, e por todos os merecimentos dos bem-aventurados,",
        "la": "per infinita merita Unigeniti Filii tui, et per magna merita semper Virginis Mariae, Matris eius, et per omnia merita beatorum,",
        "pr": "pêr in-fi-NI-ta MÉ-ri-ta u-ni-DJÉ-ni-ti FI-li-i TU-i, ét pêr MÁ-nha MÉ-ri-ta SÊM-pêr VIR-dji-nis ma-RI-ê, MÁ-tris É-ius, ét pêr ÔM-ni-a MÉ-ri-ta bê-a-TÓ-rum,"
      },
      {
        "pt": "concedei propício o perdão das penas que merecem as almas dos fiéis defuntos, pelas quais fazemos estas preces,",
        "la": "concede propitius veniam poenarum quas merent animae fidelium defunctorum, pro quibus has preces fundimus,",
        "pr": "kôn-TCHÉ-dê prô-PI-tsi-us VÉ-ni-am pê-NÁ-rum küas MÉ-rênt Á-ni-mê fi-DÉ-li-um dê-funk-TÓ-rum, prô KÜI-bus as PRÉ-tchês FUN-di-mus,"
      },
      {
        "pt": "para que, purificadas e acolhidas em vossa misericórdia, possam gozar da eterna glória, por todos os séculos dos séculos. Amém.",
        "la": "ut, purgatae et in misericordia tua susceptae, aeterna gloria frui valeant, per omnia saecula saeculorum. Amen.",
        "pr": "ut, pur-GÁ-tê ét in mi-zê-ri-KÓR-di-a TU-a su-SHÉP-tê, ê-TÉR-na GLÓ-ri-a FRU-i VÁ-lê-ant, pêr ÔM-ni-a SÉ-ku-la sê-ku-LÓ-rum. Á-mên."
      },
      {
        "secao": "Oferecimento",
        "secaoLatim": "Commendatio"
      },
      {
        "pt": "Nós vos oferecemos,\nÓ bom Deus propício,\nPelas tristes almas,\nEste breve ofício.",
        "la": "Offerimus tibi,\no bone Deus propitie,\npro animabus tristibus\nhoc breve officium.",
        "pr": "ôf-FÉ-ri-mus TI-bi,\nô BÓ-nê DÉ-us prô-PI-tsi-ê,\nprô a-ni-MÁ-bus TRIS-ti-bus\nôk BRÉ-vê ôf-FI-tchi-um."
      },
      {
        "pt": "Vós que sabeis tudo\nQuanto nós pensamos,\nBem sabeis que almas\nHoje sufragamos.",
        "la": "Tu qui scis omnia\nquae cogitamus,\nbene scis pro quibus animabus\nhodie suffragamur.",
        "pr": "tu küi shis ÔM-ni-a\nküê kô-dji-TÁ-mus,\nBÉ-nê shis prô KÜI-bus a-ni-MÁ-bus\nÓ-di-ê suf-fra-GÁ-mur."
      },
      {
        "pt": "Participem todas\nPor vossa bondade,\nConforme a justiça\nE a caridade.",
        "la": "Participes sint omnes\nper bonitatem tuam,\nsecundum iustitiam\net caritatem.",
        "pr": "par-TI-tchi-pês sint ÔM-nês\npêr bô-ni-TÁ-têm TU-am,\nsê-KUN-dum ius-TI-tsi-am\nét ka-ri-TÁ-têm."
      },
      {
        "pt": "Para que por vós,\nJesus, Sumo Bem,\nEm paz já descansem\nPara sempre. Amém.",
        "la": "ut per te,\nIesu, summum Bonum,\nin pace iam requiescant\nin aeternum. Amen.",
        "pr": "ut pêr tê,\nIÉ-zu, SUM-mum BÓ-num,\nin PÁ-tchê iam rê-küi-ÉS-kant\nin ê-TÉR-num. Á-mên."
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
        "pr": "RÉ-küi-êm ê-TÉR-nam DÓ-na É-is, DÓ-mi-nê,\nét luks pêr-PÉ-tu-a LU-tchê-at É-is.",
        "vr": "V"
      },
      {
        "pt": "Descansem em paz. Amém.",
        "la": "Requiescant in pace. Amen.",
        "pr": "rê-küi-ÉS-kant in PÁ-tchê. Á-mên.",
        "vr": "R"
      },
      {
        "rotulo": "Oração de Santa Gertrudes"
      },
      {
        "pt": "Eterno Pai, eu vos ofereço o preciosíssimo Sangue de vosso divino Filho Jesus, em união com todas as Santas Missas celebradas hoje em todo o mundo,",
        "la": "Pater aeterne, offero tibi pretiosissimum Sanguinem divini Filii tui Iesu, in unione cum omnibus sanctis Missis hodie in toto mundo celebratis,",
        "pr": "PÁ-têr ê-TÉR-nê, ÓF-fê-rô TI-bi prê-tsi-ô-ZIS-si-mum SÁN-güi-nêm di-VI-ni FI-li-i TU-i IÉ-zu, in u-ni-Ó-nê kum ÔM-ni-bus SÁNK-tis MIS-sis Ó-di-ê in TÓ-tô MUN-dô tchê-lê-BRÁ-tis,"
      },
      {
        "pt": "pelas almas do Purgatório, pelos pecadores em toda parte, pelos pecadores da Igreja universal, pelos de minha casa e pelos meus vizinhos. Amém.",
        "la": "pro animabus in Purgatorio, pro peccatoribus ubique, pro peccatoribus in universali Ecclesia, pro iis qui sunt in domo mea et pro vicinis meis. Amen.",
        "pr": "prô a-ni-MÁ-bus in pur-ga-TÓ-ri-ô, prô pêk-ka-TÓ-ri-bus u-BI-küê, prô pêk-ka-TÓ-ri-bus in u-ni-vêr-SÁ-li êk-KLÉ-zi-a, prô I-is küi sunt in DÓ-mô MÉ-a ét prô vi-TCHI-nis MÉ-is. Á-mên."
      },
      {
        "rotulo": "Intenção final"
      },
      {
        "pt": "Senhor Deus, recebei estas orações em favor de todos os fiéis defuntos. Lembrai-vos daqueles que partiram desta vida e concedei-lhes, por vossa misericórdia, o perdão, a purificação e a entrada na alegria eterna.",
        "la": "Domine Deus, suscipe has preces pro omnibus fidelibus defunctis. Recordare eorum qui ex hac vita migraverunt, et concede eis, pro tua misericordia, veniam, purificationem et ingressum in gaudium aeternum.",
        "pr": "DÓ-mi-nê DÉ-us, SU-shi-pê as PRÉ-tchês prô ÔM-ni-bus fi-DÉ-li-bus dê-FUNK-tis. rê-kôr-DÁ-rê ê-Ó-rum küi êks ak VI-ta mi-gra-VÉ-runt, ét kôn-TCHÉ-dê É-is, prô TU-a mi-zê-ri-KÓR-di-a, VÉ-ni-am, pu-ri-fi-ka-tsi-Ó-nêm ét in-GRÉS-sum in GÁU-di-um ê-TÉR-num."
      },
      {
        "pt": "Pela intercessão da Santíssima Virgem Maria, de São José e de todos os santos, acolhei em vosso Reino aqueles que adormeceram na esperança da ressurreição.",
        "la": "Intercedente beatissima Virgine Maria, sancto Ioseph et omnibus Sanctis, suscipe in regnum tuum eos qui in spe resurrectionis obdormierunt.",
        "pr": "in-têr-tchê-DÊN-tê bê-a-TIS-si-ma VIR-dji-nê ma-RI-a, SÁNK-tô IÓ-zêf ét ÔM-ni-bus SÁNK-tis, SU-shi-pê in RÉ-nhum TU-um É-ôs küi in spê rê-zur-rêk-tsi-Ó-nis ôb-dôr-mi-É-runt."
      },
      {
        "pt": "Que as almas dos fiéis defuntos, pela misericórdia de Deus, descansem em paz. Amém.",
        "la": "Fidelium animae per misericordiam Dei requiescant in pace. Amen.",
        "pr": "fi-DÉ-li-um Á-ni-mê pêr mi-zê-ri-KÓR-di-am DÊ-i rê-küi-ÉS-kant in PÁ-tchê. Á-mên."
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
        "pr": "bê-nê-DI-tchi-tê.",
        "vr": "V"
      },
      {
        "pt": "Abençoai.",
        "la": "Benedicite.",
        "pr": "bê-nê-DI-tchi-tê.",
        "vr": "R"
      },
      {
        "pt": "Os olhos de todos esperam em Vós, Senhor.",
        "la": "Oculi omnium in te sperant, Domine.",
        "pr": "Ó-ku-li ÔM-ni-um in tê SPÉ-rant, DÓ-mi-nê.",
        "vr": "V"
      },
      {
        "pt": "E Vós lhes dais o alimento no tempo oportuno.",
        "la": "Et tu das illis escam in tempore opportuno.",
        "pr": "ét tu das IL-lis ÉS-kam in TÊM-pô-rê ôp-pôr-TU-nô.",
        "vr": "R"
      },
      {
        "pt": "Abri a Vossa mão.",
        "la": "Aperis tu manum tuam.",
        "pr": "Á-pê-ris tu MÁ-num TU-am.",
        "vr": "V"
      },
      {
        "pt": "E saciai todos os seres vivos com a Vossa bênção.",
        "la": "Et imples omne animal benedictione.",
        "pr": "ét IM-plês ÔM-nê Á-ni-mal bê-nê-dik-tsi-Ó-nê.",
        "vr": "R"
      },
      {
        "pt": "Oremos.",
        "la": "Oremus.",
        "pr": "ô-RÉ-mus."
      },
      {
        "pt": "Abençoai, Senhor, a nós e a estes dons que vamos receber de Vossa generosidade. Por Cristo, nosso Senhor.",
        "la": "Benedic, Domine, nos et haec tua dona, quae de tua largitate sumus sumpturi. Per Christum Dominum nostrum.",
        "pr": "BÉ-nê-dik, DÓ-mi-nê, nôs ét êk TU-a DÓ-na, küê dê TU-a lar-dji-TÁ-tê SU-mus sump-TU-ri. pêr KRIS-tum DÓ-mi-num NÓS-trum."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên.",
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
        "pr": "Á-dji-mus TI-bi GRÁ-tsi-as, ôm-NI-pô-têns DÉ-us, prô u-ni-VÉR-sis bê-nê-FI-tchi-is TU-is.",
        "vr": "V"
      },
      {
        "pt": "Vós que viveis e reinais pelos séculos dos séculos. Amém.",
        "la": "Qui vivis et regnas in saecula saeculorum. Amen.",
        "pr": "küi VI-vis ét RÉ-nhas in SÉ-ku-la sê-ku-LÓ-rum. Á-mên.",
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
        "pr": "ÁN-djê-lê DÊ-i, küi KUS-tôs ês MÉ-i,"
      },
      {
        "pt": "se a ti me confiou a piedade divina,",
        "la": "me tibi commissum pietate superna",
        "pr": "mê TI-bi kôm-MIS-sum pi-ê-TÁ-tê su-PÉR-na"
      },
      {
        "pt": "sempre me rege, me guarda, me governa e ilumina. Amém.",
        "la": "illumina, custodi, rege et guberna. Amen.",
        "pr": "il-LU-mi-na, kus-TÓ-di, RÉ-djê ét gu-BÉR-na. Á-mên."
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
        "pr": "MÁ-têr MÉ-a, rê-DJI-na ét DÓ-mi-na, DÓ-mi-na NÓS-tra gra-tsi-Á-rum;"
      },
      {
        "pt": "todos os santos anjos, especialmente o meu santo Anjo da Guarda;",
        "la": "omnes sancti Angeli, praesertim sancte Angele Custos meus;",
        "pr": "ÔM-nês SÁNK-ti ÁN-djê-li, prê-ZÉR-tim SÁNK-tê ÁN-djê-lê KUS-tôs MÉ-us;"
      },
      {
        "pt": "todos os santos e santas de Deus, especialmente São Francisco de Assis, Santa Clara de Assis, São Padre Pio, São João da Cruz, Santa Teresa de Ávila, Santa Teresinha do Menino Jesus,",
        "la": "omnes Sancti et Sanctae Dei, praesertim sancte Francisce Assisiensis, sancta Clara Assisiensis, sancte Pie a Pietrelcina, sancte Ioannes a Cruce, sancta Teresia Abulensis, sancta Teresia a Iesu Infante,",
        "pr": "ÔM-nês SÁNK-ti ét SÁNK-tê DÊ-i, prê-ZÉR-tim SÁNK-tê fran-TCHI-shê as-si-zi-ÊN-sis, SÁNK-ta KLÁ-ra as-si-zi-ÊN-sis, SÁNK-tê PI-ê a pi-ê-trêl-TCHI-na, SÁNK-tê iô-ÁN-nês a KRU-tchê, SÁNK-ta tê-RÉ-zi-a a-bu-LÊN-sis, SÁNK-ta tê-RÉ-zi-a a IÉ-zu in-FÁN-tê,"
      },
      {
        "pt": "São João Maria Vianney, Santo Antônio de Pádua, São John Henry Newman, São Carlo Acutis, Santa Filomena e Santa Gemma Galgani;",
        "la": "sancte Ioannes Maria Vianney, sancte Antoni Patavine, sancte Ioannes Henrice Neuman, sancte Carole Acutis, sancta Philumena et sancta Gemma Galgani;",
        "pr": "SÁNK-tê iô-ÁN-nês ma-RI-a vi-ÁN-nê-i, SÁNK-tê an-TÓ-ni pa-ta-VI-nê, SÁNK-tê iô-ÁN-nês ên-RI-tchê NÉ-u-man, SÁNK-tê KÁ-rô-lê a-KU-tis, SÁNK-ta fi-lu-MÉ-na ét SÁNK-ta DJÊM-ma gal-GÁ-ni;"
      },
      {
        "pt": "todos os santos mártires, bem como os santos anônimos e desconhecidos, que contemplam a face de Deus;",
        "la": "omnes sancti Martyres, necnon sancti ignoti et incogniti, qui faciem Dei contemplantur;",
        "pr": "ÔM-nês SÁNK-ti MÁR-ti-rês, NÉK-nôn SÁNK-ti i-NHÓ-ti ét in-KÓ-nhi-ti, küi FÁ-tchi-êm DÊ-i kôn-têm-PLÁN-tur;"
      },
      {
        "pt": "São José e todas as santas almas do Purgatório:",
        "la": "sancte Ioseph et omnes sanctae animae in Purgatorio:",
        "pr": "SÁNK-tê IÓ-zêf ét ÔM-nês SÁNK-tê Á-ni-mê in pur-ga-TÓ-ri-ô:"
      },
      {
        "pt": "Rogai por mim!",
        "la": "Orate pro me!",
        "pr": "ô-RÁ-tê prô mê!",
        "destaque": true
      },
      {
        "pt": "Pelas mãos santíssimas da Virgem Maria, apresentai minhas súplicas à Santíssima Trindade: Deus Pai, Deus Filho e Deus Espírito Santo.",
        "la": "Per sanctissimas manus Virginis Mariae, preces meas offerte sanctissimae Trinitati: Deo Patri, Deo Filio et Deo Spiritui Sancto.",
        "pr": "pêr sank-TIS-si-mas MÁ-nus VIR-dji-nis ma-RI-ê, PRÉ-tchês MÉ-as ôf-FÉR-tê sank-TIS-si-mê tri-ni-TÁ-ti: DÉ-ô PÁ-tri, DÉ-ô FI-li-ô ét DÉ-ô spi-RI-tu-i SÁNK-tô."
      },
      {
        "pt": "Que, apesar de minha miséria, fraqueza e indignidade, pela infinita misericórdia divina, eu alcance a graça de me tornar santo.",
        "la": "Ut, non obstante miseria, infirmitate et indignitate mea, per infinitam misericordiam divinam, gratiam consequar ut sanctus fiam.",
        "pr": "ut, nôn ôbs-TÁN-tê mi-ZÉ-ri-a, in-fir-mi-TÁ-tê ét in-di-nhi-TÁ-tê MÉ-a, pêr in-fi-NI-tam mi-zê-ri-KÓR-di-am di-VI-nam, GRÁ-tsi-am KÔN-sê-küar ut SÁNK-tus FI-am."
      },
      {
        "pt": "Senhor, fazei-me santo, ainda que me custe a vida.",
        "la": "Domine, fac me sanctum, etiam si mihi vita constet.",
        "pr": "DÓ-mi-nê, fak mê SÁNK-tum, É-tsi-am si MI-ki VI-ta KÔNS-têt.",
        "destaque": true
      },
      {
        "pt": "Que eu não anteponha coisa alguma à vossa vontade, não me aparte jamais de vossa graça e, perseverando até o fim, alcance a santidade para a qual me chamastes.",
        "la": "Ut nihil voluntati tuae anteponam, numquam a gratia tua recedam, et, usque in finem perseverans, sanctitatem consequar ad quam me vocasti.",
        "pr": "ut NI-kil vô-lun-TÁ-ti TU-ê an-tê-PÓ-nam, NUM-küam a GRÁ-tsi-a TU-a rê-TCHÉ-dam, ét, US-küê in FI-nêm pêr-sê-VÉ-rans, sank-ti-TÁ-têm KÔN-sê-küar ad küam mê vô-KÁS-ti."
      },
      {
        "pt": "Amém.",
        "la": "Amen.",
        "pr": "Á-mên."
      }
    ]
  }
];
