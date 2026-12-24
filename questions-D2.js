const QUESTIONS_PARTIE_D2 = [

  // =====================================================
  // D 20.01 / D 20.02 — SIGNALISATION DU TRAIN
  // =====================================================

  {
    id: "D2Q001", theme: 2, type: "qcm", source: "D 20.01",
    question: "Le feu supérieur de la signalisation d'avant ne fonctionne plus, mais les deux feux horizontaux fonctionnent normalement. Quelle disposition s'applique ?",
    choices: [
      "Appliquer les prescriptions relatives à une anomalie de la signalisation d'avant.",
      "Annoter uniquement le carnet de bord."
    ],
    correct: 1
  },

  {
    id: "D2Q002", theme: 2, type: "qcm", source: "D 20.01 / F 43.11",
    question: "De nuit, la voie longe une chaussée routière et il existe un risque d’éblouissement. L’engin dispose des régimes projecteur, fanal et projecteur réduit. Quel régime faut-il utiliser ?",
    choices: [
      "Le régime « projecteur réduit ».",
      "Le régime « fanal » dans tous les cas."
    ],
    correct: 0
  },

  {
    id: "D2Q003", theme: 2, type: "qcm", source: "D 20.01",
    question: "Lors d'un croisement susceptible de provoquer un éblouissement, quel principe régit le choix du régime d'éclairage de la signalisation d'avant ?",
    choices: [
      "Le régime projecteur reste obligatoire en ligne.",
      "Utiliser le régime le mieux adapté en tenant compte du risque d'éblouissement."
    ],
    correct: 1
  },

  {
    id: "D2Q004", theme: 2, type: "qcm", source: "D 20.02",
    question: "Une locomotive circule en machine seule de jour. Qui doit assurer sa signalisation d'arrière ?",
    choices: [
      "Le conducteur, en allumant deux feux rouges.",
      "Un agent au sol, la signalisation d'arrière n'incombant au conducteur que de nuit."
    ],
    correct: 0
  },

  {
    id: "D2Q005", theme: 2, type: "qcm", source: "D 20.02",
    question: "Une locomotive assure une pousse. La signalisation d'arrière de l'engin relève-t-elle du conducteur de pousse ?",
    choices: [
      "Non, uniquement pour une machine seule ou un groupe de machines.",
      "Oui."
    ],
    correct: 1
  },


  // =====================================================
  // D 21.01 — ACCOSTAGE / ATTELAGE
  // =====================================================

  {
    id: "D2Q006", theme: 2, type: "qcm", source: "D 21.01 / C 12.01 / F 41.01",
    question: "Une locomotive seule a circulé HLP à la vitesse des ME 120 au frein automatique. Elle doit maintenant accoster une rame, hors conditions de neige. Le frein automatique utilisé en circulation reste-t-il celui à utiliser pour l’accostage ?",
    choices: [
      "Non, l’accostage avec une locomotive seule s’effectue obligatoirement au frein direct.",
      "Oui, l’obligation d’utiliser le frein automatique pour ce parcours HLP s’étend à l’accostage."
    ],
    correct: 0
  },

  {
    id: "D2Q007", theme: 2, type: "qcm", source: "D 21.01",
    question: "Après accostage, le conducteur doit comprimer les tampons. Jusqu'à quel niveau ?",
    choices: [
      "Jusqu'à compression complète afin de supprimer tout jeu avant l'attelage.",
      "Modérément, sans jamais les comprimer à fond."
    ],
    correct: 1
  },

  {
    id: "D2Q008", theme: 2, type: "qcm", source: "D 21.01 / C 25.02 / E 11.08",
    question: "Un groupe de deux locomotives en UM accoste une rame. Après compression des tampons, quel frein doit être serré avant de ramener le manipulateur de traction à zéro et de commander « NEUTRE » ?",
    choices: [
      "Le frein automatique.",
      "Le frein direct."
    ],
    correct: 0
  },


  // =====================================================
  // D 21.02 — VÉRIFICATIONS AVANT DÉPART
  // =====================================================

  {
    id: "D2Q009", theme: 2, type: "qcm", source: "D 21.02",
    question: "Après attelage, à quel moment le conducteur peut-il utilement vérifier les liaisons mécaniques et pneumatiques et rechercher une éventuelle fuite ?",
    choices: [
      "Uniquement après l'essai de frein.",
      "Pendant le remplissage de la conduite générale."
    ],
    correct: 1
  },

  {
    id: "D2Q010", theme: 2, type: "qcm", source: "D 21.02",
    question: "Le régime de freinage du premier véhicule n'est pas cohérent avec le bulletin de freinage. Quelle disposition est prévue ?",
    choices: [
      "Aviser l'agent-formation.",
      "Corriger le régime puis modifier soi-même le bulletin de freinage."
    ],
    correct: 0
  },

  {
    id: "D2Q011", theme: 2, type: "qcm", source: "D 21.02",
    question: "Sur un train entier MA, quelle vérification spécifique incombe au conducteur sur le premier véhicule freiné lorsqu'il est équipé d'un dispositif « vide-chargé » ?",
    choices: [
      "Vérifier uniquement que le dispositif n'est pas isolé.",
      "Vérifier la cohérence de sa position avec la masse du véhicule."
    ],
    correct: 1
  },

  {
    id: "D2Q012", theme: 2, type: "qcm", source: "D 21.02",
    question: "Un train est freiné suivant le principe de la « Locomotive Longue ». Quelle vérification particulière doit être faite sur le premier véhicule freiné ?",
    choices: [
      "Le levier de changement de régime de frein doit être sur « M ».",
      "Le dispositif vide-chargé doit obligatoirement être en position « chargé »."
    ],
    correct: 0
  },

  {
    id: "D2Q013", theme: 2, type: "qcm", source: "D 21.02",
    question: "Une liste des marchandises dangereuses est jointe au bulletin de freinage. Lors de la vérification du premier véhicule, quelle correspondance doit être contrôlée ?",
    choices: [
      "Uniquement la correspondance avec le véhicule de rang 1 du bulletin de freinage.",
      "La correspondance avec le rang 1 ou avec le dernier véhicule de la liste des matières dangereuses."
    ],
    correct: 1
  },

  {
    id: "D2Q014", theme: 2, type: "qcm", source: "D 21.02 / B 10.06",
    question: "Sur le premier véhicule freiné d’un train entier MA, la position du dispositif vide-chargé ne concorde pas avec les indications du bulletin de freinage et les indices tirés de l’étiquette de chargement et des suspensions. Que doit faire le conducteur ?",
    choices: [
      "Vérifier la cohérence entre ces éléments et aviser l’agent-formation en cas d’anomalie.",
      "Retenir la masse figurant au bulletin de freinage et modifier lui-même le dispositif sans avis à l’agent-formation."
    ],
    correct: 0
  },


  // =====================================================
  // D 21.03 — MASSE REMORQUABLE
  // =====================================================

  {
    id: "D2Q015", theme: 2, type: "qcm", source: "D 21.03 / B 60.04 / B 60.05",
    question: "Un train est remorqué par deux engins moteurs en tête, sans pousse. Hors particularité des livrets de lignes, comment déterminer leur masse admissible globale ?",
    choices: [
      "Elle est limitée à celle du plus puissant des deux engins.",
      "Elle peut atteindre la somme des masses admissibles des deux engins, sans dépasser la limite de résistance des attelages."
    ],
    correct: 1
  },

  {
    id: "D2Q016", theme: 2, type: "qcm", source: "D 21.03",
    question: "L'adjonction d'une machine de pousse permet-elle de considérer uniquement la somme des masses admissibles de tous les engins moteurs ?",
    choices: [
      "Non, la masse totale remorquée reste limitée par la plus faible des limites prévues.",
      "Oui, la présence de la pousse neutralise la limite liée à la résistance des attelages."
    ],
    correct: 0
  },

  {
    id: "D2Q017", theme: 2, type: "qcm", source: "D 21.03",
    question: "Avec une pousse, comment intervient la limite de résistance des attelages dans la détermination de la masse remorquable ?",
    choices: [
      "Elle reste inchangée quelle que soit la pousse.",
      "Elle est augmentée de la masse admissible du ou des engins moteurs de pousse."
    ],
    correct: 1
  },

  {
    id: "D2Q018", theme: 2, type: "qcm", source: "D 21.03 / E 22.07 / F 50.04",
    question: "Après application du guide de dépannage, des moteurs de traction de la locomotive de remorque sont isolés. Le livret de lignes ne fournit pas de limite maximale « Messagerie et marchandises ». Sur quelle base déterminer la masse remorquable ?",
    choices: [
      "La limite maximale « Voyageurs » et le nombre de moteurs de traction restant en service.",
      "La masse admissible normale avant isolement et le nombre de moteurs de traction restant en service."
    ],
    correct: 0
  },

  {
    id: "D2Q019", theme: 2, type: "qcm", source: "D 21.03 / F 44.01 / F 44.02 / F 44.03 / F 44.04",
    question: "Pour un secours envisagé, la masse à remorquer dépasse la limite maximale remorquable ou la limite de résistance des attelages déterminée pour cette opération. Quelle information le conducteur transmet-il ?",
    choices: [
      "Le secours est possible dans ces conditions sous réserve d’une vitesse réduite fixée par le régulateur.",
      "Le secours est impossible dans ces conditions ; en aviser l’agent-circulation ou le régulateur."
    ],
    correct: 1
  },


  // =====================================================
  // D 21.04 — VITESSE LIMITE
  // =====================================================

  {
    id: "D2Q020", theme: 2, type: "qcm", source: "D 21.04",
    question: "Plusieurs vitesses limites résultent simultanément du train, des engins moteurs, de la ligne et des conditions propres au conducteur. Laquelle doit être respectée ?",
    choices: [
      "La plus basse.",
      "Celle correspondant à l'indice de composition, les autres n'étant que des restrictions ponctuelles."
    ],
    correct: 0
  },

  {
    id: "D2Q021", theme: 2, type: "qcm", source: "D 21.04 / B 30.01 / B 30.11",
    question: "Dans le cas général, hors particularité propre à la catégorie du train, le livret de lignes ne donne pas de vitesse correspondant exactement à son indice de composition sur la section. Quelle vitesse de catégorie retenir ?",
    choices: [
      "La vitesse de l'indice supérieur le plus proche en appliquant une marge.",
      "La vitesse correspondant à l'indice inférieur le plus proche."
    ],
    correct: 1
  },

  {
    id: "D2Q022", theme: 2, type: "qcm", source: "D 21.04",
    question: "L'indice porté sur la fiche-train diffère de celui porté sur le bulletin de freinage. Le conducteur peut-il retenir simplement le plus restrictif des deux ?",
    choices: [
      "Non, les indices ou codes doivent être identiques.",
      "Oui, retenir le plus restrictif suffit à garantir la sécurité."
    ],
    correct: 0
  },

  {
    id: "D2Q023", theme: 2, type: "qcm", source: "D 21.04",
    question: "Un engin moteur ne figure pas aux livrets de lignes et le conducteur ne dispose pas des renseignements nécessaires à sa circulation. Quelle disposition doit-il prendre ?",
    choices: [
      "Appliquer la vitesse de l'engin moteur le plus proche techniquement.",
      "Solliciter des instructions par écrit ou par dépêche du PÔLE TRAIN."
    ],
    correct: 1
  },

  {
    id: "D2Q024", theme: 2, type: "qcm", source: "D 21.04",
    question: "Un train prévu dans une marche donnée ne comporte finalement aucun véhicule remorqué et est seulement constitué de machines. Pour déterminer sa vitesse, comment doit-il être considéré ?",
    choices: [
      "Comme un HLP ou un TM selon le cas.",
      "Il conserve nécessairement l'indice prévu par la marche."
    ],
    correct: 0
  },


  // =====================================================
  // D 21.05 — TÊTE-À-QUEUE AGENT SEUL
  // =====================================================

  {
    id: "D2Q025", theme: 2, type: "qcm", source: "D 21.05",
    question: "Un tête-à-queue doit être réalisé sans agent au sol sur un train freiné suivant le principe « Locomotive Longue ». Le conducteur peut-il appliquer la procédure de tête-à-queue agent seul ?",
    choices: [
      "Oui, si la déclivité du faisceau est compatible.",
      "Non."
    ],
    correct: 1
  },

  {
    id: "D2Q026", theme: 2, type: "qcm", source: "D 21.05 / F 10.03",
    question: "En l’absence d’agent habilité à la TCS PDT_K, un tête-à-queue doit exceptionnellement être effectué sur un faisceau dont la déclivité dépasse 5 mm/m. Peut-il être réalisé agent seul ?",
    choices: [
      "Non.",
      "Oui, en ajoutant deux cales antidérive."
    ],
    correct: 0
  },

  {
    id: "D2Q027", theme: 2, type: "qcm", source: "D 21.05",
    question: "Après avoir manœuvré l'engin moteur vers l'autre extrémité de la rame lors d'un tête-à-queue agent seul, quelle vérification précède notamment la récupération des lanternes et la mise en tête ?",
    choices: [
      "Vérifier le desserrage complet du premier véhicule.",
      "Vérifier le serrage du premier véhicule."
    ],
    correct: 1
  },

  {
    id: "D2Q028", theme: 2, type: "qcm", source: "D 21.05 / B 10.06 / E 24.08",
    question: "Lors d’un tête-à-queue agent seul, l’engin moteur acheminé en véhicule est utilisable et compatible avec la masse remorquée. Peut-il assurer la remorque à l’issue du mouvement ?",
    choices: [
      "Oui.",
      "Non, un engin initialement acheminé en véhicule ne peut pas devenir engin de remorque sans nouveau bulletin de freinage."
    ],
    correct: 0
  },

  {
    id: "D2Q029", theme: 2, type: "qcm", source: "D 21.05 / B 10.06 / E 24.08",
    question: "Après un tête-à-queue agent seul, l’engin moteur assurant désormais la remorque est d’une série différente de celle indiquée sur le bulletin de freinage d’origine. Que prévoit le RCL ?",
    choices: [
      "Faire remplacer systématiquement le bulletin, une modification manuelle de la série étant interdite.",
      "Modifier manuellement le bulletin dans la colonne suivante, en précisant le lieu du changement de composition."
    ],
    correct: 1
  },

  {
    id: "D2Q030", theme: 2, type: "qcm", source: "D 21.05",
    question: "Lors de l'essai de raccordement effectué seul après un tête-à-queue, où le conducteur vérifie-t-il le serrage puis le desserrage ?",
    choices: [
      "Sur le premier véhicule freiné situé en arrière du point de raccordement par rapport à la cabine de conduite.",
      "Sur le dernier véhicule du train."
    ],
    correct: 0
  },


  // =====================================================
  // D 22.01 — PLACE DU CONDUCTEUR
  // =====================================================

  {
    id: "D2Q031", theme: 2, type: "qcm", source: "D 22.01 / F 50.05",
    question: "Un engin moteur mono-cabine possède deux postes, mais un seul est équipé du robinet de frein automatique. Quel poste doit occuper le conducteur ?",
    choices: [
      "Le poste du côté normal d'implantation de la signalisation.",
      "Le poste équipé du robinet de frein automatique, qu'il soit à droite ou à gauche."
    ],
    correct: 1
  },

  {
    id: "D2Q032", theme: 2, type: "qcm", source: "D 22.01",
    question: "Un engin moteur mono-cabine possède deux postes, tous deux équipés du robinet de frein automatique. Sur une ligne où la circulation se fait à gauche, quel poste est normalement utilisé ?",
    choices: [
      "Le poste côté gauche dans le sens de la marche.",
      "Indifféremment l'un ou l'autre."
    ],
    correct: 0
  },

  {
    id: "D2Q033", theme: 2, type: "qcm", source: "D 22.01",
    question: "Le côté d’implantation de la signalisation change en cours de parcours. Un engin moteur mono-cabine dispose de deux postes, tous deux équipés du robinet de frein automatique. Quand changer de poste ?",
    choices: [
      "Immédiatement au point exact où change le côté d'implantation.",
      "Au plus proche arrêt précédant ou suivant ce point."
    ],
    correct: 1
  },

  {
    id: "D2Q034", theme: 2, type: "qcm", source: "D 22.01",
    question: "En marche, un danger imminent de collision impose au conducteur de quitter son poste. Quelle action doit-il s'efforcer d'effectuer auparavant ?",
    choices: [
      "Provoquer l'arrêt d'urgence.",
      "Commander uniquement une dépression maximale de service."
    ],
    correct: 0
  },


  // =====================================================
  // D 22.02 / D 22.03 — DÉMARRAGE
  // =====================================================

  {
    id: "D2Q035", theme: 2, type: "qcm", source: "D 22.02",
    question: "Lorsqu'un train comporte une machine de pousse, qui doit normalement tenter le décollage ?",
    choices: [
      "Le conducteur de tête.",
      "Le conducteur de pousse."
    ],
    correct: 1
  },

  {
    id: "D2Q036", theme: 2, type: "qcm", source: "D 22.02",
    question: "En double traction, qui réalise le décollage du train ?",
    choices: [
      "Le conducteur de tête, après s'être assuré que le conducteur en deuxième position est prêt.",
      "Le conducteur situé en deuxième position, comme dans le cas d'une pousse."
    ],
    correct: 0
  },

  {
    id: "D2Q037", theme: 2, type: "qcm", source: "D 22.02 / B 60.05",
    question: "Un train est décollé par la machine de pousse. Le livret de lignes ne fixe aucun point particulier de participation à la traction pour le conducteur de tête. Quand celui-ci participe-t-il ?",
    choices: [
      "Uniquement après réception de l’avis du conducteur de pousse, même s’il constate déjà le décollage.",
      "Dès constatation du décollage ou, à défaut, dès réception de l’avis radio ou sonore prévu."
    ],
    correct: 1
  },

  {
    id: "D2Q038", theme: 2, type: "qcm", source: "D 22.02",
    question: "En double traction, le conducteur de tête a transmis l'AuM au conducteur en deuxième position. Peut-il commencer le décollage immédiatement ?",
    choices: [
      "Non, il attend son accusé de réception.",
      "Oui, la transmission de l'AuM suffit."
    ],
    correct: 0
  },

  {
    id: "D2Q039", theme: 2, type: "qcm", source: "D 22.03",
    question: "Pour un démarrage en rampe, comment doit être traité un train freiné suivant le principe de la « Locomotive Longue » ?",
    choices: [
      "Comme un train freiné au frein continu voyageurs.",
      "Comme un train entièrement freiné au frein continu marchandises."
    ],
    correct: 1
  },

  {
    id: "D2Q040", theme: 2, type: "qcm", source: "D 22.03",
    question: "Le conducteur assurant seul la remorque effectue un démarrage en rampe. La première tentative échoue. Quelles mesures précèdent la nouvelle tentative ?",
    choices: [
      "Immobiliser le train au frein automatique et ramener le manipulateur de traction à zéro.",
      "Maintenir l'effort de traction et augmenter progressivement le frein direct."
    ],
    correct: 0
  },

  {
    id: "D2Q041", theme: 2, type: "qcm", source: "D 22.03",
    question: "Lors d'un démarrage en rampe avec pousse d'un train freiné au frein continu marchandises, à quel moment le conducteur de tête donne-t-il l'ordre de démarrer au conducteur de pousse ?",
    choices: [
      "Dès la commande du desserrage.",
      "30 secondes après la commande du desserrage."
    ],
    correct: 1
  },

  {
    id: "D2Q042", theme: 2, type: "qcm", source: "D 22.03 / B 10.04",
    question: "Lors du démarrage en rampe avec pousse d’un train freiné au frein continu voyageurs, ne relevant pas du principe de la Locomotive Longue, quel délai est prévu avant l’ordre de démarrer donné à la pousse ?",
    choices: [
      "5 secondes après la commande du desserrage.",
      "30 secondes après la commande du desserrage."
    ],
    correct: 0
  },


  // =====================================================
  // D 22.04 — ADHÉRENCE DÉGRADÉE
  // =====================================================

  {
    id: "D2Q043", theme: 2, type: "qcm", source: "D 22.04",
    question: "Un antipatinage automatique fonctionne, mais son action devient insuffisante ou trop fréquente. Quelle conduite adopter ?",
    choices: [
      "Le laisser agir sans intervention afin de ne pas perturber son fonctionnement.",
      "Agir comme si l'engin moteur n'en était pas équipé."
    ],
    correct: 1
  },

  {
    id: "D2Q044", theme: 2, type: "qcm", source: "D 22.04 / D 22.02 / A 60.01",
    question: "En cours de route, hors nécessité absolue, le sablage automatique se déclenche lors d’un patinage sur une zone d’aiguilles. Quelle action est prévue ?",
    choices: [
      "Agir sur le dispositif d'annulation du sablage automatique.",
      "Laisser le sablage automatique agir, l'interdiction ne concernant que le sablage manuel."
    ],
    correct: 0
  },

  {
    id: "D2Q045", theme: 2, type: "qcm", source: "D 22.04",
    question: "L'engin n'est pas équipé d'antipatinage et un patinage est constaté hors zone d'aiguilles. Comment l'effort de traction doit-il être modifié ?",
    choices: [
      "Annulé complètement jusqu'à disparition du patinage.",
      "Réduit sans être annulé complètement."
    ],
    correct: 1
  },

  {
    id: "D2Q046", theme: 2, type: "qcm", source: "D 22.04",
    question: "Pendant une période sensible, un patinage simple survient sur une zone connue comme favorable aux patinages. Doit-il être signalé ?",
    choices: [
      "Oui, avec indication précise du lieu et de sa nature.",
      "Non, seuls les patinages importants doivent être signalés."
    ],
    correct: 0
  },

  {
    id: "D2Q047", theme: 2, type: "qcm", source: "D 22.04",
    question: "Le conducteur constate un enrayage alors qu'un arrêt ou une limitation de vitesse s'impose. Doit-il desserrer les freins pour tenter de récupérer l'adhérence ?",
    choices: [
      "Oui, avant de refaire un freinage adapté.",
      "Non."
    ],
    correct: 1
  },

  {
    id: "D2Q048", theme: 2, type: "qcm", source: "D 22.04",
    question: "Un enrayage survient mais aucune prescription d'arrêt ou de limitation ne s'impose. L'engin n'est pas équipé d'anti-enrayage. Quelle action peut être réalisée ?",
    choices: [
      "Réduire, si possible, l'effort de retenue.",
      "Maintenir impérativement l'effort de retenue initial."
    ],
    correct: 0
  },

  {
    id: "D2Q049", theme: 2, type: "qcm", source: "D 22.04 / F 23.02",
    question: "Toutes les mesures préventives et curatives applicables sont prises lors d’un enrayage. Le train respecte son point d’arrêt et ne dépasse aucun objectif de vitesse imposé. Comment qualifier l’enrayage ?",
    choices: [
      "Important, puisque toutes les mesures ont dû être employées.",
      "Simple."
    ],
    correct: 1
  },

  {
    id: "D2Q050", theme: 2, type: "qcm", source: "D 22.04 / F 30.04 / F 30.05 / F 30.06 / F 30.07 / F 30.08 / F 30.09 / F 23.02",
    question: "Un enrayage empêche le respect du point d’arrêt ; toutes les mesures préventives et curatives applicables n’avaient pas été prises. Quelle qualification retenir et que devient le traitement des autres anomalies éventuellement constatées ?",
    choices: [
      "Enrayage simple au sens de la définition ; appliquer aussi les mesures propres aux autres anomalies constatées.",
      "Enrayage important du seul fait du dépassement de l’objectif, même si les mesures applicables n’ont pas toutes été prises."
    ],
    correct: 0
  },

  {
    id: "D2Q051", theme: 2, type: "qcm", source: "D 22.04 / E 30.01 / F 23.02",
    question: "Sans liaison radio, quelle différence existe entre l’avis d’enrayage simple et l’avis d’enrayage important, indépendamment des autres mesures de sécurité éventuellement nécessaires ?",
    choices: [
      "Simple et important : après arrêt au premier téléphone, à la première gare ou au premier poste.",
      "Simple : à la première occasion favorable ; important : après arrêt au premier téléphone, à la première gare ou au premier poste."
    ],
    correct: 1
  },

  {
    id: "D2Q052", theme: 2, type: "qcm", source: "D 22.04 / D 21.04",
    question: "Le conducteur reçoit un avis AVEN. La vitesse des MA 80 est supérieure à 50 km/h sur la partie de voie indiquée ; aucune vitesse inférieure n’est prescrite par l’avis ni par une autre règle. Quel plafond applique-t-il ?",
    choices: [
      "50 km/h.",
      "La vitesse des MA80 sans autre plafond."
    ],
    correct: 0
  },

  {
    id: "D2Q053", theme: 2, type: "qcm", source: "D 22.04 / D 21.04",
    question: "Un avis AVEN prescrit explicitement 40 km/h sur une partie de voie où la vitesse des MA 80 est supérieure. Rien ne prescrit de vitesse inférieure à 40 km/h. Quelle vitesse maximale appliquer ?",
    choices: [
      "50 km/h, qui constitue le taux réglementaire de l'avis d'enrayage.",
      "40 km/h."
    ],
    correct: 1
  },

  {
    id: "D2Q054", theme: 2, type: "qcm", source: "D 22.04 / C 12.01 / D 22.09",
    question: "Sur une zone sensible à l’adhérence dégradée, le RCL recommande de privilégier le freinage pneumatique avec certains matériels. Quel avantage motive cette recommandation ?",
    choices: [
      "Répartir l’effort de retenue sur l’ensemble des essieux pour favoriser le maintien du contact roue-rail.",
      "Concentrer l’effort de retenue sur les seuls essieux moteurs pour éviter d’agir sur les essieux remorqués."
    ],
    correct: 0
  },

  {
    id: "D2Q055", theme: 2, type: "qcm", source: "D 22.04",
    question: "Sur un engin équipé d'un anti-enrayage automatique, est-il recommandé de couper momentanément l'effort de freinage pour aider le dispositif à retrouver l'adhérence ?",
    choices: [
      "Oui, cette action facilite la redéfinition de la vitesse de référence.",
      "Non, une coupure de l'effort de freinage peut perturber les calculs du dispositif."
    ],
    correct: 1
  },

  {
    id: "D2Q056", theme: 2, type: "qcm", source: "D 22.04 / D 11.05 / A 60.01",
    question: "Un train remorqué circule en zone d’aiguilles favorable à l’enrayage. En dehors d’une nécessité absolue, le sablage à titre préventif reste-t-il interdit tant que l’enrayage n’est pas avéré ?",
    choices: [
      "Oui, la règle interdit le sablage préventif sur les aiguilles, mais prévoit le cas de l’enrayage avéré.",
      "Non, le sablage par anticipation dans cette zone est autorisé dès qu’une décélération est commandée."
    ],
    correct: 0
  },


  // =====================================================
  // D 22.05 — SURVEILLANCE EN COURS DE ROUTE
  // =====================================================

  {
    id: "D2Q057", theme: 2, type: "qcm", source: "D 22.05",
    question: "Au départ d'un établissement origine avec du matériel tracté, quelle vérification complète la surveillance habituelle lors de la mise en marche ?",
    choices: [
      "Un nouvel essai complet du frein.",
      "Un essai de roulage."
    ],
    correct: 1
  },

  {
    id: "D2Q058", theme: 2, type: "qcm", source: "D 22.05 / C 12.01",
    question: "Pour un train de matériel tracté, l’essai de roulage à la mise en marche est-il également prévu après un échange de machine ou un remaniement du train ?",
    choices: [
      "Oui.",
      "Non, uniquement au départ de l'établissement origine."
    ],
    correct: 0
  },

  {
    id: "D2Q059", theme: 2, type: "qcm", source: "D 22.05 / C 10.01 / C 11.03",
    question: "En marche stabilisée, hors dépression commandée et hors surcharge ou phase d’élimination de celle-ci, quelle association d’indications est normalement attendue à la CG et aux cylindres de frein ?",
    choices: [
      "CG à la pression de régime et cylindres légèrement alimentés.",
      "CG à 5 bars et manomètre des cylindres de frein à zéro."
    ],
    correct: 1
  },

  {
    id: "D2Q060", theme: 2, type: "qcm", source: "D 22.05",
    question: "En marche, une dépression CG non provoquée ou un accroissement anormal de la résistance à l'avancement est constaté. Comment le référentiel considère-t-il ces indices ?",
    choices: [
      "Comme pouvant révéler un incident affectant le train.",
      "Comme des variations normales ne nécessitant une réaction qu'en présence d'une alarme."
    ],
    correct: 0
  },


  // =====================================================
  // D 22.06 / D 22.07 — CONDUITE ÉCONOMIQUE
  // =====================================================

  {
    id: "D2Q061", theme: 2, type: "qcm", source: "D 22.06 / E 22.03 / D 22.07",
    question: "En dehors d’une période de mesures particulières d’économie d’énergie, un train circule en retard. La fiche-train indique des vitesses de référence et des marches sur l’erre. Quelle valeur ont ces indications ?",
    choices: [
      "Elles constituent des vitesses limites à respecter même en retard et quelles que soient les conditions de tracé.",
      "Elles sont à respecter dans la mesure où la circulation n’est pas en retard et où les conditions de tracé sont réunies ; les vitesses limites restent applicables."
    ],
    correct: 1
  },

  {
    id: "D2Q062", theme: 2, type: "qcm", source: "D 22.06",
    question: "En conduite économique, comment convient-il d'aborder une pente lorsque les conditions le permettent ?",
    choices: [
      "À vitesse réduite afin d'éviter ou de retarder les freinages.",
      "À la vitesse maximale autorisée afin d'éviter toute reprise de traction."
    ],
    correct: 0
  },

  {
    id: "D2Q063", theme: 2, type: "qcm", source: "D 22.06",
    question: "En traction électrique, le shuntage doit-il être utilisé dès qu'il permet d'augmenter la puissance disponible ?",
    choices: [
      "Oui, car il améliore le rendement de la traction.",
      "Non, seulement dans les cas strictement nécessaires après obtention de la tension maximale aux bornes des moteurs."
    ],
    correct: 1
  },

  {
    id: "D2Q064", theme: 2, type: "qcm", source: "D 22.06 / C 23.01",
    question: "Un engin thermique possède plusieurs moteurs diesel dont l’arrêt et le lancement peuvent être commandés séparément. Quelle condition permet d’en arrêter un en cours de service lorsque sa puissance n’est pas nécessaire ?",
    choices: [
      "Les moteurs restant en service permettent de respecter l’horaire, les fonctions et règles de conduite ainsi que les contrôles ; la température du moteur arrêté doit rester convenable pour sa réutilisation.",
      "Le respect de l’horaire suffit si le moteur peut être relancé ; les contrôles devenus indisponibles peuvent attendre la fin du parcours."
    ],
    correct: 0
  },

  {
    id: "D2Q065", theme: 2, type: "qcm", source: "D 22.07 / D 11.02 / E 22.03",
    question: "Le conducteur d’un train de marchandises a été avisé par FLASH de l’application des mesures particulières d’économie d’énergie. Il circule en retard. Doit-il chercher à rattraper ce retard si les vitesses limites le permettent ?",
    choices: [
      "Oui, le respect de l'horaire reste prioritaire.",
      "Non, il ne doit pas chercher à gagner du temps ni à rattraper le temps perdu."
    ],
    correct: 1
  },

  {
    id: "D2Q066", theme: 2, type: "qcm", source: "D 22.07 / D 11.02",
    question: "Le conducteur a été avisé par affichage de l’application des mesures particulières d’économie d’énergie. Une avance serait techniquement possible. Quelle disposition s’applique ?",
    choices: [
      "Ne pas circuler en avance.",
      "L'avance reste admise si elle permet de réduire ensuite la traction."
    ],
    correct: 0
  },


  // =====================================================
  // D 22.08 / D 22.09 — ABANDON MOMENTANÉ / TRAINS FRET
  // =====================================================

  {
    id: "D2Q067", theme: 2, type: "qcm", source: "D 22.08 / F 10.03 / C 14.01 / E 11.07",
    question: "Lors d’un arrêt accidentel en pleine voie, le conducteur doit quitter momentanément son poste pour une visite sommaire de son train. La durée prévisible est très courte. Quel principe gouverne son immobilisation ?",
    choices: [
      "Appliquer seulement les dispositions d’abandon momentané liées à la durée prévue, sans tenir compte de la composition si le frein direct est serré.",
      "Tenir compte des circonstances de l’arrêt, notamment la nature de l’arrêt, la déclivité et la composition, et appliquer les mesures d’immobilisation correspondant au cas."
    ],
    correct: 1
  },

  {
    id: "D2Q068", theme: 2, type: "qcm", source: "D 22.09",
    question: "Sur un long train FRET freiné au régime M, un desserrage vient d'être commandé mais la rame n'est pas encore complètement desserrée. Hors urgence, peut-on commander un nouveau serrage ?",
    choices: [
      "Non.",
      "Oui, à condition que la nouvelle dépression soit faible."
    ],
    correct: 0
  },

  {
    id: "D2Q069", theme: 2, type: "qcm", source: "D 22.09",
    question: "Après un desserrage en cours de route d'un train FRET, pourquoi une reprise de traction anticipée doit-elle être évitée ?",
    choices: [
      "Parce qu'elle risque principalement de provoquer un patinage de la locomotive.",
      "Parce que les véhicules de tête peuvent être desserrés alors que ceux de queue sont encore freinés, générant d'importantes réactions longitudinales."
    ],
    correct: 1
  },

  {
    id: "D2Q070", theme: 2, type: "qcm", source: "D 22.09",
    question: "Le frein électrique seul vient d'être utilisé pour maintenir la vitesse d'un train FRET dans une pente. Peut-on reprendre immédiatement la traction dès sa cessation ?",
    choices: [
      "Non, il faut attendre la stabilisation de la rame puis reprendre progressivement l'effort.",
      "Oui, puisque le frein pneumatique n'a pas été utilisé."
    ],
    correct: 0
  },

  {
    id: "D2Q071", theme: 2, type: "qcm", source: "D 22.09 / C 12.01 / C 34.01",
    question: "Un train de messageries aborde une zone d’aiguilles limitée à 30 km/h. Le conducteur souhaite utiliser la VI pour freiner à la place du frein électrique seul. Cela lève-t-il l’interdiction liée à cette zone ?",
    choices: [
      "Oui, la VI peut freiner le train dans cette zone dès lors que la vitesse affichée ne dépasse pas 30 km/h.",
      "Non, l’usage de la VI pour freiner et du frein électrique seul pour freiner ce train y sont interdits."
    ],
    correct: 1
  },

  {
    id: "D2Q072", theme: 2, type: "qcm", source: "D 22.09 / C 12.01",
    question: "Un train de marchandises aborde une zone d’aiguilles dont la vitesse limite est inférieure à 30 km/h. L’interdiction du frein électrique seul pour freiner le train s’y applique-t-elle ?",
    choices: [
      "Oui, elle concerne les zones d’aiguilles à vitesse limite inférieure ou égale à 30 km/h.",
      "Non, cette interdiction ne concerne que les zones limitées exactement à 30 km/h."
    ],
    correct: 0
  },

  {
    id: "D2Q073", theme: 2, type: "qcm", source: "D 22.09",
    question: "Un train FRET a une masse remorquée exactement égale à 2000 tonnes. Les temps minima spécifiques de variation de l'effort de traction prévus pour les trains lourds s'appliquent-ils ?",
    choices: [
      "Oui, à partir de 2000 tonnes incluses.",
      "Non, ils concernent les masses remorquées supérieures à 2000 tonnes."
    ],
    correct: 1
  },

  {
    id: "D2Q074", theme: 2, type: "qcm", source: "D 22.09 / B 10.06",
    question: "Un train de marchandises de masse remorquée 2100 tonnes est remorqué en UM. En reprise de traction, le conducteur prévoit de passer de l’effort nul à l’effort maximal en 10 secondes. Cette durée est-elle suffisante au titre des dispositions pour trains lourds ?",
    choices: [
      "Non, le minimum est de 20 secondes en UM ou DT ; 10 secondes correspond au cas US.",
      "Oui, 10 secondes constitue le minimum, quel que soit le nombre d’engins moteurs de remorque."
    ],
    correct: 0
  },


  // =====================================================
  // D 23.01 / D 23.02 — RELAIS DE CONDUCTEUR
  // =====================================================

  {
    id: "D2Q075", theme: 2, type: "qcm", source: "D 23.01",
    question: "Lors d'un relais, à quelle pression le conducteur cédant laisse-t-il la CG si elle n'y est pas déjà ?",
    choices: [
      "5 bars.",
      "4 bars."
    ],
    correct: 1
  },

  {
    id: "D2Q076", theme: 2, type: "qcm", source: "D 23.01",
    question: "Des ordres ou avis intéressant la relève restent applicables. Quelle trace le conducteur cédant doit-il laisser ?",
    choices: [
      "Leurs références et une mention succincte des prescriptions appliquées sur le bulletin de sécurité.",
      "Uniquement les références sur le bulletin de freinage."
    ],
    correct: 0
  },

  {
    id: "D2Q077", theme: 2, type: "qcm", source: "D 23.01",
    question: "Le conducteur prenant est absent et la relève a lieu en dehors d'un établissement traction. Qui le conducteur cédant avise-t-il ?",
    choices: [
      "Le GR.",
      "Le PÔLE TRAIN."
    ],
    correct: 1
  },

  {
    id: "D2Q078", theme: 2, type: "qcm", source: "D 23.01 / D 24.04 / C 14.01",
    question: "Le conducteur prenant est absent. Le conducteur cédant s’est conformé aux instructions reçues et doit quitter son engin moteur, qui reste attelé au train. Que fait-il des documents, ordres et avis ?",
    choices: [
      "Il les laisse en évidence sur le pupitre avant d'appliquer les mesures d'abandon de cabine.",
      "Il les remet systématiquement à l'agent du SGC."
    ],
    correct: 0
  },

  {
    id: "D2Q079", theme: 2, type: "qcm", source: "D 23.02 / C 13.04",
    question: "Lors d’un relais sur une locomotive équipée de la fonction SURCHARGE, quelle disposition s’applique au desserrage des freins ?",
    choices: [
      "Elle n'est utilisée que si sa lampe clignote.",
      "Elle est commandée."
    ],
    correct: 1
  },

  {
    id: "D2Q080", theme: 2, type: "qcm", source: "D 23.02 / C 13.04",
    question: "Lors d’un relais sur un matériel autre qu’une locomotive, équipé de la fonction SURCHARGE, quand le conducteur prenant la commande-t-il ?",
    choices: [
      "Lorsque la lampe « SURCHARGE » clignote.",
      "Systématiquement, comme sur une locomotive."
    ],
    correct: 0
  },

  {
    id: "D2Q081", theme: 2, type: "qcm", source: "D 23.02 / F 71.05",
    question: "Un conducteur relève un collègue impliqué dans un accident de personnes. En plus des conditions réglementaires de reprise, quelle autorisation particulière doit-il obtenir avant de se remettre en marche ?",
    choices: [
      "L’autorisation du seul conducteur cédant, dès lors que les autres conditions de reprise sont satisfaites.",
      "L’autorisation du dirigeant NAVILAND CARGO sur place, au titre de la procédure de relais après accident de personnes."
    ],
    correct: 1
  },

  {
    id: "D2Q082", theme: 2, type: "qcm", source: "D 23.02 / E 22.05 / C 22.01",
    question: "Lors d’un relais, le conducteur prenant a consulté les bulletins et ordres écrits concernant la circulation. Le carnet de bord doit-il obligatoirement être consulté avant toute remise en marche ?",
    choices: [
      "Pas nécessairement : sa consultation s'effectue à la première occasion favorable.",
      "Oui, obligatoirement avant le desserrage des freins."
    ],
    correct: 0
  },

  {
    id: "D2Q083", theme: 2, type: "qcm", source: "D 23.02 / C 33.02",
    question: "Lors du démarrage suivant un relais, quelle vérification de la veille automatique est prévue ?",
    choices: [
      "Effectuer uniquement un essai de VA à l’arrêt avant le desserrage, sans essai en marche.",
      "Effectuer un essai en marche à faible vitesse."
    ],
    correct: 1
  },


  // =====================================================
  // D 24.01 à D 24.04 — APRÈS ARRIVÉE
  // =====================================================

  {
    id: "D2Q084", theme: 2, type: "qcm", source: "D 24.01",
    question: "À l'arrivée, l'engin moteur reste attelé et la relève est immédiate. À qui le bulletin de freinage et ses documents joints sont-ils remis ?",
    choices: [
      "Au conducteur prenant.",
      "À l'agent de la gare dans tous les cas."
    ],
    correct: 0
  },

  {
    id: "D2Q085", theme: 2, type: "qcm", source: "D 24.01",
    question: "L'engin reste attelé mais la relève n'est pas effectuée immédiatement. Que devient le bulletin de freinage ?",
    choices: [
      "Le conducteur le conserve sur lui jusqu'à l'arrivée du conducteur prenant.",
      "Il est laissé, avec ses documents joints, en évidence sur le pupitre."
    ],
    correct: 1
  },

  {
    id: "D2Q086", theme: 2, type: "qcm", source: "D 24.02 / E 11.08",
    question: "Dans un établissement non désigné aux livrets de lignes pour la vidange complète avant dételage, l’agent chargé du dételage demande cette vidange. Sur l’engin, la vidange de la CG se fait dans la cabine sans atténuation de bruit. Que faire ?",
    choices: [
      "Ne pas procéder à la vidange demandée et informer l’agent chargé du dételage.",
      "Procéder à la vidange complète, car toute demande de l’agent chargé du dételage est prioritaire sur la particularité de bruit."
    ],
    correct: 0
  },

  {
    id: "D2Q087", theme: 2, type: "qcm", source: "D 24.02 / C 25.02 / E 11.08",
    question: "Avant dételage, une dépression d’au moins 1 bar est réalisée dans la CG. Le train est remorqué en US, ou en UM avec commande de défreinage active sur les deux locomotives. Quelle action précède la compression des tampons ?",
    choices: [
      "Il réalimente d'abord systématiquement la CG à 5 bars.",
      "Il actionne le dispositif de défreinage de la locomotive."
    ],
    correct: 1
  },

  {
    id: "D2Q088", theme: 2, type: "qcm", source: "D 24.03",
    question: "Après dételage, le dispositif de défreinage de la locomotive a été utilisé. Le conducteur peut-il commencer immédiatement le mouvement vers le remisage dès que la CG atteint 5 bars ?",
    choices: [
      "Non, il doit s'assurer du remplissage complet des équipements de frein et effectuer un essai de fonctionnement du frein automatique.",
      "Oui, la pression de 5 bars constitue l'assurance suffisante du remplissage."
    ],
    correct: 0
  },

  {
    id: "D2Q089", theme: 2, type: "qcm", source: "D 24.04 / C 14.01 / B 60.01",
    question: "Une locomotive seule ou attelée est disposée en CV ou avec la vis VE-Neutre serrée. Elle doit stationner sans surveillance et il est impossible de serrer le frein à vis de l’engin moteur de tête. Quelle mesure complète son immobilisation ?",
    choices: [
      "Fermer le robinet d'arrêt CG de la locomotive de tête après vidange.",
      "Maintenir ouvert le robinet d'arrêt CG de la locomotive de tête pendant toute la durée du stationnement."
    ],
    correct: 1
  },

  {
    id: "D2Q090", theme: 2, type: "qcm", source: "D 24.04",
    question: "Un engin moteur attelé à un train est abandonné temporairement dans un établissement sans surveillance du service de conduite. Le conducteur doit-il normalement prévenir l'agent-formation ou le chef de service avant de s'absenter ?",
    choices: [
      "Oui, sauf dispositions contraires prévues aux livrets de lignes.",
      "Non, dès lors que les mesures d'immobilisation de l'engin sont prises."
    ],
    correct: 0
  }

];
