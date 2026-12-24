const QUESTIONS_PARTIE_D1 = [

  // =====================================================
  // D 10.01 — GÉNÉRALITÉS
  // =====================================================

  {
    id: "D1Q001", theme: 1, type: "qcm", source: "D 10.01",
    question: "Sur une ligne à voie unique, les renseignements complétant la désignation d'un train à marche indéterminée doivent être donnés au conducteur. Sous quelle forme ?",
    choices: [
      "Sur le bulletin de freinage ou, à défaut, par un avis écrit.",
      "Ils peuvent être donnés verbalement comme sur les autres lignes."
    ],
    correct: 0
  },

  {
    id: "D1Q002", theme: 1, type: "qcm", source: "D 10.01",
    question: "Un train à marche indéterminée peut-il recevoir un horaire ?",
    choices: [
      "Non, aucune indication horaire ne peut lui être attribuée.",
      "Oui, un horaire approximatif peut lui être indiqué en cas de besoin."
    ],
    correct: 1
  },


  // =====================================================
  // D 11.01 — VOIES DE SERVICE
  // =====================================================

  {
    id: "D1Q003", theme: 1, type: "qcm", source: "D 11.01 / A 15.03",
    question: "Un tableau G mobile, groupé avec le signal carré précédant l'aiguille en pointe, indique au conducteur qu'il est dirigé vers une voie de service. À partir de quel point doit-il observer la marche en manœuvre ?",
    choices: [
      "Dès le franchissement du signal carré avec lequel le tableau G est groupé.",
      "Depuis l'aiguille qui donne accès à la voie de service."
    ],
    correct: 1
  },

  {
    id: "D1Q004", theme: 1, type: "qcm", source: "D 11.01",
    question: "Sur une voie de service, une consigne d'établissement impose des dispositions plus restrictives que la marche en manœuvre. Quelle règle prévaut ?",
    choices: [
      "Les dispositions plus restrictives.",
      "La marche en manœuvre, qui constitue la règle maximale applicable sur voie de service."
    ],
    correct: 0
  },


  // =====================================================
  // D 11.02 — RESPECT DE L'HORAIRE
  // =====================================================

  {
    id: "D1Q005", theme: 1, type: "qcm", source: "D 11.02 / E 22.03",
    question: "Dans le cas général, sans repérage horaire particulier, une perte de temps de plus de trois minutes est prévue à la fiche ARTIC entre deux points d’arrêt. Aucun point d’horaire obligé ne s’interpose. Quelle avance le conducteur peut-il prendre de lui-même pour la compenser ?",
    choices: [
      "Au plus trois minutes entre le dernier point d’arrêt avant la zone et la zone elle-même, sans partir avant l’heure prévue.",
      "Au plus cinq minutes sur le même parcours, sans partir avant l’heure prévue."
    ],
    correct: 0
  },

  {
    id: "D1Q006", theme: 1, type: "qcm", source: "D 11.02 / E 22.03",
    question: "Dans le cas général, une perte de temps est prévue à la fiche ARTIC entre deux points d’arrêt ; un point d’horaire obligé se trouve entre le dernier arrêt et la zone concernée. À partir d’où l’avance compensatrice peut-elle être prise ?",
    choices: [
      "Dès le dernier point d'arrêt précédant la zone.",
      "Seulement à partir du point d'horaire obligé."
    ],
    correct: 1
  },

  {
    id: "D1Q007", theme: 1, type: "qcm", source: "D 11.02",
    question: "Sur une ligne à circulation en avance, un train ne transportant pas de voyageurs reçoit l'ordre de circuler en avance. Jusqu'où cette avance sur ordre peut-elle normalement être prescrite ?",
    choices: [
      "Jusqu'à une gare où un arrêt régulier est prévu.",
      "Jusqu'au terminus de la marche tracée."
    ],
    correct: 0
  },

  {
    id: "D1Q008", theme: 1, type: "qcm", source: "D 11.02",
    question: "Sur une ligne à double voie, régulée et à circulation en avance, l'arrêt régulier d'un train ne transportant pas de voyageurs est supprimé. Que devient l'avance ainsi acquise ?",
    choices: [
      "Elle nécessite systématiquement un ordre de circuler en avance.",
      "Elle peut être conservée sans formalité jusqu'à la prochaine gare d'arrêt régulier."
    ],
    correct: 1
  },

  {
    id: "D1Q009", theme: 1, type: "qcm", source: "D 11.02",
    question: "Sur une ligne à double voie, régulée et à circulation en avance, un train ne transportant pas de voyageurs n'a finalement pas à observer un arrêt [S]. L'avance ainsi acquise peut-elle être conservée sans formalité ?",
    choices: [
      "Oui, jusqu'à la prochaine gare d'arrêt régulier.",
      "Non, contrairement à la suppression d'un arrêt régulier."
    ],
    correct: 0
  },

  {
    id: "D1Q010", theme: 1, type: "qcm", source: "D 11.02",
    question: "Un train ne transportant pas de voyageurs circule sur une ligne à double voie régulée et à circulation en avance. La durée d’un arrêt [C] est réduite. L’avance acquise peut-elle être conservée sans formalité ?",
    choices: [
      "Non, cette possibilité suppose la suppression complète de l’arrêt.",
      "Oui, jusqu’à la prochaine gare d’arrêt régulier."
    ],
    correct: 1
  },

  {
    id: "D1Q011", theme: 1, type: "qcm", source: "D 11.02 / E 22.02",
    question: "Sur une ligne à double voie ou à voie banalisée à circulation en avance, une perte de temps prévue en aval a fait l’objet d’un avis-signalisation. Aucun avis contraire n’a été donné par le SGC. Sur quelle partie du parcours l’avance compensatrice peut-elle être prise ?",
    choices: [
      "Entre la dernière gare d'arrêt précédant la zone de limitation et cette zone.",
      "À n'importe quel point du parcours précédant la limitation."
    ],
    correct: 0
  },

  {
    id: "D1Q012", theme: 1, type: "qcm", source: "D 11.02",
    question: "Une perte de temps est prévue à ARTIC sur une ligne désignée comme autorisant une avance compensatrice pouvant atteindre 10 minutes. La vitesse limite du train sur cette section dépasse 160 km/h. Peut-il bénéficier du plafond de 10 minutes ?",
    choices: [
      "Oui, la mention portée au livret de lignes suffit.",
      "Non."
    ],
    correct: 1
  },

  // D1Q013 — question suspendue (circulation en avance sur voie unique : dispositions discordantes à clarifier). Identifiant réservé.

  {
    id: "D1Q014", theme: 1, type: "qcm", source: "D 11.02",
    question: "Lorsqu’un ordre du SGC est nécessaire pour conserver une avance acquise à la jonction vers une voie unique, le SGC peut-il faire arrêter le train avant de transmettre cet ordre ?",
    choices: [
      "Non, l'ordre doit nécessairement être transmis en marche.",
      "Oui, s'il y a lieu."
    ],
    correct: 1
  },

  {
    id: "D1Q015", theme: 1, type: "qcm", source: "D 11.02",
    question: "Sur une ligne à double voie ou à voie banalisée, régulée, à circulation en avance et équipée de radio, le régulateur demande au conducteur s’il peut prendre de l’avance pour atteindre un point précis à une heure donnée. Que doit faire le conducteur en premier lieu ?",
    choices: [
      "Déterminer si cela est possible compte tenu notamment de l'engin moteur, de la masse remorquée et de sa position sur la ligne.",
      "Prendre immédiatement l'avance demandée, le régulateur ayant déjà vérifié sa faisabilité."
    ],
    correct: 0
  },


  // =====================================================
  // D 11.03 — OBSERVATION DE LA DIRECTION
  // =====================================================

  {
    id: "D1Q016", theme: 1, type: "qcm", source: "D 11.03",
    question: "Le conducteur reçoit l'autorisation de franchir fermé un carré donnant accès à plusieurs directions. Aucune signalisation au sol ne renseigne sur la direction. Quelle information doit-il obtenir ?",
    choices: [
      "Une confirmation de l'ouverture de l'itinéraire uniquement.",
      "La direction donnée, verbalement par l'aiguilleur."
    ],
    correct: 1
  },

  {
    id: "D1Q017", theme: 1, type: "qcm", source: "D 11.03",
    question: "À l'approche d'une bifurcation sans signalisation au sol donnant la direction, le conducteur peut distinguer la position de l'aiguille. Le référentiel lui demande-t-il d'utiliser cette information ?",
    choices: [
      "Oui, si possible, pour s'assurer que la direction correspond à l'itinéraire prévu.",
      "Non, la position visible de l'aiguille ne doit jamais être utilisée pour cette vérification."
    ],
    correct: 0
  },


  // =====================================================
  // D 11.04 / D 11.05 — AVERTISSEUR / SABLIÈRES
  // =====================================================

  {
    id: "D1Q018", theme: 1, type: "qcm", source: "D 11.04",
    question: "À 21 heures, le conducteur rencontre une pancarte S accompagnée d’une pancarte J. En l’absence d’autre motif imposant l’usage de l’avertisseur, doit-il obligatoirement l’utiliser ?",
    choices: [
      "Oui, la pancarte J modifie seulement la durée du signal sonore.",
      "Non, l'obligation n'est pas imposée entre 20 h et 7 h."
    ],
    correct: 1
  },

  {
    id: "D1Q019", theme: 1, type: "qcm", source: "D 11.04",
    question: "De jour, hors zone de restriction, à quel moment le conducteur fait-il usage de l'avertisseur à la sortie d'un tunnel ?",
    choices: [
      "Avant d'atteindre la sortie.",
      "Une fois la tête du train sortie du tunnel."
    ],
    correct: 0
  },

  {
    id: "D1Q020", theme: 1, type: "qcm", source: "D 11.04",
    question: "L'avertisseur de l'engin comporte deux tons. Pour émettre un signal conventionnel, quelle règle s'applique ?",
    choices: [
      "Les deux tons sont employés alternativement.",
      "Un seul des deux tons est employé."
    ],
    correct: 1
  },

  {
    id: "D1Q021", theme: 1, type: "qcm", source: "D 11.05",
    question: "Une locomotive circule seule et une situation d'urgence nécessite un sablage. L'interdiction d'utiliser les sablières avec une locomotive seule s'applique-t-elle encore ?",
    choices: [
      "Non, l'interdiction est prévue sauf en cas d'urgence.",
      "Oui, elle est absolue avec une locomotive seule."
    ],
    correct: 0
  },

  {
    id: "D1Q022", theme: 1, type: "qcm", source: "D 11.05",
    question: "Pourquoi un sablage continu et important à l'arrêt ou à basse vitesse présente-t-il un risque particulier ?",
    choices: [
      "Il peut provoquer uniquement un enrayage des essieux non moteurs.",
      "Il peut entraîner un déshuntage des circuits de voie."
    ],
    correct: 1
  },


  // =====================================================
  // D 12.01 — ARRÊTS DES TRAINS
  // =====================================================

  {
    id: "D1Q023", theme: 1, type: "qcm", source: "D 12.01",
    question: "Un arrêt [C] figure à l'horaire. Les signaux permettant la poursuite de la marche restent ouverts et aucune autre situation n'impose l'arrêt. Quelle conduite adopter ?",
    choices: [
      "Passer sans arrêt, sous réserve de ne pas créer une circulation en avance non autorisée.",
      "S'arrêter systématiquement puisque l'arrêt figure à l'horaire."
    ],
    correct: 0
  },

  {
    id: "D1Q024", theme: 1, type: "qcm", source: "D 12.01",
    question: "Un arrêt [C] est confirmé par la fermeture des signaux. Après s'être arrêté, quand le conducteur doit-il normalement se faire reconnaître ?",
    choices: [
      "Immédiatement après l'arrêt.",
      "À l'heure de départ, sauf VAT clignotant ou appel par un autre moyen."
    ],
    correct: 1
  },

  {
    id: "D1Q025", theme: 1, type: "qcm", source: "D 12.01",
    question: "Un arrêt [C] est imposé par une situation du référentiel, par exemple une réception sur voie de service. Après l'arrêt, le conducteur doit-il normalement se faire reconnaître immédiatement ?",
    choices: [
      "Non, normalement seulement à l'heure de départ, sauf VAT clignotant ou appel par un autre moyen.",
      "Oui, car l'arrêt n'a pas été provoqué par la fermeture des signaux."
    ],
    correct: 0
  },

  {
    id: "D1Q026", theme: 1, type: "qcm", source: "D 12.01",
    question: "Un arrêt facultatif [S] a été confirmé au conducteur par une gare précédente. À l'arrivée, les signaux sont ouverts. Doit-il s'arrêter ?",
    choices: [
      "Non, l'ouverture des signaux annule la nécessité de l'arrêt [S].",
      "Oui."
    ],
    correct: 1
  },

  {
    id: "D1Q027", theme: 1, type: "qcm", source: "D 12.01",
    question: "En voie unique, une particularité d'arrêt est prévue à la fiche-train. Le conducteur doit-il seulement effectuer son arrêt en gare ?",
    choices: [
      "Non, il doit également marquer l'arrêt à l'aiguille d'entrée ou, en signalisation simplifiée, au repère d'entrée.",
      "Oui, sauf si un arrêt [C] est également prévu."
    ],
    correct: 0
  },

  {
    id: "D1Q028", theme: 1, type: "qcm", source: "D 12.01",
    question: "Un arrêt est ordonné par l'entreprise ferroviaire du train concerné. Celle-ci peut-elle le prescrire indépendamment du service chargé de la gestion des circulations ?",
    choices: [
      "Oui, puisqu'il s'agit d'un arrêt relevant de l'entreprise ferroviaire.",
      "Non, elle obtient préalablement son accord."
    ],
    correct: 1
  },


  // =====================================================
  // D 12.02 — SUPPRESSION D'UN ARRÊT RÉGULIER
  // =====================================================

  {
    id: "D1Q029", theme: 1, type: "qcm", source: "D 12.02 / A 16.01",
    question: "Un train sans service à effectuer est autorisé à supprimer son arrêt régulier dans une gare de voie unique qui n’est pas d’arrêt général. Le conducteur en a été avisé. L’ouverture du signal de sortie dispense-t-elle de percevoir le signal à main d’autorisation de mouvement ?",
    choices: [
      "Non, il doit aussi percevoir le signal à main et en accuser réception par un coup bref d’avertisseur.",
      "Oui, l’avis préalable et l’ouverture du signal de sortie suffisent."
    ],
    correct: 0
  },

  {
    id: "D1Q030", theme: 1, type: "qcm", source: "D 12.02 / A 16.01",
    question: "Dans une gare de voie unique qui n’est pas d’arrêt général, le conducteur a été avisé que son arrêt régulier est supprimé. Il ne perçoit pas le signal à main d’autorisation de mouvement. Quelle conduite est prescrite ?",
    choices: [
      "Poursuivre si le signal de sortie est ouvert.",
      "S'arrêter."
    ],
    correct: 1
  },

  {
    id: "D1Q031", theme: 1, type: "qcm", source: "D 12.02 / A 16.01",
    question: "Dans une gare autre que d’arrêt général, un arrêt régulier d’un train sans service à effectuer a été autorisé à être supprimé. Le conducteur, non avisé à l’avance, perçoit le signal à main d’autorisation de mouvement à son arrivée. Quelle conduite est prévue ?",
    choices: [
      "Accuser réception par un coup bref d’avertisseur et passer sans arrêt si rien ne s’y oppose.",
      "Marquer l’arrêt régulier avant d’accuser réception du signal à main."
    ],
    correct: 0
  },

  {
    id: "D1Q032", theme: 1, type: "qcm", source: "D 12.02",
    question: "Un train est autorisé à passer sans arrêt dans un établissement PL et le conducteur en a été avisé. Une formalité supplémentaire est-elle normalement requise au passage ?",
    choices: [
      "Oui, une confirmation par signal à main d'AuM.",
      "Non."
    ],
    correct: 1
  },


  // =====================================================
  // D 12.03 / D 12.04 — POINTS D'ARRÊT SUR VP
  // =====================================================

  {
    id: "D1Q033", theme: 1, type: "qcm", source: "D 12.03",
    question: "Sur voie principale, un train doit exceptionnellement s’arrêter à 40 mètres en amont de son point d’arrêt habituel. En l’absence de repérage particulier, cette situation impose-t-elle un avis préalable au titre du déplacement du point d’arrêt ?",
    choices: [
      "Non, l'obligation spécifique d'information concerne un arrêt à plus de 50 mètres en amont.",
      "Oui, toute modification du point d'arrêt impose un avis préalable."
    ],
    correct: 0
  },

  {
    id: "D1Q034", theme: 1, type: "qcm", source: "D 12.03 / A 11.10",
    question: "Sur voie principale, un train doit exceptionnellement être arrêté à plus de 50 mètres en amont du point habituel, mais son entrée en gare s’effectue en marche à vue. L’avis préalable reste-t-il nécessaire ?",
    choices: [
      "Oui, sans exception.",
      "Non."
    ],
    correct: 1
  },

  {
    id: "D1Q035", theme: 1, type: "qcm", source: "D 12.03 / A 32.01 / A 32.02 / A 32.03 / A 32.04",
    question: "Sur voie principale, le service du train exige exceptionnellement un arrêt en aval du point habituel. Quelle disposition permet de dépasser ce point ?",
    choices: [
      "Après accord du SGC, recevoir en temps utile avant l’arrêt les ordres de manœuvre nécessaires.",
      "Après accord du SGC, dépasser de sa propre initiative le point d’arrêt habituel en marche à vue, sans ordre de manœuvre."
    ],
    correct: 0
  },

  {
    id: "D1Q036", theme: 1, type: "qcm", source: "D 12.03",
    question: "Dans une gare de voie unique, quel impératif complète la détermination habituelle du point d'arrêt sur voie principale ?",
    choices: [
      "Arrêter systématiquement la locomotive à l'extrémité du quai.",
      "S'arrêter avant le chevron pointe en haut ou, à défaut, avant le croisement de l'aiguille de sortie."
    ],
    correct: 1
  },

  {
    id: "D1Q037", theme: 1, type: "qcm", source: "D 12.04",
    question: "Un train sans arrêt normal est reçu sur une voie désignée d'arrêt général. Le signal de sortie est ouvert. Quelle règle s'applique ?",
    choices: [
      "Le conducteur s'arrête avant le signal de sortie, sauf cas prévu de passage sans arrêt.",
      "Le train peut poursuivre puisqu'il n'a pas d'arrêt normal et que le signal est ouvert."
    ],
    correct: 0
  },

  {
    id: "D1Q038", theme: 1, type: "qcm", source: "D 12.04",
    question: "Le livret de lignes prévoit la réception en marche à vue dans une gare d'arrêt général. D'où cette marche à vue peut-elle être imposée ?",
    choices: [
      "Uniquement depuis le signal d'entrée de la gare.",
      "Depuis l'origine du quai ou depuis un point désigné, notamment une pancarte MV."
    ],
    correct: 1
  },


  // =====================================================
  // D 12.05 — VOIE DE SERVICE
  // =====================================================

  {
    id: "D1Q039", theme: 1, type: "qcm", source: "D 12.05",
    question: "Un train est reçu sur une voie de service à entrée directe qui n’est pas désignée voie de circulation. Le signal de sortie, propre à cette voie, est ouvert. En l’absence d’ordre de manœuvre, doit-il s’arrêter ?",
    choices: [
      "Oui, au signal.",
      "Non, l'ouverture du signal dispense de l'arrêt."
    ],
    correct: 0
  },

  {
    id: "D1Q040", theme: 1, type: "qcm", source: "D 12.05",
    question: "Un train est reçu sur une voie de service désignée « voie de circulation » aux livrets de lignes. Le signal propre à cette voie autorise la poursuite du mouvement et rien d’autre n’impose l’arrêt. L’arrêt au signal reste-t-il imposé ?",
    choices: [
      "Oui, la notion de voie de circulation ne modifie pas le point d'arrêt.",
      "Non."
    ],
    correct: 1
  },

  {
    id: "D1Q041", theme: 1, type: "qcm", source: "D 12.05 / A 18.01 / A 18.02 / A 18.03",
    question: "Un train est reçu sur une voie de service à entrée directe, non désignée voie de circulation. La sortie est commandée par un signal de groupe. En l’absence d’ordres de manœuvre, où le conducteur doit-il l’arrêter ?",
    choices: [
      "De manière à ne pas engager le premier croisement du groupe d'aiguilles de sortie.",
      "Au droit du signal de groupe, même si cela engage le premier croisement."
    ],
    correct: 0
  },

  {
    id: "D1Q042", theme: 1, type: "qcm", source: "D 12.05",
    question: "La queue du train risque d'engager les aiguilles d'accès à la voie de service après l'arrêt. Le conducteur reçoit en temps utile l'ordre de dépasser son point d'arrêt habituel. Doit-il d'abord marquer l'arrêt à ce point ?",
    choices: [
      "Oui, puis reprendre en mouvement de manœuvre.",
      "Non, il s'avance sans marquer l'arrêt en obéissant aux ordres de manœuvre."
    ],
    correct: 1
  },

  {
    id: "D1Q043", theme: 1, type: "qcm", source: "D 12.05 / A 32.04",
    question: "En double voie, un train doit être garé par refoulement sur voie de service ; le conducteur en a été avisé par une gare précédente. Un SLM commande le refoulement. Comment aborde-t-il le point d’arrêt habituel ?",
    choices: [
      "Il le dépasse sans marquer l’arrêt, en marche en manœuvre jusqu’au point prévu, en obéissant aux signaux implantés à demeure.",
      "Il doit marquer l’arrêt au point habituel puis attendre un nouvel ordre, même si les signaux implantés à demeure permettent de poursuivre."
    ],
    correct: 0
  },

  {
    id: "D1Q044", theme: 1, type: "qcm", source: "D 12.05",
    question: "Une voie de service comporte des « repères de garage ». Leur seule présence suffit-elle à déterminer celui auquel le conducteur doit s'arrêter ?",
    choices: [
      "Oui, le conducteur choisit celui correspondant à la longueur de son train.",
      "Non, il doit avoir été préalablement avisé par l'exploitant ferroviaire du repère à respecter."
    ],
    correct: 1
  },


  // =====================================================
  // D 12.06 — RÉCEPTION SUR VOIE OCCUPÉE
  // =====================================================

  {
    id: "D1Q045", theme: 1, type: "qcm", source: "D 12.06",
    question: "Dans le cas normal, une réception sur voie occupée est-elle admise pour un train qui n'a aucun arrêt normal dans l'établissement ?",
    choices: [
      "Non ; cela relève d'un cas exceptionnel soumis à des dispositions particulières.",
      "Oui, dès lors que le conducteur en est avisé."
    ],
    correct: 0
  },

  {
    id: "D1Q046", theme: 1, type: "qcm", source: "D 12.06",
    question: "Un train ayant un arrêt normal est reçu sur voie occupée. La signalisation présentée n'impose pas la marche à vue. Quelle attitude est néanmoins demandée au conducteur ?",
    choices: [
      "Conserver sa marche normale jusqu'à perception du véhicule occupant la voie.",
      "Se mettre en mesure de s'arrêter sur une distance réduite."
    ],
    correct: 1
  },

  {
    id: "D1Q047", theme: 1, type: "qcm", source: "D 12.06",
    question: "Un train sans arrêt normal doit exceptionnellement être reçu sur voie occupée en l'absence de signalisation convenable. À quel moment le conducteur est-il avisé verbalement ?",
    choices: [
      "Après arrêt au signal commandant l'accès à l'itinéraire correspondant.",
      "En marche, avant le signal, afin d'éviter un arrêt inutile."
    ],
    correct: 0
  },

  {
    id: "D1Q048", theme: 1, type: "qcm", source: "D 12.06 / A 33.05",
    question: "Un train sans arrêt normal doit exceptionnellement être reçu sur une voie occupée, en l’absence de signalisation convenable ; il a été arrêté au signal commandant l’accès à l’itinéraire et avisé verbalement. À partir d’où est-il guidé par ordres de manœuvre ?",
    choices: [
      "Depuis le signal commandant l'accès à l'itinéraire.",
      "Depuis l'origine du quai ou de la voie jusqu'au point où l'arrêt doit être obtenu."
    ],
    correct: 1
  },

  {
    id: "D1Q049", theme: 1, type: "qcm", source: "D 12.06",
    question: "Sur voie principale, de nuit dans une zone non éclairée, les véhicules stationnant sur la voie de réception ne sont pas repérés par un feu rouge ni par une signalisation d'arrière. Quelle mesure est prévue ?",
    choices: [
      "Le conducteur reçu sur cette voie est guidé par des ordres de manœuvre.",
      "La réception sur cette voie devient systématiquement interdite."
    ],
    correct: 0
  },

  {
    id: "D1Q050", theme: 1, type: "qcm", source: "D 12.06",
    question: "Lors d'une réception sur voie occupée, la règle prévoit si possible un arrêt à environ 20 mètres du train précédent. Une signalisation particulière matérialise cependant un autre point d'arrêt. Quelle indication prévaut ?",
    choices: [
      "La distance d'environ 20 mètres.",
      "La signalisation particulière ou les signaux de manœuvre."
    ],
    correct: 1
  },


  // =====================================================
  // D 13.01 à D 13.03 — PROCESSUS DE DÉPART / PPE / ST
  // =====================================================

  {
    id: "D1Q051", theme: 1, type: "qcm", source: "D 13.01",
    question: "Après un arrêt prévu dans un établissement où la composition du train n'a pas été remaniée, le conducteur doit-il refaire systématiquement l'assemblage PPE + ST + AuM + heure de départ ?",
    choices: [
      "Non : le PPE n'est requis dans ce processus qu'à l'origine ou lorsque la composition a été remaniée.",
      "Oui : les quatre parties sont systématiquement requises après tout arrêt prévu."
    ],
    correct: 0
  },

  {
    id: "D1Q052", theme: 1, type: "qcm", source: "D 13.02",
    question: "L'essai de frein vient d'être déclaré « terminé ». Le conducteur peut-il en déduire que le PPE sol est terminé ?",
    choices: [
      "Oui, lorsque l'essai de frein était prévu.",
      "Non, le résultat satisfaisant de l'essai de frein ne constitue pas à lui seul le « PPE terminé »."
    ],
    correct: 1
  },

  {
    id: "D1Q053", theme: 1, type: "qcm", source: "D 13.02",
    question: "Un agent est intervenu dans une opération relative à la préparation du train. Quelle conséquence cela entraîne-t-il pour le PPE ?",
    choices: [
      "Un PPE sol doit être transmis au conducteur.",
      "Le conducteur peut valider lui-même le PPE sol après contrôle visuel."
    ],
    correct: 0
  },

  {
    id: "D1Q054", theme: 1, type: "qcm", source: "D 13.02 / C 31.03 / D 21.02",
    question: "À l’origine du train, sur un engin moteur équipé du KVB avec panneau de données, le conducteur a obtenu « PPE sol terminé » mais n’a pas réalisé le paramétrage KVB. Peut-il considérer son train prêt pour expédition ?",
    choices: [
      "Oui, le paramétrage KVB appartient au processus de conduite et non au PPE.",
      "Non, le paramétrage bord appartient au PPE bord."
    ],
    correct: 1
  },

  {
    id: "D1Q055", theme: 1, type: "qcm", source: "D 13.01 / D 13.02 / D 13.03 / D 13.04",
    question: "À l’origine, PPE sol et bord sont terminés, l’heure de départ est atteinte et le signal de sortie ouvert concerne bien la voie du train. Le ST n’a pas été obtenu. Peut-on partir ?",
    choices: [
      "Non, l’assurance que le service du train est terminé reste nécessaire.",
      "Oui, l’ouverture du signal de sortie dispense de l’assurance ST lorsque le PPE est terminé."
    ],
    correct: 0
  },

  {
    id: "D1Q056", theme: 1, type: "qcm", source: "D 13.01 / D 13.02 / D 13.03 / D 13.04",
    question: "À l’origine, PPE et ST sont terminés et l’heure de départ est atteinte. Le signal de sortie n’est pas visible ; aucune disposition ne permet de s’avancer pour l’observer. Le conducteur peut-il partir ?",
    choices: [
      "Oui, le ST terminé vaut AuM en l’absence de signal de sortie visible.",
      "Non, il doit encore obtenir l’AuM auprès du SGC."
    ],
    correct: 1
  },


  // =====================================================
  // D 13.04 — AUTORISATION DE MOUVEMENT
  // =====================================================

  {
    id: "D1Q057", theme: 1, type: "qcm", source: "D 13.04 / D 13.05 / C 31.08",
    question: "Après un arrêt prescrit en pleine voie, les autres conditions de reprise sont satisfaites. Une nouvelle AuM est-elle nécessaire et quelle règle de reprise applique-t-on ?",
    choices: [
      "Aucune nouvelle AuM ; appliquer la règle de reprise après un arrêt accidentel.",
      "Une nouvelle AuM est nécessaire ; après sa réception, reprendre directement en marche normale."
    ],
    correct: 0
  },

  {
    id: "D1Q058", theme: 1, type: "qcm", source: "D 13.04 / D 12.05",
    question: "Après avoir marqué l’arrêt sur une voie de service, le conducteur doit-il obtenir une AuM avant de se remettre en mouvement, même si cet arrêt n’était pas prévu à l’horaire ?",
    choices: [
      "Non, seulement après un arrêt prévu.",
      "Oui, dans tous les cas."
    ],
    correct: 1
  },

  {
    id: "D1Q059", theme: 1, type: "qcm", source: "D 13.04",
    question: "À l'établissement origine, le signal de sortie est visible et ouvert. Il s'agit d'un signal de groupe avec TIP. Quelle condition permet au conducteur de considérer cette ouverture comme son AuM ?",
    choices: [
      "Le TIP doit indiquer le numéro de la voie sur laquelle se trouve le train.",
      "L'ouverture du signal de groupe suffit, quel que soit le numéro présenté au TIP."
    ],
    correct: 0
  },

  {
    id: "D1Q060", theme: 1, type: "qcm", source: "D 13.04 / A 16.03",
    question: "À l’origine, le signal de sortie n’est pas visible ; aucun panneau de BAL à plaque F n’est visible entre le point de stationnement et ce signal et aucune mention du livret de lignes ne permet de s’avancer. Que doit faire le conducteur ?",
    choices: [
      "S'avancer en marche à vue jusqu'à voir le signal.",
      "Solliciter et recevoir l'AuM auprès du SGC."
    ],
    correct: 1
  },

  {
    id: "D1Q061", theme: 1, type: "qcm", source: "D 13.04",
    question: "Le livret de lignes autorise, lorsque le signal de sortie n'est pas visible, à s'avancer en marche à vue jusqu'à pouvoir l'observer. Le conducteur peut-il commencer ce mouvement avant l'heure de départ ?",
    choices: [
      "Non, les autres conditions du processus de départ, dont l'heure, doivent être réunies.",
      "Oui, puisqu'il ne s'agit pas encore du départ effectif du train."
    ],
    correct: 0
  },

  {
    id: "D1Q062", theme: 1, type: "qcm", source: "D 13.04 / A 18.01 / A 11.10",
    question: "À l’origine d’un train en gare de voie unique équipée en BAL, le signal de sortie est invisible mais un panneau à plaque F est visible entre le train et le signal. PPE, ST et heure de départ sont satisfaits. Jusqu’où peut-il s’avancer ?",
    choices: [
      "En marche à vue jusqu’au signal de sortie, même si cela impose de franchir le chevron sans connaître l’indication de sortie.",
      "En marche à vue jusqu’à pouvoir observer le signal, sans dépasser le chevron pointe en haut avant d’avoir l’assurance que le signal de sortie est ouvert."
    ],
    correct: 1
  },

  {
    id: "D1Q063", theme: 1, type: "qcm", source: "D 13.04 / E 22.03",
    question: "Après un arrêt prévu sur voie principale dans un établissement PL, sans disposition particulière aux livrets de lignes ni avis contraire du SGC, qu’est-ce qui constitue l’AuM ?",
    choices: [
      "La mention PL portée aux documents horaires.",
      "Uniquement l'ouverture du signal de sortie."
    ],
    correct: 0
  },

  {
    id: "D1Q064", theme: 1, type: "qcm", source: "D 13.04 / A 18.02 / A 18.03 / E 30.01",
    question: "Après un arrêt prévu sur voie de service, le signal de groupe est ouvert mais aucun TIP ou TLC ne permet d’identifier la voie concernée. Quelle assurance le conducteur doit-il obtenir ?",
    choices: [
      "L’identification du numéro du train suffit dès lors que le signal de groupe est ouvert.",
      "Un échange avec le SGC, directement ou par l’intermédiaire d’un opérateur au sol de Naviland Cargo, identifie le numéro du train et la voie occupée."
    ],
    correct: 1
  },

  {
    id: "D1Q065", theme: 1, type: "qcm", source: "D 13.04",
    question: "Un formulaire de franchissement d'un signal d'arrêt est délivré au conducteur pour le départ du train. Quelle valeur a-t-il vis-à-vis de l'AuM ?",
    choices: [
      "Sa délivrance constitue l'AuM.",
      "Il ne constitue jamais une AuM."
    ],
    correct: 0
  },

  {
    id: "D1Q066", theme: 1, type: "qcm", source: "D 13.04",
    question: "Un formulaire de franchissement est remis pour effectuer un mouvement précédant le départ proprement dit du train. Constitue-t-il déjà l'AuM du départ ?",
    choices: [
      "Oui, puisqu'il autorise un mouvement.",
      "Non."
    ],
    correct: 1
  },

  {
    id: "D1Q067", theme: 1, type: "qcm", source: "D 13.04 / C 31.08",
    question: "Hors établissement PL, sans indication particulière du KVB ni autre prescription, un arrêt prévu de plus de trois minutes se situe entre le signal d’annonce et le signal d’arrêt correspondant, visible à la reprise. Jusqu’où la marche à vue est-elle prescrite ?",
    choices: [
      "Jusqu’au signal commandant l’entrée du canton suivant.",
      "Jusqu’au signal commandant l’entrée du canton suivant, avec une dispense automatique après 3 km même si ce signal n’est pas atteint."
    ],
    correct: 0
  },

  {
    id: "D1Q068", theme: 1, type: "qcm", source: "D 13.04 / D 13.05",
    question: "Hors cas particuliers, un arrêt prévu de plus de trois minutes ne se situe pas entre un signal d’annonce et le signal d’arrêt correspondant. À la reprise, le conducteur a parcouru 3 km en marche à vue sans atteindre la fin du canton. Peut-il reprendre la marche normale si rien ne s’y oppose ?",
    choices: [
      "Non, la marche à vue est impérative jusqu'à la fin effective du canton.",
      "Oui."
    ],
    correct: 1
  },

  {
    id: "D1Q069", theme: 1, type: "qcm", source: "D 13.04 / A 12.01",
    question: "Hors établissement PL, un arrêt prévu de trois minutes au plus se situe entre le signal d’annonce franchi fermé et le signal d’arrêt correspondant, visible du point de départ. Quelle conduite est prescrite à la reprise ?",
    choices: [
      "Se mettre en mesure de respecter les indications du signal annoncé.",
      "Observer systématiquement la marche à vue jusqu'au canton suivant."
    ],
    correct: 0
  },

  {
    id: "D1Q070", theme: 1, type: "qcm", source: "D 13.04",
    question: "Hors établissement PL et cas particuliers, un arrêt prévu de trois minutes au plus se situe entre le signal d’annonce franchi ouvert et le signal d’arrêt correspondant. Les autres conditions de reprise sont réunies. Quelle reprise est prévue ?",
    choices: [
      "Marche à vue jusqu'au signal annoncé.",
      "Marche normale."
    ],
    correct: 1
  },

  {
    id: "D1Q071", theme: 1, type: "qcm", source: "D 13.04",
    question: "En BM, le train a son origine dans un établissement PL situé entre le signal d'annonce et le signal d'arrêt correspondant. Comment le conducteur doit-il se comporter ?",
    choices: [
      "Comme si le signal d'annonce avait été rencontré fermé, sauf indication contraire de l'agent de desserte.",
      "Comme si le signal d'annonce avait été rencontré ouvert, sauf indication contraire."
    ],
    correct: 0
  },

  {
    id: "D1Q072", theme: 1, type: "qcm", source: "D 13.04 / A 13.02",
    question: "En BA, un train se met en mouvement depuis une voie dont le signal de sortie présente un feu blanc et donne accès à une voie principale. Jusqu’où observe-t-il la marche à vue ?",
    choices: [
      "Jusqu'au dégagement des appareils de voie.",
      "Jusqu'au signal commandant l'entrée du canton suivant."
    ],
    correct: 1
  },

  {
    id: "D1Q073", theme: 1, type: "qcm", source: "D 13.04 / A 13.02",
    question: "En BA, un train se met en mouvement depuis une voie dont le signal de sortie présente un feu blanc et donne accès à une voie principale. En plus de la marche à vue, quelle règle concerne les appareils de voie de la zone correspondante ?",
    choices: [
      "Ne pas dépasser 30 km/h.",
      "La marche à vue suffit ; aucun taux particulier n'est prévu."
    ],
    correct: 0
  },

  {
    id: "D1Q074", theme: 1, type: "qcm", source: "D 13.04 / A 13.02",
    question: "En BM, un train part d’une voie de service sans signal de sortie vers une voie principale. Aucun sémaphore ni carré n’existe avant la sortie de la gare, qui comporte plusieurs postes successifs. Jusqu’où observe-t-il la marche à vue ?",
    choices: [
      "Dans toute la zone de l’ensemble des postes successifs, même après le plus proche.",
      "Jusqu’au plus prochain de ces postes, sans dépasser 30 km/h sur les appareils de voie de la zone correspondante."
    ],
    correct: 1
  },

  {
    id: "D1Q075", theme: 1, type: "qcm", source: "D 13.04 / A 14.02 / A 14.03 / A 14.04",
    question: "Dans une gare de voie unique, un train part d’une voie principale vers une autre. Ni signalisation ni livret de lignes ne renseignent sur la vitesse des appareils de voie. À 30 km/h au plus sur les aiguilles, quand peut-il reprendre sa vitesse normale si rien ne s’y oppose ?",
    choices: [
      "Lorsque le dernier véhicule a franchi l’aiguille de sortie de la gare.",
      "Lorsque le dernier véhicule a franchi la dernière aiguille utilisée pour changer de voie, même si l’aiguille de sortie n’est pas dégagée."
    ],
    correct: 0
  },

  {
    id: "D1Q076", theme: 1, type: "qcm", source: "D 13.04 / A 13.02",
    question: "Au départ d’une voie de service vers une voie principale, aucune indication n’autorise un taux supérieur à 30 km/h. Sous réserve des restrictions plus basses éventuelles, jusqu’à quand s’applique ce plafond ?",
    choices: [
      "Jusqu'au franchissement de la dernière aiguille par l'engin moteur.",
      "Jusqu'à ce que le train soit parvenu en entier sur la voie principale."
    ],
    correct: 1
  },


  // =====================================================
  // D 13.05 / D 13.06 — REPRISE APRÈS ARRÊT
  // =====================================================

  {
    id: "D1Q077", theme: 1, type: "qcm", source: "D 13.05 / C 31.08",
    question: "Après un arrêt accidentel sur une ligne à signalisation au sol, le visualisateur KVB présente TC. Le train a parcouru moins de 3 km depuis la reprise et n’a pas atteint la fin du canton. Cette indication suffit-elle à reprendre la marche normale ?",
    choices: [
      "Non, la présentation de TC ne dispense pas de la règle de reprise après un arrêt accidentel.",
      "Oui, TC autorise cette reprise avant la fin du canton en l’absence d’autre restriction."
    ],
    correct: 0
  },

  {
    id: "D1Q078", theme: 1, type: "qcm", source: "D 13.05",
    question: "À la suite d'un arrêt accidentel dans un établissement, des agents sédentaires sont intervenus sur le train. Quelle assurance supplémentaire doit être obtenue avant la reprise ?",
    choices: [
      "Une nouvelle AuM dans tous les cas.",
      "L'assurance que le service du train est terminé."
    ],
    correct: 1
  },

  {
    id: "D1Q079", theme: 1, type: "qcm", source: "D 13.06",
    question: "Après le départ, un signal d'arrêt à main impose l'arrêt d'urgence du train. Une fois la situation traitée, comment cet arrêt doit-il être considéré pour la reprise de marche ?",
    choices: [
      "Comme un arrêt accidentel.",
      "Comme un arrêt prescrit."
    ],
    correct: 0
  },


  // =====================================================
  // D 13.07 — POUSSE
  // =====================================================

  {
    id: "D1Q080", theme: 1, type: "qcm", source: "D 13.07",
    question: "Une machine de pousse non attelée perd le contact avec le train poussé. Quelle conduite est prescrite ?",
    choices: [
      "Rattraper le train en marche à vue afin de reprendre la pousse dès que possible.",
      "Ne pas chercher à le rattraper, se mettre aussitôt que possible en marche à vue et le suivre à une distance suffisante."
    ],
    correct: 1
  },

  {
    id: "D1Q081", theme: 1, type: "qcm", source: "D 13.07",
    question: "Le train poussé s'arrête avant d'atteindre le point limite du parcours de pousse. Le conducteur de la machine de pousse peut-il reprendre spontanément la pousse lorsque le train redémarre ?",
    choices: [
      "Non, il doit avoir reçu la demande du conducteur de tête.",
      "Oui, dès qu'il constate la remise en mouvement du train."
    ],
    correct: 0
  },

  {
    id: "D1Q082", theme: 1, type: "qcm", source: "D 13.07",
    question: "Une machine de pousse non attelée a perdu le contact avec le train. Jusqu'où peut-elle poursuivre après s'être mise en marche à vue ?",
    choices: [
      "Jusqu'à avoir repris contact avec le train, sans dépasser le canton suivant.",
      "Au plus tard jusqu'au point limite de pousse."
    ],
    correct: 1
  },

  {
    id: "D1Q083", theme: 1, type: "qcm", source: "D 13.07",
    question: "Le parcours de pousse comporte au moins un canton entier de BM. La machine de pousse s'arrête alors que le train a poursuivi sa marche. Comment doit-elle être considérée ?",
    choices: [
      "Elle doit être protégée comme un obstacle.",
      "Elle peut poursuivre en marche à vue jusqu'au point limite de pousse sans autre mesure."
    ],
    correct: 0
  },

  {
    id: "D1Q084", theme: 1, type: "qcm", source: "D 13.07 / F 43.01",
    question: "Une machine de pousse non attelée s’arrête alors que le train poussé a poursuivi sa marche. Le parcours de pousse comporte au moins un canton entier de BM et la ligne est à voie unique. Dans quel sens doit-elle être protégée comme un obstacle ?",
    choices: [
      "Uniquement du côté d'où peut provenir le train suivant.",
      "Dans les deux sens."
    ],
    correct: 1
  }

];
