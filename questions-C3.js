const QUESTIONS_PARTIE_C3 = [

  // =====================================================
  // C 30.01 à C 30.04 — DAAT
  // =====================================================

  {
    id: "C3Q001", theme: 3, type: "qcm", source: "C 30.01",
    question: "Un engin dont le DAAT est isolé franchit un point d'information activé. Quelle réaction du système subsiste ?",
    choices: [
      "La mise à l'atmosphère de la CG sans coupure de traction.",
      "L'indication « signal fermé » de la répétition des signaux."
    ],
    correct: 1
  },

  {
    id: "C3Q002", theme: 3, type: "qcm", source: "C 30.01",
    question: "Une prise en charge DAAT vient de se déclencher au franchissement d'un point d'information activé. Peut-elle être interrompue avant l'arrêt par une action du conducteur ?",
    choices: [
      "Non, cette phase est irréversible jusqu'à l'arrêt.",
      "Oui, par appui sur le bouton FC."
    ],
    correct: 0
  },

  {
    id: "C3Q003", theme: 3, type: "qcm", source: "C 30.02 / A 33.06",
    question: "En mouvement de manœuvre guidé, le conducteur reçoit du chef de la manœuvre l’ordre verbal d’annuler le DAAT et l’indication du point où s’arrêter. Quand doit-il appuyer sur FC ?",
    choices: [
      "Pendant la marche, immédiatement avant le point d'information.",
      "À l'arrêt, avant de reprendre la marche."
    ],
    correct: 1
  },

  {
    id: "C3Q004", theme: 3, type: "qcm", source: "C 30.02",
    question: "Lors d'une manœuvre nécessitant l'annulation du DAAT, où doit se situer le point à ne pas dépasser par le poste de conduite indiqué par le chef de la manœuvre ?",
    choices: [
      "À moins de 100 mètres du point d'information activé.",
      "À moins de 100 mètres du signal d'arrêt, qu'il soit ou non associé au point d'information."
    ],
    correct: 0
  },

  {
    id: "C3Q005", theme: 3, type: "qcm", source: "C 30.02 / C 32.02",
    question: "Après inhibition du DAAT sur instruction du chef de la manœuvre, quelle opération le conducteur doit-il encore effectuer au franchissement du point d’information activé ?",
    choices: [
      "Réactiver manuellement le DAAT par un nouvel appui sur FC.",
      "Réarmer la répétition des signaux."
    ],
    correct: 1
  },

  {
    id: "C3Q006", theme: 3, type: "qcm", source: "C 30.03 / C 31.05 / B 60.01",
    question: "Sur ligne équipée du DAAT, un poste de conduite est en service sur un engin moteur non placé en tête d’une DT ou d’une pousse. Quelle disposition concerne le DAAT ?",
    choices: [
      "Le DAAT de cet engin doit être isolé.",
      "Le DAAT reste en service mais le conducteur utilise FC à chaque signal fermé."
    ],
    correct: 0
  },

  {
    id: "C3Q007", theme: 3, type: "qcm", source: "C 30.03",
    question: "L'isolement manuel du DAAT d'un engin non en tête a nécessité le déplombage de Z-DAAT. Quand le DAAT doit-il être remis en service ?",
    choices: [
      "Lors de la prochaine préparation ou remise en service.",
      "Immédiatement dès la fin du mouvement."
    ],
    correct: 1
  },

  {
    id: "C3Q008", theme: 3, type: "qcm", source: "C 30.04",
    question: "L'installation au sol du DAAT est en dérangement. Sous quelle forme le conducteur doit-il recevoir l'ordre d'inhiber le DAAT ?",
    choices: [
      "Par écrit ou par dépêche.",
      "Verbalement, comme lors d'une manœuvre."
    ],
    correct: 0
  },

  {
    id: "C3Q009", theme: 3, type: "qcm", source: "C 30.04",
    question: "Pour franchir sur ordre un signal d'arrêt fermé protégé par le DAAT, l'appui sur FC est réalisé à l'arrêt à moins de 100 m. Existe-t-il également une contrainte temporelle ?",
    choices: [
      "Non, seule la distance conditionne l'inhibition.",
      "Oui, l'appui doit être effectué dans les 60 secondes précédant le franchissement."
    ],
    correct: 1
  },

  {
    id: "C3Q010", theme: 3, type: "qcm", source: "C 30.04 / C 31.01 / C 31.07",
    question: "Un engin équipé du DAAT et du KVB possède deux boutons FC. Le conducteur reçoit un ordre nécessitant l’inhibition du DAAT pour un point d’information activé. Quelle action sur les commandes est prévue ?",
    choices: [
      "Appuyer sur les deux boutons FC.",
      "N'utiliser que le bouton FC correspondant au DAAT."
    ],
    correct: 0
  },

  {
    id: "C3Q011", theme: 3, type: "qcm", source: "C 30.04",
    question: "Le DAAT est isolé. Le conducteur franchit un point d'information activé. Doit-il encore réarmer la répétition des signaux ?",
    choices: [
      "Non, puisque le DAAT est isolé.",
      "Oui."
    ],
    correct: 1
  },


  // =====================================================
  // C 31.01 à C 31.03 — KVB / PARAMÈTRES
  // =====================================================

  {
    id: "C3Q012", theme: 3, type: "qcm", source: "C 31.01",
    question: "Sur une section de ligne non équipée du KVB, quel contrôle reste assuré par le système embarqué ?",
    choices: [
      "La vitesse limite de la catégorie de train validée.",
      "La vitesse de la catégorie et les décélérations imposées par les signaux."
    ],
    correct: 0
  },

  {
    id: "C3Q013", theme: 3, type: "qcm", source: "C 31.01",
    question: "En KVB à transmission ponctuelle, un signal annoncé s'ouvre avant que le train ne l'atteigne. Quand cette nouvelle position est-elle prise en compte par le dispositif ?",
    choices: [
      "Dès son changement d'indication.",
      "Lors du franchissement du signal."
    ],
    correct: 1
  },

  {
    id: "C3Q014", theme: 3, type: "qcm", source: "C 31.01",
    question: "Quelle différence fondamentale caractérise le KVB à transmission continue par rapport à la transmission ponctuelle ?",
    choices: [
      "Le changement de position du signal annoncé peut être pris en compte avant son franchissement.",
      "Il supprime la nécessité de renseigner les caractéristiques de la circulation."
    ],
    correct: 0
  },

  {
    id: "C3Q015", theme: 3, type: "qcm", source: "C 31.02",
    question: "Quand l'essai du KVB avec contrôle du déclenchement automatique des opérations d'arrêt doit-il être effectué ?",
    choices: [
      "À chaque mise en service du pupitre.",
      "Lorsqu'un essai complet de la VA est prescrit."
    ],
    correct: 1
  },

  {
    id: "C3Q016", theme: 3, type: "qcm", source: "C 31.02",
    question: "Dans la séquence d'essais, l'essai KVB est-il réalisé avant ou après l'essai à l'arrêt de la VA ?",
    choices: [
      "Après l'essai à l'arrêt de la VA.",
      "Avant l'essai à l'arrêt de la VA."
    ],
    correct: 0
  },

  {
    id: "C3Q017", theme: 3, type: "qcm", source: "C 31.03 / B 30.02 / B 40.12 / F 23.02 / F 26.02",
    question: "Un incident en pleine voie entraîne une modification du freinage réalisé du train. Dans quelle partie de l’annexe aux référentiels rechercher le coefficient de décélération correspondant à la catégorie déterminée après l’incident ?",
    choices: [
      "Dans le tableau normal correspondant à l'indice initial du train.",
      "Dans le tableau « Situations exceptionnelles »."
    ],
    correct: 1
  },

  {
    id: "C3Q018", theme: 3, type: "qcm", source: "C 31.03",
    question: "Aucun incident n'est survenu, mais le conducteur ne trouve pas de données dans le tableau correspondant à la catégorie dont les règles de composition, freinage et remorque sont satisfaites. Peut-il utiliser « Situations exceptionnelles » ?",
    choices: [
      "Oui.",
      "Non, ce tableau est exclusivement réservé aux incidents en pleine voie."
    ],
    correct: 0
  },

  {
    id: "C3Q019", theme: 3, type: "qcm", source: "C 31.03",
    question: "En cours de circulation d’un train, une modification de ses caractéristiques essentielles nécessite une modification des paramètres KVB. Peut-on les modifier et les valider en marche ?",
    choices: [
      "Oui, si aucune modification de classe du train n'est nécessaire.",
      "Non, elles doivent être effectuées à l'arrêt."
    ],
    correct: 1
  },

  {
    id: "C3Q020", theme: 3, type: "qcm", source: "C 31.03",
    question: "Un mouvement de manœuvre guidé s'effectue sur voie principale, conducteur en tête, mais celui-ci ne connaît pas les caractéristiques de la rame remorquée. Quels paramètres utilise-t-il ?",
    choices: [
      "Ceux du thème « Situations exceptionnelles » de l'annexe.",
      "Les paramètres du dernier train assuré avec l'engin."
    ],
    correct: 0
  },

  {
    id: "C3Q021", theme: 3, type: "qcm", source: "C 31.03",
    question: "Après validation des paramètres KVB, une indication d'incohérence apparaît. Le conducteur vérifie les valeurs et constate qu'elles sont pourtant correctes. Quelle suite est prévue ?",
    choices: [
      "Modifier le coefficient de décélération jusqu'à disparition de l'incohérence.",
      "Appliquer le guide de dépannage."
    ],
    correct: 1
  },

  {
    id: "C3Q022", theme: 3, type: "qcm", source: "C 31.03",
    question: "Après détermination et validation du coefficient de décélération KVB, où celui-ci doit-il être reporté ?",
    choices: [
      "Sur le bulletin de service.",
      "Sur le bulletin de freinage."
    ],
    correct: 0
  },


  // =====================================================
  // C 31.04 / C 31.05 — MODE MANŒUVRE / PLUSIEURS EM
  // =====================================================

  {
    id: "C3Q023", theme: 3, type: "qcm", source: "C 31.04",
    question: "Un mouvement de manœuvre guidé s'effectue sur voie principale et le conducteur est en tête du mouvement. Doit-il utiliser le mode manœuvre KVB ?",
    choices: [
      "Oui, puisque la circulation est un mouvement de manœuvre guidé.",
      "Non, le KVB doit rester actif et le mode manœuvre ne doit pas être utilisé."
    ],
    correct: 1
  },

  {
    id: "C3Q024", theme: 3, type: "qcm", source: "C 31.04",
    question: "Un mouvement de manœuvre guidé se dirige vers une voie principale, conducteur en tête. Quelle règle s'applique au KVB ?",
    choices: [
      "KVB actif, sans utilisation du mode manœuvre.",
      "Mode manœuvre obligatoire jusqu'à l'engagement effectif de la voie principale."
    ],
    correct: 0
  },

  {
    id: "C3Q025", theme: 3, type: "qcm", source: "C 31.04",
    question: "L'activation du mode manœuvre KVB entraîne-t-elle seulement une inhibition du contrôle des signaux d'arrêt ?",
    choices: [
      "Oui, les autres traitements KVB restent actifs.",
      "Non, tout traitement de point d'information KVB est inhibé sur le parcours prévu, avec contrôle de vitesse à 30 km/h."
    ],
    correct: 1
  },

  {
    id: "C3Q026", theme: 3, type: "qcm", source: "C 31.04",
    question: "Que deviennent les paramètres KVB précédemment validés lorsque le mode manœuvre est activé ?",
    choices: [
      "Ils sont effacés.",
      "Ils sont mémorisés et automatiquement rétablis à la fin du mode manœuvre."
    ],
    correct: 0
  },

  {
    id: "C3Q027", theme: 3, type: "qcm", source: "C 31.04",
    question: "Un mouvement effectué en mode manœuvre va dépasser la distance couverte par l'inhibition. Le voyant BP-MV est encore allumé. Faut-il obligatoirement s'arrêter pour renouveler le mode ?",
    choices: [
      "Oui, tout renouvellement exige un arrêt.",
      "Non, un nouvel appui sur BP-MV peut valider une nouvelle distance."
    ],
    correct: 1
  },

  {
    id: "C3Q028", theme: 3, type: "qcm", source: "C 31.04",
    question: "Au cours d'un mouvement en mode manœuvre, le voyant BP-MV s'éteint alors que le mouvement doit se poursuivre. Quelle conduite est prévue ?",
    choices: [
      "S'arrêter avant de réactiver BP-MV.",
      "Réactiver BP-MV immédiatement en marche."
    ],
    correct: 0
  },

  {
    id: "C3Q029", theme: 3, type: "qcm", source: "C 31.04",
    question: "Après un mouvement en mode manœuvre, BP-VAL clignote, mais BP-MV est éteint. Peut-on partir en ligne pour assurer un train sans validation des paramètres ?",
    choices: [
      "Oui, l’extinction de BP-MV suffit lorsque les caractéristiques du train sont inchangées.",
      "Non, l’extinction de BP-MV ne dispense pas de la validation des paramètres avant ce départ."
    ],
    correct: 1
  },

  {
    id: "C3Q030", theme: 3, type: "qcm", source: "C 31.04",
    question: "Lors d'un mouvement de manœuvre non guidé, dans quel cas le référentiel autorise-t-il l'utilisation du bouton MV ?",
    choices: [
      "Pour un rebroussement de faible amplitude sans changement de cabine.",
      "Pour tout mouvement de manœuvre non guidé effectué sur voie de service."
    ],
    correct: 0
  },

  {
    id: "C3Q031", theme: 3, type: "qcm", source: "C 31.05 / C 30.03",
    question: "Sur une ligne équipée du KVB, un poste est utilisé sur un engin moteur non en tête dont l’isolement automatique du KVB est en état de marche. Une action manuelle d’isolement du KVB est-elle nécessaire ?",
    choices: [
      "Oui, placer également Z-KVB sur ISOLE malgré le fonctionnement de l’isolement automatique.",
      "Non, l’isolement automatique en état de marche assure cette fonction."
    ],
    correct: 1
  },

  {
    id: "C3Q032", theme: 3, type: "qcm", source: "C 31.05",
    question: "L'isolement automatique du KVB d'un engin non en tête est inactif. Quelle conduite s'applique avant la mise en mouvement ?",
    choices: [
      "Isoler manuellement le KVB, sauf disposition contraire des documents techniques.",
      "Maintenir le KVB en service et utiliser FC au passage des signaux."
    ],
    correct: 0
  },

  {
    id: "C3Q033", theme: 3, type: "qcm", source: "C 31.05",
    question: "Après un mouvement ayant nécessité l'isolement manuel du KVB sur l'engin non en tête, quand celui-ci doit-il être remis sur NORMAL ?",
    choices: [
      "Lors de la prochaine prise de service de cet engin.",
      "Dès la fin du mouvement."
    ],
    correct: 1
  },


  // =====================================================
  // C 31.06 — CONTRÔLE DE VITESSE
  // =====================================================

  {
    id: "C3Q034", theme: 3, type: "qcm", source: "C 31.06 / D 21.04",
    question: "La tête d’un train a dégagé une zone de limitation permanente de vitesse, mais pas la totalité de sa rame. Peut-on déjà reprendre la vitesse normale ?",
    choices: [
      "Non, le dernier véhicule doit avoir dégagé la zone, compte tenu des règles de longueur, et rien d’autre ne doit s’y opposer.",
      "Oui, dès le dégagement par la locomotive, le KVB tient seul compte de la rame restante."
    ],
    correct: 0
  },

  {
    id: "C3Q035", theme: 3, type: "qcm", source: "C 31.03 / C 31.06",
    question: "Dans le cas général, pourquoi le moment de reprise de vitesse après une limitation permanente peut-il être plus tardif que le dégagement de la zone estimé à partir de la longueur réelle ?",
    choices: [
      "Le KVB utilise toujours la longueur réelle exacte du train, indépendamment de la longueur validée.",
      "Le KVB tient compte de la longueur validée, arrondie par excès, sauf certaines catégories de trains."
    ],
    correct: 1
  },

  {
    id: "C3Q036", theme: 3, type: "qcm", source: "C 31.01 / C 31.06 / A 14.08",
    question: "Sur un KVB classique antérieur à V6.00, le dernier véhicule dégage le tableau blanc d’une LTV. Quelle extinction faut-il vérifier avant une éventuelle reprise de la vitesse normale ?",
    choices: [
      "L'extinction du « L » au visualisateur principal.",
      "L'extinction du « L » au visualisateur auxiliaire."
    ],
    correct: 0
  },

  {
    id: "C3Q037", theme: 3, type: "qcm", source: "C 31.01 / C 31.06 / A 14.09",
    question: "Sur un KVB classique antérieur à V6.00, la tête du train franchit un tableau blanc à flèche verticale noire. Quelle extinction faut-il vérifier ?",
    choices: [
      "Le « L » du visualisateur principal.",
      "Le « L » du visualisateur auxiliaire."
    ],
    correct: 1
  },

  {
    id: "C3Q038", theme: 3, type: "qcm", source: "C 31.06",
    question: "Une prise en charge KVB se produit sans qu'elle soit consécutive à une survitesse ni à une décélération insuffisante. Quelle vérification doit être réalisée après l'arrêt ?",
    choices: [
      "Contrôler les paramètres affichés.",
      "Considérer immédiatement le KVB en dérangement sans contrôle des paramètres."
    ],
    correct: 0
  },

  {
    id: "C3Q039", theme: 3, type: "qcm", source: "C 31.06",
    question: "Après une prise en charge KVB non liée à une survitesse ou une décélération insuffisante, les paramètres affichés sont corrects. Quelle suite est prévue ?",
    choices: [
      "Les valider de nouveau puis reprendre la marche.",
      "Appliquer le guide de dépannage."
    ],
    correct: 1
  },


  // =====================================================
  // C 31.07 / C 31.08 — POINTS DANGEREUX / REPRISE
  // =====================================================

  {
    id: "C3Q040", theme: 3, type: "qcm", source: "C 31.07 / C 31.12 / A 12.01",
    question: "Le conducteur a franchi un avertissement fermé. Le signal annoncé est reconnu ouvert, mais l’information TC n’est pas présentée. Peut-il reprendre immédiatement la marche normale avant son franchissement ?",
    choices: [
      "Non, il poursuit les prescriptions jusqu'au franchissement ouvert du signal annoncé.",
      "Oui, dès qu'il reconnaît avec certitude l'ouverture du signal."
    ],
    correct: 0
  },

  {
    id: "C3Q041", theme: 3, type: "qcm", source: "C 31.07 / C 31.12",
    question: "Après franchissement d’un avertissement fermé, le signal annoncé est reconnu ouvert. L’information TC n’est pas présentée et l’IHM KVB présente « 000 ». Quelle vitesse maximale respecter à l’approche et au franchissement du signal ?",
    choices: [
      "30 km/h puisque le signal est ouvert.",
      "10 km/h."
    ],
    correct: 1
  },

  {
    id: "C3Q042", theme: 3, type: "qcm", source: "C 31.07",
    question: "L'indication « 000 » peut-elle apparaître en remplacement de « 00 » à l'approche d'un signal d'arrêt annoncé fermé ?",
    choices: [
      "Oui.",
      "Non, l'indication est déterminée définitivement au franchissement de l'avertissement."
    ],
    correct: 0
  },

  {
    id: "C3Q043", theme: 3, type: "qcm", source: "C 31.07 / A 11.03 / A 11.08",
    question: "Le conducteur a reçu l’autorisation de franchir fermé un guidon d’arrêt. Doit-il normalement appuyer sur FC ?",
    choices: [
      "Oui, comme pour un carré ou un sémaphore de BM.",
      "Non, sauf dispositions particulières."
    ],
    correct: 1
  },

  {
    id: "C3Q044", theme: 3, type: "qcm", source: "C 31.07 / A 11.08",
    question: "Le conducteur est autorisé à franchir fermé un carré. Pour inhiber le contrôle de franchissement du KVB, à quelles deux conditions doit répondre l’appui sur FC ?",
    choices: [
      "Être arrêté à moins de 100 m et effectuer l'appui dans les 60 secondes précédant le franchissement.",
      "Être à moins de 100 m ; l'appui peut avoir été effectué auparavant."
    ],
    correct: 0
  },

  {
    id: "C3Q045", theme: 3, type: "qcm", source: "C 31.07 / C 31.12 / A 14.02 / A 14.03",
    question: "Après avoir franchi fermé un ralentissement 30 ou 60, le conducteur reconnaît le signal de rappel correspondant ouvert, mais l’information TC n’est pas présentée. Quand peut-il reprendre sa vitesse normale si rien ne s’y oppose ?",
    choices: [
      "Dès que l'ouverture du rappel est reconnue.",
      "Après le franchissement du signal de rappel ouvert."
    ],
    correct: 1
  },

  {
    id: "C3Q046", theme: 3, type: "qcm", source: "C 31.08",
    question: "Après un arrêt accidentel, l'indication « TC » est présentée. Cette indication permet-elle de s'affranchir de la règle de l'arrêt accidentel ?",
    choices: [
      "Non.",
      "Oui, si le signal immédiatement en aval est ouvert."
    ],
    correct: 0
  },

  {
    id: "C3Q047", theme: 3, type: "qcm", source: "C 31.08 / D 13.05",
    question: "Après un arrêt supérieur à trois minutes, un KVB classique antérieur à V6.00 affiche « 00 » au visualisateur principal et « 00 » au visualisateur auxiliaire. Quelle règle de reprise faut-il observer ?",
    choices: [
      "Reprendre directement selon l'indication du signal.",
      "Reprendre en observant la règle de l'arrêt accidentel."
    ],
    correct: 1
  },

  {
    id: "C3Q048", theme: 3, type: "qcm", source: "C 31.08 / D 13.05",
    question: "Après un arrêt supérieur à trois minutes, un KVB classique antérieur à V6.00 affiche « 00 » au visualisateur principal et « 000 » au visualisateur auxiliaire. En appliquant la règle de l’arrêt accidentel, quelle vitesse maximale respecter au franchissement du signal ?",
    choices: [
      "Ne pas dépasser 10 km/h.",
      "Ne pas dépasser 30 km/h."
    ],
    correct: 0
  },


  // =====================================================
  // C 31.11 / C 31.12 — KVBP
  // =====================================================

  {
    id: "C3Q049", theme: 3, type: "qcm", source: "C 31.11",
    question: "Sur une section désignée KVBP au livret de lignes, suffit-il que la ligne soit équipée pour appliquer les possibilités de reprise anticipée ?",
    choices: [
      "Oui, la désignation au livret de lignes suffit.",
      "Non, l'information de contrôle continu doit également être présentée."
    ],
    correct: 1
  },

  {
    id: "C3Q050", theme: 3, type: "qcm", source: "C 31.11 / C 31.12 / A 12.01",
    question: "Sur une section désignée KVBP au livret de lignes, le conducteur franchit un avertissement fermé. Le signal annoncé immédiatement en aval est reconnu ouvert et l’information TC est présentée. Quelle possibilité existe ?",
    choices: [
      "Reprendre, si rien ne s'y oppose, la marche normale avant le franchissement du signal annoncé.",
      "Attendre malgré tout le franchissement du signal annoncé ouvert."
    ],
    correct: 0
  },

  {
    id: "C3Q051", theme: 3, type: "qcm", source: "C 31.12 / C 31.07 / A 12.01",
    question: "Sur une section désignée KVBP au livret de lignes, le conducteur a franchi un avertissement fermé et reconnaît le signal annoncé ouvert, mais l’information TC n’est pas présentée. Quelle règle s’applique ?",
    choices: [
      "La désignation KVBP suffit pour reprendre la marche normale.",
      "Les prescriptions de l'avertissement restent applicables jusqu'au franchissement du signal annoncé ouvert."
    ],
    correct: 1
  },

  {
    id: "C3Q052", theme: 3, type: "qcm", source: "C 31.12 / A 14.04 / D 21.04",
    question: "Sur une section désignée KVBP au livret de lignes, après franchissement d’un TIV à distance mobile fermé, le signal de rappel correspondant est reconnu ouvert et TC est présenté. La vitesse normale peut-elle être reprise avant le rappel ?",
    choices: [
      "Oui, si rien ne s'y oppose.",
      "Non, le KVBP ne modifie que les règles relatives aux signaux d'arrêt."
    ],
    correct: 0
  },

  {
    id: "C3Q053", theme: 3, type: "qcm", source: "C 31.12 / C 31.07 / A 12.02",
    question: "Sur une section désignée KVBP au livret de lignes, après franchissement d’un feu jaune clignotant, l’avertissement correspondant est reconnu ouvert et TC est présenté. Que peut faire le conducteur ?",
    choices: [
      "Maintenir les prescriptions jusqu'au franchissement de l'avertissement.",
      "Reprendre, si rien ne s'y oppose, la marche normale."
    ],
    correct: 1
  },


  // =====================================================
  // C 32.01 à C 32.03 — RÉPÉTITION / MÉMORISATION
  // =====================================================

  {
    id: "C3Q054", theme: 3, type: "qcm", source: "C 32.01",
    question: "La répétition des signaux pris à revers est normalement annulée. Quelle situation constitue notamment une exception ?",
    choices: [
      "Les signaux rencontrés à revers à contresens sur une VUT ou à contre-voie.",
      "Tous les signaux rencontrés à revers sur voie principale."
    ],
    correct: 0
  },

  {
    id: "C3Q055", theme: 3, type: "qcm", source: "C 32.01",
    question: "Sur une section avec signalisation de préannonce, comment le feu vert clignotant est-il répété ?",
    choices: [
      "Comme un signal fermé.",
      "Comme un signal ouvert."
    ],
    correct: 1
  },

  {
    id: "C3Q056", theme: 3, type: "qcm", source: "C 32.01",
    question: "Un signal à distance se situe aux abords immédiats d'un point de départ, notamment sur une voie d'arrêt général ou une voie de service. Est-il nécessairement muni d'un crocodile ?",
    choices: [
      "Non, il peut ne pas en comporter.",
      "Oui, tout signal à distance est obligatoirement répété."
    ],
    correct: 0
  },

  {
    id: "C3Q057", theme: 3, type: "qcm", source: "C 32.01",
    question: "Dans une circulation comportant plusieurs engins moteurs, l'indication « signal fermé » apparaît dans le poste d'un conducteur autre que celui de tête. Doit-il réarmer la répétition ?",
    choices: [
      "Non, seul le conducteur de tête réarme.",
      "Oui."
    ],
    correct: 1
  },

  {
    id: "C3Q058", theme: 3, type: "qcm", source: "C 32.02 / F 32.01",
    question: "Un conducteur franchit un signal fermé répété qu’il avait reconnu. La répétition fournit une indication incohérente. Indépendamment des mesures à prendre pour cette anomalie, doit-il réarmer la répétition ?",
    choices: [
      "Oui, quel que soit le renseignement fourni par la répétition.",
      "Non, seul le déclenchement de l’indication signal fermé rend le réarmement obligatoire."
    ],
    correct: 0
  },

  {
    id: "C3Q059", theme: 3, type: "qcm", source: "C 32.02",
    question: "Le conducteur appuie sur BP(AC)SF juste avant de franchir le signal fermé répété. Cet appui anticipe-t-il valablement le réarmement ?",
    choices: [
      "Oui, si l'appui précède le franchissement de moins d'une seconde.",
      "Non, un appui prématuré ne réarme pas le dispositif."
    ],
    correct: 1
  },

  {
    id: "C3Q060", theme: 3, type: "qcm", source: "C 32.02",
    question: "Après franchissement d'un signal fermé répété, dans quel délai le réarmement doit-il être effectué ?",
    choices: [
      "Dans les 5 secondes suivant le franchissement.",
      "Avant le franchissement du prochain signal."
    ],
    correct: 0
  },

  {
    id: "C3Q061", theme: 3, type: "qcm", source: "C 32.02 / A 14.02 / A 14.03",
    question: "En signalisation lumineuse, un panneau muni d’un crocodile ne présente que le rappel de ralentissement 30 ou 60. Comment est-il répété ?",
    choices: [
      "Comme un signal fermé.",
      "Comme un signal ouvert."
    ],
    correct: 1
  },

  {
    id: "C3Q062", theme: 3, type: "qcm", source: "C 32.02 / F 32.01",
    question: "En répétition acoustique, quelle différence est admise pour la détection d’une absence du son bref signal ouvert ?",
    choices: [
      "Elle peut échapper au conducteur compte tenu de la fréquence des signaux rencontrés ouverts, sans le dispenser de sa surveillance.",
      "Le conducteur est dispensé de vérifier la répétition des signaux rencontrés ouverts."
    ],
    correct: 0
  },

  {
    id: "C3Q063", theme: 3, type: "qcm", source: "C 32.03",
    question: "Après réarmement d'un signal fermé répété avec répétition optique, LS-SF reste allumée fixe. Quelle information mémorise-t-elle ?",
    choices: [
      "Un défaut persistant de répétition.",
      "Le fait que le dernier signal répété franchi était fermé."
    ],
    correct: 1
  },

  {
    id: "C3Q064", theme: 3, type: "qcm", source: "C 32.03",
    question: "À la mise en service du poste, que doit faire le conducteur concernant la lampe de mémorisation avant le premier déplacement ?",
    choices: [
      "L'annuler et vérifier son extinction.",
      "La conserver allumée jusqu'au franchissement du premier signal ouvert."
    ],
    correct: 0
  },

  {
    id: "C3Q065", theme: 3, type: "qcm", source: "C 32.03",
    question: "Après un signal fermé, un signal ouvert répété provoque l'extinction de la mémorisation. Cette extinction libère-t-elle nécessairement le conducteur de toutes les prescriptions imposées antérieurement ?",
    choices: [
      "Oui, puisque la dernière information mémorisée est désormais un signal ouvert.",
      "Non, certaines prescriptions peuvent rester applicables au-delà du dernier signal répété ouvert."
    ],
    correct: 1
  },


  // =====================================================
  // C 33.01 à C 33.03 — VEILLE AUTOMATIQUE
  // =====================================================

  {
    id: "C3Q066", theme: 3, type: "qcm", source: "C 33.01",
    question: "La VA est-elle active dès que le poste de conduite est mis en service, même engin à l'arrêt ?",
    choices: [
      "Non, elle est inactive à l'arrêt et devient active au-dessus d'un seuil de vitesse.",
      "Oui, dès le déverrouillage du poste."
    ],
    correct: 0
  },

  {
    id: "C3Q067", theme: 3, type: "qcm", source: "C 33.01",
    question: "Le conducteur maintient continuellement un appui VA mais ne manifeste aucune activité de conduite pendant une durée excessive. La VA peut-elle malgré tout provoquer l'arrêt ?",
    choices: [
      "Non, le maintien d'un appui suffit à neutraliser toute action de la VA.",
      "Oui."
    ],
    correct: 1
  },

  {
    id: "C3Q068", theme: 3, type: "qcm", source: "C 33.02",
    question: "Lors de l’essai à l’arrêt de la VA sur une locomotive, hors particularité des documents techniques, pourquoi la radio doit-elle être hors service ?",
    choices: [
      "Pour éviter l'émission de l'alarme VA.",
      "Parce que l'essai VA utilise les mêmes circuits électriques que le GSM-R."
    ],
    correct: 0
  },

  {
    id: "C3Q069", theme: 3, type: "qcm", source: "C 33.02",
    question: "Sur une locomotive en préparation courante, le temps disponible ne permet pas de réaliser l’essai du son CA. La possibilité de reporter cet essai en cours de route s’applique-t-elle ?",
    choices: [
      "Oui, à la première occasion favorable.",
      "Non, cette possibilité de report ne s'applique pas à la préparation courante."
    ],
    correct: 1
  },

  {
    id: "C3Q070", theme: 3, type: "qcm", source: "C 33.02",
    question: "Sur une locomotive, un essai complet de VA autre qu’en préparation courante est prescrit, mais le temps de stationnement ne permet pas de réaliser l’essai du son CA. Quelle possibilité existe ?",
    choices: [
      "Effectuer l'essai du son CA en cours de route à la première occasion favorable.",
      "Supprimer l'essai CA jusqu'à la prochaine préparation courante."
    ],
    correct: 0
  },

  {
    id: "C3Q071", theme: 3, type: "qcm", source: "C 33.02",
    question: "Après un relais de conducteurs sur une locomotive, hors particularité des documents techniques, quel essai VA est prévu ?",
    choices: [
      "Un essai complet à l'arrêt puis en marche.",
      "L'essai en marche."
    ],
    correct: 1
  },

  {
    id: "C3Q072", theme: 3, type: "qcm", source: "C 33.02",
    question: "Lors de l'essai en marche de la VA, à quel moment doit-il être réalisé autant que possible ?",
    choices: [
      "Au cours du premier déplacement avant la sortie de l'établissement.",
      "Après la sortie de l'établissement, lorsque la vitesse de ligne peut être atteinte."
    ],
    correct: 0
  },

  {
    id: "C3Q073", theme: 3, type: "qcm", source: "C 33.03",
    question: "Le son CA retentit en cours de route. Quelle action est prévue ?",
    choices: [
      "Maintenir l'appui et agir sur le frein.",
      "Relâcher l'appui VA puis le reprendre après l'arrêt du son CA."
    ],
    correct: 1
  },

  {
    id: "C3Q074", theme: 3, type: "qcm", source: "C 33.03",
    question: "Sur certains engins, quelle action peut se substituer à une action sur un appui VA pour réarmer le son CA ?",
    choices: [
      "Une action sur le manipulateur de traction ou sur le dispositif d'avertissement sonore.",
      "Une action sur l'acquittement de la répétition des signaux."
    ],
    correct: 0
  },

  {
    id: "C3Q075", theme: 3, type: "qcm", source: "C 33.01 / C 33.03 / F 50.08",
    question: "À la suite d’un déclenchement des opérations d’arrêt automatique par la VA, quelles conditions radio sont nécessaires à l’émission de l’alarme VA ?",
    choices: [
      "Il suffit que l’engin moteur soit équipé de la radio sol-trains, même si la ligne ne l’est pas.",
      "L’engin moteur doit être muni de la radio sol-trains et circuler sur une ligne équipée."
    ],
    correct: 1
  },

  // C3Q076 — question suspendue (temporisations de l’alarme VA à clarifier). Identifiant réservé.

  {
    id: "C3Q077", theme: 3, type: "qcm", source: "C 33.03 / F 50.08",
    question: "Après déclenchement des opérations d’arrêt automatique par la VA, quelle action est prévue dès l’arrêt, sur un engin équipé de l’annulation de l’alarme VA ?",
    choices: [
      "Remettre d’abord l’engin moteur en état de marche, puis appuyer sur l’interrupteur d’annulation de l’alarme VA.",
      "Appuyer pendant une seconde sur l’interrupteur à rappel d’annulation de l’alarme VA, puis remettre l’engin moteur en état de marche."
    ],
    correct: 1
  },


  // =====================================================
  // C 34.01 — VITESSE IMPOSÉE
  // =====================================================

  {
    id: "C3Q078", theme: 3, type: "qcm", source: "C 34.01",
    question: "Le dispositif de Vitesse Imposée est utilisé « en butée » à la vitesse limite. Le conducteur peut-il le considérer comme un dispositif de contrôle de vitesse ?",
    choices: [
      "Non, il reste uniquement une aide à la conduite.",
      "Oui, dès lors que la vitesse limite exacte a été affichée."
    ],
    correct: 0
  },

  {
    id: "C3Q079", theme: 3, type: "qcm", source: "C 34.01",
    question: "Pourquoi l'efficacité de la VI doit-elle être particulièrement surveillée après isolement d'un ou plusieurs moteurs de traction ?",
    choices: [
      "Parce que la vitesse affichée par la VI devient alors imprécise.",
      "Parce que ses performances dépendent des capacités de freinage électrique et peuvent être diminuées."
    ],
    correct: 1
  },

  {
    id: "C3Q080", theme: 3, type: "qcm", source: "C 34.01",
    question: "Le conducteur souhaite utiliser la VI pour freiner son train dans une zone d'aiguilles limitée à 30 km/h. Cette utilisation est-elle admise ?",
    choices: [
      "Non, l'usage de la VI pour freiner y est interdit lorsque la vitesse limite est inférieure ou égale à 30 km/h.",
      "Oui, précisément parce que la VI peut être utilisée comme limiteur « en butée »."
    ],
    correct: 0
  }

];
