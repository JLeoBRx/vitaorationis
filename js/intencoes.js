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
    pr: "ô-RÉ-mus prô BÓ-nô di-vi-tsi-Á-rum U-zu, ut, ê-gô-IZ-mi tên-ta-tsi-Ó-ni rê-zis-TÊN-dô, SÊM-pêr BÓ-nô kôm-MU-ni‿ét sô-li-da-ri-ê-TÁ-ti kum MÁK-si-mê in-di-DJÊN-ti-bus in-SÉR-vi-ant."
  },
  "2026-12": {
    pt: "Rezemos pelas famílias que vivem a ausência de um pai ou de uma mãe, para que encontrem na Igreja apoio e acompanhamento, e na fé ajuda e força nos momentos difíceis.",
    la: "Oremus pro familiis quae patris vel matris absentiam patiuntur, ut in Ecclesia auxilium et comitatum, et in fide adiumentum et robur in arduis temporibus inveniant.",
    pr: "ô-RÉ-mus prô fa-MI-li-is küê PÁ-tris vêl MÁ-tris ab-SÊN-tsi-am pa-tsi-UN-tur, ut‿in ê-KLÉ-zi-a‿auk-SI-li-um ét kô-mi-TÁ-tum, ét‿in FI-dê‿ad-iu-MÊN-tum ét RÓ-bur in‿ÁR-du-is TÊM-pô-ri-bus in-VÉ-ni-ant."
  },
  "2027-01": {
    pt: "Pela descoberta da força da oração. Rezemos para que todos na Igreja descubramos o poder da oração como encontro pessoal com o Senhor, que transforma o nosso coração e o mundo.",
    la: "Pro detegenda orationis vi. Oremus ut omnes in Ecclesia vim orationis detegamus, tamquam personalem cum Domino occursum, qui cor nostrum et mundum transformat.",
    pr: "prô dê-tê-DJÊN-da ô-ra-tsi-Ó-nis vi. ô-RÉ-mus ut‿ÔM-nês in ê-KLÉ-zi-a vim ô-ra-tsi-Ó-nis dê-tê-GÁ-mus, TÁM-küam pêr-sô-NÁ-lêm kum DÓ-mi-nô ôk-KUR-sum, küi kôr NÓS-trum ét MUN-dum trans-FÓR-mat."
  },
  "2027-02": {
    pt: "Pelo cuidado dos que cuidam da saúde integral dos outros. Rezemos por aqueles que cuidam da saúde integral dos outros, para que recebam o apoio necessário e possam, com paciência, sabedoria e fortaleza, abrir caminhos de cura interior e de esperança.",
    la: "Pro iis qui integram aliorum valetudinem curant. Oremus pro iis qui integram aliorum valetudinem curant, ut necessarium auxilium accipiant et, patientia, sapientia et fortitudine, vias interioris sanationis et spei aperire possint.",
    pr: "prô I-is küi‿IN-tê-gram a-li-Ó-rum va-lê-TU-di-nêm KU-rant. ô-RÉ-mus prô I-is küi‿IN-tê-gram a-li-Ó-rum va-lê-TU-di-nêm KU-rant, ut nê-tchês-SÁ-ri-um auk-SI-li-um at-TCHI-pi-ant ét, pa-tsi-ÊN-tsi-a, sa-pi-ÊN-tsi-a‿ét fôr-ti-TU-di-nê, VI-as in-tê-ri-Ó-ris sa-na-tsi-Ó-nis ét SPÉ-i a-pê-RI-rê PÓS-sint."
  },
  "2027-03": {
    pt: "Pelo respeito pela dignidade da vida humana. Rezemos para que, perante uma cultura centrada na produtividade e no imediatismo, sejamos capazes de descobrir e valorizar a dignidade única de cada pessoa, tanto a nossa como a dos outros.",
    la: "Pro reverentia dignitatis vitae humanae. Oremus ut, coram cultura quae in fructuositate et in rebus immediatis versatur, singularem uniuscuiusque personae dignitatem, tam nostram quam aliorum, detegere et aestimare valeamus.",
    pr: "prô rê-vê-RÊN-tsi-a di-nhi-TÁ-tis VI-tê u-MÁ-nê. ô-RÉ-mus ut, KÓ-ram kul-TU-ra küê‿in fruk-tu-ô-zi-TÁ-tê‿ét in RÉ-bus im-mê-di-Á-tis vêr-SÁ-tur, sin-gu-LÁ-rêm u-ni-usku-IUS-küê pêr-SÓ-nê di-nhi-TÁ-têm, tam NÓS-tram küam‿a-li-Ó-rum, dê-TÉ-djê-rê‿ét ês-ti-MÁ-rê va-lê-Á-mus."
  },
  "2027-04": {
    pt: "Pela arte como dom que humaniza. Rezemos para que a arte seja acolhida como um verdadeiro dom que nos humaniza, eleva o espírito e ajuda a contemplar a beleza de Deus na criação.",
    la: "Pro arte, dono quod humaniores nos reddit. Oremus ut ars tamquam verum donum suscipiatur, quod nos humaniores reddit, spiritum extollit et ad pulchritudinem Dei in creatione contemplandam adiuvat.",
    pr: "prô ÁR-tê, DÓ-nô küôd u-ma-ni-Ó-rês nôs RÉD-dit. ô-RÉ-mus ut ars TÁM-küam VÉ-rum DÓ-num su-shi-pi-Á-tur, küôd nôs u-ma-ni-Ó-rês RÉD-dit, SPI-ri-tum êks-TÓL-lit ét ad pul-kri-TU-di-nêm DÊ-i in krê-a-tsi-Ó-nê kôn-têm-PLÁN-dam Á-di-u-vat."
  },
  "2027-05": {
    pt: "Por oportunidades de trabalho para todos. Rezemos para que o desenvolvimento tecnológico abra caminhos de trabalho digno e a colaboração entre gerações fortaleça um futuro onde cada pessoa possa oferecer os seus talentos ao serviço do bem comum.",
    la: "Pro laboris opportunitatibus omnibus praebendis. Oremus ut technicus progressus vias ad dignum laborem aperiat, et generationum collaboratio futurum roboret in quo unusquisque sua talenta in boni communis servitium offerre possit.",
    pr: "prô la-BÓ-ris ôp-pôr-tu-ni-TÁ-ti-bus ÔM-ni-bus prê-BÊN-dis. ô-RÉ-mus ut TÉK-ni-kus prô-GRÉS-sus VI-as ad DI-nhum la-BÓ-rêm a-PÉ-ri-at, ét djê-nê-ra-tsi-Ó-num kôl-la-bô-RÁ-tsi-ô fu-TU-rum rô-BÓ-rêt in küô u-nus-KÜIS-küê SU-a ta-LÊN-ta in BÓ-ni kôm-MU-nis sêr-VI-tsi-um ôf-FÉR-rê PÓS-sit."
  },
  "2027-06": {
    pt: "Pelo bom uso da inteligência artificial. Rezemos para que o desenvolvimento da inteligência artificial esteja sempre ao serviço da dignidade humana e saibamos usá-la com sabedoria.",
    la: "Pro recto intellegentiae artificialis usu. Oremus ut intellegentiae artificialis progressus semper dignitati humanae inserviat, eaque sapienter uti sciamus.",
    pr: "prô RÉK-tô in-têl-lê-DJÊN-tsi-ê ar-ti-fi-tchi-Á-lis U-zu. ô-RÉ-mus ut‿in-têl-lê-DJÊN-tsi-ê ar-ti-fi-tchi-Á-lis prô-GRÉS-sus SÊM-pêr di-nhi-TÁ-ti u-MÁ-nê in-SÉR-vi-at, ê-Á-küê sa-pi-ÊN-têr U-ti shi-Á-mus."
  },
  "2027-07": {
    pt: "Pelos avós e idosos. Rezemos para que os membros da Igreja valorizem o tesouro de fé e sabedoria que nos oferecem os avós e idosos, dispostos a aprender com a sua experiência.",
    la: "Pro avis et senibus. Oremus ut Ecclesiae membra thesaurum fidei et sapientiae magni aestiment, quem avi et senes nobis offerunt, ab eorum experientia discere parati.",
    pr: "prô Á-vis ét SÉ-ni-bus. ô-RÉ-mus ut‿ê-KLÉ-zi-ê MÊM-bra tê-ZÁU-rum FI-dê-i‿ét sa-pi-ÊN-tsi-ê MÁ-nhi ês-TI-mênt, küêm‿Á-vi‿ét SÉ-nês NÓ-bis ÓF-fê-runt, ab‿ê-Ó-rum êks-pê-ri-ÊN-tsi-a DI-shê-rê pa-RÁ-ti."
  },
  "2027-08": {
    pt: "Pela vocação dos jovens. Rezemos para que os jovens, na busca da sua própria vocação, reconheçam Jesus Cristo como companheiro de caminho, a quem podem abrir o seu coração.",
    la: "Pro iuvenum vocatione. Oremus ut iuvenes, propriam vocationem quaerentes, Iesum Christum tamquam itineris comitem agnoscant, cui cor suum aperire possint.",
    pr: "prô IU-vê-num vô-ka-tsi-Ó-nê. ô-RÉ-mus ut‿IU-vê-nês, PRÓ-pri-am vô-ka-tsi-Ó-nêm küê-RÊN-tês, IÉ-zum KRIS-tum TÁM-küam i-TI-nê-ris KÓ-mi-têm a-NHÓS-kant, küi kôr SU-um a-pê-RI-rê PÓS-sint."
  },
  "2027-09": {
    pt: "Por uma conversão ecológica integral. Rezemos para que aprendamos a viver uma relação nova com a criação, protegendo-a com justiça e encontrando na contemplação do criado o caminho para uma vida mais harmoniosa e agradecida.",
    la: "Pro integra conversione oecologica. Oremus ut novam cum creatione necessitudinem vivere discamus, eam cum iustitia tuentes, et in rerum creatarum contemplatione viam ad vitam magis concordem et gratam invenientes.",
    pr: "prô IN-tê-gra kôn-vêr-si-Ó-nê ê-kô-LÓ-gi-ka. ô-RÉ-mus ut NÓ-vam kum krê-a-tsi-Ó-nê nê-tchês-si-TU-di-nêm VI-vê-rê DIS-ka-mus, É-am kum ius-TI-tsi-a tu-ÊN-tês, ét‿in RÉ-rum krê-a-TÁ-rum kôn-têm-pla-tsi-Ó-nê VI-am ad VI-tam MÁ-djis kôn-KÓR-dêm ét GRÁ-tam in-vê-ni-ÊN-tês."
  },
  "2027-10": {
    pt: "Pelas comunidades cristãs. Rezemos para que cada paróquia, comunidade ou grupo cristão seja um centro de irradiação missionária que forme novos discípulos ao serviço do Evangelho.",
    la: "Pro communitatibus christianis. Oremus ut quaeque paroecia, communitas vel coetus christianus sit centrum unde missio irradiet, novos discipulos ad Evangelii servitium formans.",
    pr: "prô kôm-mu-ni-TÁ-ti-bus kris-ti-Á-nis. ô-RÉ-mus ut KÜÉ-küê pa-RÉ-tchi-a, kôm-MU-ni-tas vêl TCHÉ-tus kris-ti-Á-nus sit TCHÊN-trum UN-dê MIS-si-ô ir-RÁ-di-êt, NÓ-vôs di-SHI-pu-lôs ad ê-van-DJÉ-li-i sêr-VI-tsi-um FÓR-mans."
  },
  "2027-11": {
    pt: "Pela integração dos migrantes. Rezemos para que os migrantes e deslocados, acompanhados e consolados pela Sagrada Família no seu caminho de desenraizamento, encontrem comunidades que os acolham com dignidade, solidariedade e verdadeira integração.",
    la: "Pro migrantium integratione. Oremus ut migrantes et profugi, a Sacra Familia in via eradicationis suae comitati et consolati, communitates inveniant quae eos cum dignitate, solidarietate et vera integratione suscipiant.",
    pr: "prô mi-GRÁN-tsi-um in-tê-gra-tsi-Ó-nê. ô-RÉ-mus ut mi-GRÁN-tês ét PRÓ-fu-dji, a SÁ-kra fa-MI-li-a‿in VI-a ê-ra-di-ka-tsi-Ó-nis SU-ê kô-mi-TÁ-ti‿ét kôn-sô-LÁ-ti, kôm-mu-ni-TÁ-tês in-VÉ-ni-ant küê É-ôs kum di-nhi-TÁ-tê, sô-li-da-ri-ê-TÁ-tê‿ét VÉ-ra in-tê-gra-tsi-Ó-nê su-SHI-pi-ant."
  },
  "2027-12": {
    pt: "Pela vocação cristã da família. Rezemos para que as famílias cristãs sejam testemunhas vivas do Evangelho na sociedade, aprendendo cada vez mais a serem lares onde se cultive a fé, a esperança e o amor.",
    la: "Pro christiana familiae vocatione. Oremus ut familiae christianae vivi Evangelii testes in societate sint, magis magisque discentes esse domus ubi fides, spes et caritas colantur.",
    pr: "prô kris-ti-Á-na fa-MI-li-ê vô-ka-tsi-Ó-nê. ô-RÉ-mus ut fa-MI-li-ê kris-ti-Á-nê VI-vi ê-van-DJÉ-li-i TÉS-tês in sô-tchi-ê-TÁ-tê sint, MÁ-djis ma-DJIS-küê di-SHÊN-tês ÉS-sê DÓ-mus U-bi FI-dês, spês ét KÁ-ri-tas kô-LÁN-tur."
  }
};
