const QUESTIONS_PARTIE_F5 = [

  // ============================================================
  // F50.01 — GÉNÉRALITÉS / ORIENTATION DU DÉPANNAGE
  // ============================================================

  {
    id: "F5Q001",
    theme: 5,
    question: "Un indice anormal apparaît en ligne sans provoquer l'arrêt. Dans quel cas le conducteur peut-il chercher à atteindre un point plus favorable avant de consulter ses documents techniques ?",
    choices: [
      "Si la poursuite ne compromet ni la sécurité des personnes et des circulations, ni l'intégrité de l'engin moteur.",
      "Dès lors que l'engin conserve au moins une partie de son effort de traction."
    ],
    correct: 0,
    source: "F 50.01"
  },
  {
    id: "F5Q002",
    theme: 5,
    question: "Une anomalie ne nécessite ni mesure technique immédiate ni sondage. Comment est déterminé le lieu d'application des documents techniques ?",
    choices: [
      "Le guide doit être appliqué au premier arrêt, quelle qu'en soit la durée.",
      "Le conducteur choisit, en fonction de l'indice constaté, le point d'arrêt le mieux adapté."
    ],
    correct: 1,
    source: "F 50.01"
  },
  {
    id: "F5Q003",
    theme: 5,
    question: "Quelle différence essentielle le référentiel établit-il entre l'orientation du dépannage et le guide de dépannage ?",
    choices: [
      "Les mesures de l'orientation du dépannage devant être exécutées en roulant sont appliquées de mémoire, tandis que le guide sert à conduire méthodiquement le dépannage.",
      "L'orientation du dépannage est consultée uniquement à l'arrêt, tandis que le guide est appliqué de mémoire."
    ],
    correct: 0,
    source: "F 50.01"
  },
  {
    id: "F5Q004",
    theme: 5,
    question: "Dans l'orientation du dépannage, comment sont repérées les mesures techniques immédiates ?",
    choices: [
      "Par le symbole correspondant au guide de dépannage.",
      "Par un astérisque."
    ],
    correct: 1,
    source: "F 50.01"
  },
  {
    id: "F5Q005",
    theme: 5,
    question: "En ligne, pour un dispositif de sécurité autre que la radio, une anomalie n’impose pas l’arrêt immédiat et aucune disposition particulière n’est applicable. L’orientation du dépannage indique « Voir guide » et le guide est consulté à l’arrêt. Peut-on attendre systématiquement le point de relais ?",
    choices: [
      "Non. Le guide doit être appliqué au premier arrêt et au plus tard 80 km après la constatation.",
      "Oui, le point de relais constitue dans tous les cas l'échéance maximale."
    ],
    correct: 0,
    source: "F 50.01 / F 50.04 / F 50.08 / F 50.09"
  },
  {
    id: "F5Q006",
    theme: 5,
    question: "Pour une anomalie autre que sur un dispositif de sécurité, l'indication « Voir guide » impose-t-elle nécessairement l'application au premier arrêt ?",
    choices: [
      "Oui, même si cet arrêt est très bref.",
      "Non, elle peut intervenir lors d'un arrêt d'une durée suffisante, compte tenu de l'incidence de l'avarie sur la circulation."
    ],
    correct: 1,
    source: "F 50.01"
  },
  {
    id: "F5Q007",
    theme: 5,
    question: "Sur un train automoteur équipé du SIE, l’application du guide de dépannage peut être différée. Une modification de composition est prévue avant le terminus. Quelle échéance maximale liée à la composition doit être respectée ?",
    choices: [
      "Le guide doit être appliqué avant cette modification de composition.",
      "L'application peut être différée jusqu'au terminus puisque le matériel reste dans le même train."
    ],
    correct: 0,
    source: "F 50.01"
  },
  {
    id: "F5Q008",
    theme: 5,
    question: "Une locomotive doit être dételée avant le terminus du train en cours. Une anomalie pour laquelle le guide pouvait être différé n'a toujours pas été traitée. Jusqu'où peut-on différer son application ?",
    choices: [
      "Jusqu'au prochain point de relais du conducteur.",
      "Au plus tard après le dételage de la locomotive."
    ],
    correct: 1,
    source: "F 50.01"
  },
  {
    id: "F5Q009",
    theme: 5,
    question: "Le numéro de train change uniquement du fait d'une double parité avant le terminus. Ce changement constitue-t-il à lui seul un « point de relais » au sens du dépannage ?",
    choices: [
      "Non, le point de relais peut aller jusqu'au terminus du train en cours, y compris avec d'éventuelles doubles parités.",
      "Oui, tout changement de numéro de train constitue un point de relais."
    ],
    correct: 0,
    source: "F 50.01"
  },
  {
    id: "F5Q010",
    theme: 5,
    question: "Une page du guide comporte une prescription applicable « si la page est appliquée pour la première fois ». Le conducteur relève dans le carnet de bord que cette page a déjà été appliquée, mais sans visa du service atelier. Comment doit-il la considérer ?",
    choices: [
      "Comme déjà appliquée : la mention ne concerne que le premier conducteur.",
      "Comme appliquée pour la première fois à son égard également."
    ],
    correct: 1,
    source: "F 50.01"
  },
  {
    id: "F5Q011",
    theme: 5,
    question: "Au cours d'un dépannage, les manœuvres prescrites produisent un résultat qui n'est pas prévu par le guide. Quelle conduite s'applique ?",
    choices: [
      "Remettre tous les appareils en position initiale et recommencer le dépannage.",
      "Poursuivre à la rubrique dont le résultat paraît le plus proche de celui obtenu."
    ],
    correct: 0,
    source: "F 50.01"
  },
  {
    id: "F5Q012",
    theme: 5,
    question: "Le guide prescrit le remplacement d'un fusible. Quelle précaution doit précéder la mise en place du fusible prélevé dans la réserve ?",
    choices: [
      "Vérifier uniquement son calibre.",
      "Vérifier le fusible prélevé avant de l'utiliser."
    ],
    correct: 1,
    source: "F 50.01"
  },
  {
    id: "F5Q013",
    theme: 5,
    question: "Sur un engin autre que le premier d'une UM, le guide aboutit à « dépannage terminé ». Depuis quel engin la traction doit-elle normalement être reprise ?",
    choices: [
      "Depuis l'engin de tête disposé en menant, les autres étant en mené.",
      "Depuis l'engin sur lequel le dépannage vient d'être effectué."
    ],
    correct: 0,
    source: "F 50.01"
  },
  {
    id: "F5Q014",
    theme: 5,
    question: "Une anomalie en circulation n'a aucune incidence sur la sécurité ni sur les conditions de circulation du train. Le conducteur est-il tenu d'en aviser l'opérateur du GI ?",
    choices: [
      "Oui, toute anomalie d'engin moteur doit lui être signalée.",
      "Non, mais le PÔLE TRAIN doit être renseigné dès que possible."
    ],
    correct: 1,
    source: "F 50.01"
  },

  // ============================================================
  // F50.02 À F50.04 — APPLICATION DU GUIDE
  // ============================================================

  {
    id: "F5Q015",
    theme: 5,
    question: "Une anomalie se manifeste sans provoquer l'arrêt. Dans quel ordre général le conducteur traite-t-il la situation avant la consultation du guide ?",
    choices: [
      "Identifier l'indice puis appliquer de mémoire, s'il y a lieu, les mesures techniques immédiates et les sondages.",
      "Consulter immédiatement le guide puis rechercher l'indice correspondant."
    ],
    correct: 0,
    source: "F 50.02"
  },
  {
    id: "F5Q016",
    theme: 5,
    question: "Des disjonctions systématiques surviennent toujours au même point singulier de la ligne. Doivent-elles être systématiquement considérées comme une avarie de l'engin moteur ?",
    choices: [
      "Oui, toute disjonction constitue un indice d'avarie.",
      "Non, le référentiel précise qu'elles peuvent ne pas être imputables à une avarie de l'engin moteur."
    ],
    correct: 1,
    source: "F 50.02"
  },
  {
    id: "F5Q017",
    theme: 5,
    question: "Plusieurs engins moteurs participent à la traction et l'un d'eux est affecté par une anomalie. Quelle possibilité doit être recherchée ?",
    choices: [
      "Tenter, si possible, de poursuivre la remorque avec le ou les autres engins moteurs.",
      "Demander le secours dès qu'un des engins ne participe plus normalement à la traction."
    ],
    correct: 0,
    source: "F 50.02"
  },
  {
    id: "F5Q018",
    theme: 5,
    question: "Une anomalie est constatée avant la circulation du train et le guide doit être appliqué. Après combien de temps l'anomalie persistante conduit-elle à déterminer avec le PÔLE TRAIN la solution à adopter ?",
    choices: [
      "Dès la première manipulation infructueuse.",
      "Après le délai de 5 minutes accordé pour appliquer les documents techniques."
    ],
    correct: 1,
    source: "F 50.03"
  },
  {
    id: "F5Q019",
    theme: 5,
    question: "Avant la circulation, le conducteur ne peut pas joindre le PÔLE TRAIN. L'anomalie a une incidence sur la sécurité ou les conditions de circulation. Qui doit alors être avisé ?",
    choices: [
      "Le régulateur ou l'agent-circulation.",
      "Le service atelier uniquement."
    ],
    correct: 0,
    source: "F 50.03"
  },
  {
    id: "F5Q020",
    theme: 5,
    question: "Une anomalie avant circulation persiste après le délai prévu pour appliquer le guide. Qui détermine la solution à adopter ?",
    choices: [
      "Le conducteur seul, à partir des conditions de reprise de traction.",
      "Le conducteur avec le PÔLE TRAIN, puis il se conforme à ses instructions."
    ],
    correct: 1,
    source: "F 50.03"
  },
  {
    id: "F5Q021",
    theme: 5,
    question: "En ligne, une anomalie d'un dispositif de sécurité autre que la radio n'impose pas l'arrêt immédiat. Le premier arrêt prévu se trouve à moins de 80 km. Quelle conduite s'applique si le train n'est pas arrêté auparavant pour un autre motif ?",
    choices: [
      "Atteindre ce premier point d'arrêt prévu.",
      "Choisir obligatoirement une gare intermédiaire pour appliquer le guide."
    ],
    correct: 0,
    source: "F 50.04"
  },
  {
    id: "F5Q022",
    theme: 5,
    question: "En ligne, une anomalie sur un dispositif de sécurité autre que la radio n’impose pas l’arrêt immédiat et aucune disposition particulière ne s’applique. Le premier arrêt prévu est à plus de 80 km du lieu de constatation. Quelle règle s’applique ?",
    choices: [
      "Le premier arrêt prévu reste prioritaire quelle que soit sa distance.",
      "Choisir un point d’application du guide situé au plus à 80 km du lieu de constatation."
    ],
    correct: 1,
    source: "F 50.04 / F 50.08 / F 50.09"
  },
  {
    id: "F5Q023",
    theme: 5,
    question: "En ligne, une anomalie sur un dispositif de sécurité autre que la radio n’impose pas l’arrêt immédiat et le premier arrêt est à plus de 80 km. La radio sol-trains fonctionne. Comment est déterminé le point d’application du guide ?",
    choices: [
      "D'entente avec le régulateur.",
      "Par le conducteur seul, puis le régulateur est avisé après le dépannage."
    ],
    correct: 0,
    source: "F 50.04 / F 50.09"
  },
  {
    id: "F5Q024",
    theme: 5,
    question: "Une anomalie autre que sur un dispositif de sécurité ne provoque ni n’exige un arrêt immédiat, et la poursuite ne compromet ni la sécurité ni l’intégrité de l’engin. Quel point le conducteur tente-t-il d’atteindre ?",
    choices: [
      "Le premier point d'arrêt prévu, obligatoirement dans la limite de 80 km.",
      "Le point de relais ou un point d'arrêt d'une durée suffisante pour consulter le guide."
    ],
    correct: 1,
    source: "F 50.01 / F 50.04"
  },
  {
    id: "F5Q025",
    theme: 5,
    question: "Une anomalie autre que sur un dispositif de sécurité ne permet finalement pas d'atteindre le point de relais ou le point d'arrêt envisagé. Quelle adaptation est prévue ?",
    choices: [
      "Choisir un point d'application du guide avant ce point.",
      "Poursuivre jusqu'à ce point tant que la pression RP reste suffisante."
    ],
    correct: 0,
    source: "F 50.04"
  },
  {
    id: "F5Q026",
    theme: 5,
    question: "En ligne, lorsqu’une anomalie permet de différer le dépannage, à quelle condition de pression du réservoir principal la poursuite de marche est-elle notamment subordonnée ?",
    choices: [
      "La pression peut rester égale à 6 bars, mais ne doit pas descendre en dessous.",
      "La pression doit rester strictement supérieure à 6 bars."
    ],
    correct: 1,
    source: "F 50.04"
  },
  {
    id: "F5Q027",
    theme: 5,
    question: "Le point de relais a pu être atteint avec l'anomalie. Quelle articulation avec le PÔLE TRAIN est prévue ?",
    choices: [
      "L'aviser, si possible avant d'entreprendre le dépannage, puis se conformer à ses instructions.",
      "Appliquer intégralement le guide avant de l'aviser."
    ],
    correct: 0,
    source: "F 50.04"
  },
  {
    id: "F5Q028",
    theme: 5,
    question: "Une anomalie en ligne provoque elle-même l'arrêt ou exige un arrêt. Peut-on rechercher un point plus favorable avant d'appliquer le guide ?",
    choices: [
      "Oui, dans la limite de 80 km.",
      "Non, le guide de dépannage est appliqué."
    ],
    correct: 1,
    source: "F 50.04"
  },
  {
    id: "F5Q029",
    theme: 5,
    question: "Le conducteur applique le guide de dépannage après un arrêt en ligne et dispose d'un moyen rapide de communication. Quand doit-il au plus tard aviser le régulateur ou l'agent-circulation ?",
    choices: [
      "Dans les 5 minutes.",
      "À l'issue du dépannage."
    ],
    correct: 0,
    source: "F 50.04"
  },

  // ============================================================
  // F50.05 À F50.07 — CABINE / TRACTION / MESURES IMMÉDIATES
  // ============================================================

  {
    id: "F5Q030",
    theme: 5,
    question: "À la suite d’une avarie du poste de conduite de tête, le conducteur utilise la cabine avant d’une locomotive située immédiatement derrière l’engin moteur de tête. À la différence d’une locomotive située plus loin dans le train, le guidage comme un mouvement de manœuvre guidé de refoulement est-il systématique ?",
    choices: [
      "Oui, il est prescrit systématiquement dans les deux cas.",
      "Non, il est requis si les circonstances le justifient ; pour une locomotive non immédiatement derrière l’engin de tête, il est prescrit."
    ],
    correct: 1,
    source: "F 50.05 / A 31.01"
  },
  {
    id: "F5Q031",
    theme: 5,
    question: "En ligne, hors mouvement de manœuvre guidé, le conducteur ne parvient plus à couper l’effort de traction par le manipulateur. Dans quelles circonstances doit-il ouvrir le disjoncteur ou arrêter le moteur diesel lorsqu’il tente de gagner la première gare ouverte au service ?",
    choices: [
      "En cas de dépassement de la vitesse autorisée, des intensités ou tensions permises, ou d’utilisation du frein.",
      "Dès le constat de l’impossibilité, dans tous les cas, comme lors d’un mouvement de manœuvre guidé."
    ],
    correct: 0,
    source: "F 50.06 / A 35.02"
  },
  {
    id: "F5Q032",
    theme: 5,
    question: "Une anomalie correspondant à une mesure technique immédiate apparaît en marche. Le conducteur doit-il rechercher le guide avant d'exécuter cette mesure ?",
    choices: [
      "Oui, sauf si le train est à moins de 80 km du point de relais.",
      "Non, la mesure technique immédiate est maîtrisée et appliquée de mémoire."
    ],
    correct: 1,
    source: "F 50.07"
  },

  // ============================================================
  // F50.08 — VEILLE AUTOMATIQUE
  // ============================================================

  {
    id: "F5Q033",
    theme: 5,
    question: "Une anomalie de veille automatique apparaît en cours de route sans provoquer l'arrêt. Quelle première différence avec de nombreuses autres anomalies n'imposant pas l'arrêt s'applique ?",
    choices: [
      "Le conducteur doit s'arrêter.",
      "Il peut rejoindre le premier arrêt dans la limite de 80 km."
    ],
    correct: 0,
    source: "F 50.08"
  },
  {
    id: "F5Q034",
    theme: 5,
    question: "L'indice de VA est repris au guide et le dépannage n'amène pas à isoler le dispositif. Quelle vérification suit l'application du guide ?",
    choices: [
      "Un essai en marche à faible vitesse.",
      "Un essai à l'arrêt de la veille automatique."
    ],
    correct: 1,
    source: "F 50.08"
  },
  {
    id: "F5Q035",
    theme: 5,
    question: "L'indice d'anomalie de VA n'est pas repris au guide. Quelle est la première vérification prévue ?",
    choices: [
      "Effectuer un essai à l'arrêt de la veille automatique.",
      "Isoler directement la VA."
    ],
    correct: 0,
    source: "F 50.08"
  },
  {
    id: "F5Q036",
    theme: 5,
    question: "L'indice d'anomalie de VA n'est pas repris au guide et l'essai à l'arrêt est satisfaisant. Quelle suite est prévue ?",
    choices: [
      "Appliquer néanmoins le guide avant de reprendre la marche.",
      "Annoter le carnet de bord et reprendre la marche."
    ],
    correct: 1,
    source: "F 50.08"
  },
  {
    id: "F5Q037",
    theme: 5,
    question: "La VA est isolée sur l’engin moteur de tête et un agent habilité à la fonction d’agent d’accompagnement peut assister le conducteur. Quelle restriction de vitesse découle de la seule isolation de la VA ?",
    choices: [
      "Aucune restriction de vitesse.",
      "70 km/h au maximum."
    ],
    correct: 0,
    source: "F 50.08"
  },
  {
    id: "F5Q038",
    theme: 5,
    question: "La VA est isolée sur l'engin de tête et aucun agent ne peut assister le conducteur. Pour un train dont la VL est au moins égale à celle des MA 100, quelle limitation s'applique ?",
    choices: [
      "50 km/h.",
      "70 km/h."
    ],
    correct: 1,
    source: "F 50.08"
  },
  {
    id: "F5Q039",
    theme: 5,
    question: "La VA est isolée sur l’engin de tête, aucun agent ne peut assister le conducteur et le train a une vitesse limite inférieure à celle des MA 100. Quelle limitation s’applique ?",
    choices: [
      "50 km/h.",
      "60 km/h."
    ],
    correct: 0,
    source: "F 50.08"
  },
  {
    id: "F5Q040",
    theme: 5,
    question: "La VA est isolée sur un engin moteur en pousse non attelée. Pour déterminer les conditions de reprise, cette situation est-elle assimilée à un engin non placé en tête et attelé ?",
    choices: [
      "Oui, aucune assistance n'est alors nécessaire.",
      "Non, elle relève du cas de l'engin en tête ou en pousse non attelée."
    ],
    correct: 1,
    source: "F 50.08"
  },
  {
    id: "F5Q041",
    theme: 5,
    question: "La VA est isolée sur un engin moteur non placé en tête et attelé, en double traction ou en pousse. Quelle condition de reprise est prévue ?",
    choices: [
      "Reprendre sans assistance et sans restriction de vitesse liée à cette isolation.",
      "Se faire assister ou, à défaut, appliquer les limitations 70/50 km/h."
    ],
    correct: 0,
    source: "F 50.08"
  },

  // ============================================================
  // F50.09 — RADIO SOL-TRAINS
  // ============================================================

  {
    id: "F5Q042",
    theme: 5,
    question: "Une anomalie radio est constatée pendant la préparation de l'engin moteur et persiste après application du guide pendant le délai prévu. Qui doit être avisé prioritairement ?",
    choices: [
      "Le régulateur dans tous les cas.",
      "Le PÔLE TRAIN ; en cas d'impossibilité, le régulateur ou l'agent-circulation."
    ],
    correct: 1,
    source: "F 50.09"
  },
  {
    id: "F5Q043",
    theme: 5,
    question: "Avant le départ d'une gare origine, la radio ne fonctionne pas parce que le train se trouve dans une zone d'absence réseau GSM-R avérée reprise au livret de lignes. Le guide doit-il être appliqué du seul fait de cette absence de réseau ?",
    choices: [
      "Non, ce cas fait exception à l'application du guide prévue avant départ.",
      "Oui, toute absence de liaison avant départ impose l'application du guide."
    ],
    correct: 0,
    source: "F 50.09"
  },
  {
    id: "F5Q044",
    theme: 5,
    question: "En cours de route, le conducteur identifie avec certitude une anomalie « sol » de la liaison radio. Quelle conduite s'applique ?",
    choices: [
      "S'arrêter au premier téléphone pour appliquer le guide.",
      "Poursuivre et aviser à la première gare d'arrêt normal ou accidentel, ou dès le rétablissement de la liaison."
    ],
    correct: 1,
    source: "F 50.09"
  },
  {
    id: "F5Q045",
    theme: 5,
    question: "En cours de route, le conducteur identifie une anomalie « bord ». Où doit-il rechercher prioritairement le contact avec le SGC ?",
    choices: [
      "Au premier téléphone de voie hors tunnel, viaduc ou ouvrage assimilé, ou à l'arrêt via l'application mobile de téléphonie de pleine voie dématérialisée.",
      "À la première gare d'arrêt prévue, quelle que soit sa distance."
    ],
    correct: 0,
    source: "F 50.09"
  },
  {
    id: "F5Q046",
    theme: 5,
    question: "Une anomalie radio « bord » est reconnue. Après contact avec le SGC, le lieu d'application du guide est situé plus loin. À quelle vitesse maximale le conducteur peut-il rejoindre ce lieu ?",
    choices: [
      "30 km/h.",
      "50 km/h."
    ],
    correct: 1,
    source: "F 50.09"
  },
  {
    id: "F5Q047",
    theme: 5,
    question: "Le conducteur ne peut déterminer si l'anomalie radio est « sol » ou « bord ». Elle s'étend sur moins de 10 km. Comment doit-elle être traitée ?",
    choices: [
      "Comme une anomalie « sol ».",
      "Comme une anomalie « bord » par précaution."
    ],
    correct: 0,
    source: "F 50.09"
  },
  {
    id: "F5Q048",
    theme: 5,
    question: "Le conducteur ne peut déterminer l'origine d'une anomalie radio et celle-ci s'étend sur plus de 10 km. Quelle qualification retient-il ?",
    choices: [
      "Anomalie « sol » jusqu'à preuve du contraire.",
      "Anomalie « bord »."
    ],
    correct: 1,
    source: "F 50.09"
  },
  {
    id: "F5Q049",
    theme: 5,
    question: "Sans action du conducteur, la lampe « Alerte » s'allume et le haut-parleur émet un sifflement identique au test. Après un cycle arrêt/marche de la radio, le phénomène disparaît. Quelle suite est prévue ?",
    choices: [
      "Laisser la radio en service, aviser le régulateur et annoter le carnet de bord.",
      "Considérer malgré tout la radio en dérangement et appliquer la procédure d'anomalie bord."
    ],
    correct: 0,
    source: "F 50.09"
  },
  {
    id: "F5Q050",
    theme: 5,
    question: "Après le cycle arrêt/marche consécutif à l'allumage intempestif de la lampe « Alerte », la lampe se rallume et le sifflement revient. Quelle conduite s'applique ?",
    choices: [
      "Laisser la radio en service jusqu'au prochain arrêt.",
      "Remettre la radio sur arrêt et la considérer en dérangement."
    ],
    correct: 1,
    source: "F 50.09"
  },
  {
    id: "F5Q051",
    theme: 5,
    question: "Le régulateur informe le conducteur que son train émet une alerte radio intempestive. Quelle action est prévue ?",
    choices: [
      "S’arrêter si ce n’est déjà fait, se conformer aux instructions et appliquer les mesures relatives à une anomalie de l’engin moteur en ligne.",
      "Couper puis remettre la radio en service sans arrêter le train."
    ],
    correct: 0,
    source: "F 50.09 / F 50.04"
  },
  {
    id: "F5Q052",
    theme: 5,
    question: "Le train circule dans une zone d'absence réseau GSM-R avérée reprise dans la documentation. Que doit faire le conducteur au dégagement prévu de cette zone ?",
    choices: [
      "Aviser systématiquement le régulateur par GSM public.",
      "Vérifier le bon fonctionnement de la liaison radio."
    ],
    correct: 1,
    source: "F 50.09"
  },
  {
    id: "F5Q053",
    theme: 5,
    question: "Après le dégagement prévu d’une zone d’absence réseau GSM-R avérée, la liaison ne revient pas. Comment la situation doit-elle être traitée ?",
    choices: [
      "Comme une anomalie de la liaison radio sol-trains, en cherchant à distinguer son origine sol ou bord.",
      "Comme la prolongation normale de la zone d’absence réseau jusqu’à la prochaine gare."
    ],
    correct: 0,
    source: "F 50.09"
  },
  {
    id: "F5Q054",
    theme: 5,
    question: "Une zone d'absence réseau GSM-R avérée mesure entre 1500 m et 5000 m. Quelle mesure complémentaire est prévue ?",
    choices: [
      "Le train doit obligatoirement être précédé d'un avis du régulateur.",
      "Le conducteur est doté d'un téléphone GSM public de service utilisable, si les circonstances l'imposent, pour joindre le SGC."
    ],
    correct: 1,
    source: "F 50.09"
  },

  // ============================================================
  // F50.10 — INDICATEUR DE VITESSE
  // ============================================================

  {
    id: "F5Q055",
    theme: 5,
    question: "Une anomalie de l'indicateur de vitesse apparaît sans disposition particulière dans les documents techniques. L'indicateur de panne est présenté. Le dispositif de vitesse imposée peut-il être utilisé ?",
    choices: [
      "Non.",
      "Oui, justement pour suppléer l'indication de vitesse défaillante."
    ],
    correct: 0,
    source: "F 50.10"
  },
  {
    id: "F5Q056",
    theme: 5,
    question: "En l’absence de dispositions particulières dans les documents techniques, l’indicateur de panne n’est pas présenté mais l’indicateur de vitesse est bloqué à 0. Quelle association de mesures est prévue ?",
    choices: [
      "Ne pas utiliser la VI et conserver la VA normalement.",
      "Placer ESSAI VA sur MARCHE, appliquer les prescriptions de non-fonctionnement du FRH URG et utiliser la VI si elle existe."
    ],
    correct: 1,
    source: "F 50.10 / F 50.07"
  },
  {
    id: "F5Q057",
    theme: 5,
    question: "En l’absence de dispositions techniques particulières, l’indicateur de vitesse est bloqué sur une valeur différente de 0 et aucun indicateur de panne n’est présenté. Quelle différence avec un blocage à 0 sans indication de panne est prévue ?",
    choices: [
      "Le dispositif de VI peut être utilisé sans que les mesures ESSAI VA / FRH URG prescrites pour le cas à 0 soient ajoutées.",
      "Le dispositif de VI devient interdit."
    ],
    correct: 0,
    source: "F 50.10"
  },
  {
    id: "F5Q058",
    theme: 5,
    question: "Pourquoi le référentiel demande-t-il une prudence particulière aux points singuliers lorsque l'indicateur de vitesse est bloqué ?",
    choices: [
      "Parce que la VI est nécessairement hors service.",
      "Parce que l'estimation de la vitesse devient d'autant plus difficile que la vitesse à observer est basse."
    ],
    correct: 1,
    source: "F 50.10"
  },
  {
    id: "F5Q059",
    theme: 5,
    question: "Avec un indicateur de vitesse en anomalie, quelle règle s'applique vis-à-vis d'un retard déjà pris ?",
    choices: [
      "Poursuivre sans chercher à gagner ou rattraper le temps perdu.",
      "Rattraper le retard uniquement hors des points singuliers."
    ],
    correct: 0,
    source: "F 50.10"
  },
  {
    id: "F5Q060",
    theme: 5,
    question: "L'engin possède un indicateur de vitesse de secours. Son existence autorise-t-elle le conducteur à l'utiliser spontanément dès l'anomalie de l'indicateur principal ?",
    choices: [
      "Oui, dès que les deux indications divergent.",
      "Non, il n'est utilisé que sur application des documents techniques de l'engin."
    ],
    correct: 1,
    source: "F 50.10"
  },
  {
    id: "F5Q061",
    theme: 5,
    question: "Une anomalie de l’indicateur de vitesse est constatée et des dispositions particulières existent dans les documents techniques. Quelle règle prévaut ?",
    choices: [
      "Appliquer ces dispositions techniques, complétées si nécessaire par les prescriptions de prudence, de signalement et de choix du point de dépannage.",
      "Appliquer exclusivement les mesures génériques prévues pour un indicateur de vitesse en anomalie."
    ],
    correct: 0,
    source: "F 50.10"
  },

  // ============================================================
  // F50.11 — AVERTISSEUR SONORE
  // ============================================================

  {
    id: "F5Q062",
    theme: 5,
    question: "L'avertisseur sonore tombe en panne en ligne. Quelle restriction s'applique immédiatement pendant la poursuite de la marche ?",
    choices: [
      "Marche à vue.",
      "Ne pas dépasser 30 km/h."
    ],
    correct: 1,
    source: "F 50.11"
  },
  {
    id: "F5Q063",
    theme: 5,
    question: "L'avertisseur sonore ne fonctionne plus mais la radio sol-trains fonctionne. À qui l'anomalie doit-elle être signalée ?",
    choices: [
      "Au régulateur ou à l'agent-circulation.",
      "Uniquement au PÔLE TRAIN."
    ],
    correct: 0,
    source: "F 50.11"
  },
  {
    id: "F5Q064",
    theme: 5,
    question: "L'avertisseur sonore est en panne et la radio sol-trains ne fonctionne pas. Le conducteur doit-il s'arrêter spécialement au premier téléphone de voie pour le signaler ?",
    choices: [
      "Oui, avant de poursuivre à 30 km/h.",
      "Non, le signalement est effectué à la première gare d'arrêt normal ou accidentel, ou lors d'un arrêt par les signaux d'un poste."
    ],
    correct: 1,
    source: "F 50.11"
  },
  {
    id: "F5Q065",
    theme: 5,
    question: "Après arrêt pour avarie de l'avertisseur sonore, le robinet d'isolement est ouvert ou le dépannage n'aboutit pas. L'agent sédentaire ordonne de poursuivre. Jusqu'où cette poursuite est-elle admise ?",
    choices: [
      "À 30 km/h au maximum jusqu'au point désigné où le secours sera demandé.",
      "Jusqu'au point de relais sans autre condition."
    ],
    correct: 0,
    source: "F 50.11"
  },
  {
    id: "F5Q066",
    theme: 5,
    question: "Après arrêt pour avarie de l’avertisseur sonore, le robinet d’isolement est ouvert ou le dépannage n’aboutit pas. L’agent sédentaire ne donne pas l’ordre de poursuivre. Quelle suite s’impose ?",
    choices: [
      "Reprendre à 30 km/h jusqu'à la première gare.",
      "Demander le secours."
    ],
    correct: 1,
    source: "F 50.11 / D 11.04"
  },
  {
    id: "F5Q067",
    theme: 5,
    question: "Un engin moteur dont l'avertisseur sonore est hors service peut-il néanmoins participer à la remorque d'un train ?",
    choices: [
      "Oui, s'il est placé en deuxième position, notamment en double traction ou en unité multiple.",
      "Non, il ne peut plus participer à la traction d'un train."
    ],
    correct: 0,
    source: "F 50.11"
  },

  // ============================================================
  // F50.12 — PANTOGRAPHE
  // ============================================================

  {
    id: "F5Q068",
    theme: 5,
    question: "Une difficulté inhabituelle de captage est constatée sans givre, sans vent violent et hors situation identifiée de mauvais captage due à une forte chaleur. Comment doit-elle être considérée ?",
    choices: [
      "Comme une baisse de tension jusqu'à preuve du contraire.",
      "Comme une présomption d'avarie de pantographe."
    ],
    correct: 1,
    source: "F 50.12 / F 41.02 / F 41.03"
  },
  {
    id: "F5Q069",
    theme: 5,
    question: "Une avarie de pantographe est présumée en marche. Quelle association de mesures immédiates est prévue ?",
    choices: [
      "Abaisser d'urgence le ou les pantographes et s'arrêter d'urgence.",
      "Disjoncter, conserver le pantographe levé et rejoindre un point permettant son examen."
    ],
    correct: 0,
    source: "F 50.12"
  },
  {
    id: "F5Q070",
    theme: 5,
    question: "Après arrêt pour présomption d'avarie de pantographe, comment s'effectue l'examen initial de celui-ci ?",
    choices: [
      "Pantographe levé depuis le poste de conduite.",
      "Depuis le sol, le ou les pantographes étant abaissés."
    ],
    correct: 1,
    source: "F 50.12"
  },
  {
    id: "F5Q071",
    theme: 5,
    question: "Une avarie de caténaire est découverte au cours du traitement d'une présomption d'avarie de pantographe. Quelle procédure prévaut pour cet aspect ?",
    choices: [
      "Appliquer les prescriptions correspondant à l'avarie de caténaire.",
      "Poursuivre exclusivement la procédure d'avarie de pantographe."
    ],
    correct: 0,
    source: "F 50.12"
  },
  {
    id: "F5Q072",
    theme: 5,
    question: "Après examen depuis le sol, aucun défaut n'est visible sur les deux pantographes qui étaient levés. Cette absence d'anomalie visible interdit-elle toute reprise de traction ?",
    choices: [
      "Oui, le secours est obligatoire.",
      "Non, la traction peut notamment être reprise avec le pantographe normalement en service pour dégager les voies principales."
    ],
    correct: 1,
    source: "F 50.12"
  },
  {
    id: "F5Q073",
    theme: 5,
    question: "Après présomption d’avarie de pantographe sur une locomotive monocourant à deux pantographes reliés électriquement, un seul était levé lors de l’incident et aucune avarie n’est visible après examen. Quel pantographe doit être utilisé pour la suite ?",
    choices: [
      "L'autre pantographe, après vérification visuelle de sa montée et de sa descente.",
      "Celui qui était en service, puisqu'aucune avarie n'est visible."
    ],
    correct: 0,
    source: "F 50.12 / F 40.04 / C 21.01"
  },
  {
    id: "F5Q074",
    theme: 5,
    question: "Après présomption d’avarie de pantographe sur une locomotive monocourant à deux pantographes reliés électriquement, un seul était levé lors de l’incident et aucune avarie n’est visible. Comment est traité le pantographe alors en service ?",
    choices: [
      "Il reste disponible comme pantographe de secours.",
      "Il est considéré comme avarié et le guide est appliqué pour son isolement."
    ],
    correct: 1,
    source: "F 50.12 / F 40.04"
  },
  {
    id: "F5Q075",
    theme: 5,
    question: "Pourquoi la vérification de montée et de descente d'un pantographe doit-elle être commandée depuis un poste de conduite déterminé ?",
    choices: [
      "Pour que le conducteur puisse s'assurer visuellement de son mouvement.",
      "Pour garantir que le pantographe est alimenté par le circuit de commande principal."
    ],
    correct: 0,
    source: "F 50.12"
  },
  {
    id: "F5Q076",
    theme: 5,
    question: "Après présomption d’avarie de pantographe sans défaut visible, sur un engin moteur ne relevant pas du cas d’une locomotive monocourant à deux pantographes reliés électriquement dont un seul était levé, quelle vérification concerne le ou les pantographes utilisés lors de l’incident ?",
    choices: [
      "Vérifier uniquement leur position abaissée.",
      "S'assurer visuellement qu'ils montent et descendent correctement."
    ],
    correct: 1,
    source: "F 50.12 / F 40.04"
  },
  {
    id: "F5Q077",
    theme: 5,
    question: "Après une présomption d'avarie sans anomalie visible, la reprise est possible. Jusqu'où l'engin doit-il normalement être acheminé ?",
    choices: [
      "D'entente avec le régulateur, jusqu'au premier point où il pourra être remplacé ou, à défaut, visité.",
      "Jusqu'au terminus du train, sauf apparition d'un nouvel indice."
    ],
    correct: 0,
    source: "F 50.12"
  },
  {
    id: "F5Q078",
    theme: 5,
    question: "Au point désigné après une présomption d'avarie de pantographe, l'engin n'a finalement pas pu être visité. Quelle information est prévue ?",
    choices: [
      "Aucune si la traction est restée normale.",
      "Aviser le PÔLE TRAIN."
    ],
    correct: 1,
    source: "F 50.12"
  },

  // ============================================================
  // PROTECTION DES BATTERIES
  // ============================================================

  {
    id: "F5Q079",
    theme: 5,
    question: "Le disjoncteur reste ouvert et le stationnement risque de dépasser 15 minutes. Quelle logique doit être engagée pour préserver les batteries ?",
    choices: [
      "Aviser le correspondant de la nécessité de mettre l'engin moteur hors service et déterminer avec lui la procédure permettant de conserver les communications.",
      "Maintenir tous les circuits basse tension afin de préserver les moyens de communication."
    ],
    correct: 0,
    source: "F 51.01 / F 52.01 — Protection des batteries lors d’un stationnement prolongé, p.188"
  },
  {
    id: "F5Q080",
    theme: 5,
    question: "Lors d'un stationnement prolongé avec disjoncteur ouvert, les circuits basse tension doivent être ouverts pour économiser les batteries. Quelle priorité est alors donnée aux communications avec un agent sédentaire ?",
    choices: [
      "Maintenir prioritairement la radio en service, quelle que soit la série d'engin.",
      "Utiliser en priorité les téléphones ; certaines séries disposent toutefois d'un dispositif permettant l'usage de la radio en économisant les batteries."
    ],
    correct: 1,
    source: "F 51.01 / F 52.01 — Protection des batteries lors d’un stationnement prolongé, p.188"
  }

];
