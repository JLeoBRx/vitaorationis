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
 *   gn                      → "nh"    (regnum → rénhum)
 *   qu                      → "ku"    (qui → kui)
 *   ti + vogal              → "tsi"   (gratia → grátsia)
 *   h                       → mudo    (hodie → ódie)
 *   ae, oe                  → "é"     (nostrae → nóstre)
 *   s entre vogais          → "z"     (Iesus → Iézus)
 */

const ORACOES = [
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
  }
];
