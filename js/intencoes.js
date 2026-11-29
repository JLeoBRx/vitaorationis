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
    pr: "Orémus pro bóno divitsiárum úzu, ut, egoízmi tentatsióni rezisténdo, sémper bóno kommúni‿et solidarietáti kum máksime indidjéntibus insérviant."
  },
  "2026-12": {
    pt: "Rezemos pelas famílias que vivem a ausência de um pai ou de uma mãe, para que encontrem na Igreja apoio e acompanhamento, e na fé ajuda e força nos momentos difíceis.",
    la: "Oremus pro familiis quae patris vel matris absentiam patiuntur, ut in Ecclesia auxilium et comitatum, et in fide adiumentum et robur in arduis temporibus inveniant.",
    pr: "Orémus pro famíliis kue pátris vel mátris abséntsiam patsiúntur, ut‿in Eklézia‿auksílium et komitátum, et‿in fíde‿adiuméntum et róbur in‿árduis témporibus invéniant."
  },
  "2027-10": {
    pt: "Pelas comunidades cristãs. Rezemos para que cada paróquia, comunidade ou grupo cristão seja um centro de irradiação missionária que forme novos discípulos ao serviço do Evangelho.",
    la: "Pro communitatibus christianis. Oremus ut quaeque paroecia, communitas vel coetus christianus sit centrum unde missio irradiet, novos discipulos ad Evangelii servitium formans.",
    pr: "Pro kommunitátibus kristiánis. Orémus ut kuékue parétchia, kommúnitas vel tchétus kristiánus sit tchéntrum únde míssio irrádiet, nóvos dichípulos ad Evandjélii servítsium fórmans."
  },
  "2027-11": {
    pt: "Pela integração dos migrantes. Rezemos para que os migrantes e deslocados, acompanhados e consolados pela Sagrada Família no seu caminho de desenraizamento, encontrem comunidades que os acolham com dignidade, solidariedade e verdadeira integração.",
    la: "Pro migrantium integratione. Oremus ut migrantes et profugi, a Sacra Familia in via eradicationis suae comitati et consolati, communitates inveniant quae eos cum dignitate, solidarietate et vera integratione suscipiant.",
    pr: "Pro migrántsium integratsióne. Orémus ut migrántes et prófudji, a Sákra Família‿in vía eradikatsiónis súe komitáti‿et konsoláti, kommunitátes invéniant kue éos kum dinhitáte, solidarietáte‿et véra integratsióne suchípiant."
  },
  "2027-12": {
    pt: "Pela vocação cristã da família. Rezemos para que as famílias cristãs sejam testemunhas vivas do Evangelho na sociedade, aprendendo cada vez mais a serem lares onde se cultive a fé, a esperança e o amor.",
    la: "Pro christiana familiae vocatione. Oremus ut familiae christianae vivi Evangelii testes in societate sint, magis magisque discentes esse domus ubi fides, spes et caritas colantur.",
    pr: "Pro kristiána famílie vokatsióne. Orémus ut famílie kristiáne vívi Evandjélii téstes in sotchietáte sint, mádjis madjískue dichéntes ésse dómus úbi fídes, spes et káritas kolántur."
  }
};
