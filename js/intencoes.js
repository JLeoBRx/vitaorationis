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
    pr: "o-RÉ-mus pro BÓ-no di-vi-tsi-Á-rum Ú-zu, ut, e-go-ÍZ-mi ten-ta-tsi-Ó-ni re-zis-TÊN-do, SÊM-per BÓ-no kom-MÚ-ni‿ét so-li-da-ri-e-TÁ-ti kum MÁK-si-me in-di-DJÊN-ti-bus in-SÉR-vi-ant."
  },
  "2026-12": {
    pt: "Rezemos pelas famílias que vivem a ausência de um pai ou de uma mãe, para que encontrem na Igreja apoio e acompanhamento, e na fé ajuda e força nos momentos difíceis.",
    la: "Oremus pro familiis quae patris vel matris absentiam patiuntur, ut in Ecclesia auxilium et comitatum, et in fide adiumentum et robur in arduis temporibus inveniant.",
    pr: "o-RÉ-mus pro fa-MÍ-li-is kue PÁ-tris vel MÁ-tris ab-SÊN-tsi-am pa-tsi-ÚN-tur, ut‿in e-KLÉ-zi-a‿auk-SÍ-li-um ét ko-mi-TÁ-tum, ét‿in FÍ-de‿ad-iu-MÊN-tum ét RÓ-bur in‿ÁR-du-is TÊM-po-ri-bus in-VÉ-ni-ant."
  },
  "2027-01": {
    pt: "Pela descoberta da força da oração. Rezemos para que todos na Igreja descubramos o poder da oração como encontro pessoal com o Senhor, que transforma o nosso coração e o mundo.",
    la: "Pro detegenda orationis vi. Oremus ut omnes in Ecclesia vim orationis detegamus, tamquam personalem cum Domino occursum, qui cor nostrum et mundum transformat.",
    pr: "pro de-te-DJÊN-da o-ra-tsi-Ó-nis vi. o-RÉ-mus ut‿ÔM-nes in e-KLÉ-zi-a vim o-ra-tsi-Ó-nis de-te-GÁ-mus, TÁM-kuam per-so-NÁ-lem kum DÓ-mi-no ok-KÚR-sum, kui kor NÓS-trum ét MÚN-dum trans-FÓR-mat."
  },
  "2027-02": {
    pt: "Pelo cuidado dos que cuidam da saúde integral dos outros. Rezemos por aqueles que cuidam da saúde integral dos outros, para que recebam o apoio necessário e possam, com paciência, sabedoria e fortaleza, abrir caminhos de cura interior e de esperança.",
    la: "Pro iis qui integram aliorum valetudinem curant. Oremus pro iis qui integram aliorum valetudinem curant, ut necessarium auxilium accipiant et, patientia, sapientia et fortitudine, vias interioris sanationis et spei aperire possint.",
    pr: "pro Í-is kui‿ÍN-te-gram a-li-Ó-rum va-le-TÚ-di-nem KÚ-rant. o-RÉ-mus pro Í-is kui‿ÍN-te-gram a-li-Ó-rum va-le-TÚ-di-nem KÚ-rant, ut ne-tches-SÁ-ri-um auk-SÍ-li-um at-TCHÍ-pi-ant ét, pa-tsi-ÊN-tsi-a, sa-pi-ÊN-tsi-a‿ét for-ti-TÚ-di-ne, VÍ-as in-te-ri-Ó-ris sa-na-tsi-Ó-nis ét SPÉ-i a-pe-RÍ-re PÓS-sint."
  },
  "2027-03": {
    pt: "Pelo respeito pela dignidade da vida humana. Rezemos para que, perante uma cultura centrada na produtividade e no imediatismo, sejamos capazes de descobrir e valorizar a dignidade única de cada pessoa, tanto a nossa como a dos outros.",
    la: "Pro reverentia dignitatis vitae humanae. Oremus ut, coram cultura quae in fructuositate et in rebus immediatis versatur, singularem uniuscuiusque personae dignitatem, tam nostram quam aliorum, detegere et aestimare valeamus.",
    pr: "pro re-ve-RÊN-tsi-a di-nhi-TÁ-tis VÍ-te u-MÁ-ne. o-RÉ-mus ut, KÓ-ram kul-TÚ-ra kue‿in fruk-tu-o-zi-TÁ-te‿ét in RÉ-bus im-me-di-Á-tis ver-SÁ-tur, sin-gu-LÁ-rem u-ni-usku-IÚS-kue per-SÓ-ne di-nhi-TÁ-tem, tam NÓS-tram kuam‿a-li-Ó-rum, de-TÉ-dje-re‿ét es-ti-MÁ-re va-le-Á-mus."
  },
  "2027-04": {
    pt: "Pela arte como dom que humaniza. Rezemos para que a arte seja acolhida como um verdadeiro dom que nos humaniza, eleva o espírito e ajuda a contemplar a beleza de Deus na criação.",
    la: "Pro arte, dono quod humaniores nos reddit. Oremus ut ars tamquam verum donum suscipiatur, quod nos humaniores reddit, spiritum extollit et ad pulchritudinem Dei in creatione contemplandam adiuvat.",
    pr: "pro ÁR-te, DÓ-no kuod u-ma-ni-Ó-res nos RÉD-dit. o-RÉ-mus ut ars TÁM-kuam VÉ-rum DÓ-num su-shi-pi-Á-tur, kuod nos u-ma-ni-Ó-res RÉD-dit, SPÍ-ri-tum eks-TÓL-lit ét ad pul-kri-TÚ-di-nem DÊ-i in kre-a-tsi-Ó-ne kon-tem-PLÁN-dam Á-di-u-vat."
  },
  "2027-05": {
    pt: "Por oportunidades de trabalho para todos. Rezemos para que o desenvolvimento tecnológico abra caminhos de trabalho digno e a colaboração entre gerações fortaleça um futuro onde cada pessoa possa oferecer os seus talentos ao serviço do bem comum.",
    la: "Pro laboris opportunitatibus omnibus praebendis. Oremus ut technicus progressus vias ad dignum laborem aperiat, et generationum collaboratio futurum roboret in quo unusquisque sua talenta in boni communis servitium offerre possit.",
    pr: "pro la-BÓ-ris op-por-tu-ni-TÁ-ti-bus ÔM-ni-bus pre-BÊN-dis. o-RÉ-mus ut TÉK-ni-kus pro-GRÉS-sus VÍ-as ad DÍ-nhum la-BÓ-rem a-PÉ-ri-at, ét dje-ne-ra-tsi-Ó-num kol-la-bo-RÁ-tsi-o fu-TÚ-rum ro-BÓ-ret in kuo u-nus-KUÍS-kue SÚ-a ta-LÊN-ta in BÓ-ni kom-MÚ-nis ser-VÍ-tsi-um of-FÉR-re PÓS-sit."
  },
  "2027-06": {
    pt: "Pelo bom uso da inteligência artificial. Rezemos para que o desenvolvimento da inteligência artificial esteja sempre ao serviço da dignidade humana e saibamos usá-la com sabedoria.",
    la: "Pro recto intellegentiae artificialis usu. Oremus ut intellegentiae artificialis progressus semper dignitati humanae inserviat, eaque sapienter uti sciamus.",
    pr: "pro RÉK-to in-tel-le-DJÊN-tsi-e ar-ti-fi-tchi-Á-lis Ú-zu. o-RÉ-mus ut‿in-tel-le-DJÊN-tsi-e ar-ti-fi-tchi-Á-lis pro-GRÉS-sus SÊM-per di-nhi-TÁ-ti u-MÁ-ne in-SÉR-vi-at, e-Á-kue sa-pi-ÊN-ter Ú-ti shi-Á-mus."
  },
  "2027-07": {
    pt: "Pelos avós e idosos. Rezemos para que os membros da Igreja valorizem o tesouro de fé e sabedoria que nos oferecem os avós e idosos, dispostos a aprender com a sua experiência.",
    la: "Pro avis et senibus. Oremus ut Ecclesiae membra thesaurum fidei et sapientiae magni aestiment, quem avi et senes nobis offerunt, ab eorum experientia discere parati.",
    pr: "pro Á-vis ét SÉ-ni-bus. o-RÉ-mus ut‿e-KLÉ-zi-e MÊM-bra te-ZÁU-rum FÍ-de-i‿ét sa-pi-ÊN-tsi-e MÁ-nhi es-TÍ-ment, kuem‿Á-vi‿ét SÉ-nes NÓ-bis ÓF-fe-runt, ab‿e-Ó-rum eks-pe-ri-ÊN-tsi-a DÍ-she-re pa-RÁ-ti."
  },
  "2027-08": {
    pt: "Pela vocação dos jovens. Rezemos para que os jovens, na busca da sua própria vocação, reconheçam Jesus Cristo como companheiro de caminho, a quem podem abrir o seu coração.",
    la: "Pro iuvenum vocatione. Oremus ut iuvenes, propriam vocationem quaerentes, Iesum Christum tamquam itineris comitem agnoscant, cui cor suum aperire possint.",
    pr: "pro IÚ-ve-num vo-ka-tsi-Ó-ne. o-RÉ-mus ut‿IÚ-ve-nes, PRÓ-pri-am vo-ka-tsi-Ó-nem kue-RÊN-tes, IÉ-zum KRÍS-tum TÁM-kuam i-TÍ-ne-ris KÓ-mi-tem a-NHÓS-kant, kui kor SÚ-um a-pe-RÍ-re PÓS-sint."
  },
  "2027-09": {
    pt: "Por uma conversão ecológica integral. Rezemos para que aprendamos a viver uma relação nova com a criação, protegendo-a com justiça e encontrando na contemplação do criado o caminho para uma vida mais harmoniosa e agradecida.",
    la: "Pro integra conversione oecologica. Oremus ut novam cum creatione necessitudinem vivere discamus, eam cum iustitia tuentes, et in rerum creatarum contemplatione viam ad vitam magis concordem et gratam invenientes.",
    pr: "pro ÍN-te-gra kon-ver-si-Ó-ne e-ko-LÓ-gi-ka. o-RÉ-mus ut NÓ-vam kum kre-a-tsi-Ó-ne ne-tches-si-TÚ-di-nem VÍ-ve-re DÍS-ka-mus, É-am kum ius-TÍ-tsi-a tu-ÊN-tes, ét‿in RÉ-rum kre-a-TÁ-rum kon-tem-pla-tsi-Ó-ne VÍ-am ad VÍ-tam MÁ-djis kon-KÓR-dem ét GRÁ-tam in-ve-ni-ÊN-tes."
  },
  "2027-10": {
    pt: "Pelas comunidades cristãs. Rezemos para que cada paróquia, comunidade ou grupo cristão seja um centro de irradiação missionária que forme novos discípulos ao serviço do Evangelho.",
    la: "Pro communitatibus christianis. Oremus ut quaeque paroecia, communitas vel coetus christianus sit centrum unde missio irradiet, novos discipulos ad Evangelii servitium formans.",
    pr: "pro kom-mu-ni-TÁ-ti-bus kris-ti-Á-nis. o-RÉ-mus ut KUÉ-kue pa-RÉ-tchi-a, kom-MÚ-ni-tas vel TCHÉ-tus kris-ti-Á-nus sit TCHÊN-trum ÚN-de MÍS-si-o ir-RÁ-di-et, NÓ-vos di-SHÍ-pu-los ad e-van-DJÉ-li-i ser-VÍ-tsi-um FÓR-mans."
  },
  "2027-11": {
    pt: "Pela integração dos migrantes. Rezemos para que os migrantes e deslocados, acompanhados e consolados pela Sagrada Família no seu caminho de desenraizamento, encontrem comunidades que os acolham com dignidade, solidariedade e verdadeira integração.",
    la: "Pro migrantium integratione. Oremus ut migrantes et profugi, a Sacra Familia in via eradicationis suae comitati et consolati, communitates inveniant quae eos cum dignitate, solidarietate et vera integratione suscipiant.",
    pr: "pro mi-GRÁN-tsi-um in-te-gra-tsi-Ó-ne. o-RÉ-mus ut mi-GRÁN-tes ét PRÓ-fu-dji, a SÁ-kra fa-MÍ-li-a‿in VÍ-a e-ra-di-ka-tsi-Ó-nis SÚ-e ko-mi-TÁ-ti‿ét kon-so-LÁ-ti, kom-mu-ni-TÁ-tes in-VÉ-ni-ant kue É-os kum di-nhi-TÁ-te, so-li-da-ri-e-TÁ-te‿ét VÉ-ra in-te-gra-tsi-Ó-ne su-SHÍ-pi-ant."
  },
  "2027-12": {
    pt: "Pela vocação cristã da família. Rezemos para que as famílias cristãs sejam testemunhas vivas do Evangelho na sociedade, aprendendo cada vez mais a serem lares onde se cultive a fé, a esperança e o amor.",
    la: "Pro christiana familiae vocatione. Oremus ut familiae christianae vivi Evangelii testes in societate sint, magis magisque discentes esse domus ubi fides, spes et caritas colantur.",
    pr: "pro kris-ti-Á-na fa-MÍ-li-e vo-ka-tsi-Ó-ne. o-RÉ-mus ut fa-MÍ-li-e kris-ti-Á-ne VÍ-vi e-van-DJÉ-li-i TÉS-tes in so-tchi-e-TÁ-te sint, MÁ-djis ma-DJÍS-kue di-SHÊN-tes ÉS-se DÓ-mus Ú-bi FÍ-des, spes ét KÁ-ri-tas ko-LÁN-tur."
  }
};
