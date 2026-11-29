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
  }
];
