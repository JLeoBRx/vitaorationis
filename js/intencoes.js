/*
 * Intenções do Papa para cada mês (Rede Mundial de Oração do Papa)
 *
 * A chave é "ANO-MÊS" (ex.: "2027-01" = janeiro de 2027).
 * O Oferecimento Diário mostra sozinho a intenção do mês atual.
 * Para incluir um mês novo, copie um bloco e troque a chave e os textos.
 *   pt → português   la → latim   pr → pronúncia
 */

const INTENCOES = {
  "2026-11": {
    pt: "Rezemos pelo bom uso das riquezas, para que, resistindo à tentação do egoísmo, estejam sempre ao serviço do bem comum e da solidariedade com os mais necessitados.",
    la: "Oremus pro bono divitiarum usu, ut, egoismi tentationi resistendo, semper bono communi et solidarietati cum maxime indigentibus inserviant.",
    pr: "o-RÉ-mus pro BÓ-no di-vi-tsi-Á-rum U-zu, ut, e-go-IZ-mi ten-ta-tsi-Ó-ni re-zis-TÉN-do, SÉM-per BÓ-no kom-MU-ni‿et so-li-da-ri-e-TÁ-ti kum MÁK-si-me in-di-DJÉN-ti-bus in-SÉR-vi-ant."
  },
  "2026-12": {
    pt: "Rezemos pelas famílias que vivem a ausência de um pai ou de uma mãe, para que encontrem na Igreja apoio e acompanhamento, e na fé ajuda e força nos momentos difíceis.",
    la: "Oremus pro familiis quae patris vel matris absentiam patiuntur, ut in Ecclesia auxilium et comitatum, et in fide adiumentum et robur in arduis temporibus inveniant.",
    pr: "o-RÉ-mus pro fa-MI-li-is küe PÁ-tris vel MÁ-tris ab-SÉN-tsi-am pa-tsi-UN-tur, ut‿in e-KLÉ-zi-a‿auk-SI-li-um et ko-mi-TÁ-tum, et‿in FI-de‿ad-iu-MÉN-tum et RÓ-bur in‿ÁR-du-is TÉM-po-ri-bus in-VÉ-ni-ant."
  },
  "2027-01": {
    pt: "Pela descoberta da força da oração. Rezemos para que todos na Igreja descubramos o poder da oração como encontro pessoal com o Senhor, que transforma o nosso coração e o mundo.",
    la: "Pro detegenda orationis vi. Oremus ut omnes in Ecclesia vim orationis detegamus, tamquam personalem cum Domino occursum, qui cor nostrum et mundum transformat.",
    pr: "pro de-te-DJÉN-da o-ra-tsi-Ó-nis vi. o-RÉ-mus ut‿ÓM-nes in e-KLÉ-zi-a vim o-ra-tsi-Ó-nis de-te-GÁ-mus, TÁM-küam per-so-NÁ-lem kum DÓ-mi-no ok-KUR-sum, küi kor NÓS-trum et MUN-dum trans-FÓR-mat."
  },
  "2027-02": {
    pt: "Pelo cuidado dos que cuidam da saúde integral dos outros. Rezemos por aqueles que cuidam da saúde integral dos outros, para que recebam o apoio necessário e possam, com paciência, sabedoria e fortaleza, abrir caminhos de cura interior e de esperança.",
    la: "Pro iis qui integram aliorum valetudinem curant. Oremus pro iis qui integram aliorum valetudinem curant, ut necessarium auxilium accipiant et, patientia, sapientia et fortitudine, vias interioris sanationis et spei aperire possint.",
    pr: "pro I-is küi‿IN-te-gram a-li-Ó-rum va-le-TU-di-nem KU-rant. o-RÉ-mus pro I-is küi‿IN-te-gram a-li-Ó-rum va-le-TU-di-nem KU-rant, ut ne-tches-SÁ-ri-um auk-SI-li-um at-TCHI-pi-ant et, pa-tsi-ÉN-tsi-a, sa-pi-ÉN-tsi-a‿et for-ti-TU-di-ne, VI-as in-te-ri-Ó-ris sa-na-tsi-Ó-nis et SPÉ-i a-pe-RI-re PÓS-sint."
  },
  "2027-03": {
    pt: "Pelo respeito pela dignidade da vida humana. Rezemos para que, perante uma cultura centrada na produtividade e no imediatismo, sejamos capazes de descobrir e valorizar a dignidade única de cada pessoa, tanto a nossa como a dos outros.",
    la: "Pro reverentia dignitatis vitae humanae. Oremus ut, coram cultura quae in fructuositate et in rebus immediatis versatur, singularem uniuscuiusque personae dignitatem, tam nostram quam aliorum, detegere et aestimare valeamus.",
    pr: "pro re-ve-RÉN-tsi-a di-nhi-TÁ-tis VI-te u-MÁ-ne. o-RÉ-mus ut, KÓ-ram kul-TU-ra küe‿in fruk-tu-o-zi-TÁ-te‿et in RÉ-bus im-me-di-Á-tis ver-SÁ-tur, sin-gu-LÁ-rem u-ni-usku-IUS-küe per-SÓ-ne di-nhi-TÁ-tem, tam NÓS-tram küam‿a-li-Ó-rum, de-TÉ-dje-re‿et es-ti-MÁ-re va-le-Á-mus."
  },
  "2027-04": {
    pt: "Pela arte como dom que humaniza. Rezemos para que a arte seja acolhida como um verdadeiro dom que nos humaniza, eleva o espírito e ajuda a contemplar a beleza de Deus na criação.",
    la: "Pro arte, dono quod humaniores nos reddit. Oremus ut ars tamquam verum donum suscipiatur, quod nos humaniores reddit, spiritum extollit et ad pulchritudinem Dei in creatione contemplandam adiuvat.",
    pr: "pro ÁR-te, DÓ-no küod u-ma-ni-Ó-res nos RÉD-dit. o-RÉ-mus ut ars TÁM-küam VÉ-rum DÓ-num su-shi-pi-Á-tur, küod nos u-ma-ni-Ó-res RÉD-dit, SPI-ri-tum eks-TÓL-lit et ad pul-kri-TU-di-nem DÉ-i in kre-a-tsi-Ó-ne kon-tem-PLÁN-dam Á-di-u-vat."
  },
  "2027-05": {
    pt: "Por oportunidades de trabalho para todos. Rezemos para que o desenvolvimento tecnológico abra caminhos de trabalho digno e a colaboração entre gerações fortaleça um futuro onde cada pessoa possa oferecer os seus talentos ao serviço do bem comum.",
    la: "Pro laboris opportunitatibus omnibus praebendis. Oremus ut technicus progressus vias ad dignum laborem aperiat, et generationum collaboratio futurum roboret in quo unusquisque sua talenta in boni communis servitium offerre possit.",
    pr: "pro la-BÓ-ris op-por-tu-ni-TÁ-ti-bus ÓM-ni-bus pre-BÉN-dis. o-RÉ-mus ut TÉK-ni-kus pro-GRÉS-sus VI-as ad DI-nhum la-BÓ-rem a-PÉ-ri-at, et dje-ne-ra-tsi-Ó-num kol-la-bo-RÁ-tsi-o fu-TU-rum ro-BÓ-ret in küo u-nus-KÜIS-küe SU-a ta-LÉN-ta in BÓ-ni kom-MU-nis ser-VI-tsi-um of-FÉR-re PÓS-sit."
  },
  "2027-06": {
    pt: "Pelo bom uso da inteligência artificial. Rezemos para que o desenvolvimento da inteligência artificial esteja sempre ao serviço da dignidade humana e saibamos usá-la com sabedoria.",
    la: "Pro recto intellegentiae artificialis usu. Oremus ut intellegentiae artificialis progressus semper dignitati humanae inserviat, eaque sapienter uti sciamus.",
    pr: "pro RÉK-to in-tel-le-DJÉN-tsi-e ar-ti-fi-tchi-Á-lis U-zu. o-RÉ-mus ut‿in-tel-le-DJÉN-tsi-e ar-ti-fi-tchi-Á-lis pro-GRÉS-sus SÉM-per di-nhi-TÁ-ti u-MÁ-ne in-SÉR-vi-at, e-Á-küe sa-pi-ÉN-ter U-ti shi-Á-mus."
  },
  "2027-07": {
    pt: "Pelos avós e idosos. Rezemos para que os membros da Igreja valorizem o tesouro de fé e sabedoria que nos oferecem os avós e idosos, dispostos a aprender com a sua experiência.",
    la: "Pro avis et senibus. Oremus ut Ecclesiae membra thesaurum fidei et sapientiae magni aestiment, quem avi et senes nobis offerunt, ab eorum experientia discere parati.",
    pr: "pro Á-vis et SÉ-ni-bus. o-RÉ-mus ut‿e-KLÉ-zi-e MÉM-bra te-ZÁU-rum FI-de-i‿et sa-pi-ÉN-tsi-e MÁ-nhi es-TI-ment, küem‿Á-vi‿et SÉ-nes NÓ-bis ÓF-fe-runt, ab‿e-Ó-rum eks-pe-ri-ÉN-tsi-a DI-she-re pa-RÁ-ti."
  },
  "2027-08": {
    pt: "Pela vocação dos jovens. Rezemos para que os jovens, na busca da sua própria vocação, reconheçam Jesus Cristo como companheiro de caminho, a quem podem abrir o seu coração.",
    la: "Pro iuvenum vocatione. Oremus ut iuvenes, propriam vocationem quaerentes, Iesum Christum tamquam itineris comitem agnoscant, cui cor suum aperire possint.",
    pr: "pro IU-ve-num vo-ka-tsi-Ó-ne. o-RÉ-mus ut‿IU-ve-nes, PRÓ-pri-am vo-ka-tsi-Ó-nem küe-RÉN-tes, IÉ-zum KRIS-tum TÁM-küam i-TI-ne-ris KÓ-mi-tem a-NHÓS-kant, küi kor SU-um a-pe-RI-re PÓS-sint."
  },
  "2027-09": {
    pt: "Por uma conversão ecológica integral. Rezemos para que aprendamos a viver uma relação nova com a criação, protegendo-a com justiça e encontrando na contemplação do criado o caminho para uma vida mais harmoniosa e agradecida.",
    la: "Pro integra conversione oecologica. Oremus ut novam cum creatione necessitudinem vivere discamus, eam cum iustitia tuentes, et in rerum creatarum contemplatione viam ad vitam magis concordem et gratam invenientes.",
    pr: "pro IN-te-gra kon-ver-si-Ó-ne e-ko-LÓ-gi-ka. o-RÉ-mus ut NÓ-vam kum kre-a-tsi-Ó-ne ne-tches-si-TU-di-nem VI-ve-re DIS-ka-mus, É-am kum ius-TI-tsi-a tu-ÉN-tes, et‿in RÉ-rum kre-a-TÁ-rum kon-tem-pla-tsi-Ó-ne VI-am ad VI-tam MÁ-djis kon-KÓR-dem et GRÁ-tam in-ve-ni-ÉN-tes."
  },
  "2027-10": {
    pt: "Pelas comunidades cristãs. Rezemos para que cada paróquia, comunidade ou grupo cristão seja um centro de irradiação missionária que forme novos discípulos ao serviço do Evangelho.",
    la: "Pro communitatibus christianis. Oremus ut quaeque paroecia, communitas vel coetus christianus sit centrum unde missio irradiet, novos discipulos ad Evangelii servitium formans.",
    pr: "pro kom-mu-ni-TÁ-ti-bus kris-ti-Á-nis. o-RÉ-mus ut KÜÉ-küe pa-RÉ-tchi-a, kom-MU-ni-tas vel TCHÉ-tus kris-ti-Á-nus sit TCHÉN-trum UN-de MIS-si-o ir-RÁ-di-et, NÓ-vos di-SHI-pu-los ad e-van-DJÉ-li-i ser-VI-tsi-um FÓR-mans."
  },
  "2027-11": {
    pt: "Pela integração dos migrantes. Rezemos para que os migrantes e deslocados, acompanhados e consolados pela Sagrada Família no seu caminho de desenraizamento, encontrem comunidades que os acolham com dignidade, solidariedade e verdadeira integração.",
    la: "Pro migrantium integratione. Oremus ut migrantes et profugi, a Sacra Familia in via eradicationis suae comitati et consolati, communitates inveniant quae eos cum dignitate, solidarietate et vera integratione suscipiant.",
    pr: "pro mi-GRÁN-tsi-um in-te-gra-tsi-Ó-ne. o-RÉ-mus ut mi-GRÁN-tes et PRÓ-fu-dji, a SÁ-kra fa-MI-li-a‿in VI-a e-ra-di-ka-tsi-Ó-nis SU-e ko-mi-TÁ-ti‿et kon-so-LÁ-ti, kom-mu-ni-TÁ-tes in-VÉ-ni-ant küe É-os kum di-nhi-TÁ-te, so-li-da-ri-e-TÁ-te‿et VÉ-ra in-te-gra-tsi-Ó-ne su-SHI-pi-ant."
  },
  "2027-12": {
    pt: "Pela vocação cristã da família. Rezemos para que as famílias cristãs sejam testemunhas vivas do Evangelho na sociedade, aprendendo cada vez mais a serem lares onde se cultive a fé, a esperança e o amor.",
    la: "Pro christiana familiae vocatione. Oremus ut familiae christianae vivi Evangelii testes in societate sint, magis magisque discentes esse domus ubi fides, spes et caritas colantur.",
    pr: "pro kris-ti-Á-na fa-MI-li-e vo-ka-tsi-Ó-ne. o-RÉ-mus ut fa-MI-li-e kris-ti-Á-ne VI-vi e-van-DJÉ-li-i TÉS-tes in so-tchi-e-TÁ-te sint, MÁ-djis ma-DJIS-küe di-SHÉN-tes ÉS-se DÓ-mus U-bi FI-des, spes et KÁ-ri-tas ko-LÁN-tur."
  }
};
