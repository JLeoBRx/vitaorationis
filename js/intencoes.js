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
    pr: "ó-RÉ-mus pró BÓ-nó dí-ví-tsí-A-rum U-zu, ut, é-gó-ÍZ-mí tén-ta-tsí-Ó-ní ré-zís-TÉN-dó, SÉM-pér BÓ-nó kóm-MU-ní‿ét só-lí-da-rí-é-TA-tí kum MAK-sí-mé ín-dí-DJÉN-tí-bus ín-SÉR-ví-ant."
  },
  "2026-12": {
    pt: "Rezemos pelas famílias que vivem a ausência de um pai ou de uma mãe, para que encontrem na Igreja apoio e acompanhamento, e na fé ajuda e força nos momentos difíceis.",
    la: "Oremus pro familiis quae patris vel matris absentiam patiuntur, ut in Ecclesia auxilium et comitatum, et in fide adiumentum et robur in arduis temporibus inveniant.",
    pr: "ó-RÉ-mus pró fa-MÍ-lí-ís küé PA-trís vél MA-trís ab-SÉN-tsí-am pa-tsí-UN-tur, ut‿ín é-KLÉ-zí-a‿auk-SÍ-lí-um ét kó-mí-TA-tum, ét‿ín FÍ-dé‿ad-iu-MÉN-tum ét RÓ-bur ín‿AR-du-ís TÉM-pó-rí-bus ín-VÉ-ní-ant."
  },
  "2027-01": {
    pt: "Pela descoberta da força da oração. Rezemos para que todos na Igreja descubramos o poder da oração como encontro pessoal com o Senhor, que transforma o nosso coração e o mundo.",
    la: "Pro detegenda orationis vi. Oremus ut omnes in Ecclesia vim orationis detegamus, tamquam personalem cum Domino occursum, qui cor nostrum et mundum transformat.",
    pr: "pró dé-té-DJÉN-da ó-ra-tsí-Ó-nís ví. ó-RÉ-mus ut‿ÓM-nés ín é-KLÉ-zí-a vím ó-ra-tsí-Ó-nís dé-té-GA-mus, TAM-küam pér-só-NA-lém kum DÓ-mí-nó ók-KUR-sum, küí kór NÓS-trum ét MUN-dum trans-FÓR-mat."
  },
  "2027-02": {
    pt: "Pelo cuidado dos que cuidam da saúde integral dos outros. Rezemos por aqueles que cuidam da saúde integral dos outros, para que recebam o apoio necessário e possam, com paciência, sabedoria e fortaleza, abrir caminhos de cura interior e de esperança.",
    la: "Pro iis qui integram aliorum valetudinem curant. Oremus pro iis qui integram aliorum valetudinem curant, ut necessarium auxilium accipiant et, patientia, sapientia et fortitudine, vias interioris sanationis et spei aperire possint.",
    pr: "pró Í-ís küí‿ÍN-té-gram a-lí-Ó-rum va-lé-TU-dí-ném KU-rant. ó-RÉ-mus pró Í-ís küí‿ÍN-té-gram a-lí-Ó-rum va-lé-TU-dí-ném KU-rant, ut né-tchés-SA-rí-um auk-SÍ-lí-um at-TCHÍ-pí-ant ét, pa-tsí-ÉN-tsí-a, sa-pí-ÉN-tsí-a‿ét fór-tí-TU-dí-né, VÍ-as ín-té-rí-Ó-rís sa-na-tsí-Ó-nís ét SPÉ-í a-pé-RÍ-ré PÓS-sínt."
  },
  "2027-03": {
    pt: "Pelo respeito pela dignidade da vida humana. Rezemos para que, perante uma cultura centrada na produtividade e no imediatismo, sejamos capazes de descobrir e valorizar a dignidade única de cada pessoa, tanto a nossa como a dos outros.",
    la: "Pro reverentia dignitatis vitae humanae. Oremus ut, coram cultura quae in fructuositate et in rebus immediatis versatur, singularem uniuscuiusque personae dignitatem, tam nostram quam aliorum, detegere et aestimare valeamus.",
    pr: "pró ré-vé-RÉN-tsí-a dí-nhí-TA-tís VÍ-té u-MA-né. ó-RÉ-mus ut, KÓ-ram kul-TU-ra küé‿ín fruk-tu-ó-zí-TA-té‿ét ín RÉ-bus ím-mé-dí-A-tís vér-SA-tur, sín-gu-LA-rém u-ní-usku-IUS-küé pér-SÓ-né dí-nhí-TA-tém, tam NÓS-tram küam‿a-lí-Ó-rum, dé-TÉ-djé-ré‿ét és-tí-MA-ré va-lé-A-mus."
  },
  "2027-04": {
    pt: "Pela arte como dom que humaniza. Rezemos para que a arte seja acolhida como um verdadeiro dom que nos humaniza, eleva o espírito e ajuda a contemplar a beleza de Deus na criação.",
    la: "Pro arte, dono quod humaniores nos reddit. Oremus ut ars tamquam verum donum suscipiatur, quod nos humaniores reddit, spiritum extollit et ad pulchritudinem Dei in creatione contemplandam adiuvat.",
    pr: "pró AR-té, DÓ-nó küód u-ma-ní-Ó-rés nós RÉD-dít. ó-RÉ-mus ut ars TAM-küam VÉ-rum DÓ-num su-shí-pí-A-tur, küód nós u-ma-ní-Ó-rés RÉD-dít, SPÍ-rí-tum éks-TÓL-lít ét ad pul-krí-TU-dí-ném DÉ-í ín kré-a-tsí-Ó-né kón-tém-PLAN-dam A-dí-u-vat."
  },
  "2027-05": {
    pt: "Por oportunidades de trabalho para todos. Rezemos para que o desenvolvimento tecnológico abra caminhos de trabalho digno e a colaboração entre gerações fortaleça um futuro onde cada pessoa possa oferecer os seus talentos ao serviço do bem comum.",
    la: "Pro laboris opportunitatibus omnibus praebendis. Oremus ut technicus progressus vias ad dignum laborem aperiat, et generationum collaboratio futurum roboret in quo unusquisque sua talenta in boni communis servitium offerre possit.",
    pr: "pró la-BÓ-rís óp-pór-tu-ní-TA-tí-bus ÓM-ní-bus pré-BÉN-dís. ó-RÉ-mus ut TÉK-ní-kus pró-GRÉS-sus VÍ-as ad DÍ-nhum la-BÓ-rém a-PÉ-rí-at, ét djé-né-ra-tsí-Ó-num kól-la-bó-RA-tsí-ó fu-TU-rum ró-BÓ-rét ín küó u-nus-KÜÍS-küé SU-a ta-LÉN-ta ín BÓ-ní kóm-MU-nís sér-VÍ-tsí-um óf-FÉR-ré PÓS-sít."
  },
  "2027-06": {
    pt: "Pelo bom uso da inteligência artificial. Rezemos para que o desenvolvimento da inteligência artificial esteja sempre ao serviço da dignidade humana e saibamos usá-la com sabedoria.",
    la: "Pro recto intellegentiae artificialis usu. Oremus ut intellegentiae artificialis progressus semper dignitati humanae inserviat, eaque sapienter uti sciamus.",
    pr: "pró RÉK-tó ín-tél-lé-DJÉN-tsí-é ar-tí-fí-tchí-A-lís U-zu. ó-RÉ-mus ut‿ín-tél-lé-DJÉN-tsí-é ar-tí-fí-tchí-A-lís pró-GRÉS-sus SÉM-pér dí-nhí-TA-tí u-MA-né ín-SÉR-ví-at, é-A-küé sa-pí-ÉN-tér U-tí shí-A-mus."
  },
  "2027-07": {
    pt: "Pelos avós e idosos. Rezemos para que os membros da Igreja valorizem o tesouro de fé e sabedoria que nos oferecem os avós e idosos, dispostos a aprender com a sua experiência.",
    la: "Pro avis et senibus. Oremus ut Ecclesiae membra thesaurum fidei et sapientiae magni aestiment, quem avi et senes nobis offerunt, ab eorum experientia discere parati.",
    pr: "pró A-vís ét SÉ-ní-bus. ó-RÉ-mus ut‿é-KLÉ-zí-é MÉM-bra té-ZAU-rum FÍ-dé-í‿ét sa-pí-ÉN-tsí-é MA-nhí és-TÍ-mént, küém‿A-ví‿ét SÉ-nés NÓ-bís ÓF-fé-runt, ab‿é-Ó-rum éks-pé-rí-ÉN-tsí-a DÍ-shé-ré pa-RA-tí."
  },
  "2027-08": {
    pt: "Pela vocação dos jovens. Rezemos para que os jovens, na busca da sua própria vocação, reconheçam Jesus Cristo como companheiro de caminho, a quem podem abrir o seu coração.",
    la: "Pro iuvenum vocatione. Oremus ut iuvenes, propriam vocationem quaerentes, Iesum Christum tamquam itineris comitem agnoscant, cui cor suum aperire possint.",
    pr: "pró IU-vé-num vó-ka-tsí-Ó-né. ó-RÉ-mus ut‿IU-vé-nés, PRÓ-prí-am vó-ka-tsí-Ó-ném küé-RÉN-tés, IÉ-zum KRÍS-tum TAM-küam í-TÍ-né-rís KÓ-mí-tém a-NHÓS-kant, küí kór SU-um a-pé-RÍ-ré PÓS-sínt."
  },
  "2027-09": {
    pt: "Por uma conversão ecológica integral. Rezemos para que aprendamos a viver uma relação nova com a criação, protegendo-a com justiça e encontrando na contemplação do criado o caminho para uma vida mais harmoniosa e agradecida.",
    la: "Pro integra conversione oecologica. Oremus ut novam cum creatione necessitudinem vivere discamus, eam cum iustitia tuentes, et in rerum creatarum contemplatione viam ad vitam magis concordem et gratam invenientes.",
    pr: "pró ÍN-té-gra kón-vér-sí-Ó-né é-kó-LÓ-gí-ka. ó-RÉ-mus ut NÓ-vam kum kré-a-tsí-Ó-né né-tchés-sí-TU-dí-ném VÍ-vé-ré DÍS-ka-mus, É-am kum ius-TÍ-tsí-a tu-ÉN-tés, ét‿ín RÉ-rum kré-a-TA-rum kón-tém-pla-tsí-Ó-né VÍ-am ad VÍ-tam MA-djís kón-KÓR-dém ét GRA-tam ín-vé-ní-ÉN-tés."
  },
  "2027-10": {
    pt: "Pelas comunidades cristãs. Rezemos para que cada paróquia, comunidade ou grupo cristão seja um centro de irradiação missionária que forme novos discípulos ao serviço do Evangelho.",
    la: "Pro communitatibus christianis. Oremus ut quaeque paroecia, communitas vel coetus christianus sit centrum unde missio irradiet, novos discipulos ad Evangelii servitium formans.",
    pr: "pró kóm-mu-ní-TA-tí-bus krís-tí-A-nís. ó-RÉ-mus ut KÜÉ-küé pa-RÉ-tchí-a, kóm-MU-ní-tas vél TCHÉ-tus krís-tí-A-nus sít TCHÉN-trum UN-dé MÍS-sí-ó ír-RA-dí-ét, NÓ-vós dí-SHÍ-pu-lós ad é-van-DJÉ-lí-í sér-VÍ-tsí-um FÓR-mans."
  },
  "2027-11": {
    pt: "Pela integração dos migrantes. Rezemos para que os migrantes e deslocados, acompanhados e consolados pela Sagrada Família no seu caminho de desenraizamento, encontrem comunidades que os acolham com dignidade, solidariedade e verdadeira integração.",
    la: "Pro migrantium integratione. Oremus ut migrantes et profugi, a Sacra Familia in via eradicationis suae comitati et consolati, communitates inveniant quae eos cum dignitate, solidarietate et vera integratione suscipiant.",
    pr: "pró mí-GRAN-tsí-um ín-té-gra-tsí-Ó-né. ó-RÉ-mus ut mí-GRAN-tés ét PRÓ-fu-djí, a SA-kra fa-MÍ-lí-a‿ín VÍ-a é-ra-dí-ka-tsí-Ó-nís SU-é kó-mí-TA-tí‿ét kón-só-LA-tí, kóm-mu-ní-TA-tés ín-VÉ-ní-ant küé É-ós kum dí-nhí-TA-té, só-lí-da-rí-é-TA-té‿ét VÉ-ra ín-té-gra-tsí-Ó-né su-SHÍ-pí-ant."
  },
  "2027-12": {
    pt: "Pela vocação cristã da família. Rezemos para que as famílias cristãs sejam testemunhas vivas do Evangelho na sociedade, aprendendo cada vez mais a serem lares onde se cultive a fé, a esperança e o amor.",
    la: "Pro christiana familiae vocatione. Oremus ut familiae christianae vivi Evangelii testes in societate sint, magis magisque discentes esse domus ubi fides, spes et caritas colantur.",
    pr: "pró krís-tí-A-na fa-MÍ-lí-é vó-ka-tsí-Ó-né. ó-RÉ-mus ut fa-MÍ-lí-é krís-tí-A-né VÍ-ví é-van-DJÉ-lí-í TÉS-tés ín só-tchí-é-TA-té sínt, MA-djís ma-DJÍS-küé dí-SHÉN-tés ÉS-sé DÓ-mus U-bí FÍ-dés, spés ét KA-rí-tas kó-LAN-tur."
  }
};
