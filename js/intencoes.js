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
    pr: "ó-RÉ-mus pró BÓ-nó dí-ví-tsí-Á-rum U-zu, ut, é-gó-ÍZ-mí tén-tá-tsí-Ó-ní ré-zís-TÉN-dó, SÉM-pér BÓ-nó kóm-MU-ní‿ét só-lí-dá-rí-é-TÁ-tí kum MÁK-sí-mé ín-dí-DJÉN-tí-bus ín-SÉR-ví-ánt."
  },
  "2026-12": {
    pt: "Rezemos pelas famílias que vivem a ausência de um pai ou de uma mãe, para que encontrem na Igreja apoio e acompanhamento, e na fé ajuda e força nos momentos difíceis.",
    la: "Oremus pro familiis quae patris vel matris absentiam patiuntur, ut in Ecclesia auxilium et comitatum, et in fide adiumentum et robur in arduis temporibus inveniant.",
    pr: "ó-RÉ-mus pró fá-MÍ-lí-ís küé PÁ-trís vél MÁ-trís áb-SÉN-tsí-ám pá-tsí-UN-tur, ut‿ín é-KLÉ-zí-á‿áuk-SÍ-lí-um ét kó-mí-TÁ-tum, ét‿ín FÍ-dé‿ád-iu-MÉN-tum ét RÓ-bur ín‿ÁR-du-ís TÉM-pó-rí-bus ín-VÉ-ní-ánt."
  },
  "2027-01": {
    pt: "Pela descoberta da força da oração. Rezemos para que todos na Igreja descubramos o poder da oração como encontro pessoal com o Senhor, que transforma o nosso coração e o mundo.",
    la: "Pro detegenda orationis vi. Oremus ut omnes in Ecclesia vim orationis detegamus, tamquam personalem cum Domino occursum, qui cor nostrum et mundum transformat.",
    pr: "pró dé-té-DJÉN-dá ó-rá-tsí-Ó-nís ví. ó-RÉ-mus ut‿ÓM-nés ín é-KLÉ-zí-á vím ó-rá-tsí-Ó-nís dé-té-GÁ-mus, TÁM-küám pér-só-NÁ-lém kum DÓ-mí-nó ók-KUR-sum, küí kór NÓS-trum ét MUN-dum tráns-FÓR-mát."
  },
  "2027-02": {
    pt: "Pelo cuidado dos que cuidam da saúde integral dos outros. Rezemos por aqueles que cuidam da saúde integral dos outros, para que recebam o apoio necessário e possam, com paciência, sabedoria e fortaleza, abrir caminhos de cura interior e de esperança.",
    la: "Pro iis qui integram aliorum valetudinem curant. Oremus pro iis qui integram aliorum valetudinem curant, ut necessarium auxilium accipiant et, patientia, sapientia et fortitudine, vias interioris sanationis et spei aperire possint.",
    pr: "pró Í-ís küí‿ÍN-té-grám á-lí-Ó-rum vá-lé-TU-dí-ném KU-ránt. ó-RÉ-mus pró Í-ís küí‿ÍN-té-grám á-lí-Ó-rum vá-lé-TU-dí-ném KU-ránt, ut né-tchés-SÁ-rí-um áuk-SÍ-lí-um át-TCHÍ-pí-ánt ét, pá-tsí-ÉN-tsí-á, sá-pí-ÉN-tsí-á‿ét fór-tí-TU-dí-né, VÍ-ás ín-té-rí-Ó-rís sá-ná-tsí-Ó-nís ét SPÉ-í á-pé-RÍ-ré PÓS-sínt."
  },
  "2027-03": {
    pt: "Pelo respeito pela dignidade da vida humana. Rezemos para que, perante uma cultura centrada na produtividade e no imediatismo, sejamos capazes de descobrir e valorizar a dignidade única de cada pessoa, tanto a nossa como a dos outros.",
    la: "Pro reverentia dignitatis vitae humanae. Oremus ut, coram cultura quae in fructuositate et in rebus immediatis versatur, singularem uniuscuiusque personae dignitatem, tam nostram quam aliorum, detegere et aestimare valeamus.",
    pr: "pró ré-vé-RÉN-tsí-á dí-nhí-TÁ-tís VÍ-té u-MÁ-né. ó-RÉ-mus ut, KÓ-rám kul-TU-rá küé‿ín fruk-tu-ó-zí-TÁ-té‿ét ín RÉ-bus ím-mé-dí-Á-tís vér-SÁ-tur, sín-gu-LÁ-rém u-ní-usku-IUS-küé pér-SÓ-né dí-nhí-TÁ-tém, tám NÓS-trám küám‿á-lí-Ó-rum, dé-TÉ-djé-ré‿ét és-tí-MÁ-ré vá-lé-Á-mus."
  },
  "2027-04": {
    pt: "Pela arte como dom que humaniza. Rezemos para que a arte seja acolhida como um verdadeiro dom que nos humaniza, eleva o espírito e ajuda a contemplar a beleza de Deus na criação.",
    la: "Pro arte, dono quod humaniores nos reddit. Oremus ut ars tamquam verum donum suscipiatur, quod nos humaniores reddit, spiritum extollit et ad pulchritudinem Dei in creatione contemplandam adiuvat.",
    pr: "pró ÁR-té, DÓ-nó küód u-má-ní-Ó-rés nós RÉD-dít. ó-RÉ-mus ut árs TÁM-küám VÉ-rum DÓ-num su-shí-pí-Á-tur, küód nós u-má-ní-Ó-rés RÉD-dít, SPÍ-rí-tum éks-TÓL-lít ét ád pul-krí-TU-dí-ném DÉ-í ín kré-á-tsí-Ó-né kón-tém-PLÁN-dám Á-dí-u-vát."
  },
  "2027-05": {
    pt: "Por oportunidades de trabalho para todos. Rezemos para que o desenvolvimento tecnológico abra caminhos de trabalho digno e a colaboração entre gerações fortaleça um futuro onde cada pessoa possa oferecer os seus talentos ao serviço do bem comum.",
    la: "Pro laboris opportunitatibus omnibus praebendis. Oremus ut technicus progressus vias ad dignum laborem aperiat, et generationum collaboratio futurum roboret in quo unusquisque sua talenta in boni communis servitium offerre possit.",
    pr: "pró lá-BÓ-rís óp-pór-tu-ní-TÁ-tí-bus ÓM-ní-bus pré-BÉN-dís. ó-RÉ-mus ut TÉK-ní-kus pró-GRÉS-sus VÍ-ás ád DÍ-nhum lá-BÓ-rém á-PÉ-rí-át, ét djé-né-rá-tsí-Ó-num kól-lá-bó-RÁ-tsí-ó fu-TU-rum ró-BÓ-rét ín küó u-nus-KÜÍS-küé SU-á tá-LÉN-tá ín BÓ-ní kóm-MU-nís sér-VÍ-tsí-um óf-FÉR-ré PÓS-sít."
  },
  "2027-06": {
    pt: "Pelo bom uso da inteligência artificial. Rezemos para que o desenvolvimento da inteligência artificial esteja sempre ao serviço da dignidade humana e saibamos usá-la com sabedoria.",
    la: "Pro recto intellegentiae artificialis usu. Oremus ut intellegentiae artificialis progressus semper dignitati humanae inserviat, eaque sapienter uti sciamus.",
    pr: "pró RÉK-tó ín-tél-lé-DJÉN-tsí-é ár-tí-fí-tchí-Á-lís U-zu. ó-RÉ-mus ut‿ín-tél-lé-DJÉN-tsí-é ár-tí-fí-tchí-Á-lís pró-GRÉS-sus SÉM-pér dí-nhí-TÁ-tí u-MÁ-né ín-SÉR-ví-át, é-Á-küé sá-pí-ÉN-tér U-tí shí-Á-mus."
  },
  "2027-07": {
    pt: "Pelos avós e idosos. Rezemos para que os membros da Igreja valorizem o tesouro de fé e sabedoria que nos oferecem os avós e idosos, dispostos a aprender com a sua experiência.",
    la: "Pro avis et senibus. Oremus ut Ecclesiae membra thesaurum fidei et sapientiae magni aestiment, quem avi et senes nobis offerunt, ab eorum experientia discere parati.",
    pr: "pró Á-vís ét SÉ-ní-bus. ó-RÉ-mus ut‿é-KLÉ-zí-é MÉM-brá té-ZÁU-rum FÍ-dé-í‿ét sá-pí-ÉN-tsí-é MÁ-nhí és-TÍ-mént, küém‿Á-ví‿ét SÉ-nés NÓ-bís ÓF-fé-runt, áb‿é-Ó-rum éks-pé-rí-ÉN-tsí-á DÍ-shé-ré pá-RÁ-tí."
  },
  "2027-08": {
    pt: "Pela vocação dos jovens. Rezemos para que os jovens, na busca da sua própria vocação, reconheçam Jesus Cristo como companheiro de caminho, a quem podem abrir o seu coração.",
    la: "Pro iuvenum vocatione. Oremus ut iuvenes, propriam vocationem quaerentes, Iesum Christum tamquam itineris comitem agnoscant, cui cor suum aperire possint.",
    pr: "pró IU-vé-num vó-ká-tsí-Ó-né. ó-RÉ-mus ut‿IU-vé-nés, PRÓ-prí-ám vó-ká-tsí-Ó-ném küé-RÉN-tés, IÉ-zum KRÍS-tum TÁM-küám í-TÍ-né-rís KÓ-mí-tém á-NHÓS-kánt, küí kór SU-um á-pé-RÍ-ré PÓS-sínt."
  },
  "2027-09": {
    pt: "Por uma conversão ecológica integral. Rezemos para que aprendamos a viver uma relação nova com a criação, protegendo-a com justiça e encontrando na contemplação do criado o caminho para uma vida mais harmoniosa e agradecida.",
    la: "Pro integra conversione oecologica. Oremus ut novam cum creatione necessitudinem vivere discamus, eam cum iustitia tuentes, et in rerum creatarum contemplatione viam ad vitam magis concordem et gratam invenientes.",
    pr: "pró ÍN-té-grá kón-vér-sí-Ó-né é-kó-LÓ-gí-ká. ó-RÉ-mus ut NÓ-vám kum kré-á-tsí-Ó-né né-tchés-sí-TU-dí-ném VÍ-vé-ré DÍS-ká-mus, É-ám kum ius-TÍ-tsí-á tu-ÉN-tés, ét‿ín RÉ-rum kré-á-TÁ-rum kón-tém-plá-tsí-Ó-né VÍ-ám ád VÍ-tám MÁ-djís kón-KÓR-dém ét GRÁ-tám ín-vé-ní-ÉN-tés."
  },
  "2027-10": {
    pt: "Pelas comunidades cristãs. Rezemos para que cada paróquia, comunidade ou grupo cristão seja um centro de irradiação missionária que forme novos discípulos ao serviço do Evangelho.",
    la: "Pro communitatibus christianis. Oremus ut quaeque paroecia, communitas vel coetus christianus sit centrum unde missio irradiet, novos discipulos ad Evangelii servitium formans.",
    pr: "pró kóm-mu-ní-TÁ-tí-bus krís-tí-Á-nís. ó-RÉ-mus ut KÜÉ-küé pá-RÉ-tchí-á, kóm-MU-ní-tás vél TCHÉ-tus krís-tí-Á-nus sít TCHÉN-trum UN-dé MÍS-sí-ó ír-RÁ-dí-ét, NÓ-vós dí-SHÍ-pu-lós ád é-ván-DJÉ-lí-í sér-VÍ-tsí-um FÓR-máns."
  },
  "2027-11": {
    pt: "Pela integração dos migrantes. Rezemos para que os migrantes e deslocados, acompanhados e consolados pela Sagrada Família no seu caminho de desenraizamento, encontrem comunidades que os acolham com dignidade, solidariedade e verdadeira integração.",
    la: "Pro migrantium integratione. Oremus ut migrantes et profugi, a Sacra Familia in via eradicationis suae comitati et consolati, communitates inveniant quae eos cum dignitate, solidarietate et vera integratione suscipiant.",
    pr: "pró mí-GRÁN-tsí-um ín-té-grá-tsí-Ó-né. ó-RÉ-mus ut mí-GRÁN-tés ét PRÓ-fu-djí, á SÁ-krá fá-MÍ-lí-á‿ín VÍ-á é-rá-dí-ká-tsí-Ó-nís SU-é kó-mí-TÁ-tí‿ét kón-só-LÁ-tí, kóm-mu-ní-TÁ-tés ín-VÉ-ní-ánt küé É-ós kum dí-nhí-TÁ-té, só-lí-dá-rí-é-TÁ-té‿ét VÉ-rá ín-té-grá-tsí-Ó-né su-SHÍ-pí-ánt."
  },
  "2027-12": {
    pt: "Pela vocação cristã da família. Rezemos para que as famílias cristãs sejam testemunhas vivas do Evangelho na sociedade, aprendendo cada vez mais a serem lares onde se cultive a fé, a esperança e o amor.",
    la: "Pro christiana familiae vocatione. Oremus ut familiae christianae vivi Evangelii testes in societate sint, magis magisque discentes esse domus ubi fides, spes et caritas colantur.",
    pr: "pró krís-tí-Á-ná fá-MÍ-lí-é vó-ká-tsí-Ó-né. ó-RÉ-mus ut fá-MÍ-lí-é krís-tí-Á-né VÍ-ví é-ván-DJÉ-lí-í TÉS-tés ín só-tchí-é-TÁ-té sínt, MÁ-djís má-DJÍS-küé dí-SHÉN-tés ÉS-sé DÓ-mus U-bí FÍ-dés, spés ét KÁ-rí-tás kó-LÁN-tur."
  }
};
