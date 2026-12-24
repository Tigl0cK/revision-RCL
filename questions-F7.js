const QUESTIONS_PARTIE_F7 = [

  // ============================================================
  // F70.01 — DANGERS LIÉS AU COMPORTEMENT DES PERSONNES
  // ============================================================

  {
    id: "F7Q001",
    theme: 7,
    question: "Une personne engage fugitivement la zone dangereuse sans y stationner. Faut-il appliquer les mesures prévues pour une personne stationnant dans la zone dangereuse ?",
    choices: [
      "Non, les dispositions relatives à une personne hors zone dangereuse sont appliquées.",
      "Oui, tout engagement de la zone dangereuse est traité comme un stationnement."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q002",
    theme: 7,
    question: "Des personnes stationnent dans la zone dangereuse relative à la voie sur laquelle circule le train. Quelle combinaison de mesures est prévue ?",
    choices: [
      "Réduire la vitesse, émettre le SAR et poursuivre en marche à vue.",
      "Faire usage de l'avertisseur sonore, s'arrêter d'urgence et émettre le SAL et le SAR, sauf si les personnes sont sur une voie de service."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q003",
    theme: 7,
    question: "Des personnes stationnent dans la zone dangereuse d'une autre voie que celle du train. Le conducteur doit-il provoquer systématiquement l'arrêt d'urgence de son propre train ?",
    choices: [
      "Non, cette situation relève d'une procédure différente de celle où sa propre voie est concernée.",
      "Oui, dès lors que les personnes sont dans une zone dangereuse."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q004",
    theme: 7,
    question: "Des personnes stationnent dans la zone dangereuse d'une voie voisine qui est une voie de service. Quelle particularité concerne les signaux d'alerte ?",
    choices: [
      "Seul le SAL est émis.",
      "Le SAL et le SAR ne sont pas émis du seul fait de cette situation."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q005",
    theme: 7,
    question: "Sur une ligne équipée de la radio sol-trains en état de fonctionnement, des personnes stationnent dans la zone dangereuse d’une autre voie principale. Après signalement au SGC, rien ne s’oppose à la poursuite. Sous quel régime le conducteur poursuit-il ?",
    choices: [
      "En marche à vue.",
      "En marche normale avec vigilance renforcée."
    ],
    correct: 0,
    source: "F 70.01 / E 11.01 / C 20.04"
  },
  {
    id: "F7Q006",
    theme: 7,
    question: "Des personnes stationnent dans la zone dangereuse d’une autre voie principale. La radio sol-trains fonctionne. Le conducteur a émis les signaux d’alerte, avisé le SGC et se met en marche à vue. Que fait-il du signal d’alerte lumineux ?",
    choices: [
      "Il le maintient jusqu'à réception d'instructions du SGC.",
      "Il cesse immédiatement de l'émettre."
    ],
    correct: 1,
    source: "F 70.01 / C 20.04"
  },
  {
    id: "F7Q007",
    theme: 7,
    question: "Le conducteur poursuit en marche à vue en raison de personnes signalées sur une autre voie. Il ne reçoit aucune instruction et son équipement RST indique la fin d'alerte radio. Quelle est sa première démarche ?",
    choices: [
      "Solliciter le SGC par la RST.",
      "Reprendre immédiatement la marche normale."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q008",
    theme: 7,
    question: "Le conducteur poursuit en marche à vue en raison de personnes stationnant dans la zone dangereuse d’une autre voie. Sans instructions reçues et après indication de fin d’alerte radio, il sollicite le SGC par radio sol-trains sans obtenir de réponse. Quelle suite est prévue ?",
    choices: [
      "Poursuivre en marche à vue jusqu'au prochain arrêt commercial.",
      "S'arrêter au premier téléphone de voie ou utiliser à l'arrêt la téléphonie de pleine voie dématérialisée, à la première gare ou au premier poste rencontré, afin de solliciter des instructions."
    ],
    correct: 1,
    source: "F 70.01 / C 20.04"
  },
  {
    id: "F7Q009",
    theme: 7,
    question: "Des personnes stationnent dans la zone dangereuse d'une autre voie, mais la ligne n'est pas équipée de la radio ou le poste radio est hors service. Quelle différence essentielle avec le cas d'une radio opérationnelle ?",
    choices: [
      "Le conducteur doit s'arrêter au premier moyen prévu permettant d'aviser le régulateur ou l'agent-circulation.",
      "Il poursuit obligatoirement en marche à vue jusqu'à ce que les personnes soient dépassées."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q010",
    theme: 7,
    question: "Une personne est clairement située hors zone dangereuse. Quelle mesure n'est pas imposée du seul fait de sa présence ?",
    choices: [
      "Aviser le régulateur ou l'agent-circulation.",
      "Émettre systématiquement le SAL et le SAR."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q011",
    theme: 7,
    question: "Une personne se trouve hors zone dangereuse. Dans quel cas le conducteur utilise-t-il l'avertisseur sonore ?",
    choices: [
      "Si nécessaire.",
      "Systématiquement avant de signaler la situation."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q012",
    theme: 7,
    question: "Après le signalement d'un danger lié à des personnes, le SGC peut-il maintenir une alerte radio tout en permettant la poursuite des circulations ?",
    choices: [
      "Non, toute alerte radio implique l'arrêt des circulations de la zone.",
      "Oui, selon le contexte, pour permettre leur poursuite en marche à vue et éviter un sur-incident lié à leur arrêt."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q013",
    theme: 7,
    question: "Des individus présents dans les voies font effectivement entrave aux circulations. Le maintien de l'alerte radio permettant une poursuite en marche à vue est-il adapté ?",
    choices: [
      "Non ; les circulations sont alors arrêtées par les signaux protégeant la zone et des ordres OCAR sont transmis.",
      "Oui, à condition que tous les conducteurs soient en marche à vue."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q014",
    theme: 7,
    question: "Après traitement d'un danger lié à des personnes, quelle condition demeure nécessaire avant la reprise des circulations en marche normale ?",
    choices: [
      "La seule fin de l'alerte radio.",
      "La reconnaissance de la ou des parties de voies concernées."
    ],
    correct: 1,
    source: "F 70.01"
  },

  // ============================================================
  // F70.01 — ACTES MALVEILLANTS
  // ============================================================

  {
    id: "F7Q015",
    theme: 7,
    question: "Le conducteur constate des actes malveillants qui compromettent ou risquent de compromettre la sécurité de sa propre circulation. Quelle mesure s'applique à son train ?",
    choices: [
      "S'arrêter d'urgence.",
      "Se mettre en marche à vue sans s'arrêter."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q016",
    theme: 7,
    question: "Des actes malveillants constatés concernent les voies voisines. Quelle logique générale doit guider l'action du conducteur ?",
    choices: [
      "Protéger uniquement son propre train puisque les autres circulations relèvent du SGC.",
      "Prendre les mesures pour arrêter les trains se dirigeant vers le lieu dangereux."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q017",
    theme: 7,
    question: "Des actes malveillants concernent une voie voisine qui n'est pas une voie de service. Quels signaux d'alerte sont prévus ?",
    choices: [
      "SAR et SAL.",
      "SAL uniquement."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q018",
    theme: 7,
    question: "Le conducteur ne constate pas d'acte malveillant avéré mais présume que des personnes sont susceptibles de s'y livrer. Doit-il appliquer d'emblée les mesures destinées à arrêter les trains se dirigeant vers le lieu ?",
    choices: [
      "Oui, la présomption est traitée comme un acte malveillant constaté.",
      "Non, il avertit le régulateur ou l'agent-circulation en précisant la situation et utilise l'avertisseur sonore si nécessaire."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q019",
    theme: 7,
    question: "Une suspicion d'actes malveillants doit être signalée, mais la radio n'est pas utilisable. Quelle possibilité est prévue ?",
    choices: [
      "S'arrêter au premier téléphone, à la première gare ou au premier poste rencontré, ou utiliser à l'arrêt la téléphonie de pleine voie dématérialisée.",
      "Attendre obligatoirement le prochain arrêt prévu du train."
    ],
    correct: 0,
    source: "F 70.01"
  },

  // ============================================================
  // F70.01 — VOYAGEURS DESCENDUS D'UN AUTRE TRAIN
  // ============================================================

  {
    id: "F7Q020",
    theme: 7,
    question: "Le conducteur constate ou présume que des voyageurs descendus d'un autre train se trouvent dans la zone dangereuse. Quelle combinaison initiale est prévue ?",
    choices: [
      "Réduire la vitesse, siffler et attendre les instructions du SGC avant toute autre mesure.",
      "Siffler, s'arrêter d'urgence, émettre le SAR et le SAL puis aviser le SGC."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q021",
    theme: 7,
    question: "Des voyageurs descendus d'un autre train sont dans la zone dangereuse. Après avoir avisé le SGC, quelle obligation de protection subsiste ?",
    choices: [
      "Protéger ou faire protéger les voyageurs comme un obstacle.",
      "La protection relève désormais exclusivement du SGC."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q022",
    theme: 7,
    question: "Le conducteur ne peut entrer en relation avec le SGC alors que des voyageurs descendus d'un autre train sont dans la zone dangereuse. Quelle conduite s'applique ?",
    choices: [
      "Attendre sur place en maintenant uniquement le SAR.",
      "Assurer la couverture des voyageurs comme un obstacle."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q023",
    theme: 7,
    question: "Le SGC assure au conducteur que les voyageurs sont protégés par le maintien de l'alerte radio. Que devient le SAL ?",
    choices: [
      "Le conducteur cesse de l'émettre.",
      "Il doit être maintenu jusqu'à la fin de l'alerte radio."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q024",
    theme: 7,
    question: "La protection des voyageurs est assurée par maintien de l'alerte radio. Si rien ne s'y oppose, sous quel régime le conducteur reprend-il sa marche ?",
    choices: [
      "En marche normale jusqu'au lieu où se trouvent les voyageurs.",
      "En marche à vue."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q025",
    theme: 7,
    question: "Le SGC assure la protection des voyageurs par un moyen autre que le maintien de l'alerte radio. Quelle différence dans la reprise ?",
    choices: [
      "Le conducteur cesse le SAR et le SAL si nécessaire, se conforme aux instructions puis reprend en respectant la règle de l'arrêt accidentel.",
      "Le conducteur reprend obligatoirement en marche à vue."
    ],
    correct: 0,
    source: "F 70.01"
  },

  // ============================================================
  // F70.02 — COLIS OU BAGAGE ABANDONNÉ
  // ============================================================

  {
    id: "F7Q026",
    theme: 7,
    question: "Un colis abandonné est signalé hors des abords immédiats de la voie. L'arrêt des trains constitue-t-il la mesure recherchée par principe ?",
    choices: [
      "Oui, jusqu'à la levée de doute.",
      "Non, l'arrêt n'est pas souhaitable lorsque le colis n'est pas à proximité immédiate de la voie."
    ],
    correct: 1,
    source: "F 70.02"
  },
  {
    id: "F7Q027",
    theme: 7,
    question: "Pourquoi les mesures prises pour un bagage abandonné ne conduisent-elles pas systématiquement à l'arrêt des circulations ?",
    choices: [
      "L'arrêt peut lui-même générer des risques, notamment de sur-attentat ou de descente de voyageurs dans les voies.",
      "Parce que le traitement d'un bagage relève uniquement des services de sûreté."
    ],
    correct: 0,
    source: "F 70.02"
  },
  {
    id: "F7Q028",
    theme: 7,
    question: "Un bagage abandonné n'est pas situé à proximité immédiate de la voie. Un agent sédentaire ordonne de passer sans arrêt dans la gare concernée. Quelle limitation peut accompagner cet ordre ?",
    choices: [
      "30 km/h pour permettre un arrêt immédiat.",
      "60 km/h maximum afin de limiter l'effet de souffle."
    ],
    correct: 1,
    source: "F 70.02"
  },

  // ============================================================
  // F71.01 / F71.02 — ACCIDENT DE PERSONNE
  // ============================================================

  {
    id: "F7Q029",
    theme: 7,
    question: "Un blessé engage la zone dangereuse et il existe un doute sur la gravité de ses blessures. Quelle conduite s'applique ?",
    choices: [
      "Appliquer les mesures de protection des obstacles inopinés vis-à-vis des voies concernées.",
      "Déplacer systématiquement le blessé hors de la zone dangereuse."
    ],
    correct: 0,
    source: "F 71.01"
  },
  {
    id: "F7Q030",
    theme: 7,
    question: "Un blessé engage la zone dangereuse ; le conducteur peut l’en déplacer sans s’exposer et il n’existe pas de doute sur la gravité de ses blessures s’opposant à cette opération. Quelle mesure de protection de la victime est prévue ?",
    choices: [
      "Il doit rester sur place et être protégé comme un obstacle même si son déplacement hors zone dangereuse est possible.",
      "Il est déplacé hors de la zone dangereuse."
    ],
    correct: 1,
    source: "F 71.01 / F 71.02 / E 11.01"
  },
  {
    id: "F7Q031",
    theme: 7,
    question: "Un accident présente un risque d'incendie ou d'explosion. Quelle précaution est explicitement prévue ?",
    choices: [
      "Ne pas mettre sous tension d'appareil électrique et ne pas allumer de feu.",
      "Couper uniquement les appareils électriques situés à proximité immédiate de la victime."
    ],
    correct: 0,
    source: "F 71.01"
  },
  {
    id: "F7Q032",
    theme: 7,
    question: "Lors de l'alerte des secours après un accident, quelle information d'accès complète la localisation ferroviaire de l'événement ?",
    choices: [
      "Uniquement le numéro du train.",
      "L'accès le plus commode et le plus rapide."
    ],
    correct: 1,
    source: "F 71.01"
  },
  {
    id: "F7Q033",
    theme: 7,
    question: "Le conducteur est confronté à une personne accidentée paraissant décédée. Peut-il lui-même conclure au décès et déplacer le corps pour dégager la voie ?",
    choices: [
      "Non, seul un médecin peut conclure au décès et les corps sont laissés à l'emplacement où ils ont été découverts.",
      "Oui, s'il n'existe manifestement plus aucun signe vital."
    ],
    correct: 0,
    source: "F 71.02"
  },
  {
    id: "F7Q034",
    theme: 7,
    question: "Après un accident, un blessé ne paraît pas gravement atteint. Quelle possibilité est prévue par le référentiel ?",
    choices: [
      "Il doit obligatoirement rester à l'emplacement exact de l'accident.",
      "Il peut être conduit ou transporté dans des locaux SNCF ou, à défaut et avec autorisation des habitants, dans une habitation voisine."
    ],
    correct: 1,
    source: "F 71.02"
  },
  {
    id: "F7Q035",
    theme: 7,
    question: "L'état d'un blessé est jugé grave. Quelle conduite est prévue dans la mesure du possible ?",
    choices: [
      "Le laisser sur place, à l'abri du soleil, de la pluie ou du froid, et assurer sa garde jusqu'à l'arrivée des secours.",
      "Le transporter systématiquement vers le local SNCF le plus proche."
    ],
    correct: 0,
    source: "F 71.02"
  },
  {
    id: "F7Q036",
    theme: 7,
    question: "Un accident comporte un ou plusieurs morts. Quelle mesure accompagne le maintien des corps à leur emplacement ?",
    choices: [
      "Les déplacer uniquement hors zone dangereuse.",
      "Les recouvrir et assurer leur garde jusqu'à l'arrivée des autorités judiciaires."
    ],
    correct: 1,
    source: "F 71.02"
  },
  {
    id: "F7Q037",
    theme: 7,
    question: "Après les mesures de première urgence d'un accident de personne, pourquoi le conducteur doit-il recueillir immédiatement les témoignages ?",
    choices: [
      "Pour conserver les éléments relatifs aux circonstances et au respect des obligations de l'entreprise et de son personnel.",
      "Uniquement afin de permettre au régulateur d'autoriser la reprise de marche."
    ],
    correct: 0,
    source: "F 71.02"
  },
  {
    id: "F7Q038",
    theme: 7,
    question: "Quels renseignements concernant un témoin doivent notamment être relevés ?",
    choices: [
      "Seulement son nom et son numéro de téléphone.",
      "Son identité et son adresse."
    ],
    correct: 1,
    source: "F 71.02"
  },
  {
    id: "F7Q039",
    theme: 7,
    question: "Parmi les éléments à noter après un accident, le conducteur doit-il relever des indices permettant d'établir qu'il a respecté la réglementation avant l'accident ?",
    choices: [
      "Oui, par exemple l'usage de l'avertisseur sonore et le fonctionnement correct des installations automatiques.",
      "Non, ces constatations sont exclusivement du ressort des autorités."
    ],
    correct: 0,
    source: "F 71.02"
  },
  {
    id: "F7Q040",
    theme: 7,
    question: "La police demande sur les lieux l'enregistrement de vitesse après un accident impliquant le train. Le conducteur peut-il le remettre directement ?",
    choices: [
      "Oui, dès lors que la demande émane d'un officier de police.",
      "Non, il en assure la garde ; la remise sur place relève d'un dirigeant NAVILAND CARGO ou, à défaut, du dirigeant parvenant le premier sur les lieux."
    ],
    correct: 1,
    source: "F 71.02"
  },
  {
    id: "F7Q041",
    theme: 7,
    question: "Pourquoi le bulletin de sécurité doit-il être renseigné avec un soin particulier après un accident de personne ?",
    choices: [
      "Il peut constituer une pièce juridique pour le traitement de l'accident.",
      "Il remplace les témoignages recueillis auprès des tiers."
    ],
    correct: 0,
    source: "F 71.02"
  },
  {
    id: "F7Q042",
    theme: 7,
    question: "Le train est impliqué dans un accident de personne. Les autorités demandent un alcootest, un dépistage de produits psychotropes ou des prélèvements sanguins. Quelle conduite est prévue ?",
    choices: [
      "Le conducteur attend l'accord préalable du PÔLE TRAIN.",
      "Il se soumet à ces opérations."
    ],
    correct: 1,
    source: "F 71.02"
  },

  // ============================================================
  // F71.03 — ACCIDENT OU RISQUE D'ACCIDENT ÉLECTRIQUE
  // ============================================================

  {
    id: "F7Q043",
    theme: 7,
    question: "Une victime est suspendue lors d'un accident électrique. Quelle mesure doit précéder la suppression du courant ?",
    choices: [
      "Prendre les dispositions pour assurer sa chute.",
      "La dégager immédiatement avant toute coupure."
    ],
    correct: 0,
    source: "F 71.03"
  },
  {
    id: "F7Q044",
    theme: 7,
    question: "Un chantier possède un dispositif d'urgence permettant d'ouvrir à distance l'interrupteur alimentant les caténaires secondaires. Son actionnement dispense-t-il d'ordonner la coupure d'urgence ?",
    choices: [
      "Oui, dès confirmation de l'ouverture de l'interrupteur.",
      "Non, la coupure d'urgence doit malgré tout être ordonnée afin d'obtenir notamment la réalisation des SNOP."
    ],
    correct: 1,
    source: "F 71.03"
  },
  {
    id: "F7Q045",
    theme: 7,
    question: "Pourquoi l'actionnement du dispositif d'urgence d'un chantier n'autorise-t-il pas, à lui seul, une intervention sur l'installation électrique ?",
    choices: [
      "Il ne remplace pas les mesures prises par le régulateur sous-station, notamment les SNOP destinées à empêcher les réalimentations et tensions induites.",
      "Parce qu'il ne peut être utilisé que par un agent du SGC."
    ],
    correct: 0,
    source: "F 71.03"
  },
  {
    id: "F7Q046",
    theme: 7,
    question: "Dans la procédure de secours électrique du RCL, après avoir ordonné la coupure d’urgence, il n’existe pas d’assurance que le courant est coupé. Pour le domaine de tension compris entre 120 et 750 V continu ou 50 et 500 V alternatif, quelle distinction est faite par rapport aux tensions supérieures ?",
    choices: [
      "Le RCL impose dans ces deux domaines la même assurance préalable de création effective des SNOP ou, à défaut, une attestation de mise hors tension de la caténaire.",
      "Le RCL prévoit le dégagement de la victime uniquement avec les précautions d’isolement soigneux, en évitant tout contact direct ou par objet métallique avec le conducteur sous tension, dans les limites des moyens et compétences et sans s’exposer."
    ],
    correct: 1,
    source: "F 71.03 / E 12.07"
  },
  {
    id: "F7Q047",
    theme: 7,
    question: "À la suite d’un accident électrique sous tension supérieure à 750 V continu ou 500 V alternatif, après ordre de coupure d’urgence, quelle assurance du régulateur sous-station permet normalement de dégager la victime dans le cadre de la procédure prévue ?",
    choices: [
      "L'assurance verbale du régulateur sous-station de la création effective de SNOP.",
      "La seule confirmation de l'ouverture du disjoncteur de l'engin moteur."
    ],
    correct: 0,
    source: "F 71.03 / E 12.07"
  },
  {
    id: "F7Q048",
    theme: 7,
    question: "À la suite d’un accident électrique sous tension supérieure à 750 V continu ou 500 V alternatif, après ordre de coupure d’urgence, le régulateur sous-station ne peut donner l’assurance de la création effective des SNOP. Quelle étape devient nécessaire avant de dégager la victime ?",
    choices: [
      "Attendre simplement la disparition visible des arcs électriques.",
      "Demander une attestation de mise hors tension de la caténaire et attendre sa réception."
    ],
    correct: 1,
    source: "F 71.03 / E 12.07"
  },
  {
    id: "F7Q049",
    theme: 7,
    question: "Après assurance de la création des SNOP, le dégagement de la victime présente un risque de contact direct avec la caténaire. Quelle précaution supplémentaire s'applique ?",
    choices: [
      "Se munir de l'outillage isolant ou isolé.",
      "Demander obligatoirement une seconde coupure d'urgence."
    ],
    correct: 0,
    source: "F 71.03"
  },

  // ============================================================
  // F71.04 — ACCIDENT MINEUR OU BLESSURE DU CONDUCTEUR
  // ============================================================

  {
    id: "F7Q050",
    theme: 7,
    question: "Le conducteur est blessé sur un site où se trouve un représentant NAVILAND CARGO. Qui doit-il aviser en premier lieu selon la situation métier ?",
    choices: [
      "Le régulateur.",
      "Le dirigeant NAVILAND CARGO."
    ],
    correct: 1,
    source: "F 71.04"
  },
  {
    id: "F7Q051",
    theme: 7,
    question: "Le conducteur est blessé sur un site, hors circulation en ligne, où aucun représentant NAVILAND CARGO n’est présent. Quel interlocuteur doit-il tenter d’aviser ?",
    choices: [
      "Aviser le PÔLE TRAIN.",
      "Aviser directement le régulateur dans tous les cas."
    ],
    correct: 0,
    source: "F 71.04"
  },
  {
    id: "F7Q052",
    theme: 7,
    question: "Le conducteur est blessé alors qu'il est en ligne. Quelle combinaison d'avis est prévue ?",
    choices: [
      "Uniquement le PÔLE TRAIN, qui se charge du SGC.",
      "Le régulateur ou un agent-circulation, ainsi que le PÔLE TRAIN."
    ],
    correct: 1,
    source: "F 71.04"
  },
  {
    id: "F7Q053",
    theme: 7,
    question: "Après un incendie, le conducteur a été incommodé par des fumées mais ne présente qu'une gêne qu'il juge mineure. Cette situation doit-elle néanmoins être signalée ?",
    choices: [
      "Oui, il doit en aviser un dirigeant.",
      "Non, sauf s'il devient impossible d'assurer le service."
    ],
    correct: 0,
    source: "F 71.04"
  },

  // ============================================================
  // F71.05 — REPRISE APRÈS ACCIDENT DE PERSONNES
  // ============================================================

  {
    id: "F7Q054",
    theme: 7,
    question: "Après un accident de personnes causé par son train, qui formule au conducteur la proposition de relève prévue par le référentiel ?",
    choices: [
      "Le PÔLE TRAIN uniquement.",
      "Le régulateur ou l'agent-circulation."
    ],
    correct: 1,
    source: "F 71.05"
  },
  {
    id: "F7Q055",
    theme: 7,
    question: "Le conducteur accepte la proposition de relève et le conducteur de relève est présent. Quelle procédure s'applique ?",
    choices: [
      "Les mesures concernant un relais de conducteurs.",
      "Une reprise à 70 km/h jusqu'au prochain point de garage."
    ],
    correct: 0,
    source: "F 71.05"
  },
  {
    id: "F7Q056",
    theme: 7,
    question: "Le conducteur accepte la relève, mais le conducteur de relève n'est pas encore présent. Quelle possibilité peut être décidée par le dirigeant ?",
    choices: [
      "Reprendre seul sans restriction jusqu'au point de relève.",
      "Repartir sans restriction de vitesse jusqu'au point de relève en étant accompagné par le cadre Traction."
    ],
    correct: 1,
    source: "F 71.05"
  },
  {
    id: "F7Q057",
    theme: 7,
    question: "Après un accident de personnes, le conducteur accepte la relève mais le remplaçant n’est pas encore présent. Sur instruction du dirigeant, le conducteur peut repartir sans dépasser 70 km/h. Jusqu’où ?",
    choices: [
      "Jusqu'au premier point de garage possible.",
      "Jusqu'au point où le conducteur de relève devait initialement prendre le train."
    ],
    correct: 0,
    source: "F 71.05 / D 23.02"
  },
  {
    id: "F7Q058",
    theme: 7,
    question: "Dans le cas d'une relève acceptée mais non encore présente, le conducteur choqué se déclare incapable d'assurer le mouvement jusqu'au premier point de garage. Quelle conduite s'applique ?",
    choices: [
      "Il doit néanmoins dégager la voie à 30 km/h.",
      "Il attend l'arrivée du cadre Traction."
    ],
    correct: 1,
    source: "F 71.05"
  },
  {
    id: "F7Q059",
    theme: 7,
    question: "Après l'accident, le conducteur décline la proposition de relève et un accompagnement est possible. Qui constitue l'accompagnateur prévu en priorité ?",
    choices: [
      "Un cadre Traction.",
      "N'importe quel agent habilité à accéder à la cabine."
    ],
    correct: 0,
    source: "F 71.05"
  },
  {
    id: "F7Q060",
    theme: 7,
    question: "Après un accident de personnes, le conducteur décline la relève. Aucun cadre Traction ne peut l’accompagner, mais un cadre d’une autre fonction est disponible. L’accompagnement reste-t-il prévu dans ce cas ?",
    choices: [
      "Non, seul un cadre Traction est admis.",
      "Oui ; à défaut d'un cadre Traction, un cadre d'une autre fonction ou un conducteur peut l'accompagner."
    ],
    correct: 1,
    source: "F 71.05 / D 23.02"
  },
  {
    id: "F7Q061",
    theme: 7,
    question: "Le conducteur décline la relève et peut être accompagné. Quelle condition doit encore être remplie avant la remise en marche ?",
    choices: [
      "Être autorisé par le dirigeant NAVILAND CARGO présent sur place.",
      "Recevoir obligatoirement une dépêche du régulateur."
    ],
    correct: 0,
    source: "F 71.05"
  },
  {
    id: "F7Q062",
    theme: 7,
    question: "Le conducteur décline la relève et aucun accompagnement n'est immédiatement possible. Peut-il néanmoins être autorisé à repartir ?",
    choices: [
      "Non, l'accompagnement est une condition absolue de reprise.",
      "Oui, avec autorisation du dirigeant NAVILAND CARGO sur place et sans dépasser 70 km/h jusqu'au point où l'accompagnement pourra être réalisé."
    ],
    correct: 1,
    source: "F 71.05"
  },
  {
    id: "F7Q063",
    theme: 7,
    question: "Le conducteur relève un collègue impliqué dans un accident de personnes. Outre les opérations prévues pour le conducteur prenant, quelle condition précède sa remise en marche ?",
    choices: [
      "Être autorisé par le dirigeant NAVILAND CARGO présent sur place.",
      "Ne pas dépasser 70 km/h jusqu'au premier arrêt."
    ],
    correct: 0,
    source: "F 71.05"
  },

  // ============================================================
  // QUESTIONS CROISÉES — CAS PROCHES
  // ============================================================

  {
    id: "F7Q064",
    theme: 7,
    question: "Quelle différence essentielle existe entre une personne stationnant dans la zone dangereuse de la voie du train et une personne située hors zone dangereuse ?",
    choices: [
      "Dans les deux cas, le conducteur doit s'arrêter d'urgence et émettre les signaux d'alerte.",
      "Le stationnement dans la zone dangereuse de sa voie entraîne notamment l'arrêt d'urgence, contrairement à la simple présence hors zone dangereuse."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q065",
    theme: 7,
    question: "Quelle différence le référentiel établit-il entre des actes malveillants effectivement constatés et la simple présomption que des personnes pourraient s'y livrer ?",
    choices: [
      "Les actes constatés entraînant un risque imposent des mesures pour arrêter les trains se dirigeant vers le lieu, alors que la présomption conduit notamment au signalement de la situation au SGC.",
      "Aucune : les mêmes mesures d'arrêt des circulations sont immédiatement appliquées dans les deux cas."
    ],
    correct: 0,
    source: "F 70.01"
  },
  {
    id: "F7Q066",
    theme: 7,
    question: "Des voyageurs descendus d'un autre train sont dans la zone dangereuse. Le SGC assure leur protection par maintien de l'alerte radio. Quelle combinaison distingue ce cas d'une protection assurée autrement ?",
    choices: [
      "Maintenir SAL et SAR et reprendre selon la règle de l'arrêt accidentel.",
      "Cesser le SAL et, si rien ne s'y oppose, reprendre en marche à vue."
    ],
    correct: 1,
    source: "F 70.01"
  },
  {
    id: "F7Q067",
    theme: 7,
    question: "Sur une caténaire à 1500 V continu, le régulateur sous-station confirme avoir supprimé la tension, mais ne peut pas donner l’assurance de la création effective des SNOP. Dans la procédure de secours à une victime, cette seule confirmation suffit-elle ?",
    choices: [
      "Non, l’attestation de mise hors tension de la caténaire doit être demandée et reçue avant le dégagement.",
      "Oui, la confirmation verbale de suppression de la tension vaut assurance de création effective des SNOP."
    ],
    correct: 0,
    source: "F 71.03 / E 12.07 / E 12.05"
  },
  {
    id: "F7Q068",
    theme: 7,
    question: "Après un accident de personnes, le conducteur accepte la relève mais celle-ci n'est pas encore présente. En quoi ce cas diffère-t-il d'une relève déclinée sans accompagnement possible ?",
    choices: [
      "Dans les deux cas, la seule solution est d'attendre sur place.",
      "Dans le premier cas, les instructions du dirigeant peuvent prévoir notamment un mouvement jusqu'au premier point de garage ; dans le second, une reprise autorisée est limitée à 70 km/h jusqu'au point où l'accompagnement pourra être réalisé."
    ],
    correct: 1,
    source: "F 71.05"
  }

];
