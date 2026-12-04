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
    "pt": "Rezemos pelo bom uso das riquezas, para que, resistindo à tentação do egoísmo, estejam sempre ao serviço do bem comum e da solidariedade com os mais necessitados.",
    "la": "Oremus pro bono divitiarum usu, ut, egoismi tentationi resistendo, semper bono communi et solidarietati cum maxime indigentibus inserviant.",
    "liga": [
      11
    ]
  },
  "2026-12": {
    "pt": "Rezemos pelas famílias que vivem a ausência de um pai ou de uma mãe, para que encontrem na Igreja apoio e acompanhamento, e na fé ajuda e força nos momentos difíceis.",
    "la": "Oremus pro familiis quae patris vel matris absentiam patiuntur, ut in Ecclesia auxilium et comitatum, et in fide adiumentum et robur in arduis temporibus inveniant.",
    "liga": [
      9,
      11,
      15,
      17,
      21
    ]
  },
  "2027-01": {
    "pt": "Pela descoberta da força da oração. Rezemos para que todos na Igreja descubramos o poder da oração como encontro pessoal com o Senhor, que transforma o nosso coração e o mundo.",
    "la": "Pro detegenda orationis vi. Oremus ut omnes in Ecclesia vim orationis detegamus, tamquam personalem cum Domino occursum, qui cor nostrum et mundum transformat.",
    "liga": [
      5
    ]
  },
  "2027-02": {
    "pt": "Pelo cuidado dos que cuidam da saúde integral dos outros. Rezemos por aqueles que cuidam da saúde integral dos outros, para que recebam o apoio necessário e possam, com paciência, sabedoria e fortaleza, abrir caminhos de cura interior e de esperança.",
    "la": "Pro iis qui integram aliorum valetudinem curant. Oremus pro iis qui integram aliorum valetudinem curant, ut necessarium auxilium accipiant et, patientia, sapientia et fortitudine, vias interioris sanationis et spei aperire possint.",
    "liga": [
      2,
      10,
      21
    ]
  },
  "2027-03": {
    "pt": "Pelo respeito pela dignidade da vida humana. Rezemos para que, perante uma cultura centrada na produtividade e no imediatismo, sejamos capazes de descobrir e valorizar a dignidade única de cada pessoa, tanto a nossa como a dos outros.",
    "la": "Pro reverentia dignitatis vitae humanae. Oremus ut, coram cultura quae in fructuositate et in rebus immediatis versatur, singularem uniuscuiusque personae dignitatem, tam nostram quam aliorum, detegere et aestimare valeamus.",
    "liga": [
      9,
      11,
      23,
      25
    ]
  },
  "2027-04": {
    "pt": "Pela arte como dom que humaniza. Rezemos para que a arte seja acolhida como um verdadeiro dom que nos humaniza, eleva o espírito e ajuda a contemplar a beleza de Deus na criação.",
    "la": "Pro arte, dono quod humaniores nos reddit. Oremus ut ars tamquam verum donum suscipiatur, quod nos humaniores reddit, spiritum extollit et ad pulchritudinem Dei in creatione contemplandam adiuvat."
  },
  "2027-05": {
    "pt": "Por oportunidades de trabalho para todos. Rezemos para que o desenvolvimento tecnológico abra caminhos de trabalho digno e a colaboração entre gerações fortaleça um futuro onde cada pessoa possa oferecer os seus talentos ao serviço do bem comum.",
    "la": "Pro laboris opportunitatibus omnibus praebendis. Oremus ut technicus progressus vias ad dignum laborem aperiat, et generationum collaboratio futurum roboret in quo unusquisque sua talenta in boni communis servitium offerre possit."
  },
  "2027-06": {
    "pt": "Pelo bom uso da inteligência artificial. Rezemos para que o desenvolvimento da inteligência artificial esteja sempre ao serviço da dignidade humana e saibamos usá-la com sabedoria.",
    "la": "Pro recto intellegentiae artificialis usu. Oremus ut intellegentiae artificialis progressus semper dignitati humanae inserviat, eaque sapienter uti sciamus.",
    "liga": [
      6
    ]
  },
  "2027-07": {
    "pt": "Pelos avós e idosos. Rezemos para que os membros da Igreja valorizem o tesouro de fé e sabedoria que nos oferecem os avós e idosos, dispostos a aprender com a sua experiência.",
    "la": "Pro avis et senibus. Oremus ut Ecclesiae membra thesaurum fidei et sapientiae magni aestiment, quem avi et senes nobis offerunt, ab eorum experientia discere parati.",
    "liga": [
      5,
      9,
      14,
      15,
      20
    ]
  },
  "2027-08": {
    "pt": "Pela vocação dos jovens. Rezemos para que os jovens, na busca da sua própria vocação, reconheçam Jesus Cristo como companheiro de caminho, a quem podem abrir o seu coração.",
    "la": "Pro iuvenum vocatione. Oremus ut iuvenes, propriam vocationem quaerentes, Iesum Christum tamquam itineris comitem agnoscant, cui cor suum aperire possint.",
    "liga": [
      4
    ]
  },
  "2027-09": {
    "pt": "Por uma conversão ecológica integral. Rezemos para que aprendamos a viver uma relação nova com a criação, protegendo-a com justiça e encontrando na contemplação do criado o caminho para uma vida mais harmoniosa e agradecida.",
    "la": "Pro integra conversione oecologica. Oremus ut novam cum creatione necessitudinem vivere discamus, eam cum iustitia tuentes, et in rerum creatarum contemplatione viam ad vitam magis concordem et gratam invenientes.",
    "liga": [
      16
    ]
  },
  "2027-10": {
    "pt": "Pelas comunidades cristãs. Rezemos para que cada paróquia, comunidade ou grupo cristão seja um centro de irradiação missionária que forme novos discípulos ao serviço do Evangelho.",
    "la": "Pro communitatibus christianis. Oremus ut quaeque paroecia, communitas vel coetus christianus sit centrum unde missio irradiet, novos discipulos ad Evangelii servitium formans."
  },
  "2027-11": {
    "pt": "Pela integração dos migrantes. Rezemos para que os migrantes e deslocados, acompanhados e consolados pela Sagrada Família no seu caminho de desenraizamento, encontrem comunidades que os acolham com dignidade, solidariedade e verdadeira integração.",
    "la": "Pro migrantium integratione. Oremus ut migrantes et profugi, a Sacra Familia in via eradicationis suae comitati et consolati, communitates inveniant quae eos cum dignitate, solidarietate et vera integratione suscipiant.",
    "liga": [
      10,
      15,
      24
    ]
  },
  "2027-12": {
    "pt": "Pela vocação cristã da família. Rezemos para que as famílias cristãs sejam testemunhas vivas do Evangelho na sociedade, aprendendo cada vez mais a serem lares onde se cultive a fé, a esperança e o amor.",
    "la": "Pro christiana familiae vocatione. Oremus ut familiae christianae vivi Evangelii testes in societate sint, magis magisque discentes esse domus ubi fides, spes et caritas colantur."
  }
};
