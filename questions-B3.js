const QUESTIONS_PARTIE_B3 = [

  // =====================================================
  // B 30.01 — ME 100 : DISPOSITIONS GÉNÉRALES
  // =====================================================

  {
    id: "B3Q001",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "Un ME 100 est composé de véhicules qui ne sont pas tous à bogies et n'est pas freiné suivant le principe de la « Locomotive Longue ». Quelle masse remorquée maximale s'applique en cas général ?",
    choices: ["1 200 t.", "1 500 t."],
    correct: 0
  },

  {
    id: "B3Q002",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "Un ME 100 est composé uniquement de véhicules à bogies, sans application du principe de la « Locomotive Longue ». Quelle masse remorquée maximale peut être admise ?",
    choices: ["1 200 t.", "1 500 t."],
    correct: 1
  },

  {
    id: "B3Q003",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "Un ME 100 est freiné suivant le principe de la « Locomotive Longue », sans être composé exclusivement de wagons HP. Quelle masse remorquée maximale peut être admise ?",
    choices: ["1 600 t.", "1 800 t."],
    correct: 0
  },

  {
    id: "B3Q004",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "Un ME 100 freiné suivant le principe de la « Locomotive Longue » est composé exclusivement de wagons du transport combiné « Haute Performance ». Quelle masse remorquée maximale peut être admise ?",
    choices: ["1 600 t.", "1 800 t."],
    correct: 1
  },

  {
    id: "B3Q005",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "Un ME 100 de 820 m est composé exclusivement de wagons du transport combiné « Haute Performance » et répond aux conditions permettant cette longueur. Combien de véhicules remorqués peut-il comporter au maximum ?",
    choices: ["48 véhicules.", "50 véhicules."],
    correct: 0
  },

  {
    id: "B3Q006",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "Un ME 100 freiné suivant le principe de la « Locomotive Longue » mais ne comportant pas exclusivement des wagons HP peut-il normalement atteindre 850 m ?",
    choices: [
      "Oui, dès lors que sa masse remorquée ne dépasse pas 1 600 t.",
      "Non, l'extension à 850 m concerne les trains composés exclusivement de wagons HP dans les conditions prévues."
    ],
    correct: 1
  },

  {
    id: "B3Q007",
    theme: 3,
    type: "qcm",
    source: "B 30.01 / B 10.04 / B 60.01",
    question: "Un ME 100 est freiné suivant le principe de la locomotive longue. Ses cinq premiers véhicules remorqués, machines en véhicule comprises, sont freinés et peuvent être placés indifféremment au régime marchandises ou voyageurs. Quel régime doit être utilisé pour ces cinq véhicules ?",
    choices: [
      "Frein continu voyageurs.",
      "Frein continu marchandises."
    ],
    correct: 1
  },

  {
    id: "B3Q008",
    theme: 3,
    type: "qcm",
    source: "B 30.01 / B 10.05",
    question: "Un ME 100 non freiné locomotive longue remorque exactement 800 t avec une seule machine de remorque dont le frein est normalement en service. Quelle masse freinée est à prendre en compte, selon disponibilité de l’inscription ?",
    choices: [
      "V+E, à défaut V.",
      "M."
    ],
    correct: 0
  },

  {
    id: "B3Q009",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "Un ME 100 ordinaire a une masse remorquée de 801 t. Quelle masse freinée de la machine de remorque doit être prise en compte ?",
    choices: [
      "V+E, à défaut V.",
      "M."
    ],
    correct: 1
  },

  {
    id: "B3Q010",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "Un ME 100 freiné suivant le principe de la « Locomotive Longue » ne remorque que 700 t. Quel régime doit être placé sur la machine de remorque ?",
    choices: ["M.", "V."],
    correct: 0
  },

  {
    id: "B3Q012",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "En dehors des cas de secours ou de détournement, un ME 100 pouvant atteindre 850 m et/ou 1 800 t peut-il comporter une machine remorquée ?",
    choices: [
      "Non.",
      "Oui, dans la limite de trois machines en tête."
    ],
    correct: 0
  },

  {
    id: "B3Q013",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "En situation normale, combien de machines de remorque ou en véhicule peuvent se trouver au maximum en tête d'un ME 100 ?",
    choices: ["2.", "3."],
    correct: 1
  },

  {
    id: "B3Q014",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "Trois machines sont présentes en tête d'un ME 100 et toutes les autres règles sont satisfaites. Leur seul nombre entraîne-t-il normalement une limitation de vitesse ?",
    choices: [
      "Non.",
      "Oui, le train doit être limité à la vitesse des MA 100."
    ],
    correct: 0
  },

  {
    id: "B3Q015",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "La remorque d'un ME 100 doit normalement être assurée par une machine apte à quelle vitesse ?",
    choices: ["100 km/h.", "120 km/h."],
    correct: 0
  },

  {
    id: "B3Q016",
    theme: 3,
    type: "qcm",
    source: "B 30.01",
    question: "Aucune vitesse limite correspondant à l'indice ME 100 n'est indiquée au livret de lignes pour la section parcourue. Quelle référence doit être utilisée ?",
    choices: [
      "L'indice de composition inférieur le plus proche.",
      "La vitesse maximale de la machine de remorque."
    ],
    correct: 0
  },


  // =====================================================
  // B 30.02 — ME 100 : CAS EXCEPTIONNELS ET INCIDENTS
  // =====================================================

  {
    id: "B3Q017",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Au départ d'une gare, les règles de composition d'un ME 100 ne sont pas satisfaites. Qui limite la vitesse à celle correspondant à l'indice pour lequel les règles sont réalisées ?",
    choices: [
      "L'agent-formation.",
      "Le conducteur."
    ],
    correct: 0
  },

  {
    id: "B3Q018",
    theme: 3,
    type: "qcm",
    source: "B 30.02 / D 21.04",
    question: "Au départ d’une gare, la masse remorquée maximale du ME 100 n’est pas respectée. Quelle limitation et quelles règles de freinage sont prévues ?",
    choices: [
      "Vitesse des MA 100 et freinage selon les règles des MA 100.",
      "Vitesse des ME 100 maintenue avec application des règles de freinage des MA 100."
    ],
    correct: 0
  },

  {
    id: "B3Q019",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Un train prévu ME 100 est limité à la vitesse des MA 100 en raison d'une composition non conforme. Quel indice doit être maintenu sur le bulletin de freinage ?",
    choices: [
      "ME 100, correspondant à l'indice prévu aux documents horaires.",
      "MA 100, correspondant à la nouvelle vitesse limite."
    ],
    correct: 0
  },

  {
    id: "B3Q020",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "En cas de nécessité telle que secours ou détournement, combien de machines peuvent être acheminées en véhicule en queue d'un ME 100 sur instruction du COGC ou du pôle train ?",
    choices: [
      "Une ou deux.",
      "Une seule."
    ],
    correct: 0
  },

  {
    id: "B3Q021",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Au départ d'une gare, la masse freinée totale nécessaire d'un ME 100 n'est pas réalisée. Qui détermine la limitation en fonction des conditions de freinage réalisées et annote le bulletin de freinage ?",
    choices: [
      "L'agent-formation.",
      "Le conducteur."
    ],
    correct: 0
  },

  {
    id: "B3Q022",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "À la suite d'un incident de frein en pleine voie sur un ME 100, les conditions normales de freinage ne sont plus satisfaites. Qui détermine la nouvelle vitesse et annote le bulletin de freinage ?",
    choices: [
      "Le conducteur.",
      "Le COGC."
    ],
    correct: 0
  },

  {
    id: "B3Q023",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Le frein d'une machine est totalement isolé à la suite d'un incident. Pour recalculer la masse freinée réalisée du train, que faut-il faire ?",
    choices: [
      "Déduire la totalité de la masse freinée de la machine dans le régime considéré.",
      "Déduire la moitié de sa masse freinée."
    ],
    correct: 0
  },

  {
    id: "B3Q024",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Un seul bogie d'une machine est isolé. Comment sa contribution à la masse freinée réalisée doit-elle être recalculée ?",
    choices: [
      "Conserver la moitié de la masse V+E.",
      "Déduire sa masse freinée puis ajouter la moitié de sa masse freinée V ou M."
    ],
    correct: 1
  },

  {
    id: "B3Q025",
    theme: 3,
    type: "qcm",
    source: "B 30.02 / B 10.04 / B 10.05",
    question: "Le freinage rhéostatique d’urgence de la machine de remorque d’un ME 100 devient indisponible. Sa masse freinée V+E avait été comptabilisée ; comment la corriger si le recalcul est nécessaire ?",
    choices: [
      "Déduire V+E puis ajouter V.",
      "Déduire V+E puis ajouter M."
    ],
    correct: 0
  },

  {
    id: "B3Q026",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Après un incident de frein sur un ME 100, la masse freinée totale réalisée reste au moins égale à la masse freinée totale nécessaire. Quelle vitesse est conservée ?",
    choices: [
      "La vitesse précédemment déterminée avant l'incident.",
      "La vitesse des MA 100."
    ],
    correct: 0
  },

  {
    id: "B3Q027",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Après un incident, la masse freinée totale réalisée devient insuffisante pour le ME 100. Pour quel indice le conducteur doit-il alors déterminer la masse freinée nécessaire ?",
    choices: [
      "MA 100.",
      "ME 120."
    ],
    correct: 0
  },

  {
    id: "B3Q028",
    theme: 3,
    type: "qcm",
    source: "B 30.02 / B 40.31",
    question: "Après incident de frein sur un ME 100, les conditions de reprise sont satisfaites mais le frein continu ne fonctionne plus sur le dernier véhicule. Quelle précaution est prescrite jusqu’à la gare désignée ?",
    choices: [
      "Éviter toute réaction brutale dans la conduite du train.",
      "Ne plus utiliser le frein automatique."
    ],
    correct: 0
  },

  {
    id: "B3Q029",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Une partie d'un ME 100 est abandonnée. Quels éléments doivent notamment être recalculés avant de déterminer les nouvelles conditions de circulation ?",
    choices: [
      "La masse totale, la masse freinée totale nécessaire et la masse freinée totale réalisée.",
      "Uniquement la longueur et la masse remorquée."
    ],
    correct: 0
  },

  {
    id: "B3Q030",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Après abandon d'une partie du train, comment est déterminée la nouvelle masse freinée totale réalisée ?",
    choices: [
      "En déduisant la masse freinée des véhicules abandonnés.",
      "En déduisant uniquement leur masse sur rail."
    ],
    correct: 0
  },

  {
    id: "B3Q031",
    theme: 3,
    type: "qcm",
    source: "B 30.02 / B 40.21",
    question: "Après adjonction d’une ou plusieurs machines en tête d’un ME 100, la longueur totale dépasse 750 mètres. Quelles règles de composition relatives à la longueur doivent alors être examinées ?",
    choices: [
      "Les règles de longueur applicables aux MA 100.",
      "Les règles de longueur applicables aux ME 120."
    ],
    correct: 0
  },

  {
    id: "B3Q032",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Lorsqu'une machine de remorque est mise en véhicule après adjonction d'une nouvelle machine en tête, comment sa contribution à la masse freinée est-elle traitée ?",
    choices: [
      "Sa masse freinée de machine de remorque est déduite, puis sa masse freinée V ou M de machine en véhicule est ajoutée.",
      "Sa masse freinée reste inchangée puisqu'il s'agit du même engin."
    ],
    correct: 0
  },

  {
    id: "B3Q033",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "Une ou plusieurs machines sont ajoutées en tête d'un ME 100. Comment leur masse intervient-elle dans la nouvelle masse totale du train ?",
    choices: [
      "Elle est ajoutée à la masse totale.",
      "Elle n'est pas prise en compte puisqu'il s'agit d'engins moteurs."
    ],
    correct: 0
  },

  {
    id: "B3Q034",
    theme: 3,
    type: "qcm",
    source: "B 30.02 / B 60.01",
    question: "Après adjonction d’une machine en véhicule en queue d’un ME 100, la vitesse propre à cette machine est inférieure à celle du train. Le conducteur peut-il conserver la vitesse des ME 100 ?",
    choices: [
      "Non, il doit respecter la vitesse plus restrictive de la machine en véhicule, indiquée au bulletin de freinage.",
      "Oui, si le freinage reste conforme aux conditions des ME 100."
    ],
    correct: 0
  },

  {
    id: "B3Q035",
    theme: 3,
    type: "qcm",
    source: "B 30.02",
    question: "En cas de nécessité telle que secours ou détournement, combien de machines au maximum peuvent se trouver en tête d'un ME 100 ?",
    choices: [
      "6.",
      "4."
    ],
    correct: 0
  },

  {
    id: "B3Q036",
    theme: 3,
    type: "qcm",
    source: "B 30.02 / B 60.04 / B 10.03",
    question: "Lors d’un secours ou d’un détournement, le nombre de machines en tête d’un ME 100 passe à quatre. Quelle mention relative à ce seul dépassement doit être portée au bulletin de freinage ?",
    choices: [
      "Le nombre de machines en tête du train.",
      "Une limitation systématique à la vitesse des MA 100 suivie du nombre de machines."
    ],
    correct: 0
  },


  // =====================================================
  // B 30.11 — ME 120 : DISPOSITIONS GÉNÉRALES
  // =====================================================

  {
    id: "B3Q037",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "Un ME 120 est constitué selon le cas général, sans être composé uniquement de véhicules à bogies et sans application du principe de la « Locomotive Longue ». Quelle masse remorquée maximale s'applique ?",
    choices: [
      "1 200 t.",
      "1 500 t."
    ],
    correct: 0
  },

  {
    id: "B3Q038",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "Un ME 120 composé uniquement de véhicules à bogies, sans application du principe de la « Locomotive Longue », peut atteindre quelle masse remorquée maximale ?",
    choices: [
      "1 500 t.",
      "1 600 t."
    ],
    correct: 0
  },

  {
    id: "B3Q039",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "Un ME 120 freiné suivant le principe de la « Locomotive Longue », mais non exclusivement composé de wagons HP, peut atteindre quelle masse remorquée maximale ?",
    choices: [
      "1 600 t.",
      "1 800 t."
    ],
    correct: 0
  },

  {
    id: "B3Q040",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "Un ME 120 freiné suivant le principe de la « Locomotive Longue » et composé exclusivement de wagons HP peut atteindre quelle masse remorquée maximale ?",
    choices: [
      "1 800 t.",
      "1 600 t."
    ],
    correct: 0
  },

  {
    id: "B3Q041",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "Un ME 120 comporte un seul véhicule remorqué autre qu'un engin moteur. Les autres conditions sont satisfaites. Sa composition est-elle conforme aux règles ME 120 ?",
    choices: [
      "Non, un ME 120 comporte au minimum deux véhicules remorqués autres qu'engin moteur.",
      "Oui."
    ],
    correct: 0
  },

  {
    id: "B3Q042",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "Un ME 120 de plus de 750 m répond aux conditions permettant une longueur jusqu'à 850 m. Quel nombre maximal de véhicules remorqués doit être respecté ?",
    choices: [
      "48.",
      "50."
    ],
    correct: 0
  },

  {
    id: "B3Q043",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "En dehors des cas de secours ou de détournement, un ME 120 pouvant atteindre 850 m et/ou 1 800 t peut-il comporter des machines remorquées ?",
    choices: [
      "Non.",
      "Oui, si elles sont freinées au régime M."
    ],
    correct: 0
  },

  {
    id: "B3Q044",
    theme: 3,
    type: "qcm",
    source: "B 30.11 / B 10.04 / B 60.01",
    question: "Un ME 120 est freiné suivant le principe de la locomotive longue. Ses cinq premiers véhicules remorqués, machines en véhicule comprises, sont freinés et peuvent être placés indifféremment au régime marchandises ou voyageurs. Quel régime doit être utilisé pour ces cinq véhicules ?",
    choices: [
      "Au frein continu marchandises.",
      "Au frein continu voyageurs."
    ],
    correct: 0
  },

  {
    id: "B3Q045",
    theme: 3,
    type: "qcm",
    source: "B 30.11 / B 10.05",
    question: "Un ME 120 non freiné locomotive longue remorque exactement 800 t avec une seule machine de remorque dont le frein est normalement en service. Quelle masse freinée est à prendre en compte, selon disponibilité de l’inscription ?",
    choices: [
      "V+E, à défaut V.",
      "M."
    ],
    correct: 0
  },

  {
    id: "B3Q047",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "Un ME 120 freiné suivant le principe de la « Locomotive Longue » remorque seulement 700 t. Quel régime doit être placé sur la machine de remorque ?",
    choices: [
      "M.",
      "V."
    ],
    correct: 0
  },

  {
    id: "B3Q048",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "La remorque normale d'un ME 120 doit être assurée par une machine apte à quelle vitesse ?",
    choices: [
      "120 km/h.",
      "100 km/h."
    ],
    correct: 0
  },

  {
    id: "B3Q049",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "En situation normale, quel nombre maximal de machines de remorque ou en véhicule est admis en tête d'un ME 120 ?",
    choices: [
      "3.",
      "2."
    ],
    correct: 0
  },

  {
    id: "B3Q051",
    theme: 3,
    type: "qcm",
    source: "B 30.11",
    question: "Aucune vitesse limite correspondant à l'indice ME 120 n'est indiquée au livret de lignes pour une section. Quelle référence doit être utilisée ?",
    choices: [
      "L'indice de composition inférieur le plus proche.",
      "La vitesse ME 120 de la section précédente."
    ],
    correct: 0
  },


  // =====================================================
  // B 30.12 — ME 120 : CAS EXCEPTIONNELS ET INCIDENTS
  // =====================================================

  {
    id: "B3Q052",
    theme: 3,
    type: "qcm",
    source: "B 30.12 / D 21.04",
    question: "Au départ d’une gare, la masse remorquée maximale d’un ME 120 n’est pas respectée. Quelle limitation de vitesse et quelles règles de freinage sont prévues ?",
    choices: [
      "Vitesse des MA 100 et freinage selon les règles des MA 100.",
      "Vitesse des ME 100 et freinage selon les règles des ME 100."
    ],
    correct: 0
  },

  {
    id: "B3Q053",
    theme: 3,
    type: "qcm",
    source: "B 30.12",
    question: "Un véhicule inapte à la vitesse des ME 120 est ajouté au train. L'indice ME 120 prévu aux documents horaires doit-il être remplacé sur le bulletin de freinage par l'indice correspondant à la nouvelle limitation ?",
    choices: [
      "Non, l'indice prévu aux documents horaires est maintenu tel quel.",
      "Oui."
    ],
    correct: 0
  },

  {
    id: "B3Q054",
    theme: 3,
    type: "qcm",
    source: "B 30.12",
    question: "Au départ, la masse freinée nécessaire d'un ME 120 n'est pas réalisée. La vitesse doit-elle nécessairement être ramenée directement à celle des MA 100 ?",
    choices: [
      "Non, elle est limitée à celle des ME 100, MA 100, etc., selon les conditions de freinage effectivement réalisées.",
      "Oui."
    ],
    correct: 0
  },

  {
    id: "B3Q055",
    theme: 3,
    type: "qcm",
    source: "B 30.12",
    question: "À la suite d'un incident de frein en pleine voie sur un ME 120, qui détermine la nouvelle vitesse et annote le bulletin de freinage ?",
    choices: [
      "Le conducteur.",
      "L'agent-formation."
    ],
    correct: 0
  },

  {
    id: "B3Q056",
    theme: 3,
    type: "qcm",
    source: "B 30.12",
    question: "Un seul bogie de la machine d'un ME 120 est isolé. Quelle méthode doit être appliquée pour recalculer sa contribution au freinage ?",
    choices: [
      "Déduire sa masse freinée puis ajouter la moitié de sa masse freinée V ou M.",
      "Diviser simplement par deux sa masse freinée V+E."
    ],
    correct: 0
  },

  {
    id: "B3Q057",
    theme: 3,
    type: "qcm",
    source: "B 30.12 / B 10.04",
    question: "Le freinage rhéostatique d’urgence de la machine de remorque d’un ME 120, dont la contribution V+E a été comptabilisée, est isolé. Si le recalcul est nécessaire, quelle correction effectuer ?",
    choices: [
      "La masse V+E est déduite et la masse V est ajoutée.",
      "La moitié de la masse V+E est conservée."
    ],
    correct: 0
  },

  {
    id: "B3Q058",
    theme: 3,
    type: "qcm",
    source: "B 30.12 / B 60.04",
    question: "Après incident de frein sur un ME 120 avec une seule machine en tête, la masse freinée réalisée reste suffisante. La vitesse avait été déterminée à celle des ME 120 avant l’incident et aucune autre contrainte nouvelle ne s’impose. Quelle vitesse doit être respectée ?",
    choices: [
      "La vitesse précédemment déterminée avant l'incident.",
      "La vitesse des ME 100."
    ],
    correct: 0
  },

  {
    id: "B3Q059",
    theme: 3,
    type: "qcm",
    source: "B 30.12 / B 60.04",
    question: "Après un incident de frein sur un ME 120 comportant exceptionnellement quatre machines en tête, la masse freinée réalisée reste suffisante pour les ME 120. Quelle vitesse constitue néanmoins un plafond du fait du nombre de machines ?",
    choices: [
      "La vitesse des ME 100.",
      "La vitesse des ME 120."
    ],
    correct: 0
  },

  {
    id: "B3Q060",
    theme: 3,
    type: "qcm",
    source: "B 30.12",
    question: "Après un incident de frein, la masse freinée réalisée devient insuffisante pour conserver les conditions du ME 120. Quelle catégorie doit d'abord être examinée ?",
    choices: [
      "ME 100.",
      "MA 100."
    ],
    correct: 0
  },

  {
    id: "B3Q061",
    theme: 3,
    type: "qcm",
    source: "B 30.12",
    question: "Après un incident de frein, un ME 120 ne satisfait plus les conditions de freinage ME 120 mais satisfait celles du ME 100. Faut-il directement appliquer les règles du MA 100 ?",
    choices: [
      "Non, les dispositions du ME 100 sont d'abord appliquées.",
      "Oui, toute insuffisance de freinage d'un ME 120 entraîne directement l'application des règles MA 100."
    ],
    correct: 0
  },

  {
    id: "B3Q062",
    theme: 3,
    type: "qcm",
    source: "B 30.12 / B 30.02",
    question: "Après un incident de frein sur ME 120, la masse freinée réalisée est insuffisante même pour les conditions des ME 100. Quelle démarche faut-il alors entreprendre ?",
    choices: [
      "Examiner les conditions de freinage des MA 100.",
      "Demander le secours sans examiner une catégorie de train inférieure."
    ],
    correct: 0
  },

  {
    id: "B3Q063",
    theme: 3,
    type: "qcm",
    source: "B 30.12 / B 40.31",
    question: "Après incident de frein sur un ME 120, les conditions de reprise sont satisfaites mais le frein continu ne fonctionne plus sur le dernier véhicule. Quelle précaution est prescrite jusqu’à la gare désignée ?",
    choices: [
      "Éviter toute réaction brutale dans la conduite du train.",
      "Limiter systématiquement le train à 30 km/h."
    ],
    correct: 0
  },

  {
    id: "B3Q064",
    theme: 3,
    type: "qcm",
    source: "B 30.12",
    question: "Une partie d'un ME 120 est abandonnée. Quelle table doit être utilisée pour déterminer la nouvelle masse freinée totale nécessaire avant d'examiner les conséquences de l'incident ?",
    choices: [
      "Le tableau des ME 120.",
      "Le tableau des ME 100."
    ],
    correct: 0
  },

  {
    id: "B3Q065",
    theme: 3,
    type: "qcm",
    source: "B 30.12",
    question: "Après abandon d'une partie d'un ME 120, comment est déterminée la nouvelle masse freinée totale réalisée ?",
    choices: [
      "En déduisant la masse freinée des véhicules abandonnés.",
      "En conservant la masse freinée réalisée initiale puisque le train est plus léger."
    ],
    correct: 0
  },

  {
    id: "B3Q066",
    theme: 3,
    type: "qcm",
    source: "B 30.12 / B 40.21",
    question: "Après adjonction d’une ou plusieurs machines en tête d’un ME 120, la longueur totale dépasse 750 mètres. Quelles règles de composition relatives à la longueur doivent alors être examinées ?",
    choices: [
      "Les règles de longueur applicables aux MA 100.",
      "Les règles de longueur applicables aux ME 120."
    ],
    correct: 0
  },

  {
    id: "B3Q067",
    theme: 3,
    type: "qcm",
    source: "B 30.12",
    question: "Après adjonction d'une nouvelle machine en tête d'un ME 120, la machine qui assurait auparavant la remorque est mise en véhicule. Comment sa masse freinée doit-elle être recalculée ?",
    choices: [
      "Déduire sa masse freinée de machine de remorque V+E, V ou M, puis ajouter sa masse freinée V ou M de machine en véhicule.",
      "Conserver intégralement sa masse freinée initiale."
    ],
    correct: 0
  },

  {
    id: "B3Q068",
    theme: 3,
    type: "qcm",
    source: "B 30.12 / B 60.01",
    question: "En cas de secours ou de détournement, une machine est ajoutée en véhicule en queue d’un ME 120. Elle n’impose aucune restriction de vitesse propre inférieure à celle des ME 100. Quel plafond de vitesse résulte de sa position en queue ?",
    choices: [
      "La vitesse des ME 100.",
      "La vitesse des ME 120, si les conditions de freinage des ME 120 restent satisfaites."
    ],
    correct: 0
  },

  {
    id: "B3Q069",
    theme: 3,
    type: "qcm",
    source: "B 30.12",
    question: "En cas de nécessité telle que secours ou détournement, le nombre de machines en tête d'un ME 120 peut dépasser trois sans dépasser quelle valeur ?",
    choices: [
      "6.",
      "5."
    ],
    correct: 0
  },

  {
    id: "B3Q070",
    theme: 3,
    type: "qcm",
    source: "B 30.12 / B 60.04",
    question: "Un ME 120 comporte exceptionnellement quatre machines en tête dans le cadre d’un secours ou d’un détournement. Quelle limitation liée à ce nombre de machines doit figurer au bulletin de freinage ?",
    choices: [
      "Ne pas dépasser la vitesse des ME 100.",
      "Ne pas dépasser la vitesse des MA 100."
    ],
    correct: 0
  }

];
