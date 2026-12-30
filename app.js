// =====================================================
// CHAPITRES ET THÈMES
// =====================================================

const CHAPTERS = {

  A: {
    name: "Signalisation / Règles d'exploitation",
    themes: [
      { id: 1, name: "Signalisation au sol" },
      { id: 2, name: "Circulation à contresens ou à contre-voie" },
      { id: 3, name: "Mouvements de manœuvre guidés" },
      { id: 4, name: "Mouvements de manœuvre non guidés" },
      { id: 5, name: "Dispositions à appliquer sur certaines lignes" },
      { id: 6, name: "Principes complémentaires" }
    ]
  },

  B: {
    name: "Composition – Freinage – Vitesse limite des trains",
    themes: [
      { id: 1, name: "Généralités" },
      { id: 2, name: "Trains de voyageurs" },
      { id: 3, name: "Trains de messageries" },
      { id: 4, name: "Trains de marchandises" },
      { id: 5, name: "Haut le pied – Trains de machines" },
      { id: 6, name: "Trains comportant plusieurs engins moteurs" }
    ]
  },

  C: {
    name: "Technique",
    themes: [
      { id: 1, name: "Frein" },
      { id: 2, name: "Engins moteurs" },
      { id: 3, name: "Répétition – Automatismes – Système de contrôle" }
    ]
  },

  D: {
    name: "Circulation et conduite des trains",
    themes: [
      { id: 1, name: "Circulation des trains" },
      { id: 2, name: "Conduite des trains" }
    ]
  },

  E: {
    name: "Sécurité du personnel – Organisation – Communication – Sûreté",
    themes: [
      { id: 1, name: "Sécurité du personnel" },
      { id: 2, name: "Organisation" },
      { id: 3, name: "Communication" },
      { id: 4, name: "NAVIBOOK – Généralités" },
      { id: 5, name: "Sûreté" }
    ]
  },

  F: {
    name: "Anomalies – Incidents – Accidents",
    themes: [
      { id: 1, name: "Faits d'origine indéterminée" },
      { id: 2, name: "Faits en liaison avec le frein" },
      { id: 3, name: "Faits en liaison avec la signalisation" },
      { id: 4, name: "Faits en liaison avec la circulation des trains" },
      { id: 5, name: "Faits en liaison avec les engins moteurs" },
      { id: 6, name: "Faits en relation avec le matériel remorqué" },
      { id: 7, name: "Faits en liaison avec la sécurité des personnes" }
    ]
  }

};


// =====================================================
// BANQUES DE QUESTIONS
// =====================================================

// Aucune banque de questions n'est livrée avec les fichiers publics.
// Le catalogue n'existe en mémoire qu'après une authentification approuvée.
const QUESTION_BANK_FILES = Object.entries(CHAPTERS).flatMap(
  ([chapter, { themes }]) => themes.map(({ id }) => ({
    chapter,
    theme: id,
    name: `questions-${chapter}${id}.json`
  }))
);
const QUESTION_BUCKET = "questions-rcl";

let QUESTION_BANKS = {};
let QUESTIONS = [];
let catalogReady = false;

function clearQuestionBanks() {
  catalogReady = false;
  QUESTION_BANKS = {};
  QUESTIONS = [];
  QUESTION_FINGERPRINTS.clear();
}

function catalogError(message = "Impossible de charger les banques de questions. Vérifie ta connexion Internet et réessaie.") {
  const error = new Error(message);
  error.code = "RCL_CATALOG_ERROR";
  return error;
}

function checkCatalogGeneration(generation) {
  if (generation !== authGeneration) {
    throw catalogError();
  }
}

async function downloadQuestionBank(file, expectedHash, generation, signal) {
  checkCatalogGeneration(generation);
  const { data, error } = await authClient.storage.from(QUESTION_BUCKET)
    .download(file.name, { cacheNonce: CATALOG_VERSION }, { cache: "no-store", signal });
  checkCatalogGeneration(generation);
  if (error || !data) throw catalogError();
  const bytes = await data.arrayBuffer();
  const digest = await window.crypto.subtle.digest("SHA-256", bytes);
  const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  if (hex !== expectedHash) {
    throw catalogError("Les banques de questions ne correspondent pas à cette version. Réessaie après la fin de la mise à jour.");
  }

  let questions;
  try {
    questions = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw catalogError("Une banque de questions est illisible. Contacte l’administrateur.");
  }
  if (!Array.isArray(questions)) throw catalogError();

  const prefix = file.chapter + file.theme + "Q";
  for (const q of questions) {
    const choices = q?.choices || q?.options;
    if (!q || typeof q.id !== "string" ||
        !q.id.startsWith(prefix) || !/^\d+$/.test(q.id.slice(prefix.length)) ||
        typeof q.question !== "string" || !q.question.trim() ||
        !Array.isArray(choices) || choices.length < 2 ||
        !choices.every(choice => typeof choice === "string" && choice.trim()) ||
        !Number.isInteger(q.correct) || q.correct < 0 || q.correct >= choices.length) {
      throw catalogError("Une banque de questions contient des données invalides. Contacte l’administrateur.");
    }
  }
  return { ...file, questions };
}

async function loadQuestionBanks(generation) {
  // La liste publique ne contient que les empreintes des fichiers. On refuse
  // toute combinaison de fichiers appartenant à des publications différentes
  // avant de lire ou de normaliser les résultats des conducteurs.
  const manifest = window.rclCatalogManifest;
  const catalog = manifest?.catalog;
  if (!CATALOG_VERSION || manifest?.version !== CATALOG_VERSION ||
      !catalog || typeof catalog !== "object" || Array.isArray(catalog) ||
      Object.keys(catalog).length !== QUESTION_BANK_FILES.length ||
      !QUESTION_BANK_FILES.every(file => /^[a-f0-9]{64}$/.test(catalog[file.name] || "")) ||
      !window.crypto?.subtle) {
    throw catalogError("La version des banques de questions n’a pas pu être vérifiée. Actualise l’application.");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  const banks = {};
  const questions = [];
  const fingerprints = new Map();

  try {
    // Limiter les téléchargements simultanés sur les connexions mobiles.
    for (let offset = 0; offset < QUESTION_BANK_FILES.length; offset += 6) {
      const batch = QUESTION_BANK_FILES.slice(offset, offset + 6);
      const downloaded = await Promise.all(batch.map(file =>
        downloadQuestionBank(file, catalog[file.name], generation, controller.signal)
      ));
      checkCatalogGeneration(generation);
      for (const file of downloaded) {
        banks[file.chapter] ||= {};
        banks[file.chapter][file.theme] = file.questions;
        for (const q of file.questions) {
          if (fingerprints.has(q.id)) {
            throw catalogError("Des identifiants de questions sont en double. Contacte l’administrateur.");
          }
          fingerprints.set(q.id, questionFingerprint(q));
          questions.push(q);
        }
      }
      setAuthStatus(`Chargement sécurisé des questions… ${Math.min(offset + batch.length, QUESTION_BANK_FILES.length)}/${QUESTION_BANK_FILES.length}`);
    }

    checkCatalogGeneration(generation);
    if (!questions.length) throw catalogError();
    // Affectation uniquement après validation complète des 29 fichiers.
    QUESTION_BANKS = banks;
    QUESTIONS = questions;
    QUESTION_FINGERPRINTS = fingerprints;
    catalogReady = true;
  } finally {
    controller.abort();
    clearTimeout(timeout);
  }
}


// =====================================================
// VERSION DES QUESTIONS ET PROGRESSION
// =====================================================

// Une réponse est associée à une empreinte de la question réellement vue.
// L'empreinte change si l'énoncé, les propositions, la bonne réponse ou la
// référence changent. Le numéro de version général de l'application n'entre
// pas dans ce calcul, afin de ne pas réinitialiser les questions inchangées.
function questionFingerprint(question) {
  const serialized = JSON.stringify([
    question.question,
    question.choices || question.options || [],
    question.correct,
    question.source || question.article || ""
  ]);
  let first = 0x811c9dc5;
  let second = 0x9e3779b9;
  for (let i = 0; i < serialized.length; i++) {
    const code = serialized.charCodeAt(i);
    first = Math.imul(first ^ code, 0x01000193);
    second = Math.imul(second ^ code, 0x85ebca6b);
    second ^= second >>> 13;
  }
  return "q1:" + (first >>> 0).toString(16).padStart(8, "0") +
    (second >>> 0).toString(16).padStart(8, "0");
}

// Base historique FIGÉE : banques du 24/12/2026, avant les deux séries de
// corrections de signalements, plus les quatre questions créées depuis.
// Cette table permet d'interpréter les anciens « seen: true » sans invalider
// les résultats des autres questions. Ne jamais la régénérer lors des mises
// à jour habituelles des banques.
const LEGACY_QUESTION_FINGERPRINTS = Object.freeze({
  "A1Q001":"q1:d5a8fd73e6980888", "A1Q002":"q1:4e8365e58c6a7f83", "A1Q003":"q1:cf9505ad575dca32", "A1Q004":"q1:91a3161edfbc1f8c", "A1Q005":"q1:99e68c24e53bae39",
  "A1Q006":"q1:05c9d982d20d3f5b", "A1Q007":"q1:0031d541aa51f1ab", "A1Q008":"q1:10b9229722058d6d", "A1Q009":"q1:f2ca4af6416adda7", "A1Q010":"q1:2f44699f21546078",
  "A1Q011":"q1:bad80a02d9702d8f", "A1Q012":"q1:108307765fc134fc", "A1Q013":"q1:dd4c6a7a5ec24bf8", "A1Q014":"q1:c0e62df02a50c136", "A1Q015":"q1:a846ebb14b613d93",
  "A1Q016":"q1:875feda24a53cb2e", "A1Q017":"q1:47844fa49dc843b3", "A1Q018":"q1:b698287b22fa841b", "A1Q019":"q1:753bcea06423324f", "A1Q020":"q1:ec6aa1b05bdc1a8f",
  "A1Q021":"q1:13ac66c7e8a13421", "A1Q022":"q1:eca04d8277e2b140", "A1Q023":"q1:076a924086756913", "A1Q024":"q1:bc85d9c3613c9824", "A1Q025":"q1:95d0b6757d6e2d29",
  "A1Q026":"q1:34d518f3c660dea3", "A1Q027":"q1:306ca97085b623ae", "A1Q028":"q1:3e5573fa446a24c6", "A1Q029":"q1:d7f0689a54a9691f", "A1Q030":"q1:45f6cf3ad9495300",
  "A1Q031":"q1:24a822289d952347", "A1Q032":"q1:cab538332bafc3b7", "A1Q033":"q1:472ba9e617da452d", "A1Q034":"q1:d61c86920b73367e", "A1Q035":"q1:f8b5c862e35bb2bd",
  "A1Q036":"q1:23fe3ea63ba37a44", "A1Q037":"q1:bac84af2b754533f", "A1Q038":"q1:2bfc191c7a0c94aa", "A1Q039":"q1:11e98d9533bd7f40", "A1Q040":"q1:626ed57c9aca1a18",
  "A1Q041":"q1:78d3ae7ffb996d43", "A1Q042":"q1:bf2a705517eabb2a", "A1Q043":"q1:94e1144f13476fb1", "A1Q044":"q1:2d3a29b34ceb941e", "A1Q045":"q1:bc26b4d11f3eb3e4",
  "A1Q046":"q1:cf3a4ffa786e3927", "A1Q047":"q1:88f41c856ee5a2f3", "A1Q048":"q1:f991c1734c00e6c1", "A1Q049":"q1:2f1f4302290e6bc8", "A1Q050":"q1:250561868c550ef4",
  "A1Q051":"q1:1318438e70674ef1", "A1Q052":"q1:93334cf808b9c026", "A1Q053":"q1:5dc343f40c4bbf29", "A1Q054":"q1:861c0fe100c5d0b0", "A1Q055":"q1:6c4f1d1cd8a9eb96",
  "A1Q056":"q1:7750565c888ac801", "A1Q057":"q1:4550ef813ba89f1d", "A1Q058":"q1:e39014a178f98f1e", "A1Q059":"q1:fa1e50bd142c8cd5", "A1Q060":"q1:d1b3ae313b6d8cf9",
  "A1Q061":"q1:6219d2df5ae122a6", "A1Q062":"q1:61c7060d69bf7b4e", "A1Q063":"q1:fbd755d36e748957", "A1Q064":"q1:61187af0c9155c6c", "A1Q065":"q1:e37861ead70fc9c9",
  "A1Q066":"q1:fb8fe68582f13538", "A1Q067":"q1:d9d01884bffbf814", "A1Q068":"q1:61f05103cd79b633", "A1Q069":"q1:a6aee2f00ec7805a", "A1Q070":"q1:5128b6d0811a4636",
  "A1Q071":"q1:33795fa47d0ea1a4", "A1Q072":"q1:4f7d89731256ee1a", "A1Q073":"q1:4b6e25be3f92b2db", "A1Q074":"q1:eefb46ae97227cf7", "A1Q075":"q1:2892e3c0221423b1",
  "A1Q076":"q1:336a360dd338ecdd", "A1Q077":"q1:fc3b2a9fbdf8cec7", "A1Q078":"q1:477c69f234ba77e0", "A1Q079":"q1:15fecfb595733c23", "A1Q080":"q1:7809d3841dbf1891",
  "A1Q081":"q1:7c068c1786c74053", "A1Q082":"q1:0dcb673ee7e7793f", "A1Q083":"q1:e9de88006a5653da", "A1Q084":"q1:4cb68b01b807be6c", "A1Q085":"q1:351f29d8aa376d3d",
  "A1Q086":"q1:f43c3c936c956677", "A1Q087":"q1:225be9799cd7991b", "A1Q088":"q1:8a5fa7374e1e89ae", "A1Q089":"q1:9bcea04a6ba18716", "A1Q090":"q1:96e9f0cab74694fb",
  "A1Q091":"q1:0a706b2e05cd4ccd", "A1Q092":"q1:39670122dde0b3de", "A1Q093":"q1:2f1b1e14f38fc8e1", "A1Q094":"q1:5d25b8c039f0abbc", "A1Q095":"q1:671009a8132766c2",
  "A1Q096":"q1:9550f020e659cdd9", "A1Q097":"q1:954742884fe800a5", "A1Q098":"q1:00c6f7ffd0edd0b4", "A1Q099":"q1:bbaa59ab2dbba9ee", "A1Q100":"q1:75a6bf0cb67da73b",
  "A1Q101":"q1:f75de926ee84a72c", "A1Q102":"q1:c2924ed3a20cca05", "A1Q103":"q1:5fb1b92a63bf3da2", "A1Q104":"q1:fcd25087279158cd", "A1Q105":"q1:c224943145be1870",
  "A1Q106":"q1:eb74865a2723e9a3", "A1Q107":"q1:4ea71a674b788b1f", "A1Q108":"q1:d27dda4247030498", "A1Q109":"q1:d7a2ddc0453676ab", "A1Q110":"q1:cee1c8a60995ef37",
  "A1Q111":"q1:7406d0665ca640ba", "A1Q112":"q1:433e04ceda296f3f", "A1Q113":"q1:04c0af3a9561d63d", "A1Q114":"q1:71ac919ca26c8a7c", "A1Q115":"q1:e3ff575c63e693f9",
  "A1Q116":"q1:b8149886ce28d69b", "A1Q117":"q1:a68d394206a14758", "A1Q118":"q1:1356fa9b838c1de1", "A1Q119":"q1:b4f1e7ff4261496b", "A1Q120":"q1:eb201c0391ca4d66",
  "A1Q121":"q1:d59453fdca584e13", "A1Q122":"q1:25d89663a84b1ff8", "A1Q123":"q1:b34aae7f3430b134", "A1Q124":"q1:00b4b52b774e3008", "A1Q125":"q1:e128825d6eba274e",
  "A1Q126":"q1:c6aaa19434f77ffe", "A1Q127":"q1:39ae8f80ff482d98", "A1Q128":"q1:e6e283b2f5cac2f3", "A1Q129":"q1:9634b457acbe3a20", "A1Q130":"q1:15d40cc4a3f4a344",
  "A1Q131":"q1:6d2a8c6d7a1adbe8", "A1Q132":"q1:3bd28075551fad13", "A1Q133":"q1:a1a3a8591875b01d", "A1Q134":"q1:c678ded55191a0bb", "A1Q135":"q1:fce2cab46061f917",
  "A1Q136":"q1:17b8a88cd2476466", "A1Q137":"q1:4946d035c5c7ba29", "A1Q138":"q1:d90788d3e1fb3d09", "A1Q139":"q1:322afcd19bdac186", "A1Q140":"q1:92e332ce9f4d9fa4",
  "A1Q141":"q1:42db6278d0c36e27", "A1Q142":"q1:91b493cd5fde4520", "A1Q143":"q1:c7a4189abfae9d72", "A1Q144":"q1:4963cd1733e88409", "A1Q145":"q1:ed7874791de69a2a",
  "A1Q146":"q1:c8de79c274d37849", "A1Q147":"q1:8891444f0a3784a6", "A1Q148":"q1:596b0d21d088c387", "A1Q149":"q1:d3b774a7d934dd96", "A1Q150":"q1:bf0a05e2b2696ca7",
  "A1Q151":"q1:c3d26f273c528f07", "A2Q001":"q1:1b2e91d989af9b55", "A2Q002":"q1:6a55f6b9d8af2ae7", "A2Q003":"q1:aebaa0d0df7a2e5a", "A2Q004":"q1:9871b731f28a0ca1",
  "A2Q005":"q1:c40df08717d402f0", "A2Q006":"q1:d20eea9c8b59e872", "A2Q007":"q1:d5cdb7751bc5ad3d", "A2Q008":"q1:2aeb91148c9dc4b5", "A2Q009":"q1:ae0b3b5d295bb284",
  "A2Q010":"q1:67066caa18e51c91", "A2Q011":"q1:775f8c21c856e9b6", "A2Q012":"q1:92c391ecfc81d972", "A2Q013":"q1:0cee003bb24ac7c8", "A2Q014":"q1:44f985d5e578c256",
  "A2Q015":"q1:efeef1d4200ac439", "A2Q016":"q1:cd08fb6c62c4c5b7", "A2Q017":"q1:80b0108a8972c1c3", "A2Q018":"q1:cb45e92093f2df04", "A2Q019":"q1:82a2c7621117fd5b",
  "A2Q020":"q1:0aba4572711189fb", "A2Q021":"q1:38b853fb56560509", "A2Q022":"q1:be6fd83d0d6cc7ca", "A2Q023":"q1:86bbdd1ea380f6da", "A2Q024":"q1:726976421255899b",
  "A2Q025":"q1:b02192cdbe7a8a64", "A2Q026":"q1:354bbc5b31468f16", "A2Q027":"q1:2eb5276827f7079d", "A2Q028":"q1:d0b8cf4fcd31f8ca", "A2Q029":"q1:f7363a381e136f27",
  "A2Q030":"q1:0c1ff79056e5a6f2", "A2Q031":"q1:0a67b87802591e0a", "A2Q032":"q1:3a636a6b1a9b86fb", "A2Q033":"q1:c1de017fb3487b8c", "A2Q034":"q1:3c960f09000b4804",
  "A2Q035":"q1:f16cf25c2b9f93f1", "A2Q036":"q1:a96dabc50a4bd9d0", "A2Q037":"q1:434d2a970f2b9b58", "A2Q038":"q1:8831ec0670401ac4", "A2Q039":"q1:851c384b9d80d96f",
  "A2Q040":"q1:48cf1447aae963b2", "A2Q041":"q1:27c4255f5d4eaec2", "A2Q042":"q1:3971c86167b7b93f", "A2Q043":"q1:fac447d42208296d", "A2Q044":"q1:3a3b0b59de873c9f",
  "A2Q045":"q1:85f6d503c60c1299", "A2Q046":"q1:340ac376febcd23a", "A2Q047":"q1:ba75d5006318cef2", "A2Q048":"q1:c80fd8b9172c92eb", "A2Q049":"q1:47f23f90ec2d8c09",
  "A2Q050":"q1:3781f86e3e8b3b92", "A2Q051":"q1:399b34e1720c1339", "A2Q052":"q1:d51198ddf0b0c1f1", "A2Q053":"q1:8f06075017603024", "A2Q054":"q1:6eb14f982ce29b40",
  "A2Q055":"q1:1838be1e7d41d1bd", "A2Q056":"q1:a5aa027cb52d397e", "A2Q057":"q1:e8e3c712ae813b36", "A2Q058":"q1:024fa245eb13b841", "A2Q059":"q1:151f4dcf940ac0c9",
  "A2Q060":"q1:2d38fc9ec2521451", "A2Q061":"q1:a4236d8548f848b0", "A2Q062":"q1:0fd34eff95f8e4e6", "A2Q063":"q1:3147f25f0de12f36", "A2Q064":"q1:cab3f3d31ed28b37",
  "A2Q065":"q1:17fdb82cba841697", "A2Q066":"q1:ede81c8f9ac20a6f", "A2Q067":"q1:aaed2eaab51c275e", "A2Q068":"q1:e5aa453c594e511b", "A2Q069":"q1:3e15592baa825231",
  "A2Q070":"q1:3e7bfdaa1aac0fab", "A2Q071":"q1:d7e2b14b31fc5dcb", "A2Q072":"q1:5607c94d312f475b", "A2Q073":"q1:ddc9891ae593adbe", "A2Q074":"q1:c08b39bb6d871803",
  "A2Q075":"q1:17830ca9f7b8d9d7", "A2Q076":"q1:babf02a3455682b8", "A2Q077":"q1:8d4cd795311ebb1f", "A2Q078":"q1:323204831c9d8c5e", "A2Q079":"q1:2aab185af771a118",
  "A2Q080":"q1:c011c1bc9ea26a15", "A2Q081":"q1:ff65c6955ab9ee03", "A2Q082":"q1:4f97bb9e4b455cd8", "A2Q083":"q1:533cf6144024a11f", "A2Q084":"q1:0453ba085fd7de25",
  "A2Q085":"q1:e2788f8534399770", "A2Q086":"q1:af7a7322fac8351d", "A2Q089":"q1:1f4ba10a8d2f2984", "A3Q001":"q1:4cd648bb9bbf0433", "A3Q002":"q1:ebc3f1922afc64cd",
  "A3Q003":"q1:680c1158afdd34f8", "A3Q004":"q1:557fe2e488c0ff18", "A3Q005":"q1:3e084169b03a2efe", "A3Q006":"q1:5d1796171d4cb828", "A3Q007":"q1:986e3f0e3ec9f5e2",
  "A3Q008":"q1:de1ca73602781292", "A3Q009":"q1:4eb9a23443fad028", "A3Q010":"q1:f240128e0430d105", "A3Q011":"q1:1ee4c1439306c962", "A3Q012":"q1:15de832d03450e3a",
  "A3Q013":"q1:e4477891da321ab9", "A3Q014":"q1:3718c39446eac6dc", "A3Q015":"q1:7731722005d16214", "A3Q016":"q1:b83f9dc8d16670c7", "A3Q017":"q1:67a591550ce07ca6",
  "A3Q018":"q1:fc9b807697d8f191", "A3Q019":"q1:f465ca097ad4bffd", "A3Q020":"q1:47a24069fd66dd84", "A3Q021":"q1:785de07169e321b4", "A3Q022":"q1:e625b6e9606deb97",
  "A3Q023":"q1:4b249ea1caa7ca4b", "A3Q024":"q1:aed4052485482e98", "A3Q025":"q1:9e2fd3cfd1524047", "A3Q026":"q1:3f90255d4a460a5e", "A3Q027":"q1:37b55fc9c8fd4576",
  "A3Q028":"q1:b6d89c1703839330", "A3Q029":"q1:e27d11a64a9d4efe", "A3Q030":"q1:a297b294f85761d3", "A3Q031":"q1:3d03d0c7b91e44ba", "A3Q032":"q1:31e3409ad2628bcf",
  "A3Q033":"q1:47f9a47c3fcc57f0", "A3Q034":"q1:03fbf22cac55427e", "A3Q035":"q1:06744fab544aa3a0", "A3Q036":"q1:1168ce06c72ea73e", "A3Q037":"q1:ddd4e7af56a6a250",
  "A3Q038":"q1:a2f988cd65ef8e8c", "A3Q039":"q1:13b3ebeffd2047f2", "A3Q040":"q1:8ceed10643074eb5", "A3Q041":"q1:068b80ce18a8a71d", "A3Q042":"q1:fda83eaf18509b73",
  "A3Q043":"q1:27de3672ff914457", "A3Q044":"q1:88cd2c898b849bbb", "A3Q045":"q1:6011bbd90cfc7f85", "A3Q046":"q1:d48edce0b0782bf5", "A3Q047":"q1:22a662ba969650d9",
  "A3Q048":"q1:f3b0b8b6404915de", "A3Q049":"q1:9a53f70786aec5c2", "A3Q050":"q1:164c4e9cd9692003", "A3Q051":"q1:4ac6e515043846a7", "A3Q052":"q1:0a388826fc11dd5c",
  "A3Q053":"q1:fa5403a09cf9e92c", "A3Q054":"q1:0ddb47a58af0df27", "A3Q055":"q1:4aaae9d516e98d84", "A3Q056":"q1:713668a7e2dda53d", "A3Q057":"q1:013fdec81990644b",
  "A3Q058":"q1:dabff4e056544c22", "A3Q059":"q1:4ed4f89d0cbe3c46", "A3Q060":"q1:486b6ce0430030ac", "A3Q061":"q1:5e7c3f1487b0effc", "A3Q062":"q1:5ebff5354139a3bf",
  "A3Q063":"q1:6d8e3904bd8e46f6", "A3Q064":"q1:4498cf9b0a2f7405", "A3Q065":"q1:10e1398e9ef1d679", "A3Q066":"q1:3e238df1b23e134d", "A3Q067":"q1:5211d9ce1f755722",
  "A3Q068":"q1:113ba6ecdb28da3b", "A3Q069":"q1:c9501a403133f124", "A3Q070":"q1:0fd286dfc10e905d", "A3Q071":"q1:77b2774ef0a75997", "A3Q072":"q1:d19f7058efe1b2f1",
  "A3Q073":"q1:ab8eceac3560df1a", "A3Q074":"q1:ffb0b764d63623a3", "A3Q075":"q1:c574cb5c235cc5b6", "A3Q076":"q1:cde67f76dd3beee9", "A3Q077":"q1:fbe1510372d465cd",
  "A3Q078":"q1:4430d49bb1bc7e2b", "A3Q079":"q1:b133e87836806338", "A3Q080":"q1:f16137cd4e0c039b", "A3Q081":"q1:0ae74aebe9d2425a", "A3Q082":"q1:09a68dbaca04c4c2",
  "A3Q083":"q1:d318581448ee9224", "A3Q084":"q1:cd30111fd660cc6f", "A3Q085":"q1:5c1e5d15258d054d", "A3Q086":"q1:5fa72acfb213a114", "A3Q087":"q1:286abafd8c24a833",
  "A3Q088":"q1:6210e18739e30cc3", "A3Q089":"q1:1fc5b1cd10882190", "A3Q090":"q1:147ce23d627c4c10", "A3Q091":"q1:cc3646b84b49989a", "A3Q092":"q1:e971c001458b9c62",
  "A3Q093":"q1:16df9476ebf6c5c6", "A3Q094":"q1:2dd028a0fd0a83de", "A3Q095":"q1:defff8547c2d9ded", "A3Q096":"q1:f61ede25f781fbd0", "A3Q097":"q1:9e6e0a2cf879fa92",
  "A3Q099":"q1:1bd93bdc9fd8c520", "A4Q001":"q1:cd26bb8b3c60a0e0", "A4Q002":"q1:762ca586933a79aa", "A4Q003":"q1:3c6ec07a38710668", "A4Q004":"q1:9e81b0811d3f199b",
  "A4Q005":"q1:bfe9270b7662ae9f", "A4Q006":"q1:91656f0ea3a24b71", "A4Q007":"q1:9160ea788bf2faa3", "A4Q008":"q1:66eba2878d630699", "A4Q009":"q1:f5cfe5d03d8f9b04",
  "A4Q010":"q1:973c981cec30622a", "A4Q011":"q1:697e9ecaed94e6fa", "A4Q012":"q1:33594bf3d2271564", "A4Q013":"q1:6672722beaaf93f6", "A4Q014":"q1:3cc0bb23c0b92fce",
  "A4Q015":"q1:b88f79e253d1b846", "A4Q016":"q1:ef7e3ea783018da4", "A4Q017":"q1:b07e0d873425fb95", "A4Q018":"q1:d3584356abcab631", "A4Q019":"q1:7f0872f9cd0fb6b8",
  "A4Q020":"q1:a46312efca5c5fee", "A4Q021":"q1:9fdd0eb9874d8ef5", "A4Q022":"q1:8708b4dcd487f6e3", "A4Q023":"q1:f396cbe189f967ca", "A4Q024":"q1:a9f3fcb65d3d1bbf",
  "A4Q025":"q1:e0203136f371f169", "A4Q026":"q1:f0f84ee58500dd36", "A4Q027":"q1:bb5351bc07024363", "A4Q028":"q1:1e7b41256c629d08", "A4Q029":"q1:7b31bef20e74dfed",
  "A4Q030":"q1:304d6b6c6d540dba", "A4Q031":"q1:8a2883b450ca5d9c", "A4Q032":"q1:734303cc9db82745", "A4Q033":"q1:91732e55b2afeaaf", "A4Q034":"q1:9bd67988aae8f9fa",
  "A4Q035":"q1:417252c6a8fe370a", "A4Q036":"q1:8f282af92b52e7b9", "A4Q037":"q1:6db80abdf4ea018b", "A4Q038":"q1:e8b5a2e3ad0b4f4e", "A4Q039":"q1:15b07832eb872be1",
  "A4Q040":"q1:6be7c29a43d73ae4", "A4Q041":"q1:a0d0774e9a758fec", "A4Q042":"q1:f1ffa3d82b3cb330", "A4Q043":"q1:1293f45b80e64070", "A4Q044":"q1:1d978688c86eedaa",
  "A4Q045":"q1:93c6ff53a29c4ffa", "A4Q046":"q1:74953bae00adba15", "A4Q047":"q1:a047833c59983030", "A4Q048":"q1:e862620b1cfd012f", "A4Q049":"q1:bdc63f325d45592a",
  "A4Q050":"q1:f14e47334859abea", "A4Q051":"q1:cd0e1ff37890fb36", "A4Q052":"q1:ece1fd787b423260", "A4Q053":"q1:02dc1fc785317239", "A4Q054":"q1:5dd3c8ef644ecb61",
  "A4Q055":"q1:5601477d29c325c7", "A4Q056":"q1:362882b310f4e612", "A4Q057":"q1:8bfbd6fee52a2d7e", "A4Q058":"q1:83d9558ddb62ea9d", "A4Q059":"q1:2f86d30b23a72cb4",
  "A4Q060":"q1:c3901e95b35e319e", "A4Q061":"q1:a74578bd94599f12", "A4Q062":"q1:7abe08fe50ae2c14", "A4Q063":"q1:96000d02f937e127", "A4Q064":"q1:e4ddfc84b502438b",
  "A4Q065":"q1:81e49143c076ecc6", "A5Q001":"q1:79ee66ef73ecc7a0", "A5Q002":"q1:a1a4d14fe4f15afa", "A5Q003":"q1:cbdf279e0dc5d4ec", "A5Q004":"q1:558be06f17e8f278",
  "A5Q005":"q1:11b171dcc879b7b3", "A5Q006":"q1:b03fbc5996785333", "A5Q007":"q1:eec78d9e46328071", "A5Q008":"q1:0492891ab2c18ad2", "A5Q009":"q1:9bfb0a0b812d14ad",
  "A5Q010":"q1:532471e8c5b4d777", "A5Q011":"q1:1471ae6eede21d34", "A5Q012":"q1:0c3f036ddbb3c67e", "A5Q013":"q1:1d6ededa0215ca3b", "A5Q014":"q1:3f7a088dbfe3f586",
  "A5Q015":"q1:e8bc51102d0271b8", "A5Q016":"q1:068819dfae77672e", "A5Q017":"q1:e4e942165a9481f9", "A5Q018":"q1:6142c7c4f068f585", "A5Q019":"q1:b951f0e41e96aff8",
  "A5Q020":"q1:193b6cbb8f2530a6", "A5Q021":"q1:f20b74e446853c3f", "A5Q022":"q1:89415b7860d48158", "A5Q023":"q1:8b8d73ab6ea99ac9", "A5Q024":"q1:c263bee64ced70fa",
  "A5Q025":"q1:769b826e5353d741", "A5Q026":"q1:66560a078a8fc44a", "A5Q027":"q1:8e05c423ed3c4ab8", "A5Q028":"q1:51b1e847ea9b83e9", "A5Q029":"q1:cb1650197e3ec673",
  "A5Q030":"q1:a91d4a395bf382a8", "A5Q031":"q1:06a36fc5b9effe4f", "A5Q032":"q1:c92f24760357dda1", "A5Q033":"q1:374c19d889749b7f", "A5Q034":"q1:0f167edc73b2b015",
  "A5Q035":"q1:4b0c65f809e4ec76", "A5Q036":"q1:3ff4bfc75ba0031b", "A5Q037":"q1:853db10c14922577", "A5Q038":"q1:ddca288981b306e4", "A6Q001":"q1:1c1199695403109c",
  "A6Q002":"q1:d3859a0b453b2a7e", "A6Q003":"q1:fd520ec6d2f22a42", "A6Q004":"q1:6c6483cc6c624942", "A6Q005":"q1:4964e4495c1678e6", "A6Q006":"q1:78c59e7db1630b52",
  "A6Q007":"q1:b98fcf425ef2c9f8", "A6Q008":"q1:b80cb1b338c416fb", "A6Q009":"q1:7da0018d6ab0ee1f", "A6Q010":"q1:b177946863c2e116", "A6Q011":"q1:1530d7f5b9d862f8",
  "A6Q012":"q1:c85fd883da3932ff", "A6Q013":"q1:959a7f543a8266ac", "A6Q014":"q1:142f26192017c91a", "A6Q015":"q1:fc25e92a5241dce1", "A6Q016":"q1:932ebeadca508374",
  "A6Q017":"q1:ea34eb167e9f6ed0", "A6Q018":"q1:c4e74cbc1ccb994d", "A6Q019":"q1:c859ebcb446bb447", "A6Q020":"q1:e44eadbc993b701a", "A6Q021":"q1:d7bd359bdf27a25a",
  "A6Q022":"q1:91425249d6aee7c8", "A6Q023":"q1:d4b2f7bad0e21124", "A6Q024":"q1:8b8740802f06d3e6", "A6Q025":"q1:35e52960fb8030ec", "A6Q026":"q1:beda1a761c08a3f1",
  "A6Q027":"q1:942d4c29b4abbeb6", "A6Q028":"q1:333bb8eaede97692", "A6Q030":"q1:c9d7fcf9cd3bb2c3", "A6Q031":"q1:723eee835ab3d5c9", "A6Q032":"q1:730354e92bf505e8",
  "B1Q001":"q1:28dd860ba816b11c", "B1Q002":"q1:e8a51f84132743ba", "B1Q003":"q1:b6ee26eb51085832", "B1Q004":"q1:374fbc679cc40f1e", "B1Q005":"q1:fec1510107d37145",
  "B1Q006":"q1:bad20a53a734a020", "B1Q007":"q1:08d635423f021f5c", "B1Q008":"q1:3a56e521787a24ea", "B1Q009":"q1:d888c9fec75b7869", "B1Q010":"q1:824f47c805016f8d",
  "B1Q011":"q1:7e15165a0dcc14d6", "B1Q012":"q1:d156756ad82cd019", "B1Q013":"q1:38f6b12fd30ef6d0", "B1Q014":"q1:75c674fbfecfa146", "B1Q015":"q1:46217685c5194981",
  "B1Q016":"q1:59131a4fd852d016", "B1Q017":"q1:348d884bb4e2db0d", "B1Q018":"q1:cd5372371f53b77e", "B1Q019":"q1:cbaabb797684f228", "B1Q020":"q1:c51d3d8a7fd5ba4d",
  "B1Q021":"q1:cb18c9604a8be3f8", "B1Q022":"q1:16e0edc2d929f06e", "B1Q023":"q1:008b730ea6adde4b", "B1Q024":"q1:d6e7f031054fccf5", "B1Q025":"q1:fc69eecb6e661b63",
  "B1Q026":"q1:036939d1162808f4", "B1Q027":"q1:9200e24e21169c60", "B1Q028":"q1:4b61647a97ea50c0", "B1Q029":"q1:0c2642549e586a50", "B1Q030":"q1:a00a99b653b194b9",
  "B1Q031":"q1:4825f4e459d03a59", "B1Q032":"q1:0b7dea8588928039", "B1Q033":"q1:8ad9d0b26ec582b0", "B1Q034":"q1:bff83790554e692e", "B1Q035":"q1:5536a2c7d28722b6",
  "B1Q036":"q1:138ba2039f367005", "B1Q037":"q1:c91443d059b36128", "B1Q038":"q1:4f0278b869bf5b24", "B1Q039":"q1:6a6ff2f943bb9b26", "B1Q040":"q1:c99288abc85cb3e8",
  "B1Q041":"q1:d43202a8c5c27ec1", "B1Q042":"q1:17840a9db6629264", "B1Q043":"q1:632e20085903accf", "B1Q044":"q1:1640dd5d74d626d8", "B1Q045":"q1:41e22c0219927ebe",
  "B1Q046":"q1:f18199edad1fe2fd", "B1Q047":"q1:fd5123d3a46f9975", "B1Q048":"q1:183c0de1471ef9cc", "B1Q049":"q1:6cd6f45688c993b8", "B1Q050":"q1:7a62ef1f07598e6b",
  "B1Q051":"q1:c505333c41976c46", "B1Q052":"q1:1ead4929b1521fd2", "B1Q053":"q1:03eed3e439ea2732", "B1Q054":"q1:cf67175e40418280", "B1Q055":"q1:b097bf5a64d3cdd8",
  "B1Q056":"q1:b9cc665ad04e99f8", "B1Q057":"q1:fbb672b72a0ce9e4", "B1Q058":"q1:18cdf6ba1d6796c4", "B1Q059":"q1:1df67e62d53eaad8", "B1Q060":"q1:bccccb8352cc32cd",
  "B1Q061":"q1:878d51a896908f22", "B1Q062":"q1:2d52b5dceacef04d", "B1Q063":"q1:33089a5d465f2aff", "B1Q064":"q1:e3081f1cba4b366d", "B1Q065":"q1:dc7c79b82511bb30",
  "B1Q066":"q1:969622222070b803", "B1Q067":"q1:bff528d24a0a334f", "B1Q068":"q1:6f255c32d69d252c", "B1Q069":"q1:33f639cac6702008", "B1Q070":"q1:0a69da18bf96a6e2",
  "B1Q071":"q1:b10b2ae996af9e5a", "B1Q072":"q1:d3b9bf157e2c47d8", "B1Q073":"q1:3bf3ab7684ed9320", "B1Q074":"q1:22bdbffde2cdd7ca", "B1Q075":"q1:0fa64f17a2a9679b",
  "B1Q076":"q1:8fdd07ede2540bf8", "B1Q077":"q1:42cdf9e5ec590dd5", "B2Q001":"q1:d4e22743b5b5f8fc", "B2Q002":"q1:41ae9a67c0a69f4e", "B2Q003":"q1:6f725d9c732b28e2",
  "B2Q005":"q1:7ab41df7beea0267", "B2Q006":"q1:e00c8694e9babf04", "B2Q007":"q1:6ef69473739b726d", "B2Q008":"q1:8083123f5a09bbb4", "B2Q009":"q1:b852f294adbb6d37",
  "B2Q010":"q1:63bc831e90a280d1", "B2Q011":"q1:6aed3d012e563c79", "B2Q012":"q1:34d7d47b3aa75ca3", "B2Q013":"q1:dacb100b983479e8", "B2Q014":"q1:2d8fc095c5e115f8",
  "B2Q015":"q1:341d276ec190cb64", "B2Q016":"q1:e0e55ff74b47e165", "B2Q017":"q1:2b5d2bd52efd0565", "B2Q018":"q1:1c62daa2c1e39945", "B2Q019":"q1:3f1531aeaf38cfd1",
  "B2Q020":"q1:598f184d54ee8cb0", "B2Q021":"q1:85da19a7baeb8b38", "B2Q022":"q1:c888aac8e877bcf5", "B2Q023":"q1:2adc8acffe9e43af", "B2Q024":"q1:181c0f154798b1bb",
  "B2Q025":"q1:7c06e2b6fece1aee", "B2Q026":"q1:47d869dc21e11599", "B2Q027":"q1:ffa5546c9a12dbb1", "B2Q028":"q1:fa4f909ab5346390", "B2Q029":"q1:9b74a1f7ddb3f3ee",
  "B2Q030":"q1:9a695fcddc1e0cd0", "B3Q001":"q1:0dade71ee1bbaa10", "B3Q002":"q1:fb52edda8efd87ba", "B3Q003":"q1:c7dbce1359b82b38", "B3Q004":"q1:f4bcad36aa0ea637",
  "B3Q005":"q1:6709189ef2e50cb0", "B3Q006":"q1:4e845adbc8eecf96", "B3Q007":"q1:f8c0f9381890aab6", "B3Q008":"q1:94866af72f8ada24", "B3Q009":"q1:2a4936470371751d",
  "B3Q010":"q1:1bccec94a779c1e8", "B3Q012":"q1:1cdf07b3db724655", "B3Q013":"q1:7a8a12f1d16b1467", "B3Q014":"q1:ce1022b09d61b08a", "B3Q015":"q1:03df56de92ed9419",
  "B3Q016":"q1:d7d56f917f612f50", "B3Q017":"q1:51d78c7f6f28f9ae", "B3Q018":"q1:1177dbb21b23eb12", "B3Q019":"q1:e93879451ef039a5", "B3Q020":"q1:633b2ac0c2686fd4",
  "B3Q021":"q1:ec691e4a752165ad", "B3Q022":"q1:27af3e944ef3216b", "B3Q023":"q1:0dcdff50332741c1", "B3Q024":"q1:269f0fafa1005aed", "B3Q025":"q1:393d759c8555a32f",
  "B3Q026":"q1:029569f496ec9396", "B3Q027":"q1:7e8da5c19d7801a5", "B3Q028":"q1:d649ff71323ea588", "B3Q029":"q1:7d41b59bb3a97012", "B3Q030":"q1:649d50ba8ac3a22f",
  "B3Q031":"q1:9e39b0fd01ec6c59", "B3Q032":"q1:5e6da5c20b27d66e", "B3Q033":"q1:4785dfec7019d09e", "B3Q034":"q1:d3285b41f63e647e", "B3Q035":"q1:06fbf7bff76b1e95",
  "B3Q036":"q1:236a67193b1e8061", "B3Q037":"q1:bbc1c027bec5e7d1", "B3Q038":"q1:2c01cd5cbff347b7", "B3Q039":"q1:a762dd99083cc233", "B3Q040":"q1:bb6e60a74f810dfd",
  "B3Q041":"q1:199ec33b8eade047", "B3Q042":"q1:41734e8afdc9b84b", "B3Q043":"q1:33080799e76471ae", "B3Q044":"q1:9e87327e6b4b2713", "B3Q045":"q1:5274364cdfe34639",
  "B3Q047":"q1:9e71e54f74b91717", "B3Q048":"q1:416cf98539a5f31f", "B3Q049":"q1:f35119a312bc32af", "B3Q051":"q1:141a73ee597fa3d7", "B3Q052":"q1:9cf3b156c1ce2304",
  "B3Q053":"q1:7ccb6c716d8bcff9", "B3Q054":"q1:69727012aadff68b", "B3Q055":"q1:1ed729843c2fbd8c", "B3Q056":"q1:73d8010b967b3437", "B3Q057":"q1:68ad64a352254ae8",
  "B3Q058":"q1:b9dd6500de6bcc35", "B3Q059":"q1:70b0269bb136fb46", "B3Q060":"q1:0ef4d13480aaae39", "B3Q061":"q1:bd1a5012854b423b", "B3Q062":"q1:1513eae5d637a21c",
  "B3Q063":"q1:d53850fb47eacd9e", "B3Q064":"q1:4bc799dae89bc246", "B3Q065":"q1:05cfbc76b00d82ee", "B3Q066":"q1:27b0d6ae870783ad", "B3Q067":"q1:9199285ab9ff7c00",
  "B3Q068":"q1:120887cd6b41ca1c", "B3Q069":"q1:5c66b0a1bf35d463", "B3Q070":"q1:d25ea075eaeeebef", "B4Q001":"q1:e5e2d300ff5754d8", "B4Q002":"q1:c3c46625a4a4ce7a",
  "B4Q003":"q1:f9c54bac04417a8d", "B4Q004":"q1:0edb7f053a9cf9c3", "B4Q005":"q1:9a98fb5bd3a78db1", "B4Q006":"q1:6664d1d0db5c2463", "B4Q007":"q1:6d0cf8e7919986d2",
  "B4Q008":"q1:f44cfe6ad6105e6f", "B4Q009":"q1:9d14946e350ab0fa", "B4Q010":"q1:af9be96f05ba660a", "B4Q011":"q1:e28e340c0ae7767d", "B4Q012":"q1:9e54391fe3b79a49",
  "B4Q013":"q1:0f09d91fc8086d3f", "B4Q014":"q1:df4c431fbbe5489b", "B4Q015":"q1:143a98f57a78c6f3", "B4Q016":"q1:9f70fd6e4d5cdd17", "B4Q017":"q1:07efa7931d3c9af3",
  "B4Q018":"q1:929c6abdd8464b8d", "B4Q019":"q1:06e9483a35ada8a6", "B4Q020":"q1:511d9f8b03fef17d", "B4Q021":"q1:1f0ff8ce9d109fcb", "B4Q022":"q1:0f479e34d9bb1768",
  "B4Q023":"q1:3f167c791ccdbae5", "B4Q024":"q1:2bea1e4105f5d281", "B4Q025":"q1:85651ee95869efe9", "B4Q026":"q1:9d7554e41f609efb", "B4Q027":"q1:4c768247a4fe5b79",
  "B4Q028":"q1:2fcd0438b1ef2828", "B4Q029":"q1:1a7b1bb116d5f231", "B4Q030":"q1:8b1aa33b2f314091", "B4Q031":"q1:feb4deb04f6a44d1", "B4Q032":"q1:a6811dc9c457797d",
  "B4Q033":"q1:3de2a58334b30581", "B4Q034":"q1:0811bc3ac2ee0a1a", "B4Q035":"q1:a9ef221d673ce468", "B4Q036":"q1:806ac7caff746a8e", "B4Q037":"q1:e27b28f62dbf6df1",
  "B4Q038":"q1:8594aa227d2fa1b2", "B4Q039":"q1:b81b7759fbf86a08", "B4Q040":"q1:dc5c7b8a6916a141", "B4Q041":"q1:1df8ff4863e6dd24", "B4Q042":"q1:9bd234eabe277027",
  "B4Q043":"q1:bf21a207c6b6b46f", "B4Q044":"q1:73f089b12da99160", "B4Q045":"q1:bba5c01f94fefa98", "B4Q046":"q1:b0200488124fc5c0", "B4Q047":"q1:d9f8585df61e40d0",
  "B4Q048":"q1:68f1534856b2542a", "B4Q049":"q1:abbdb75daa8a55e3", "B4Q050":"q1:e9f70598b4773535", "B4Q051":"q1:977145e67084a9f8", "B4Q052":"q1:4058eca2dfc423bf",
  "B4Q053":"q1:255432133a8574ac", "B4Q054":"q1:3c69515223b1986a", "B4Q055":"q1:5ecb1b84081a8f14", "B4Q056":"q1:81e2b2a9ee7db489", "B4Q057":"q1:7d9bdfb7e75ee66c",
  "B4Q058":"q1:10dc2988f4cdb5f3", "B4Q059":"q1:96a178a51a861197", "B4Q060":"q1:412b9839120cb08a", "B4Q061":"q1:064af11997f70fbd", "B4Q062":"q1:46805d63c859f2b9",
  "B4Q063":"q1:4a403f141c62deb0", "B4Q064":"q1:bb889a239c36048c", "B4Q065":"q1:26ae36b4a3378de7", "B4Q066":"q1:bd1c465df15b8cb4", "B4Q067":"q1:c5947ad5f0773bf6",
  "B4Q068":"q1:7a2a70c59e265522", "B5Q001":"q1:51e03ffe2e6f323d", "B5Q002":"q1:a7f7545bd04fd6d2", "B5Q003":"q1:be130523c48e922b", "B5Q004":"q1:cf83aed49c82d621",
  "B5Q005":"q1:f86b14824dbadba8", "B5Q006":"q1:6e02540f9d32616f", "B5Q007":"q1:8e06b0b89ba80ce2", "B5Q008":"q1:bb14743bb068d464", "B5Q009":"q1:8110ca7922c9850a",
  "B5Q010":"q1:df4e6bcdd5f371ce", "B5Q011":"q1:fbe6b04c3fe5a01a", "B5Q012":"q1:833b5f3fbf6cecd3", "B5Q013":"q1:3e9b2a3788a83701", "B5Q014":"q1:8ba2d203b8c839ec",
  "B5Q015":"q1:26d5c648157c41b9", "B5Q016":"q1:04d6805154b73d91", "B5Q017":"q1:748b632132383976", "B5Q018":"q1:9a1dad403810fbcd", "B5Q019":"q1:887b6063e5f01cba",
  "B5Q020":"q1:11a64175da863548", "B5Q021":"q1:eefd4247afce0ed5", "B5Q022":"q1:ac491dfe9af9f8d2", "B5Q023":"q1:4de11a5d555be825", "B5Q024":"q1:20fae966043a9db6",
  "B5Q025":"q1:6c3f256647d010b3", "B5Q026":"q1:bc624c9e239cae00", "B5Q027":"q1:d5ccdb0f05998d7d", "B5Q029":"q1:1448f4d5af12d1ec", "B5Q030":"q1:ebffefe29c6c39f8",
  "B5Q031":"q1:3d78d5ac2c5d90e8", "B5Q032":"q1:8e0ef6170ee69a76", "B5Q033":"q1:5c14152874da7c12", "B5Q034":"q1:195a88ad176be52a", "B5Q035":"q1:d7dca67273bd67df",
  "B5Q036":"q1:33f005958c540ad3", "B5Q037":"q1:bbc0b4fb56e8ca3e", "B5Q038":"q1:df968f1f2d9e7844", "B5Q039":"q1:08a1148f1b46bcd7", "B5Q040":"q1:f94ff7731f0d36bd",
  "B5Q041":"q1:f38c8d057d45534f", "B5Q042":"q1:db8ef573f54b8d1d", "B5Q043":"q1:029f9ff699d80520", "B5Q044":"q1:53cc63143f6cfb09", "B5Q045":"q1:4a3e3af0a5f7a8f8",
  "B5Q046":"q1:28652d1e1b5b24d3", "B5Q047":"q1:9481768938e5fdb9", "B5Q048":"q1:9ee6c9d93b220630", "B5Q049":"q1:17bbf92a17b782d9", "B5Q050":"q1:531e7f3a2ff56a9c",
  "B5Q051":"q1:1052f4a2665e6a56", "B5Q054":"q1:bc4644e3b4f84ba0", "B5Q056":"q1:a215da484673ef60", "B6Q001":"q1:202901c7a27a21d2", "B6Q002":"q1:8faa675f63fac3aa",
  "B6Q003":"q1:383a59d87a863553", "B6Q004":"q1:59309348af438389", "B6Q005":"q1:2fb604ca4c05921b", "B6Q006":"q1:f399107533c4f555", "B6Q007":"q1:56aabfee08710c7e",
  "B6Q008":"q1:8e4552f44fa73e57", "B6Q009":"q1:d92d90503933815f", "B6Q010":"q1:0464ad4ae8ab1ab1", "B6Q011":"q1:7b4f6bbd9fb731ac", "B6Q012":"q1:57da183cc6aba67b",
  "B6Q013":"q1:15afb12de3b1cb00", "B6Q014":"q1:f77824932270a097", "B6Q015":"q1:23a51ffcf30dfffa", "B6Q016":"q1:87dc03bec45fa5bd", "B6Q017":"q1:151c125e2487f79c",
  "B6Q018":"q1:f621f5c9a4c6b07f", "B6Q019":"q1:1aaec82f4c9b341b", "B6Q020":"q1:ed3d6b000a015ae2", "B6Q021":"q1:2fe7e4c031e835a9", "B6Q022":"q1:d66d386228cf60d8",
  "B6Q023":"q1:146bda6b9f7d0b06", "B6Q024":"q1:a0c731e6793ce640", "B6Q025":"q1:c6f72fd639b663ac", "B6Q026":"q1:44981dfe61b0ecfc", "B6Q027":"q1:ff1b0700845ba112",
  "B6Q029":"q1:c9492d4d0b213f91", "B6Q030":"q1:1f90039ec7f93994", "B6Q031":"q1:ee9f7b053d01526d", "B6Q032":"q1:74886d2c07bd0f7c", "B6Q033":"q1:da21eb82a21f7c44",
  "B6Q035":"q1:45f1a9141914a07f", "B6Q036":"q1:9c3b74e0bf25b5fa", "B6Q037":"q1:7dd149eb4e8cd6e8", "B6Q038":"q1:d2435d804bcd7ed0", "B6Q039":"q1:fbb575a8d0211445",
  "B6Q040":"q1:9bb97f7749b0d8fd", "B6Q041":"q1:737bca1435c71759", "B6Q042":"q1:5793872d2566ccec", "B6Q043":"q1:5e741ee7d916d5d1", "B6Q044":"q1:20296499f89fd1d6",
  "B6Q045":"q1:1d39616f3a7f162d", "B6Q046":"q1:1726e2ac942ce56b", "B6Q047":"q1:435d81abcaa5ba0f", "B6Q048":"q1:6f0c1e603ed022fc", "B6Q049":"q1:130a81134240c427",
  "B6Q050":"q1:92e3ce2cd04585ec", "B6Q051":"q1:a8377492a57ff94f", "B6Q052":"q1:5d2d977b9d1ab06b", "B6Q053":"q1:dffab2fed7b026cf", "B6Q054":"q1:c019537de7cb00d8",
  "B6Q055":"q1:223f2d359a73b42b", "B6Q056":"q1:f96f38b812767b22", "B6Q057":"q1:047304d1d9c576e5", "B6Q058":"q1:6656101fe85f3fe1", "B6Q059":"q1:43c6af5589086c40",
  "B6Q060":"q1:fe2be6174d28d952", "B6Q061":"q1:d310f7a217636bd8", "B6Q062":"q1:282a2902bd0311f8", "B6Q063":"q1:874328bf52aa51fd", "B6Q064":"q1:038d50c1f3ac8b7e",
  "B6Q066":"q1:65303a8c42e0c622", "C1Q001":"q1:ff5297e11f27f0fe", "C1Q002":"q1:e90c8ec871636307", "C1Q003":"q1:002cc0ce33ea4600", "C1Q004":"q1:c641cb61ee15ab6e",
  "C1Q005":"q1:73eb8222efa60a21", "C1Q006":"q1:df2d87fbb7424ab7", "C1Q007":"q1:2f48bc4ecf2bb6f7", "C1Q008":"q1:318505176364282f", "C1Q009":"q1:e3ac5c9712db7128",
  "C1Q010":"q1:ab0a19c15b154a2d", "C1Q011":"q1:aff057f1ecbda774", "C1Q012":"q1:325c42e90089d94c", "C1Q013":"q1:7a649fc5e74c9372", "C1Q014":"q1:db37c14d8200e90f",
  "C1Q015":"q1:11d209c53e3fd327", "C1Q016":"q1:c81b03cc7cb59e02", "C1Q017":"q1:fa0cb22dffdc36f4", "C1Q018":"q1:48f2823017e8f263", "C1Q019":"q1:17b705b7e48369db",
  "C1Q020":"q1:f8837d49c3944021", "C1Q021":"q1:f4bad72401c4afe0", "C1Q022":"q1:e5e02b506aca5239", "C1Q023":"q1:cd494fed32ebc0ab", "C1Q024":"q1:570c507f7f9ab7da",
  "C1Q025":"q1:97b4fb031eb99e0b", "C1Q026":"q1:51aa84d8d79bab07", "C1Q027":"q1:9d1df0467076bd22", "C1Q028":"q1:ecf9e69fa226a43c", "C1Q029":"q1:ef5be30bb16c68aa",
  "C1Q030":"q1:dc80e86cb4696e3c", "C1Q031":"q1:a7459af9459b70ad", "C1Q032":"q1:194bee0341abef62", "C1Q033":"q1:303ec25a44c20fe4", "C1Q034":"q1:8ab690ad497d0b4c",
  "C1Q035":"q1:eaec6b586b782eec", "C1Q036":"q1:ea910c0f6c80adff", "C1Q037":"q1:6cdc4148938e5048", "C1Q038":"q1:1a0face7cbd59424", "C1Q039":"q1:363afd37f8347af8",
  "C1Q040":"q1:b49257742d37f269", "C1Q041":"q1:6c362a0983bd5115", "C1Q042":"q1:0722bfd88429bf7d", "C1Q043":"q1:f2f10711e3d64458", "C1Q044":"q1:a5ccfb2ce8a9fa2a",
  "C1Q045":"q1:cf870c75f0576104", "C1Q046":"q1:a10c75c3e3d62341", "C1Q047":"q1:9bbb7261c7314fe0", "C1Q048":"q1:6c48a6850d5bea42", "C1Q049":"q1:97eb8a6a138ee2d8",
  "C1Q050":"q1:0ce63414abcac229", "C1Q051":"q1:d845cc6d6b9db294", "C1Q052":"q1:d502b74069d015c4", "C1Q053":"q1:1297d395bf7002a5", "C1Q054":"q1:eeae25d118de102e",
  "C1Q055":"q1:df22bc7afb73ac4a", "C1Q056":"q1:f79debab2e8a489e", "C1Q057":"q1:99e50cc0c0f1c54f", "C1Q058":"q1:3ab8ae1b5c360d07", "C1Q059":"q1:d4c12b2f528dd07a",
  "C1Q060":"q1:5a665200fc548c12", "C1Q061":"q1:7804562644277d9a", "C1Q062":"q1:98944edb41e8634d", "C1Q063":"q1:4be0b47484be2f30", "C1Q064":"q1:e40927697e3c67f3",
  "C1Q065":"q1:a0c46835071cfef0", "C1Q066":"q1:b975b12e36d90005", "C1Q067":"q1:cafaf357dd8ce7e9", "C1Q068":"q1:4a1ba36b0e89105b", "C1Q069":"q1:8b228f73827e1188",
  "C1Q070":"q1:57b375353287324d", "C1Q071":"q1:53b62db317fcd73b", "C1Q072":"q1:50e945bfe23c49fe", "C1Q073":"q1:178264c0b52726f5", "C1Q074":"q1:892e5fac4d35ccfd",
  "C1Q075":"q1:42bfa628ce2fd30a", "C1Q076":"q1:ec9b797ca82ff43e", "C1Q077":"q1:e3255387a03b86ad", "C1Q078":"q1:74f3077390cae7b2", "C1Q079":"q1:3bdb4c19379f8dda",
  "C1Q080":"q1:051e862f0cb99341", "C2Q001":"q1:86894e4e358633e8", "C2Q002":"q1:18ffd5c36000eb0d", "C2Q003":"q1:06131ca74e1ca656", "C2Q004":"q1:82963b40e1eef202",
  "C2Q005":"q1:f327370f416be90f", "C2Q006":"q1:525705dbb1ae0852", "C2Q007":"q1:c07d66ac9b705f1a", "C2Q008":"q1:b8718752acfee012", "C2Q009":"q1:cd1e36e12602971e",
  "C2Q010":"q1:01a5f56b4b6678f4", "C2Q011":"q1:290dcee5aee78e19", "C2Q012":"q1:a23ef15493de045b", "C2Q013":"q1:7bba22a5352a11d4", "C2Q014":"q1:dca2210bf457d65a",
  "C2Q015":"q1:77f69ca3ad0e195c", "C2Q016":"q1:b86aa45fecbb564a", "C2Q017":"q1:caf6cf352d960c77", "C2Q018":"q1:1a12329638ddaa30", "C2Q019":"q1:df12b01191f78993",
  "C2Q020":"q1:7c5f64e226e7f1b8", "C2Q021":"q1:4817fa360880e4d5", "C2Q022":"q1:282d9271bcb027d4", "C2Q023":"q1:735b9dba84a17465", "C2Q024":"q1:81d0de0b426bd505",
  "C2Q025":"q1:abd46cf31b271ea0", "C2Q026":"q1:f6ce9827d60fb6d5", "C2Q027":"q1:8b50485d1e58a9f6", "C2Q028":"q1:ec5193ce9b7dd1c9", "C2Q029":"q1:9af25e1d676df6d2",
  "C2Q030":"q1:68d4fff70176aabc", "C2Q031":"q1:d37253141f8a0d45", "C2Q032":"q1:b9ba441881f4c814", "C2Q033":"q1:73fbeb21a110de89", "C2Q034":"q1:440d29c50c39e128",
  "C2Q035":"q1:5325d395deecd147", "C2Q036":"q1:2c4bd0828d0832e1", "C2Q037":"q1:4c2a6be6494f786a", "C2Q038":"q1:34bfd8822c829b82", "C2Q039":"q1:5a19e5c5ca73ae76",
  "C2Q040":"q1:1859565bf9aebf7e", "C2Q041":"q1:3218baee748ee94d", "C2Q042":"q1:cb3594540f16e9dc", "C2Q043":"q1:0aeb18db4a52ed74", "C2Q044":"q1:ea31c71bcfaced9f",
  "C2Q045":"q1:e6fdea74f2812fa7", "C2Q046":"q1:d932c871a651df22", "C2Q047":"q1:dc37babeb66c94b5", "C2Q048":"q1:cb25d57704ac5b92", "C2Q049":"q1:7a675ffcbc5d430f",
  "C2Q050":"q1:ecc8faace5f080c2", "C2Q051":"q1:5c1f938169d10b45", "C2Q052":"q1:a6a1d7124e25836c", "C2Q053":"q1:921806f46064fc3d", "C2Q054":"q1:0181114fb59b5a93",
  "C2Q055":"q1:b5dddb9554869c74", "C2Q056":"q1:ba6c09beedd1ab7e", "C2Q057":"q1:53880f857e69c436", "C2Q058":"q1:3d5595a94d4fb6f9", "C2Q059":"q1:5f8e9d1998226de4",
  "C2Q060":"q1:90f7441e9cc6ee29", "C2Q061":"q1:01777b826f947f8e", "C2Q062":"q1:8f1c924ff47d7af1", "C2Q063":"q1:4a4e2b22766bcbdb", "C2Q064":"q1:ad0b067951f4f0b9",
  "C2Q065":"q1:c15f1d390e226025", "C2Q066":"q1:2e81f5b074ae7a99", "C2Q067":"q1:32521abb7e66cbd4", "C2Q068":"q1:ede38c67511e4945", "C2Q069":"q1:9af6b396bab65159",
  "C2Q070":"q1:f3108baf27ca1756", "C2Q071":"q1:74a57db74c579822", "C2Q072":"q1:ffdb7e48249ceee2", "C2Q073":"q1:40e8a04ef50fa5fe", "C2Q074":"q1:5f9a54c8d94cc94b",
  "C2Q075":"q1:eeeb6b1907a73337", "C2Q076":"q1:92a9a8d06befb5e8", "C2Q077":"q1:4013def480bc32ee", "C2Q078":"q1:fe87465f1d5fb19d", "C2Q079":"q1:fab0907afcf0ff63",
  "C2Q080":"q1:9bbbecab2fe4bcb5", "C3Q001":"q1:6dd2db9222019c9a", "C3Q002":"q1:8561245035a84d68", "C3Q003":"q1:30ee528134fedf9b", "C3Q004":"q1:e24d371fbdb2e6da",
  "C3Q005":"q1:7b009c64aac5a252", "C3Q006":"q1:530d6025c127d0e8", "C3Q007":"q1:1faef4ee0ae79691", "C3Q008":"q1:b655b18e0d4ceb96", "C3Q009":"q1:000f3c2d25b221a5",
  "C3Q010":"q1:3393bb1dad65293c", "C3Q011":"q1:1c7849b4c8674189", "C3Q012":"q1:7931b594c5e73dac", "C3Q013":"q1:6a6a69713a1361ae", "C3Q014":"q1:aa52ff31661d3f26",
  "C3Q015":"q1:a9a0afa1b1d59c2b", "C3Q016":"q1:7cac511dbbed0dc7", "C3Q017":"q1:a17f1f8783d5205d", "C3Q018":"q1:08adf3973457ba34", "C3Q019":"q1:bf86f33087db2906",
  "C3Q020":"q1:8e9feedf2b9b8808", "C3Q021":"q1:5efffcbbfd75c164", "C3Q022":"q1:52bb761b027070a9", "C3Q023":"q1:a1f9a946d37496c1", "C3Q024":"q1:fcfd5ff7b3442715",
  "C3Q025":"q1:fce74d2776b7ed74", "C3Q026":"q1:41e732afd4d806d0", "C3Q027":"q1:b539ca5fb1e0dcb7", "C3Q028":"q1:9eced205e51829d5", "C3Q029":"q1:5840d5d9885766a3",
  "C3Q030":"q1:dea05f15b5bc74ad", "C3Q031":"q1:d943d51acf0f833c", "C3Q032":"q1:2eb5257caf7f0c64", "C3Q033":"q1:3aceb958e426b8f3", "C3Q034":"q1:bd34f706fdca5040",
  "C3Q035":"q1:295c803da407fd2c", "C3Q036":"q1:89929b942960b4b8", "C3Q037":"q1:b39048adbcd1a294", "C3Q038":"q1:1473f3fa1874f0e9", "C3Q039":"q1:a52c6abeaba7a8d6",
  "C3Q040":"q1:e8eb4061a07b9faa", "C3Q041":"q1:19590ac5bf37346b", "C3Q042":"q1:f2958b39d5686446", "C3Q043":"q1:d1329517710a575b", "C3Q044":"q1:37c4974b9b6d6cac",
  "C3Q045":"q1:dcb7b4716a61c32e", "C3Q046":"q1:667fcc7b74cf21a4", "C3Q047":"q1:06989c3eab657934", "C3Q048":"q1:ebbee51b2782d361", "C3Q049":"q1:1695c3dd1ae10513",
  "C3Q050":"q1:d350c994fe350646", "C3Q051":"q1:fe71af1156f65791", "C3Q052":"q1:c84ea2e9848e9cfe", "C3Q053":"q1:7e5f386085c00d6a", "C3Q054":"q1:23529e30ff7f3ae1",
  "C3Q055":"q1:0a251d2cad7f70b3", "C3Q056":"q1:160b4899c681d771", "C3Q057":"q1:7ceeba3e7d5bc059", "C3Q058":"q1:a7b008b7f573174e", "C3Q059":"q1:03ccbcd98d805455",
  "C3Q060":"q1:e6deccfdc61ebcf9", "C3Q061":"q1:77850e4a4605b7b6", "C3Q062":"q1:306bb9b9447d5f9c", "C3Q063":"q1:3e362f7cae3c978f", "C3Q064":"q1:74dd0cb7d7e647b4",
  "C3Q065":"q1:079ba5f340e0fb2f", "C3Q066":"q1:8dada2c7da4a922d", "C3Q067":"q1:6372487f91133048", "C3Q068":"q1:214d6e6b613ed7df", "C3Q069":"q1:eda8c80fae8a36bb",
  "C3Q070":"q1:85531ee668cc2f63", "C3Q071":"q1:d0fb4400a68840f9", "C3Q072":"q1:ae8b5e615d3616c3", "C3Q073":"q1:23e77b33a9e64a41", "C3Q074":"q1:fb988507bc97ca99",
  "C3Q075":"q1:451aec3582c636fe", "C3Q077":"q1:cb9ccd55e194b206", "C3Q078":"q1:9d493e65f107719f", "C3Q079":"q1:1c1ec0d9ce86e0d2", "C3Q080":"q1:7b29f238f1b1d879",
  "D1Q001":"q1:fa4ec1aa99d16a73", "D1Q002":"q1:a2205f85e952ef6f", "D1Q003":"q1:6674d92b154b184b", "D1Q004":"q1:7a204046789e70aa", "D1Q005":"q1:cf56a4685574c4f3",
  "D1Q006":"q1:a02493b0c5673042", "D1Q007":"q1:bf40621f42eb7e07", "D1Q008":"q1:552193d61fd0e681", "D1Q009":"q1:6d8f6271fc455cad", "D1Q010":"q1:a0a6cea0da2734af",
  "D1Q011":"q1:5962e1acaf4ed2f5", "D1Q012":"q1:0889dfd9739dc356", "D1Q014":"q1:ec23872c48121ed1", "D1Q015":"q1:0b692c2d241c5e37", "D1Q016":"q1:491131171d2456f7",
  "D1Q017":"q1:d6840d52167a9306", "D1Q018":"q1:65c6029a1fdbd6a4", "D1Q019":"q1:a8352d9e18c7293a", "D1Q020":"q1:da10081fd53597bf", "D1Q021":"q1:5b73292ec96a8904",
  "D1Q022":"q1:207b40102930ce20", "D1Q023":"q1:e6bb4308111c6de9", "D1Q024":"q1:c669a3d64c68fbaa", "D1Q025":"q1:bb4c45082a2e3626", "D1Q026":"q1:73917aa0c4819ba2",
  "D1Q027":"q1:8f8a17552cd5bbef", "D1Q028":"q1:7610260a933a16d7", "D1Q029":"q1:9cc29f188b142932", "D1Q030":"q1:ce242b57795357da", "D1Q031":"q1:68fab6225cfda71d",
  "D1Q032":"q1:24e99cd1010a676a", "D1Q033":"q1:fb1b3cc00d7b16ad", "D1Q034":"q1:06432c6812080bc9", "D1Q035":"q1:ade332cdb635d4b8", "D1Q036":"q1:59e7ff84f0798391",
  "D1Q037":"q1:00dfc0c4701a0452", "D1Q038":"q1:f612bc15cf3d46f5", "D1Q039":"q1:a7dfdce116a32dda", "D1Q040":"q1:dcf9acf3729f9983", "D1Q041":"q1:eb45d4350407d3ba",
  "D1Q042":"q1:ebb77abc7f0b8088", "D1Q043":"q1:aaa77c229ed5a545", "D1Q044":"q1:bdcdbfd9c9198a8c", "D1Q045":"q1:b40864057aa9366d", "D1Q046":"q1:b0df0d29d422a640",
  "D1Q047":"q1:032b11af6538ac1a", "D1Q048":"q1:44a2b37f235a4a7f", "D1Q049":"q1:4ea02641aa624ec6", "D1Q050":"q1:1bec1789e3d9f97e", "D1Q051":"q1:b7154bcb7bc4f975",
  "D1Q052":"q1:e9d0ce6b19d53217", "D1Q053":"q1:441d842948dad36c", "D1Q054":"q1:f589211bcfab2c72", "D1Q055":"q1:5d3ba36885dae210", "D1Q056":"q1:30d3af2c1b8129de",
  "D1Q057":"q1:8ce89569992b989f", "D1Q058":"q1:14003a457b1fbe8b", "D1Q059":"q1:9fd062cca2fec9e9", "D1Q060":"q1:6d779f5aa5410308", "D1Q061":"q1:1b5753e0bb1292dc",
  "D1Q062":"q1:4a721907af3d4e64", "D1Q063":"q1:b3775a76eed3e015", "D1Q064":"q1:6185f7e69ec0b2e4", "D1Q065":"q1:c4cf9fcabd1da7ab", "D1Q066":"q1:52b3da9dd23c4b44",
  "D1Q067":"q1:a8727227edf73220", "D1Q068":"q1:7fab79942b167e4f", "D1Q069":"q1:473727b22442c437", "D1Q070":"q1:cbdb6297ffa2207c", "D1Q071":"q1:010a40a2b67faf05",
  "D1Q072":"q1:fb82a5107de95847", "D1Q073":"q1:0bf441e6dfa20fbe", "D1Q074":"q1:867d022c661831e4", "D1Q075":"q1:080bdf83cc4ebaf1", "D1Q076":"q1:816c48b8d528d20b",
  "D1Q077":"q1:c9995b8dcc7c72b2", "D1Q078":"q1:5f8024f0c765efa2", "D1Q079":"q1:adb91d52999e66ed", "D1Q080":"q1:ca73e09e2679e83a", "D1Q081":"q1:c72bb780fddc63e2",
  "D1Q082":"q1:8fbc40b909074840", "D1Q083":"q1:d8b6ac474d31ccf0", "D1Q084":"q1:e6a5020b1b64d7f3", "D2Q001":"q1:448cb05c59325224", "D2Q002":"q1:b827c38439fe243d",
  "D2Q003":"q1:66e1f33b527d9ec6", "D2Q004":"q1:4fd76d5da3c936b6", "D2Q005":"q1:ad1d533a8224c378", "D2Q006":"q1:8beb8b73fcf34fa8", "D2Q007":"q1:7652416cb89c437a",
  "D2Q008":"q1:32e356dd5d782eb2", "D2Q009":"q1:bc1ec0f84312d022", "D2Q010":"q1:ad4cd435b689bab5", "D2Q011":"q1:b670c089aa439f99", "D2Q012":"q1:e88f8db960784051",
  "D2Q013":"q1:4b44223cbe129cac", "D2Q014":"q1:ae392d03ea4d82ab", "D2Q015":"q1:68b04049379d06c6", "D2Q016":"q1:349aeb066a4cdef0", "D2Q017":"q1:b8103a7b1fe889aa",
  "D2Q018":"q1:0832b540b06c502a", "D2Q019":"q1:69d3104b26863f6f", "D2Q020":"q1:9eb1f98091ad3530", "D2Q021":"q1:3fd8a9135f96fadc", "D2Q022":"q1:4464767bc932f4ae",
  "D2Q023":"q1:f2bedae622485dbc", "D2Q024":"q1:4018cdd3f339c56b", "D2Q025":"q1:c364f447a4ca6d9e", "D2Q026":"q1:30113af48215b723", "D2Q027":"q1:2b44f7a095d0df70",
  "D2Q028":"q1:8de088e268f86352", "D2Q029":"q1:babddb6fdf47d0ac", "D2Q030":"q1:91a3ad3b18c72061", "D2Q031":"q1:c1e80e1e819c2c89", "D2Q032":"q1:dec105d9fe853e34",
  "D2Q033":"q1:6ccc5a12d425db09", "D2Q034":"q1:bb19c7963aa13df5", "D2Q035":"q1:a4201e2b2276a47a", "D2Q036":"q1:fdfbd3136e5b2534", "D2Q037":"q1:92fd75e978189f21",
  "D2Q038":"q1:04175db3bd19183f", "D2Q039":"q1:5d17c8b23d9b2526", "D2Q040":"q1:08f274b7e2f91874", "D2Q041":"q1:1e75f8da6a406c09", "D2Q042":"q1:c4d04c6643e6e8e5",
  "D2Q043":"q1:a54bb032f84016b4", "D2Q044":"q1:eb5287dbed11bac6", "D2Q045":"q1:8ec50420d3e30b9d", "D2Q046":"q1:0a2584446c21f0c8", "D2Q047":"q1:da08f6f79b68e5aa",
  "D2Q048":"q1:b3ff901293dfbe95", "D2Q049":"q1:aef95907a5b1887f", "D2Q050":"q1:5c03f3d3f0cf4e53", "D2Q051":"q1:fdf863dcec4d5c8f", "D2Q052":"q1:9a5dc7e80c8643d6",
  "D2Q053":"q1:ac2bcd9831d89ff9", "D2Q054":"q1:510b63bbf57803ae", "D2Q055":"q1:cf18e5e109a39982", "D2Q056":"q1:c9e4564c11a4fefa", "D2Q057":"q1:851476ac0f0509f4",
  "D2Q058":"q1:fa57af6ed9620867", "D2Q059":"q1:03a9932284b7ccf9", "D2Q060":"q1:f5c9a4248bccd48d", "D2Q061":"q1:d8741fb091bccdad", "D2Q062":"q1:00555de6c142d062",
  "D2Q063":"q1:96d515072c311ba7", "D2Q064":"q1:9b5709f77526ec47", "D2Q065":"q1:68d2aacb4a821830", "D2Q066":"q1:4f750563bbb972dd", "D2Q067":"q1:5f161ab1dabede6a",
  "D2Q068":"q1:1333b01c3e8bfc96", "D2Q069":"q1:c6dd742e582cbe62", "D2Q070":"q1:f9e55e44c703d051", "D2Q071":"q1:b13d82b884be43d5", "D2Q072":"q1:9ffa274fadd249fa",
  "D2Q073":"q1:ac70736779a4aa1d", "D2Q074":"q1:8472168fe9995206", "D2Q075":"q1:90e9f8cded2e3634", "D2Q076":"q1:794c09e5513552fc", "D2Q077":"q1:fe6e303520d9da39",
  "D2Q078":"q1:a74ad66ade7dfe0d", "D2Q079":"q1:9e69d43a4670cd75", "D2Q080":"q1:610688a583464667", "D2Q081":"q1:0c4f8d5cd51643e4", "D2Q082":"q1:73ea95bc033b2d1a",
  "D2Q083":"q1:51b7a46dc4ee9f15", "D2Q084":"q1:59f28f07967e264d", "D2Q085":"q1:4095bb885f033d25", "D2Q086":"q1:5e211e00ea7041db", "D2Q087":"q1:889fe595b204fe66",
  "D2Q088":"q1:480a8291f404ffe1", "D2Q089":"q1:34d9bd9e1af03024", "D2Q090":"q1:46ac2c26b37bde04", "E1Q001":"q1:5da72318d8647b88", "E1Q002":"q1:da7841c6b8800a3e",
  "E1Q003":"q1:0f058da3e2d2c0cc", "E1Q004":"q1:c7e26539e0ec3224", "E1Q005":"q1:07a69b79d8eaec75", "E1Q006":"q1:c648429d7ffc30b5", "E1Q007":"q1:8d6c92fd0755a25d",
  "E1Q008":"q1:bc25a91a8ae35755", "E1Q009":"q1:c7245ed70bd02cb0", "E1Q010":"q1:11853c8224d62869", "E1Q011":"q1:20353dba9bf1300e", "E1Q012":"q1:f0c2584ac207cd56",
  "E1Q013":"q1:beca098b54e98125", "E1Q014":"q1:cf5a0536fdf8290b", "E1Q015":"q1:6c07649ef7bf6ec1", "E1Q016":"q1:16f1ef013c58fa16", "E1Q017":"q1:0e8feb478bc17344",
  "E1Q018":"q1:cbf03c634550d461", "E1Q019":"q1:6f3dfebf70d6ed4d", "E1Q020":"q1:3dbccc881b6e5acd", "E1Q021":"q1:987238bd07d9aea5", "E1Q022":"q1:06d6cf44917c68cc",
  "E1Q023":"q1:d6f4ccdbd0269bee", "E1Q024":"q1:2bcab72c3e693863", "E1Q025":"q1:48e3321eef70160f", "E1Q026":"q1:f877c076145bb745", "E1Q027":"q1:4234308f309f063d",
  "E1Q028":"q1:c6c61f97f2f1212d", "E1Q029":"q1:9c6645e9d40b0880", "E1Q030":"q1:64313f4bf9676645", "E1Q031":"q1:f2fee9d43b3f6533", "E1Q032":"q1:3c93fd169156f58d",
  "E1Q033":"q1:43626cc3b5af5de6", "E1Q034":"q1:1a38f4c580ff6b9f", "E1Q035":"q1:e36eab146ecdad67", "E1Q036":"q1:b5e387b6ab04d447", "E1Q037":"q1:6798f478ac49a175",
  "E1Q038":"q1:3b021e57663d2257", "E1Q039":"q1:236c08ba37ec8a45", "E1Q040":"q1:1c3421b8a0eaaf64", "E1Q041":"q1:3f2ce0204e5bbc6f", "E1Q042":"q1:24767d6415a64ce8",
  "E1Q043":"q1:a612f724b762b1c9", "E1Q044":"q1:bb8940f2bbf2bc08", "E1Q045":"q1:4479a1f9ba9db98d", "E1Q046":"q1:3e2e14761a98c24f", "E1Q047":"q1:ce984fc2cd963a55",
  "E1Q048":"q1:fc025053724fa4ea", "E1Q049":"q1:48e3093a13d1665c", "E1Q050":"q1:6f7272800ee827bd", "E1Q051":"q1:a4d9d4b21161467b", "E1Q052":"q1:fc1c6beec0639b2c",
  "E1Q053":"q1:194afa2121017623", "E1Q054":"q1:659a2f3d9880d7eb", "E1Q055":"q1:f51374e0770ef907", "E1Q056":"q1:5fdbd6e246f5313d", "E1Q057":"q1:9497b5a1dfd3fc0b",
  "E1Q058":"q1:cceb0bdb3d024556", "E1Q059":"q1:bd8f3cb789b03472", "E1Q060":"q1:54a572110d8d92d5", "E1Q061":"q1:8e1dda8d31e81aa7", "E1Q062":"q1:1da43ca82351f56b",
  "E1Q063":"q1:4b4dfaea682b9a7e", "E1Q064":"q1:025b45d977d35ff0", "E1Q065":"q1:a1f245b551e0d4e9", "E1Q066":"q1:81c27386e45e7185", "E1Q067":"q1:bac530e1563fcd6a",
  "E1Q068":"q1:d32375fe00e218d6", "E1Q069":"q1:dfac7b54b4b0453e", "E1Q070":"q1:04ced4528dad3ccd", "E2Q001":"q1:60b306b31dda1370", "E2Q002":"q1:30efa0b2bff07833",
  "E2Q003":"q1:7b5feda9b55c7435", "E2Q004":"q1:ca11c0c02d115171", "E2Q005":"q1:ad791a8b035aa059", "E2Q006":"q1:1abe9db95a081e10", "E2Q007":"q1:b19efabf79a45d43",
  "E2Q008":"q1:03ce3cb76639821d", "E2Q009":"q1:c3896fa421314901", "E2Q010":"q1:2524d444323747d7", "E2Q011":"q1:7b598a03dd34d7c9", "E2Q012":"q1:8c76e5acbcef4e61",
  "E2Q013":"q1:4ad4332bc7e5caa8", "E2Q014":"q1:4e75cb0d3ef524ed", "E2Q015":"q1:a448f8a16c6b95d8", "E2Q016":"q1:cdc50d5f218b38e2", "E2Q017":"q1:e9dac974d150dc8d",
  "E2Q018":"q1:d63d6a261cb09bc8", "E2Q019":"q1:d92af48b960952b5", "E2Q020":"q1:34d9c03a1940bc58", "E2Q021":"q1:2beab21c95449438", "E2Q022":"q1:e018d97ebe1b72f6",
  "E2Q023":"q1:31151a4ae25bee7d", "E2Q024":"q1:60c0e55a93e26825", "E2Q025":"q1:e5d55330ad1f29e1", "E2Q026":"q1:7a2ade83b372a81f", "E2Q027":"q1:5fe4ff8bb4a5af5d",
  "E2Q028":"q1:f956d82b36192dda", "E2Q029":"q1:d905438fff9c1817", "E2Q030":"q1:680d4bc7c0131828", "E2Q031":"q1:ba72f024043d022a", "E2Q032":"q1:7d397ddff8957d93",
  "E2Q033":"q1:d6c70556e4ce8b99", "E2Q034":"q1:19116fda25930fac", "E2Q035":"q1:989f0673b56051e8", "E2Q036":"q1:f5ded83e3902b90f", "E2Q037":"q1:f85c2c5ad6cef609",
  "E2Q038":"q1:162b6aa5e1f94aeb", "E2Q039":"q1:41b45855299e8100", "E2Q040":"q1:f6b58886cdb72215", "E2Q041":"q1:904b578393e64be3", "E2Q042":"q1:5426050481951790",
  "E2Q043":"q1:b0a619d835849c08", "E2Q044":"q1:e58716a5190519f3", "E2Q045":"q1:f2c43e57ba27bb11", "E2Q046":"q1:0cf0008dd8b7cb62", "E2Q047":"q1:62abd4a872b3d754",
  "E2Q048":"q1:9916a760cd77bf0e", "E2Q049":"q1:2ff8c4d33302ddaf", "E2Q050":"q1:40279c061d87b4fc", "E2Q051":"q1:ef80d340985f5ec2", "E2Q052":"q1:bdc080f0d53f34b9",
  "E2Q053":"q1:85b795eabf2e0c46", "E2Q054":"q1:8d938fe04a57d150", "E2Q055":"q1:a2d2c40840bf2e47", "E2Q056":"q1:54c5a9eb46f1c330", "E2Q057":"q1:62a2889edc0f13bf",
  "E2Q058":"q1:a40f4599159e80f7", "E2Q059":"q1:b466106096db79b4", "E2Q060":"q1:d5cd5579aee692ce", "E2Q061":"q1:c5b2eda3f9a8fff8", "E2Q062":"q1:3d1fd8cae4b43311",
  "E2Q063":"q1:50f3d746a714a097", "E2Q064":"q1:c6cb559f9faa6a38", "E2Q065":"q1:f9b1dcabfe761a5c", "E2Q066":"q1:b26ff8fa4369756b", "E2Q067":"q1:e3c1660a42ccf2e1",
  "E2Q068":"q1:59ab9205d6e48559", "E2Q069":"q1:e3e289b8b7981025", "E2Q070":"q1:4556084212a32463", "E3Q001":"q1:753f2e25e2a596e2", "E3Q002":"q1:a4ad841699455c0b",
  "E3Q003":"q1:b5c409b0405ac1bc", "E3Q004":"q1:ebfd76a32cbf4dd6", "E3Q005":"q1:7c753adc00b1420f", "E3Q006":"q1:85e3d912cf067766", "E3Q007":"q1:16360e83138023c0",
  "E3Q008":"q1:9b18db5e1ba35f85", "E3Q009":"q1:c41cefdd75d75e12", "E3Q010":"q1:682657c42415ef9e", "E3Q011":"q1:e3bbd192056fb918", "E3Q012":"q1:3ed2bde08c1a62cc",
  "E3Q013":"q1:89cf9e87e09c3905", "E3Q014":"q1:b49d5a0c84f8f85a", "E3Q015":"q1:3ae97636a4b4fb7e", "E3Q016":"q1:96f738e7aeca8103", "E3Q017":"q1:56b50834416da154",
  "E3Q018":"q1:b708a2e634ff6b01", "E3Q019":"q1:be8f02ceba3122a6", "E3Q020":"q1:c3e39e29b48ba5b0", "E3Q021":"q1:61e7f9d9c1085ed5", "E3Q022":"q1:9fe3c0c04d2938f0",
  "E3Q023":"q1:8d5d7bdd6241496a", "E3Q024":"q1:bc5791f98dee51e8", "E3Q025":"q1:c5f0a7c38d8f949c", "E3Q026":"q1:ceb2abf95f7dfa6e", "E3Q027":"q1:ba27c294dd2934af",
  "E3Q028":"q1:83c182c29cb40718", "E3Q029":"q1:519fe4609febc3e7", "E3Q030":"q1:9a3f4a7c6228056b", "E3Q031":"q1:394e8869b62c4e0f", "E3Q032":"q1:a3b89ffde88aa025",
  "E3Q033":"q1:83043c2a42580e06", "E3Q034":"q1:65b753a7eff9044c", "E3Q035":"q1:6e2a1f3692499714", "E3Q036":"q1:fee3bbdedb90a56f", "E3Q037":"q1:efd8142d5e56011c",
  "E3Q038":"q1:c0f6585db1b2b5f9", "E3Q039":"q1:2bba2c2bf9ce30f1", "E3Q040":"q1:70ff5a68093964b0", "E3Q041":"q1:56c019b27ed6968a", "E3Q042":"q1:e5fde3fc30754fbd",
  "E3Q043":"q1:7b5292358a2e50d5", "E3Q044":"q1:cc6ed2da279ca198", "E3Q045":"q1:060591517123ed73", "E3Q046":"q1:8dc24b67e8b708b3", "E3Q047":"q1:87ed1871e6b089f1",
  "E3Q048":"q1:89c42834423974be", "E3Q049":"q1:91d422d54bbe2d21", "E3Q050":"q1:26b091eebc382958", "E3Q051":"q1:e13e5b20043f31d3", "E3Q052":"q1:5b749918b4c13ed2",
  "E3Q053":"q1:c19fe1b24c423720", "E3Q054":"q1:ff4fa8e223715ff3", "E3Q055":"q1:91c811416ce81384", "E3Q056":"q1:826d0d7e3494a3e7", "E3Q057":"q1:8286cf416967d5d9",
  "E3Q058":"q1:bdcfe68901fa82f2", "E3Q059":"q1:030c992668104162", "E3Q060":"q1:6c853ac8431d7607", "E4Q001":"q1:24ef67de90f6c424", "E4Q002":"q1:c4a8821196c4e377",
  "E4Q003":"q1:88b0640d9404a0e2", "E4Q004":"q1:95327892c29558a9", "E4Q005":"q1:addb5fc00fe2211f", "E4Q006":"q1:c98d81f65d3d0e4c", "E4Q007":"q1:6f2a41cf755b158c",
  "E4Q008":"q1:e44f862b85e4e7da", "E5Q001":"q1:e233a7904b486a09", "E5Q002":"q1:b00f92647f52319c", "E5Q003":"q1:b16474ce9554aaad", "E5Q004":"q1:895826fcbe983376",
  "F1Q001":"q1:54c28fe6ed08f5e3", "F1Q002":"q1:8802a2d28fd5a1c8", "F1Q003":"q1:2df44e957799e0d4", "F1Q004":"q1:86cb53d4a41f9c08", "F1Q005":"q1:090461d6d39f4acc",
  "F1Q006":"q1:1dc90886643ee4b5", "F1Q007":"q1:c6a658e2989dcbf4", "F1Q008":"q1:f090d65553c04d25", "F1Q009":"q1:9471da7671c438d8", "F1Q010":"q1:2f6aa734e188c6d1",
  "F1Q011":"q1:b5adf5a497dadb2a", "F1Q012":"q1:f5323c513480f5cc", "F1Q013":"q1:5e3a1ed5d82e7064", "F1Q014":"q1:1d7f459c17cd8648", "F1Q015":"q1:4e0369ee90add004",
  "F1Q016":"q1:e6ee13b769ac8c94", "F1Q017":"q1:3dde7ca28e0d9df5", "F1Q018":"q1:b70e7a6b62aafcfb", "F1Q019":"q1:0a423dfc370e3a77", "F1Q020":"q1:b266ef6a9884c2d8",
  "F1Q021":"q1:fe00127fa598d0e0", "F1Q022":"q1:bfbba4b51c7b55ab", "F1Q023":"q1:323e01f6fcc34785", "F1Q024":"q1:1e36fc3abcb2d5d2", "F1Q025":"q1:8ad24fb567037e5b",
  "F1Q026":"q1:267deca727308a59", "F1Q027":"q1:d1df23b6f9fc31fd", "F1Q028":"q1:07178f56ba74ebf1", "F1Q029":"q1:9918fc88ca0ec070", "F1Q030":"q1:9dd32c0cd72c7aca",
  "F1Q031":"q1:65c3302d74b51345", "F1Q032":"q1:e575065b0eb3b70b", "F1Q033":"q1:18df7ab78532749c", "F1Q034":"q1:1428b2c51a0eaad2", "F1Q035":"q1:ad8874490a816f9d",
  "F1Q036":"q1:3967c3f87b8511db", "F1Q037":"q1:587c926d83fd0303", "F1Q038":"q1:bbc733cb45e60070", "F1Q039":"q1:7f0d3acd7fe63a01", "F1Q040":"q1:32ac27709cd1739b",
  "F1Q041":"q1:23df62c250038e5e", "F1Q042":"q1:4b4405294b424f55", "F1Q043":"q1:c631e365881f5c1b", "F1Q044":"q1:38d6962459a8623a", "F1Q045":"q1:4f63ceabfb0d04f1",
  "F2Q001":"q1:9d3a2e53fb425840", "F2Q002":"q1:445a92431aa7c278", "F2Q003":"q1:320a40367355f601", "F2Q004":"q1:62fcea6f8ebc146d", "F2Q005":"q1:2002e6a4d3d638d9",
  "F2Q006":"q1:bd5a5166c79b7d4a", "F2Q007":"q1:8e97fdd80b931d4c", "F2Q008":"q1:461e20e997a91951", "F2Q009":"q1:2191f550d83da812", "F2Q010":"q1:94d708fca921f087",
  "F2Q011":"q1:90eca6380259dd5a", "F2Q012":"q1:a12d518f4e180b9c", "F2Q013":"q1:1c376db9e8281121", "F2Q014":"q1:ad58b94fe333174c", "F2Q015":"q1:26e5f45faccaed3e",
  "F2Q016":"q1:e1523ce3913fd4fe", "F2Q017":"q1:1e8ba1317572066a", "F2Q018":"q1:3578ded2f3da76ec", "F2Q019":"q1:5fbef2f79dae79f0", "F2Q020":"q1:a992c33bf806a2b7",
  "F2Q021":"q1:b1319f71cf6cffd7", "F2Q022":"q1:fc752563f621cff3", "F2Q023":"q1:af29d22d66628473", "F2Q024":"q1:afbaef3303dffd30", "F2Q025":"q1:bbad3d0944d1bd7f",
  "F2Q026":"q1:830d4d95462ef386", "F2Q027":"q1:70856764d0c6bac0", "F2Q028":"q1:d01dc2012a77a0d1", "F2Q029":"q1:2ce152698f855cb4", "F2Q030":"q1:b2bf3f54db438247",
  "F2Q031":"q1:8cc0132a7e2a8a9c", "F2Q032":"q1:baf02b15384a0efd", "F2Q033":"q1:8121ec3e6aa05d14", "F2Q034":"q1:1df90b5637e7a327", "F2Q035":"q1:fa8ae5b45efcec71",
  "F2Q036":"q1:40d5900edd2d5bf0", "F2Q037":"q1:9e86851efe1689e3", "F2Q038":"q1:85fb46543bc94985", "F2Q039":"q1:14aa9733dfb79aa1", "F2Q040":"q1:704d0e1ca273971d",
  "F2Q041":"q1:db71eac4c7b47f12", "F2Q042":"q1:a8cda8597d3628e8", "F2Q043":"q1:cb075de4dce4e44c", "F2Q044":"q1:582c0d8713038544", "F2Q045":"q1:a24ecc0e41b34871",
  "F2Q046":"q1:7afd983b369b0b39", "F2Q047":"q1:068e7ba5a51ad68a", "F2Q048":"q1:27fc1afb24eebf3c", "F2Q049":"q1:cb2408a0ab513669", "F2Q050":"q1:96a9c4df7d10d52a",
  "F2Q051":"q1:b8ad400d59c37682", "F2Q052":"q1:ddbec79f4a50c17b", "F2Q053":"q1:9b31e1cde980086f", "F2Q054":"q1:a7425393e9debecf", "F2Q055":"q1:06e5d1d9dae791c1",
  "F2Q056":"q1:38145b9e92684029", "F2Q057":"q1:aec82e4501097971", "F2Q058":"q1:62b4c0a74d20c83e", "F2Q059":"q1:133d3a96077de1ad", "F2Q060":"q1:4ddbd91432953ab9",
  "F2Q061":"q1:693f95bc5f24864a", "F2Q062":"q1:257fa033cfe1dbab", "F2Q063":"q1:98a9ecd30fc8da74", "F2Q064":"q1:2565e78f18398b92", "F2Q065":"q1:f961edc1efa343f3",
  "F2Q066":"q1:1d27fbdf46e50882", "F2Q067":"q1:08da0a94d7892c69", "F2Q068":"q1:f4b42aab458b6eab", "F2Q069":"q1:da8b098afb3d9c21", "F2Q070":"q1:0f82e3f326a42cbe",
  "F2Q071":"q1:1bf7a959d25992e3", "F2Q072":"q1:5780c4b88140479e", "F2Q073":"q1:3424692233e9e4b5", "F2Q074":"q1:d6ef65950d395ba5", "F2Q075":"q1:98734803f64c82d4",
  "F2Q076":"q1:1ae64f2d54de777c", "F2Q077":"q1:51e9772feb6cf8d2", "F2Q078":"q1:3592907918610fbd", "F2Q079":"q1:137d39d8b37d41bc", "F2Q080":"q1:fad2f7ec7317ec17",
  "F3Q001":"q1:dba4e571b688b7e9", "F3Q002":"q1:0de72c4e209fa2f1", "F3Q003":"q1:0cbe2726e82737ac", "F3Q004":"q1:0e001c989518b729", "F3Q005":"q1:d68f43ca14d8e63e",
  "F3Q006":"q1:c8417474fc5f5d4f", "F3Q007":"q1:ac56643786c4c809", "F3Q008":"q1:be20c883cca213b0", "F3Q009":"q1:d94ffe35f947932e", "F3Q010":"q1:c05a3c6a0fa0e5ea",
  "F3Q011":"q1:83bfdfcc8fedb071", "F3Q012":"q1:ab97e492f2421100", "F3Q013":"q1:641868a32f7dddd2", "F3Q014":"q1:5d8f4515ff1143ed", "F3Q015":"q1:85467d61da471a92",
  "F3Q016":"q1:7a14904b025e984f", "F3Q017":"q1:3ba56945cb0b2496", "F3Q018":"q1:9f5a5949107a235b", "F3Q019":"q1:93da4a54563db054", "F3Q020":"q1:722f227b1e3c88dc",
  "F3Q021":"q1:0a6c9e34a67c7808", "F3Q022":"q1:488cc0e7ac36fe13", "F3Q023":"q1:5508d118184a91e0", "F3Q024":"q1:e5678f81793afa2e", "F3Q025":"q1:bbbc3c36663cba32",
  "F3Q026":"q1:9bd502322055c045", "F3Q027":"q1:5f4e959b47c576c4", "F3Q028":"q1:fc62b0dc713779ba", "F3Q029":"q1:fcdc24b573fadf55", "F3Q030":"q1:eb26a87b9bdef726",
  "F3Q031":"q1:a80979035d5f96d7", "F3Q032":"q1:bb3156ad84d342a7", "F3Q033":"q1:8e45bb7e533d8235", "F3Q034":"q1:c2fffcf05dc3bfd3", "F3Q035":"q1:7be250c9014d4878",
  "F3Q036":"q1:d65ae9fa1d5d0716", "F3Q037":"q1:559dcab5e745602a", "F3Q038":"q1:808c7dc35d566076", "F3Q039":"q1:66964e2249454e41", "F3Q040":"q1:ee57e8e4a8af21d8",
  "F3Q041":"q1:f34e831f202a9a0c", "F3Q042":"q1:b8f662c97bc4d4f0", "F3Q043":"q1:0a00e32dfaafa169", "F3Q044":"q1:85a7b3ea5f667fc7", "F3Q045":"q1:d785d897e10e8df6",
  "F3Q046":"q1:5b39920d56c20ecc", "F3Q047":"q1:79d445eecab15994", "F3Q048":"q1:5838f571a99d40ea", "F3Q049":"q1:3ea275a0ab532a28", "F3Q050":"q1:0e69542a03b330fb",
  "F3Q051":"q1:217b8e15a1753266", "F3Q052":"q1:9f4d54e75b6a0545", "F3Q053":"q1:929389f3095618b3", "F3Q054":"q1:4170d53cde8390e7", "F3Q055":"q1:97002db69566d114",
  "F3Q056":"q1:ee1f3fff64272734", "F3Q057":"q1:d8918d8767321668", "F3Q058":"q1:157c0ed096e36867", "F3Q059":"q1:86f442309300e9c1", "F3Q060":"q1:ad7a7f7650a4c967",
  "F3Q061":"q1:401cee9082cb3d02", "F3Q062":"q1:36b5d28ee8d7756f", "F3Q063":"q1:60e59a618345f381", "F3Q064":"q1:3b71861c71ce410f", "F3Q065":"q1:f1795f89e1c4be0d",
  "F3Q066":"q1:00fbe77ce67d5368", "F3Q067":"q1:d22ef39da10cf914", "F3Q068":"q1:395883adea5f77f1", "F3Q069":"q1:85be45bbf108633f", "F3Q070":"q1:ee5e884032ff9570",
  "F3Q071":"q1:24ddc536a76f4385", "F3Q072":"q1:0d2550c387833581", "F3Q073":"q1:c7a0a08dac9d8fbd", "F3Q074":"q1:95ac9fc69599d70d", "F3Q075":"q1:0661f26ac7deef2c",
  "F3Q076":"q1:9572f5daadde03cc", "F3Q077":"q1:bebc1a68b8befe9f", "F3Q078":"q1:d8a2c4c0dea07821", "F3Q079":"q1:fd08f9b9d0d6a95d", "F3Q080":"q1:85584556c91a9d96",
  "F3Q081":"q1:7679ca0e0df6636e", "F3Q082":"q1:3db856e1ac6c7d55", "F3Q083":"q1:03107ffadf3e65a3", "F3Q084":"q1:f73278450770767c", "F3Q085":"q1:35e8a86614e2130f",
  "F3Q086":"q1:e829fa56a34423b2", "F3Q087":"q1:6a2e118212373a2f", "F3Q088":"q1:69de1956bf3cee4c", "F3Q089":"q1:c8dda11739dc74db", "F3Q090":"q1:4a2796d6193199e5",
  "F4Q001":"q1:566d977ccbb3bf0b", "F4Q002":"q1:1d23ea88bef0c44a", "F4Q003":"q1:74477d80d40cd9c1", "F4Q004":"q1:91ea9e7abf3ae77d", "F4Q005":"q1:df78d4df76a35f5b",
  "F4Q006":"q1:e9e564b732b83c30", "F4Q007":"q1:d5b2d275c4085202", "F4Q008":"q1:d64704cfd7fc9463", "F4Q009":"q1:fe979ff0b9d2d1cc", "F4Q010":"q1:7676d0e19ed832a3",
  "F4Q011":"q1:897b98f832819dbe", "F4Q012":"q1:6371fed35ee7bca8", "F4Q013":"q1:f9cf7b4b4cc5f1c2", "F4Q014":"q1:33bea1dd5de6e773", "F4Q015":"q1:38050c6d48d106a7",
  "F4Q016":"q1:bd665151b68ff10c", "F4Q017":"q1:2aa05d2ffbe82e52", "F4Q018":"q1:3b9ab46afda2fd66", "F4Q019":"q1:c00f36403e12dece", "F4Q020":"q1:94abc354b001dbb7",
  "F4Q021":"q1:1fd9679f0279dd3d", "F4Q022":"q1:9306ecf79e463632", "F4Q023":"q1:1cdd528dea92df6d", "F4Q024":"q1:87727b69488dc153", "F4Q025":"q1:6f66c4313c56f35d",
  "F4Q026":"q1:53b57337515921df", "F4Q027":"q1:becffefc80f9f0c6", "F4Q028":"q1:38ff04dd4672efb3", "F4Q029":"q1:3e8d9fe5aeee58cb", "F4Q030":"q1:6cee90203b54179b",
  "F4Q031":"q1:8785c9b166ea6387", "F4Q032":"q1:c5763c5dbb49c49d", "F4Q033":"q1:ba46191da55c1a2d", "F4Q034":"q1:48fba5e52e9c0605", "F4Q035":"q1:e4ef387561819172",
  "F4Q036":"q1:4b4f16880a7ce197", "F4Q037":"q1:eb608855d4d656fe", "F4Q038":"q1:3c523b1d9da44f75", "F4Q039":"q1:23626c23469114af", "F4Q040":"q1:fadf2e43e26de353",
  "F4Q041":"q1:0170e519e00f631e", "F4Q042":"q1:be35ab52076c7324", "F4Q043":"q1:3ec4c8d5484c9364", "F4Q044":"q1:e7028b228e6b36ca", "F4Q045":"q1:cdcafd6fe3e8a6a6",
  "F4Q046":"q1:6e43380a037da240", "F4Q047":"q1:bd8f1bef887923c2", "F4Q048":"q1:684b41f1665c5609", "F4Q049":"q1:5c7ca73bbcbf81d2", "F4Q050":"q1:8e130cff09176f6e",
  "F4Q051":"q1:656ad28b00a6263d", "F4Q052":"q1:c75fbb27d1369b54", "F4Q053":"q1:97bfb30d219c7b52", "F4Q054":"q1:42639223790319ed", "F4Q055":"q1:09bb51aff450cafe",
  "F4Q056":"q1:82a8cbe4a10a8141", "F4Q057":"q1:e179b53c74eeac66", "F4Q058":"q1:144704b9ee322a01", "F4Q059":"q1:fac2d3686444b494", "F4Q060":"q1:1bc1afd186910267",
  "F4Q061":"q1:22fed71e365a93b7", "F4Q062":"q1:e1352ab61617610f", "F4Q063":"q1:7f694cc277642125", "F4Q064":"q1:0d7ed8fa0cd5a59c", "F4Q065":"q1:43cc18ce41539046",
  "F4Q066":"q1:f8077502d68a1f31", "F4Q067":"q1:d8c82dfeb2932724", "F4Q068":"q1:d5544740865f5d33", "F4Q069":"q1:53295b710e459329", "F4Q070":"q1:57d95276e7de6a70",
  "F4Q071":"q1:46b42fde790820fe", "F4Q072":"q1:3e2f0ca8038c94d1", "F4Q073":"q1:50b51a3fd82aa2a5", "F4Q074":"q1:3c5441d0ddab0419", "F4Q075":"q1:4e687ef85ffccef4",
  "F4Q076":"q1:a3ce3eefd473bae2", "F4Q077":"q1:4613539e21243cfb", "F4Q078":"q1:8efc6c544b3c82c8", "F4Q079":"q1:9535c0c55c3112a1", "F4Q080":"q1:83251c7f21a80a6b",
  "F4Q081":"q1:14e841323f511564", "F4Q082":"q1:1b927d51d22c1b99", "F4Q083":"q1:eb10639c67983c49", "F4Q084":"q1:dfa4bd7f75b94cb7", "F4Q085":"q1:c7eaab327e591fc7",
  "F4Q086":"q1:86ab4038ab92aa1a", "F4Q087":"q1:bfb03305d1bec154", "F4Q088":"q1:d416fb7e8400b263", "F4Q089":"q1:7d9044ab1b6f73d2", "F4Q090":"q1:bf83531a9dbb6b87",
  "F4Q091":"q1:d7aaf71270f3810d", "F4Q092":"q1:86faf3842d8c550a", "F4Q093":"q1:e59328dcbf622605", "F4Q094":"q1:4a4519bddce1c344", "F4Q095":"q1:3790a22938284f38",
  "F4Q096":"q1:e45ab4da27ac6bc7", "F4Q097":"q1:63c7286a09086e46", "F4Q098":"q1:ecc2848b2ce0370e", "F4Q099":"q1:61acbbc1126f3c0b", "F4Q100":"q1:e1b49e72a5976217",
  "F5Q001":"q1:da406a8c9b3119b3", "F5Q002":"q1:d826dab897be690c", "F5Q003":"q1:3b698b46c37cd10c", "F5Q004":"q1:44a725d6e4865d91", "F5Q005":"q1:1cb92c1f7961387c",
  "F5Q006":"q1:239a619c8e948982", "F5Q007":"q1:a76bf4a3fac5d70f", "F5Q008":"q1:bb7e569771f87e36", "F5Q009":"q1:a7297fecd93be1a5", "F5Q010":"q1:713991f43dd4cde6",
  "F5Q011":"q1:27d7c19f1ffaccaa", "F5Q012":"q1:62a2ba1a0f282aa8", "F5Q013":"q1:538050bf16ad99da", "F5Q014":"q1:0714207bc9b78b31", "F5Q015":"q1:768d8466738650ab",
  "F5Q016":"q1:a7de24a4bf3a0d70", "F5Q017":"q1:6c9a17fe06c12212", "F5Q018":"q1:9bf6d4090e41d6d7", "F5Q019":"q1:b2d68fc995d627d8", "F5Q020":"q1:1bc81b05b677a228",
  "F5Q021":"q1:38993ed3a6ce99f9", "F5Q022":"q1:35e9ee6c45fef660", "F5Q023":"q1:ce8a751baf194948", "F5Q024":"q1:4509e195a1a44abe", "F5Q025":"q1:876d37483dcdea5d",
  "F5Q026":"q1:7af2e6b7a43e73fd", "F5Q027":"q1:1807b62809db05d2", "F5Q028":"q1:a9f05046739c9710", "F5Q029":"q1:dada5bfd5d8855c3", "F5Q030":"q1:aad837d1c867fe40",
  "F5Q031":"q1:0ff5059c605a86ce", "F5Q032":"q1:44cbf5989a36674b", "F5Q033":"q1:32531286e93cabcf", "F5Q034":"q1:314176eb35b20790", "F5Q035":"q1:7c2cb15dc87c0a93",
  "F5Q036":"q1:ae8109758d839d25", "F5Q037":"q1:deb43cd9b5b8c26d", "F5Q038":"q1:85686f996ead6956", "F5Q039":"q1:210eb445b25cec4d", "F5Q040":"q1:65b7b709459e0cff",
  "F5Q041":"q1:ddeb276bf65852fb", "F5Q042":"q1:b94c678d3c7ee53a", "F5Q043":"q1:c4aa10dae7792baf", "F5Q044":"q1:7debeabd024b4b8e", "F5Q045":"q1:283e5ac336a63147",
  "F5Q046":"q1:ff3b2878a3a8e53f", "F5Q047":"q1:c76e8395310d9d9b", "F5Q048":"q1:9646506073092568", "F5Q049":"q1:1e1d52df95940f6c", "F5Q050":"q1:6a72354b698d72e4",
  "F5Q051":"q1:5407ddb77487c4e2", "F5Q052":"q1:ff25de92d425d129", "F5Q053":"q1:7dd9f76f386c080e", "F5Q054":"q1:c72aa7bcc1a7052b", "F5Q055":"q1:a3e2f062df316f9b",
  "F5Q056":"q1:90f8e9d9064e2109", "F5Q057":"q1:f6c35f047a6daf7b", "F5Q058":"q1:968f48f3b38b506c", "F5Q059":"q1:5d64f9b61d161edd", "F5Q060":"q1:c37f59353f00f90a",
  "F5Q061":"q1:03f23a5069ba8314", "F5Q062":"q1:e3766dfd1cd75b18", "F5Q063":"q1:c85e179245cbf9e3", "F5Q064":"q1:e7b0bcec2dce9c74", "F5Q065":"q1:ce837c5dcc57a989",
  "F5Q066":"q1:cf2670b3117b229b", "F5Q067":"q1:7b76093fcdc27a66", "F5Q068":"q1:98d02b527bcdac13", "F5Q069":"q1:18aa4110f4a1f864", "F5Q070":"q1:c85945a089746d23",
  "F5Q071":"q1:e77934b2557d0258", "F5Q072":"q1:f3cb6a1c3e83bcac", "F5Q073":"q1:646a4d43d3405bf4", "F5Q074":"q1:f5500b9668d3631f", "F5Q075":"q1:4f388b5725a19c12",
  "F5Q076":"q1:5d4d9f4271bdf894", "F5Q077":"q1:b401229a2c155e2e", "F5Q078":"q1:c6bc200fb55f6ac3", "F5Q079":"q1:240831407754be54", "F5Q080":"q1:a2ac223420fe7e06",
  "F6Q001":"q1:65b08590f19e47f3", "F6Q002":"q1:bd58b2e05eee226e", "F6Q003":"q1:b86c075651d7f7a1", "F6Q004":"q1:734f8683f0e3c520", "F6Q005":"q1:4d58ac5cbf9c38fa",
  "F6Q006":"q1:49faed8a805875ab", "F6Q007":"q1:ff78d7b48eaf58e8", "F6Q008":"q1:ed098b86a675ea80", "F6Q009":"q1:21f14fc3f35f95c2", "F6Q010":"q1:1c951aa53887d800",
  "F6Q011":"q1:f31c63a25a6f93ad", "F6Q012":"q1:ef06f17d1a894479", "F6Q013":"q1:0eb4e14b3c375e03", "F6Q014":"q1:b9835bca1da07b01", "F6Q015":"q1:8961844caf0066c5",
  "F6Q016":"q1:6769862144abbb52", "F6Q017":"q1:222d692d71f5952e", "F6Q018":"q1:484e0056ccacab8b", "F6Q019":"q1:c1cd80c34818b487", "F6Q020":"q1:b2dece83cfd4c5d7",
  "F6Q021":"q1:2619870d4582d248", "F6Q022":"q1:7cb31e6592372c75", "F6Q023":"q1:f396c9b990afbfef", "F6Q024":"q1:c4256988a4d2f69c", "F6Q025":"q1:d6a68faa0011664e",
  "F6Q026":"q1:116d86cab8f0a548", "F6Q027":"q1:c8eb551a05dab034", "F6Q028":"q1:ae63d28dfc2506da", "F6Q029":"q1:e2cbb9c173c4e02d", "F6Q030":"q1:d7cffa155a2fe15b",
  "F6Q031":"q1:6921047a6c25d6af", "F6Q032":"q1:7257d0a714c06cd3", "F6Q033":"q1:54983dbdec0decfa", "F6Q034":"q1:38f110cabf581a2d", "F6Q035":"q1:e75b423d6f03ca92",
  "F6Q036":"q1:6594e48645b4fc47", "F6Q037":"q1:dcda946191391a14", "F6Q038":"q1:3f511c65097d04b4", "F6Q039":"q1:18bbbec234e00801", "F6Q040":"q1:9264382f02cfa5e6",
  "F6Q041":"q1:25459cd472a8acef", "F6Q042":"q1:775ccdca924e326a", "F6Q043":"q1:4a0f9df0545cbac3", "F6Q044":"q1:600410b75f7c4e46", "F6Q045":"q1:eef97a73ee5a54a3",
  "F6Q046":"q1:bff7bae8771da7aa", "F6Q047":"q1:dc48acda185ee918", "F6Q048":"q1:3cc5f1ba21912c95", "F6Q049":"q1:c02dc146412be9d3", "F6Q050":"q1:ffbc884c70b116c3",
  "F6Q051":"q1:62ad42b00bbaf8d7", "F6Q052":"q1:7b73014e65f801cf", "F6Q053":"q1:6b029224857512ce", "F6Q054":"q1:389f8df3cf7bd6b4", "F6Q055":"q1:207d76356bca8a25",
  "F6Q056":"q1:899a6200b8a69019", "F6Q057":"q1:0ebe395a80d760c0", "F6Q058":"q1:ded24af0d8f159fd", "F6Q059":"q1:554d2a66c3de411d", "F6Q060":"q1:940b01aa4e3f69a7",
  "F6Q061":"q1:71533dcbf0a7979a", "F6Q062":"q1:fe2111aa547b4b30", "F6Q063":"q1:d387b1d4803f9de5", "F6Q064":"q1:5a0dadf79dc6c765", "F6Q065":"q1:8bea5e6dab4b28d6",
  "F7Q001":"q1:d76a2e52f5f3d546", "F7Q002":"q1:6493b09f060f259e", "F7Q003":"q1:88b3db259b4ddd92", "F7Q004":"q1:70b7953d45d612f7", "F7Q005":"q1:6dba38d278b6e19b",
  "F7Q006":"q1:55f3d3d0e4e0c07f", "F7Q007":"q1:ad9864c2dd874aaa", "F7Q008":"q1:8a32928b156bcaa1", "F7Q009":"q1:b8a99afe14063cdd", "F7Q010":"q1:a7a28dbb3ec205d6",
  "F7Q011":"q1:66b06c0664dc6af8", "F7Q012":"q1:88d75f5da02df889", "F7Q013":"q1:46a53c9d0d5eb100", "F7Q014":"q1:233fbf51dadbd905", "F7Q015":"q1:0ee63a81e54fb14a",
  "F7Q016":"q1:4b4eb0bfb4592cbb", "F7Q017":"q1:8f11cb22e929e538", "F7Q018":"q1:a6a43e41ad858e33", "F7Q019":"q1:6389d5aa59e1c427", "F7Q020":"q1:a774755a4e978708",
  "F7Q021":"q1:e83a3b8f3b376298", "F7Q022":"q1:629a66b1bb6720ec", "F7Q023":"q1:0a1945aca0f9859a", "F7Q024":"q1:bd8dffe99d48eb22", "F7Q025":"q1:78541435573c0a9e",
  "F7Q026":"q1:331f658da8b19a74", "F7Q027":"q1:1b1f7e2b02b0d37a", "F7Q028":"q1:9cec03e05acc6b82", "F7Q029":"q1:fe3a71cb5f7be081", "F7Q030":"q1:9cc0707d306ff9dd",
  "F7Q031":"q1:91d19a1e03ab495f", "F7Q032":"q1:9a3aa5946dd22a2a", "F7Q033":"q1:76842f0f2c8cd255", "F7Q034":"q1:a630fb88e8f6fadc", "F7Q035":"q1:355ecb529f8ab2f1",
  "F7Q036":"q1:9d9fdf89201ad218", "F7Q037":"q1:82ea386c3e2bea7e", "F7Q038":"q1:944a20b5a369d93d", "F7Q039":"q1:3286aefa0f7e3743", "F7Q040":"q1:22f03ced40eed51d",
  "F7Q041":"q1:123fac337308e906", "F7Q042":"q1:71ace5b726b7c319", "F7Q043":"q1:167817b1e83c1a78", "F7Q044":"q1:f60740340f309933", "F7Q045":"q1:ab8999812903ee0d",
  "F7Q046":"q1:641ba75089eceb81", "F7Q047":"q1:23b43231733e3feb", "F7Q048":"q1:e0200ccb9f730ee0", "F7Q049":"q1:b5d42eedeaa0a463", "F7Q050":"q1:4a35b3ff7e91c4e5",
  "F7Q051":"q1:b7fc1684255795f2", "F7Q052":"q1:7fe7b86810b09af8", "F7Q053":"q1:0ff6e5a8f732bdc2", "F7Q054":"q1:67f7f0bf13ae9620", "F7Q055":"q1:46b2e2f8af384c97",
  "F7Q056":"q1:169fd08c5f618a3c", "F7Q057":"q1:388d19254ce8cdec", "F7Q058":"q1:c4ee2daf5568d6d1", "F7Q059":"q1:08bebe2184ae572f", "F7Q060":"q1:546d191272d6d092",
  "F7Q061":"q1:ad09308318b264ca", "F7Q062":"q1:c4795275afb9ca9d", "F7Q063":"q1:d32e54457ea26bf2", "F7Q064":"q1:c73a56bbb94a9a24", "F7Q065":"q1:2a22c9c73f26582e",
  "F7Q066":"q1:feec84a59da11e75", "F7Q067":"q1:b619da625d6eb492", "F7Q068":"q1:41a0116607220803"
});

let QUESTION_FINGERPRINTS = new Map();

function hasAnsweredQuestion(question) {
  const saved = state.seen[question.id];
  const current = QUESTION_FINGERPRINTS.get(question.id);
  if (!current) return false;

  // Compatibilité avec les anciennes sauvegardes Supabase et locales.
  if (saved === true) {
    return LEGACY_QUESTION_FINGERPRINTS[question.id] === current;
  }

  return saved === current;
}

const STORAGE_KEY = "revisionRCL_v1";

// La version du catalogue est fournie par le chargeur de index.html.
// Une application déjà ouverte ne doit jamais nettoyer une sauvegarde
// produite par une version plus récente.
const CATALOG_VERSION =
  window.location?.search?.match(/(?:^|[?&])v=(\d{4}\.\d{2}\.\d{2}-\d+)(?:&|$)/)?.[1] || null;

// Métadonnées réservées dans "seen" pour rester compatibles avec la
// structure de sauvegarde des anciennes versions. Ce n'est pas une question.
const ANSWER_HISTORY_KEY = "__rclAnswerHistory";

function isNewerCatalog(saved, current) {
  const pattern = /^(\d{4}\.\d{2}\.\d{2})-(\d+)$/;
  const a = typeof saved === "string" && saved.match(pattern);
  const b = typeof current === "string" && current.match(pattern);
  return !!(a && b && (a[1] > b[1] ||
    (a[1] === b[1] && Number(a[2]) > Number(b[2]))));
}

function outdatedCatalogError() {
  const error = new Error("Une nouvelle version est disponible. Actualise l’application avant de continuer.");
  error.code = "RCL_UPDATE_REQUIRED";
  return error;
}


// Les résultats sont enregistrés dans Supabase. Les anciennes sauvegardes locales sont conservées pour migration.
let activeAccount = null;
let activeStorageKey = null;
let state = defaultState();


let currentChapter =
  "A";


let session = {

  mode: null,

  chapter: "A",

  theme: null,

  pool: [],

  current: null,

  answeredInSession: 0,

  alreadyComplete: false,

  locked: false

};


let revisionToDelete =
  null;


let resetCountdown =
  null;


const $ = id =>
  document.getElementById(id);


const views = {

  home:
    $("homeView"),

  quiz:
    $("quizView"),

  revisions:
    $("revisionsView"),

  empty:
    $("emptyView"),

  reports:
    $("reportsView"),

  requests:
    $("requestsView")

};


// =====================================================
// SAUVEGARDE
// =====================================================

function defaultState() {

  return {

    seen: {
      [ANSWER_HISTORY_KEY]: { schema: 1, catalog: CATALOG_VERSION, entries: {} }
    },

    errors: {},

    revisions: {},

    totalAnswers: 0,

    correctAnswers: 0

  };

}


function loadState(key = activeStorageKey) {

  if (!key) return defaultState();

  try {

    const saved =
      JSON.parse(
        localStorage.getItem(
          key
        ) || "{}"
      );


    return {

      ...defaultState(),

      ...saved,

      seen:
        saved.seen || {},

      errors:
        saved.errors || {},

      revisions:
        saved.revisions || {}

    };

  }

  catch {

    return defaultState();

  }

}


// =====================================================
// SAUVEGARDE SYNCHRONISÉE
// =====================================================

let progressVersion = null;
let progressBusy = false;
let refreshBusy = false;
let mutationEpoch = 0;

function normalizeProgress(value) {
  // Une liste vide ou partielle ne doit jamais être interprétée comme
  // une suppression massive de questions et de leur historique.
  if (!catalogReady) throw catalogError();
  const validMap = value => value && typeof value === "object" && !Array.isArray(value);
  const count = value => Number.isSafeInteger(value) && value >= 0 ? value : 0;
  const previousSeen = validMap(value?.seen) ? value.seen : {};
  const previousErrors = validMap(value?.errors) ? value.errors : {};
  const previousRevisions = validMap(value?.revisions) ? value.revisions : {};
  const history = previousSeen[ANSWER_HISTORY_KEY];
  const versioned = history?.schema === 1 && validMap(history.entries);

  // Ne pas supprimer l'historique de questions plus récentes sur un appareil
  // qui n'a pas encore actualisé ses banques.
  if (versioned && isNewerCatalog(history.catalog, CATALOG_VERSION)) {
    throw outdatedCatalogError();
  }

  const next = defaultState();
  const nextHistory = next.seen[ANSWER_HISTORY_KEY];
  if (!CATALOG_VERSION && versioned) nextHistory.catalog = history.catalog || null;

  // La première migration ne peut pas retrouver les anciens compteurs
  // détaillés : seules les progressions identifiables sont conservées.
  // Ensuite, seuls les résultats de la version actuelle de chaque question
  // participent aux statistiques. Les identifiants supprimés sont ignorés.
  for (const [id, fingerprint] of QUESTION_FINGERPRINTS) {
    const savedSeen = previousSeen[id] === true
      ? LEGACY_QUESTION_FINGERPRINTS[id]
      : previousSeen[id];
    const entry = versioned && validMap(history.entries[id])
      ? history.entries[id]
      : null;
    const validEntry = entry?.fingerprint === fingerprint;
    const answers = validEntry ? count(entry.answers) : 0;
    const correct = validEntry ? Math.min(answers, count(entry.correct)) : 0;

    if (savedSeen === fingerprint || answers > 0) {
      next.seen[id] = fingerprint;
    }

    // Avant cette migration, l'erreur ou la révision n'avait pas de version
    // propre. On ne la conserve donc que pour une question inchangée depuis
    // la base historique, même si une question corrigée a déjà été revue.
    const annotationFingerprint = versioned
      ? (entry ? entry.fingerprint : savedSeen)
      : LEGACY_QUESTION_FINGERPRINTS[id];

    if (annotationFingerprint === fingerprint) {
      if (validMap(previousErrors[id])) {
        next.errors[id] = { ...previousErrors[id] };
      }
      if (previousRevisions[id]) next.revisions[id] = true;
    }

    if (answers > 0 || next.errors[id] || next.revisions[id]) {
      nextHistory.entries[id] = { fingerprint, answers, correct };
    }
    next.totalAnswers += answers;
    next.correctAnswers += correct;
  }

  return next;
}

function hasProgress(value) {
  return value.totalAnswers > 0 ||
    Object.keys(value.seen).some(id => id !== ANSWER_HISTORY_KEY) ||
    Object.keys(value.errors).length > 0 ||
    Object.keys(value.revisions).length > 0;
}

// JSONB ne garantit pas l'ordre des clés. Comparer les contenus, et non
// leur représentation textuelle, pour ne migrer une sauvegarde qu'une fois.
function sameProgress(a, b) {
  if (a === b) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length &&
    keys.every(key => Object.prototype.hasOwnProperty.call(b, key) &&
      sameProgress(a[key], b[key]));
}

function setSyncStatus(text, error = false) {
  $("syncStatus").textContent = text;
  $("syncStatus").classList.toggle("error", error);
}

function setProgressBusy(busy) {
  progressBusy = busy;
  $("syncOverlay").classList.toggle("hidden", !busy);
  // L'interface entière est bloquée pendant une écriture pour éviter les doubles actions.
  document.querySelector(".app-shell").inert = busy;
}

async function readProgress(uid) {
  const { data, error } = await authClient.from("user_progress")
    .select("state,version")
    .eq("user_id", uid)
    .maybeSingle();
  if (error) throw error;
  return data;
}

function applyProgress(row) {
  if (!row || !Number.isSafeInteger(Number(row.version))) {
    throw new Error("Sauvegarde distante indisponible");
  }
  state = normalizeProgress(row.state);
  progressVersion = Number(row.version);
}

// Enregistrer immédiatement le nettoyage (y compris les anciens compteurs),
// sans écraser une réponse enregistrée simultanément sur un autre appareil.
async function persistNormalizedProgress(uid, row) {
  for (let attempt = 0; attempt < 4; attempt++) {
    if (!row || !Number.isSafeInteger(Number(row.version))) {
      throw new Error("Sauvegarde distante indisponible");
    }
    const normalized = normalizeProgress(row.state);
    if (sameProgress(normalized, row.state)) return row;

    const version = Number(row.version);
    // Garder disponible l'import des anciens résultats locaux lorsque le
    // compte n'a encore jamais eu de résultats distants.
    if (version === 0 && !hasProgress(normalized) &&
        !row.state?.totalAnswers && !row.state?.correctAnswers &&
        !Object.keys(row.state?.seen || {}).length &&
        !Object.keys(row.state?.errors || {}).length &&
        !Object.keys(row.state?.revisions || {}).length) {
      return { ...row, state: normalized };
    }

    const { data, error } = await authClient.from("user_progress")
      .update({
        state: normalized,
        version: version + 1,
        updated_at: new Date().toISOString()
      })
      .eq("user_id", uid)
      .eq("version", version)
      .select("state,version")
      .maybeSingle();
    if (error) throw error;
    if (data) return data;
    row = await readProgress(uid);
  }
  throw new Error("Modifications simultanées trop nombreuses");
}

async function initializeProgress(profile, generation) {
  let row = await readProgress(profile.id);
  checkCatalogGeneration(generation);
  if (row) return persistNormalizedProgress(profile.id, row);

  // Pour la première synchronisation uniquement, récupérer les résultats déjà
  // associés à ce compte sur cet appareil (version précédente).
  const key = STORAGE_KEY + ":user:" + profile.id;
  const previous = normalizeProgress(loadState(key));

  const { data, error } = await authClient.from("user_progress")
    .insert({ user_id: profile.id, state: previous })
    .select("state,version")
    .single();

  if (!error) return data;

  // Si un autre appareil a créé la ligne entre-temps, prendre cette ligne.
  if (error.code === "23505") {
    row = await readProgress(profile.id);
    checkCatalogGeneration(generation);
    if (row) return persistNormalizedProgress(profile.id, row);
  }

  throw error;
}

// Verrouillage optimiste : une modification n'écrase jamais une version qui
// a été modifiée entre-temps sur un autre appareil.
async function commitProgress(mutate) {
  if (!activeAccount || progressBusy) return false;

  const account = activeAccount;
  const epoch = ++mutationEpoch;
  setProgressBusy(true);
  setSyncStatus("Enregistrement…");

  try {
    let base = progressVersion === null
      ? await readProgress(account.id)
      : { state, version: progressVersion };

    for (let attempt = 0; attempt < 4; attempt++) {
      if (activeAccount !== account) return false;
      if (!base) throw new Error("Aucune sauvegarde distante");

      const draft = normalizeProgress(JSON.parse(JSON.stringify(base.state)));
      const nextState = normalizeProgress(mutate(draft, Number(base.version)) || draft);
      const version = Number(base.version);

      const { data, error } = await authClient.from("user_progress")
        .update({
          state: nextState,
          version: version + 1,
          updated_at: new Date().toISOString()
        })
        .eq("user_id", account.id)
        .eq("version", version)
        .select("state,version")
        .maybeSingle();

      if (activeAccount !== account) return false;
      if (error) throw error;
      if (data) {
        applyProgress(data);
        setSyncStatus("Synchronisé");
        updateLegacyImport();
        return true;
      }

      // Zéro ligne modifiée : un autre appareil a enregistré un résultat
      // avant nous. Repartir de sa version et appliquer seulement notre action.
      base = await readProgress(account.id);
    }

    throw new Error("Modifications simultanées trop nombreuses");
  } catch (error) {
    if (activeAccount !== account) return false;
    console.error("Enregistrement non confirmé", error);

    // Une coupure réseau peut survenir après une écriture réussie.
    // Ne jamais rejouer automatiquement une action dont le résultat est inconnu.
    progressVersion = null;
    setSyncStatus("Enregistrement non confirmé", true);
    closeResetModal();
    closeDeleteModal();

    try {
      const current = await readProgress(account.id);
      if (activeAccount !== account) return false;
      if (current) applyProgress(current);
    } catch { /* La prochaine connexion ou actualisation réessaiera. */ }

    if (activeAccount === account) {
      renderHome();
      showView("home");
      window.alert(error.code === "RCL_UPDATE_REQUIRED"
        ? error.message
        : "L’enregistrement n’a pas pu être confirmé. Tu as été ramené à l’accueil. Vérifie ta connexion Internet et actualise l’application avant de continuer.");
    }
    return false;
  } finally {
    if (activeAccount === account && mutationEpoch === epoch) setProgressBusy(false);
  }
}

async function refreshProgress() {
  if (!activeAccount || progressBusy || refreshBusy || document.hidden) return;
  const account = activeAccount;
  const epoch = mutationEpoch;
  refreshBusy = true;

  try {
    const row = await readProgress(account.id);
    if (activeAccount !== account || mutationEpoch !== epoch || progressBusy) return;
    const cleaned = await persistNormalizedProgress(account.id, row);
    if (activeAccount !== account || mutationEpoch !== epoch || progressBusy) return;
    applyProgress(cleaned);
    setSyncStatus("Synchronisé");
    updateLegacyImport();
    renderHome();
    if (views.revisions.classList.contains("active")) renderRevisions();
  } catch (error) {
    if (activeAccount === account && mutationEpoch === epoch && !progressBusy) {
      setSyncStatus(error.code === "RCL_UPDATE_REQUIRED"
        ? "Actualise l’application"
        : "Connexion à vérifier", true);
      progressVersion = null;
    }
  } finally {
    refreshBusy = false;
  }
}


// =====================================================
// NAVIGATION
// =====================================================

function showView(name) {

  if (!activeAccount || (["reports", "requests"].includes(name) && !activeAccount.is_admin)) return;

  Object.values(views)
    .forEach(
      view =>
        view.classList.remove(
          "active"
        )
    );


  views[name]
    .classList
    .add(
      "active"
    );


  $("homeBtn")
    .classList
    .toggle(
      "hidden",
      name === "home"
    );


  window.scrollTo({

    top: 0,

    behavior: "smooth"

  });

}


// =====================================================
// CHAPITRE ACTUEL
// =====================================================

function chapterThemes(
  chapter = currentChapter
) {

  return (
    CHAPTERS[chapter]?.themes ||
    []
  );

}


function chapterQuestions(
  chapter = currentChapter
) {

  const banks =
    QUESTION_BANKS[chapter] ||
    {};


  return Object.values(
    banks
  ).flat();

}


function themeQuestions(
  themeId,
  chapter = currentChapter
) {

  return (

    QUESTION_BANKS[chapter]?.[
      themeId
    ] ||

    []

  );

}


// =====================================================
// PROGRESSION
// =====================================================

function progressColor(pct) {

  const hue =
    Math.round(

      (
        Math.max(
          0,
          Math.min(
            100,
            pct
          )
        ) / 100
      ) * 120

    );


  return `hsl(${hue} 72% 42%)`;

}


function seenCount(list) {

  return list.filter(hasAnsweredQuestion).length;

}


// Les deux barres utilisent exactement le même calcul. Seule la liste de
// questions change : le chapitre sélectionné ou la bibliothèque entière.
function renderStatistics(questions, totalId, answeredId, successId) {
  const totalStat = $(totalId);
  const answeredStat = $(answeredId);
  const successStat = $(successId);
  // Pendant le déploiement, un ancien HTML peut encore être en cache.
  if (!totalStat || !answeredStat || !successStat) return;

  const entries = state.seen[ANSWER_HISTORY_KEY]?.entries || {};
  let answers = 0;
  let correct = 0;

  for (const question of questions) {
    const entry = entries[question.id];
    if (!entry || entry.fingerprint !== QUESTION_FINGERPRINTS.get(question.id)) continue;
    answers += entry.answers;
    correct += entry.correct;
  }

  totalStat.textContent = questions.length;
  answeredStat.textContent = seenCount(questions);
  successStat.textContent = answers
    ? `${Math.round(correct / answers * 100)} %`
    : "—";
}


function percentage(list) {

  if (!list.length) return 0;
  const count = seenCount(list);
  // Un affichage à 100 % signifie réellement que toutes les questions ont
  // été parcourues, même après la correction d'une seule question.
  if (count === list.length) return 100;
  return Math.min(99, Math.round(count / list.length * 100));

}


// =====================================================
// MES RÉVISIONS
// =====================================================

function revisionQuestions() {

  return QUESTIONS.filter(

    question =>
      state.revisions[
        question.id
      ]

  );

}


function revisionCategory(
  question
) {

  const match =
    question.id.match(
      /^([A-Z]+\d+)Q/i
    );


  if (match) {

    return match[1]
      .toUpperCase();

  }


  return "Autres";

}


function questionNumber(
  question
) {

  const match =
    question.id.match(
      /Q(\d+)$/i
    );


  return match
    ? Number(
        match[1]
      )
    : 0;

}


function categoryName(
  category
) {

  const match =
    category.match(
      /^([A-Z]+)(\d+)$/
    );


  if (!match) {

    return "";

  }


  const chapter =
    match[1]
      .toUpperCase();


  const themeId =
    Number(
      match[2]
    );


  const theme =
    CHAPTERS[
      chapter
    ]?.themes.find(

      item =>
        item.id ===
        themeId

    );


  return theme
    ? theme.name
    : "";

}


function renderRevisions() {

  const list =
    $("revisionsList");


  list.innerHTML =
    "";


  const questions =
    revisionQuestions();


  $("revisionsDescription")
    .textContent =

      questions.length

        ? `${questions.length} question${
            questions.length > 1
              ? "s"
              : ""
          } enregistrée${
            questions.length > 1
              ? "s"
              : ""
          }`

        : "Aucune question enregistrée";


  if (
    !questions.length
  ) {

    list.innerHTML = `

      <div class="revisions-empty">
        Aucune question dans tes révisions.
      </div>

    `;


    return;

  }


  const groups =
    {};


  questions.forEach(

    question => {

      const category =
        revisionCategory(
          question
        );


      if (
        !groups[
          category
        ]
      ) {

        groups[
          category
        ] = [];

      }


      groups[
        category
      ].push(
        question
      );

    }

  );


  const categories =
    Object.keys(
      groups
    )
      .sort(

        (a, b) =>
          a.localeCompare(

            b,

            undefined,

            {
              numeric: true,
              sensitivity: "base"
            }

          )

      );


  categories.forEach(

    category => {

      const group =
        document.createElement(
          "div"
        );


      group.className =
        "revision-group";


      const title =
        document.createElement(
          "div"
        );


      title.className =
        "revision-group-title";


      const name =
        categoryName(
          category
        );


      title.innerHTML = `

        <span class="revision-group-number">
          ${category}
        </span>

        ${
          name
            ? `<strong>${name}</strong>`
            : ""
        }

      `;


      group.appendChild(
        title
      );


      groups[
        category
      ]
        .sort(

          (a, b) =>
            questionNumber(a) -
            questionNumber(b)

        )

        .forEach(

          question => {

            const article =
              question.source ||
              question.article ||
              "";


            const btn =
              document.createElement(
                "button"
              );


            btn.type =
              "button";


            btn.className =
              "revision-item";


            btn.innerHTML = `

              <span class="revision-item-top">

                <span class="revision-question-id">
                  ${question.id}
                </span>

                <span class="revision-article">
                  Article ${article}
                </span>

              </span>

              <span class="revision-question-text">
                ${question.question}
              </span>

            `;


            btn.addEventListener(

              "click",

              () =>
                openDeleteModal(
                  question.id
                )

            );


            group.appendChild(
              btn
            );

          }

        );


      list.appendChild(
        group
      );

    }

  );

}


async function addCurrentQuestionToRevisions() {
  const q = session.current;
  if (!q || !session.locked || progressBusy) return;

  if (!await commitProgress(draft => { draft.revisions[q.id] = true; })) return;

  renderHome();
  const btn = $("addRevisionBtn");
  btn.textContent = "✓ Ajouté à mes révisions";
  btn.classList.add("added");
  btn.disabled = true;
}


// =====================================================
// POP-UP SUPPRESSION
// =====================================================

function openDeleteModal(
  questionId
) {

  revisionToDelete =
    questionId;


  $("deleteModal")
    .classList
    .remove(
      "hidden"
    );

}


function closeDeleteModal() {

  revisionToDelete =
    null;


  $("deleteModal")
    .classList
    .add(
      "hidden"
    );

}


async function confirmDeleteRevision() {
  const id = revisionToDelete;
  if (!id || progressBusy) return;

  if (!await commitProgress(draft => { delete draft.revisions[id]; })) return;

  closeDeleteModal();
  renderRevisions();
  renderHome();
}


// =====================================================
// PAGE D'ACCUEIL
// =====================================================

function renderHome() {

  const list =
    $("themeList");


  list.innerHTML =
    "";


  const themes =
    chapterThemes();


  themes.forEach(

    theme => {

      const qs =
        themeQuestions(
          theme.id
        );


      const pct =
        percentage(
          qs
        );


      const color =
        progressColor(
          pct
        );


      const btn =
        document.createElement(
          "button"
        );


      btn.className =
        "theme-card";


      btn.type =
        "button";


      btn.dataset.theme =
        theme.id;


      btn.innerHTML = `

        <div class="theme-top">

          <span class="theme-number">
            ${theme.id}
          </span>

          <span class="theme-info">

            <span class="theme-name">
              ${theme.name}
            </span>

            <span class="theme-question-count">
              ${qs.length} questions
            </span>

          </span>

          <span
            class="theme-percent"
            style="color:${color}"
          >
            ${pct} %
          </span>

        </div>


        <div class="progress-track">

          <div
            class="progress-fill"
            style="
              width:${pct}%;
              background:${color}
            "
          ></div>

        </div>

      `;


      btn.addEventListener(

        "click",

        () =>
          startSession(
            "theme",
            theme.id
          )

      );


      list.appendChild(
        btn
      );

    }

  );


  const currentQuestions =
    chapterQuestions();


  const allPct =
    percentage(
      currentQuestions
    );


  $("allPercent")
    .textContent =
      `${allPct} %`;


  $("allPercent")
    .style
    .color =
      progressColor(
        allPct
      );


  $("globalProgress")
    .textContent =
      `${allPct} % parcouru`;


  const activeErrors =
    Object.keys(state.errors)
      .filter(
        id =>
          QUESTIONS.some(
            question =>
              question.id === id
          )
      );


  $("errorCount")
    .textContent =
      activeErrors.length;


  $("errorSubtitle")
    .textContent =

      activeErrors.length

        ? `${activeErrors.length} question${
            activeErrors.length > 1
              ? "s"
              : ""
          } à retravailler`

        : "Aucune question à retravailler";


  const revisions =
    revisionQuestions();


  $("revisionCount")
    .textContent =
      revisions.length;


  $("revisionSubtitle")
    .textContent =

      revisions.length

        ? `${revisions.length} question${
            revisions.length > 1
              ? "s"
              : ""
          } enregistrée${
            revisions.length > 1
              ? "s"
              : ""
          }`

        : "Aucune question enregistrée";


  // Statistiques du chapitre actuellement sélectionné.
  renderStatistics(
    currentQuestions,
    "chapterTotalQuestionsStat",
    "chapterAnsweredStat",
    "chapterSuccessStat"
  );

  // Statistiques globales, indépendantes du chapitre sélectionné.
  renderStatistics(
    QUESTIONS,
    "totalQuestionsStat",
    "answeredStat",
    "successStat"
  );

}


// =====================================================
// DÉMARRAGE D'UNE SESSION
// =====================================================

function shuffled(arr) {

  return [...arr]
    .sort(

      () =>
        Math.random() -
        0.5

    );

}


function startSession(
  mode,
  themeId = null
) {

  let pool;


  if (
    mode === "theme"
  ) {

    pool =
      themeQuestions(
        themeId
      );

  }


  else if (
    mode === "all"
  ) {

    pool =
      chapterQuestions();

  }


  else {

    pool =
      QUESTIONS.filter(
        question =>
          state.errors[
            question.id
          ]
      );

  }


  if (
    !pool.length
  ) {

    $("emptyTitle")
      .textContent =

        mode === "errors"

          ? "Aucune erreur à retravailler"

          : "Aucune question disponible";


    $("emptyText")
      .textContent =

        mode === "errors"

          ? "Les questions auxquelles tu répondras mal apparaîtront ici jusqu'à deux bonnes réponses consécutives."

          : "Cette partie ne contient pas encore de questions.";


    showView(
      "empty"
    );


    return;

  }


  session = {

    mode:
      mode,

    chapter:
      currentChapter,

    theme:
      themeId,

    pool:
      shuffled(
        pool
      ),

    current:
      null,

    answeredInSession:
      0,

    alreadyComplete:
      pool.every(hasAnsweredQuestion),

    locked:
      false

  };


  let label;


  if (
    mode === "theme"
  ) {

    const theme =
      chapterThemes(
        session.chapter
      )
        .find(

          item =>
            item.id ===
            themeId

        );


    label =
      theme
        ? theme.name
        : "";

  }


  else if (
    mode === "all"
  ) {

    label =
      `Chapitre ${session.chapter} — Tous les thèmes`;

  }


  else {

    label =
      "Mes erreurs";

  }


  $("quizTheme")
    .textContent =
      label;


  showView(
    "quiz"
  );


  nextQuestion();

}


// =====================================================
// CHOIX DE LA QUESTION
// =====================================================

function chooseNext(pool) {

  if (
    session.mode !==
    "errors"
  ) {

    const unseen =
      pool.filter(

        question =>

          !hasAnsweredQuestion(question)

          &&

          question.id !==
            session.current?.id

      );


    if (
      unseen.length
    ) {

      return unseen[

        Math.floor(

          Math.random() *
          unseen.length

        )

      ];

    }

  }


  const candidates =
    pool.filter(

      question =>
        question.id !==
        session.current?.id

    );


  const source =
    candidates.length
      ? candidates
      : pool;


  return source[

    Math.floor(

      Math.random() *
      source.length

    )

  ];

}


// =====================================================
// QUESTION SUIVANTE
// =====================================================

function nextQuestion() {

  if (
    session.mode ===
    "errors"
  ) {

    session.pool =
      QUESTIONS.filter(
        question =>
          state.errors[
            question.id
          ]
      );


    if (
      !session.pool.length
    ) {

      $("emptyTitle")
        .textContent =
          "Toutes les erreurs sont acquises";


      $("emptyText")
        .textContent =
          "Tu as obtenu deux bonnes réponses consécutives sur toutes les questions à retravailler.";


      showView(
        "empty"
      );


      renderHome();


      return;

    }

  }


  if (
    session.mode !== "errors" &&
    !session.alreadyComplete &&
    session.pool.every(hasAnsweredQuestion)
  ) {

    $("emptyTitle")
      .textContent =
        "Vous avez répondu à toutes les questions !";


    $("emptyText")
      .textContent =
        "Toutes les questions de cette section ont été parcourues.";


    showView(
      "empty"
    );


    renderHome();


    return;

  }


  session.current =
    chooseNext(
      session.pool
    );


  session.locked =
    false;


  session.answeredInSession++;


  renderQuestion();

}


// =====================================================
// AFFICHAGE QUESTION
// =====================================================

function renderQuestion() {

  resetQuestionReport();

  const q =
    session.current;


  $("questionProgress")
    .textContent =
      `Question ${q.id}`;


  $("questionText")
    .textContent =
      q.question;


  $("feedback")
    .className =
      "feedback hidden";


  $("feedback")
    .innerHTML =
      "";


  $("nextBtn")
    .classList
    .add(
      "hidden"
    );


  $("addRevisionBtn")
    .classList
    .add(
      "hidden"
    );


  $("addRevisionBtn")
    .classList
    .remove(
      "added"
    );


  $("addRevisionBtn")
    .disabled =
      false;


  $("addRevisionBtn")
    .textContent =
      "★ Ajouter à mes révisions";


  const mastery =
    $("errorMastery");


  if (

    session.mode ===
      "errors"

    &&

    state.errors[
      q.id
    ]

  ) {

    mastery.textContent =
      `Acquisition ${
        state.errors[
          q.id
        ].streak || 0
      }/2`;


    mastery
      .classList
      .remove(
        "hidden"
      );

  }


  else {

    mastery
      .classList
      .add(
        "hidden"
      );

  }


  const answers =
    $("answers");


  answers.innerHTML =
    "";


  const options =
    q.choices ||
    q.options ||
    [];


  options.forEach(

    (option, index) => {

      const btn =
        document.createElement(
          "button"
        );


      btn.className =
        "answer-btn";


      btn.type =
        "button";


      btn.innerHTML = `

        <span class="answer-letter">

          ${String.fromCharCode(
            65 + index
          )}

        </span>


        <span>

          ${option}

        </span>

      `;


      btn.addEventListener(

        "click",

        () =>
          answer(
            index
          )

      );


      answers.appendChild(
        btn
      );

    }

  );

}


// =====================================================
// RÉPONSE
// =====================================================

async function answer(index) {
  if (session.locked || progressBusy || !session.current) return;

  session.locked = true;
  const q = session.current;
  const mode = session.mode;
  const options = q.choices || q.options || [];
  const correct = index === q.correct;
  const buttons = [...$("answers").children];

  buttons.forEach(btn => { btn.disabled = true; });

  const saved = await commitProgress(draft => {
    const fingerprint = QUESTION_FINGERPRINTS.get(q.id);
    draft.seen[q.id] = fingerprint;

    // Toutes les tentatives, y compris les répétitions d'une même question,
    // sont comptées dans l'historique de cette version uniquement.
    const entries = draft.seen[ANSWER_HISTORY_KEY].entries;
    const previousEntry = entries[q.id] || { fingerprint, answers: 0, correct: 0 };
    entries[q.id] = {
      fingerprint,
      answers: previousEntry.answers + 1,
      correct: previousEntry.correct + (correct ? 1 : 0)
    };

    if (correct) {
      // Même règle que dans la version d'origine : deux bonnes réponses
      // dans Mes erreurs sont nécessaires pour acquérir une question.
      if (mode === "errors" && draft.errors[q.id]) {
        draft.errors[q.id].streak = (draft.errors[q.id].streak || 0) + 1;
        if (draft.errors[q.id].streak >= 2) delete draft.errors[q.id];
      }
    } else {
      const previous = draft.errors[q.id] || { streak: 0, misses: 0 };
      draft.errors[q.id] = { streak: 0, misses: (previous.misses || 0) + 1 };
    }
  });

  if (!saved) return;

  buttons.forEach((btn, i) => {
    if (i === q.correct) btn.classList.add("correct");
    if (i === index && !correct) btn.classList.add("wrong");
  });

  renderHome();

  const fb = $("feedback");
  const article = q.source || q.article || "";

  if (correct) {
    fb.className = "feedback success";
    fb.innerHTML = `
      <strong>Bonne réponse</strong>
      <div class="article">Article ${article}</div>
    `;

    const revisionBtn = $("addRevisionBtn");
    revisionBtn.classList.remove("hidden");

    if (state.revisions[q.id]) {
      revisionBtn.textContent = "✓ Ajouté à mes révisions";
      revisionBtn.classList.add("added");
      revisionBtn.disabled = true;
    }
  } else {
    fb.className = "feedback error";
    fb.innerHTML = `
      <strong>Mauvaise réponse</strong>
      La bonne réponse est :
      <b>${options[q.correct]}</b>
      <div class="article">À consulter : article ${article}</div>
    `;
  }

  // Le signalement est accessible après une réponse enregistrée,
  // qu'elle soit correcte ou incorrecte.
  prepareQuestionReport(q, index, options);
  $("nextBtn").classList.remove("hidden");
}


// =====================================================
// SÉLECTEUR DE CHAPITRE
// =====================================================

function setupChapterSelect() {

  const select =
    $("chapterSelect");


  if (
    !select
  ) {

    return;

  }


  select.innerHTML =
    "";


  Object.entries(
    CHAPTERS
  )
    .forEach(

      ([chapter, data]) => {

        const option =
          document.createElement(
            "option"
          );


        option.value =
          chapter;


        option.textContent =
          `${chapter} — ${data.name}`;


        select.appendChild(
          option
        );

      }

    );


  select.value =
    currentChapter;


  select.addEventListener(

    "change",

    () => {

      currentChapter =
        select.value;


      renderHome();

    }

  );

}


// =====================================================
// BOUTONS DE NAVIGATION
// =====================================================

$("backBtn")
  .addEventListener(

    "click",

    () => {

      renderHome();


      showView(
        "home"
      );

    }

  );


$("homeBtn")
  .addEventListener(

    "click",

    () => {

      closeDeleteModal();


      renderHome();


      showView(
        "home"
      );

    }

  );


$("emptyHomeBtn")
  .addEventListener(

    "click",

    () => {

      renderHome();


      showView(
        "home"
      );

    }

  );


$("nextBtn")
  .addEventListener(

    "click",

    nextQuestion

  );


$("addRevisionBtn")
  .addEventListener(

    "click",

    addCurrentQuestionToRevisions

  );


$("revisionsBtn")
  .addEventListener(

    "click",

    () => {

      renderRevisions();


      showView(
        "revisions"
      );

    }

  );


$("revisionsBackBtn")
  .addEventListener(

    "click",

    () => {

      renderHome();


      showView(
        "home"
      );

    }

  );


// =====================================================
// RÉINITIALISATION DE L'APPLICATION
// =====================================================

function openResetModal() {

  const modal =
    $("resetModal");

  const confirmBtn =
    $("confirmResetBtn");

  let seconds = 10;

  confirmBtn.disabled =
    true;

  confirmBtn.textContent =
    `Oui (${seconds} s)`;

  modal.classList.remove(
    "hidden"
  );

  clearInterval(
    resetCountdown
  );

  resetCountdown =
    setInterval(
      () => {

        seconds--;

        if (
          seconds > 0
        ) {

          confirmBtn.textContent =
            `Oui (${seconds} s)`;

        }

        else {

          clearInterval(
            resetCountdown
          );

          resetCountdown =
            null;

          confirmBtn.disabled =
            false;

          confirmBtn.textContent =
            "Oui";

        }

      },
      1000
    );

}


function closeResetModal() {

  clearInterval(
    resetCountdown
  );

  resetCountdown =
    null;

  $("resetModal")
    .classList
    .add(
      "hidden"
    );

}


async function resetApplication() {
  if (progressBusy || $("confirmResetBtn").disabled) return;

  if (!await commitProgress(() => defaultState())) return;

  closeResetModal();
  currentChapter = "A";
  $("chapterSelect").value = "A";
  renderHome();
  showView("home");
}


$("resetAppBtn")
  .addEventListener(
    "click",
    openResetModal
  );


$("confirmResetBtn")
  .addEventListener(
    "click",
    resetApplication
  );


$("cancelResetBtn")
  .addEventListener(
    "click",
    closeResetModal
  );


$("resetModal")
  .addEventListener(
    "click",
    event => {

      if (
        event.target ===
        $("resetModal")
      ) {

        closeResetModal();

      }

    }
  );


$("confirmDeleteBtn")
  .addEventListener(

    "click",

    confirmDeleteRevision

  );


$("cancelDeleteBtn")
  .addEventListener(

    "click",

    closeDeleteModal

  );


$("deleteModal")
  .addEventListener(

    "click",

    event => {

      if (

        event.target ===
        $("deleteModal")

      ) {

        closeDeleteModal();

      }

    }

  );


document
  .querySelector(
    '[data-mode="all"]'
  )
  .addEventListener(

    "click",

    () =>
      startSession(
        "all"
      )

  );


document
  .querySelector(
    '[data-mode="errors"]'
  )
  .addEventListener(

    "click",

    () =>
      startSession(
        "errors"
      )

  );


// =====================================================
// SIGNALEMENTS
// =====================================================

let reportDraft = null;
let reportSending = false;
let reportsLoading = false;
let reportsGeneration = 0;
let reportsExporting = false;
let reportStatusChanging = false;
let reportExportURL = null;
let reportExportFile = null;

function resetQuestionReport() {
  reportDraft = null;
  $("reportBtn").textContent = "Signaler cette question";
  $("reportBtn").disabled = false;
  $("reportBtn").classList.add("hidden");
}

function prepareQuestionReport(question, selectedIndex, options) {
  reportDraft = {
    id: typeof window.crypto?.randomUUID === "function" ? window.crypto.randomUUID() : undefined,
    question_id: String(question.id),
    question_text: String(question.question),
    answers: options.map(String),
    selected_answer: selectedIndex,
    correct_answer: question.correct,
    article: String(question.source || question.article || "")
  };

  $("reportBtn").classList.remove("hidden");
}

function setReportMessage(text = "", error = false) {
  $("reportMessage").textContent = text;
  $("reportMessage").classList.toggle("error", error);
}

function openReportModal() {
  if (!activeAccount || !reportDraft || reportSending || progressBusy) return;

  $("reportQuestionId").textContent = reportDraft.question_id;
  $("reportAuthor").textContent = activeAccount.display_name;
  $("reportComment").value = "";
  setReportMessage();
  $("reportModal").classList.remove("hidden");
  document.querySelector(".app-shell").inert = true;
  $("reportComment").focus();
}

function closeReportModal(force = false) {
  if (reportSending && !force) return;
  $("reportModal").classList.add("hidden");
  document.querySelector(".app-shell").inert = progressBusy;
  $("reportComment").value = "";
  setReportMessage();
}

function clearReportSession() {
  ++reportsGeneration;
  reportsLoading = false;
  reportsExporting = false;
  reportStatusChanging = false;
  clearReportExport();
  reportSending = false;
  $("reportComment").disabled = false;
  $("submitReportBtn").disabled = false;
  $("cancelReportBtn").disabled = false;
  $("submitReportBtn").textContent = "Envoyer";
  closeReportModal(true);
  resetQuestionReport();
  $("reportsList").innerHTML = "";
  $("reportsStatus").textContent = "";
  $("refreshReportsBtn").disabled = false;
  $("exportReportsBtn").disabled = true;
}

$("reportBtn").addEventListener("click", openReportModal);
$("cancelReportBtn").addEventListener("click", () => closeReportModal());
$("reportModal").addEventListener("click", event => {
  if (event.target === $("reportModal")) closeReportModal();
});

$("reportForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!activeAccount || !reportDraft || reportSending || progressBusy) return;

  const comment = $("reportComment").value.trim();
  if (!comment || comment.length > 2000) {
    setReportMessage("Saisis un commentaire de 1 à 2 000 caractères.", true);
    return;
  }

  const account = activeAccount;
  const draft = reportDraft;
  reportSending = true;
  $("reportComment").disabled = true;
  $("submitReportBtn").disabled = true;
  $("cancelReportBtn").disabled = true;
  $("submitReportBtn").textContent = "Envoi…";
  setReportMessage();

  try {
    // L'identité et la date sont attribuées par Supabase, jamais par le formulaire.
    const { error } = await authClient.from("question_reports")
      .insert({ ...draft, comment });

    if (activeAccount !== account || reportDraft !== draft) return;

    // Un nouvel essai du même signalement ne crée pas de doublon.
    if (error && error.code !== "23505") throw error;

    closeReportModal(true);
    reportDraft = null;
    $("reportBtn").textContent = "✓ Signalement envoyé";
    $("reportBtn").disabled = true;
  } catch (error) {
    if (activeAccount === account) {
      console.error("Envoi non confirmé", error);
      setReportMessage("Impossible de confirmer l’envoi. Ton commentaire est conservé ici ; réessaie.", true);
    }
  } finally {
    if (activeAccount === account) {
      reportSending = false;
      $("reportComment").disabled = false;
      $("submitReportBtn").disabled = false;
      $("cancelReportBtn").disabled = false;
      $("submitReportBtn").textContent = "Envoyer";
    }
  }
});

function reportAnswerText(report, index) {
  const values = Array.isArray(report.answers) ? report.answers : [];
  return values[index] === undefined
    ? "Non renseignée"
    : String.fromCharCode(65 + index) + " — " + values[index];
}

function reportDate(report) {
  const date = new Date(report.created_at);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString("fr-FR");
}

function reportQuestionDetails(report) {
  const values = Array.isArray(report.answers) ? report.answers : [];
  return [
    report.question_text,
    "",
    ...values.map((text, index) => String.fromCharCode(65 + index) + " — " + text),
    "",
    "Réponse choisie : " + reportAnswerText(report, report.selected_answer),
    "Bonne réponse : " + reportAnswerText(report, report.correct_answer),
    "Article : " + (report.article || "Non renseigné")
  ].join("\n");
}

function reportCopyText(report) {
  return [
    "Signalement : " + report.question_id,
    "Auteur : " + report.reporter_name,
    "Date : " + reportDate(report),
    "",
    reportQuestionDetails(report),
    "",
    "Commentaire : " + report.comment
  ].join("\n");
}

function reportElement(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

async function changeReportStatus(report, button) {
  if (!activeAccount?.is_admin || reportsLoading || reportsExporting || reportStatusChanging) return;
  const account = activeAccount;
  reportStatusChanging = true;
  clearReportExport();
  updateReportAdminControls();
  button.disabled = true;
  const status = report.status === "treated" ? "new" : "treated";

  try {
    const { data, error } = await authClient.from("question_reports")
      .update({ status })
      .eq("id", report.id)
      .select("id,status")
      .maybeSingle();

    if (activeAccount !== account) return;
    if (error || !data) throw error || new Error("Signalement indisponible");
    reportStatusChanging = false;
    await loadReports();
  } catch {
    if (activeAccount === account) {
      button.disabled = false;
      $("reportsStatus").textContent = "Modification non confirmée. Actualise les signalements.";
    }
  } finally {
    if (activeAccount === account) {
      reportStatusChanging = false;
      updateReportAdminControls();
    }
  }
}

function renderReportItem(report) {
  const item = reportElement("article", "report-item");

  const top = reportElement("div", "report-item-top");
  top.appendChild(reportElement("strong", "", report.question_id));
  top.appendChild(reportElement("span", "report-state" + (report.status === "treated" ? " treated" : ""), report.status === "treated" ? "Traité" : "À traiter"));
  item.appendChild(top);

  item.appendChild(reportElement("p", "report-item-meta", report.reporter_name + " · " + reportDate(report)));
  item.appendChild(reportElement("p", "report-item-comment", report.comment));

  const details = reportElement("details", "");
  details.appendChild(reportElement("summary", "", "Afficher la question et les réponses"));
  details.appendChild(reportElement("pre", "report-item-source", reportQuestionDetails(report)));
  item.appendChild(details);

  const actions = reportElement("div", "report-item-actions");
  const copy = reportElement("button", "account-logout", "Copier");
  copy.type = "button";
  copy.addEventListener("click", async () => {
    const value = reportCopyText(report);
    try {
      await navigator.clipboard.writeText(value);
      copy.textContent = "✓ Copié";
    } catch {
      // Si Safari refuse l'accès au presse-papiers, laisser le texte sélectionnable.
      const field = reportElement("textarea", "report-item-source");
      field.value = value;
      field.readOnly = true;
      field.rows = 8;
      field.style.width = "100%";
      details.open = true;
      details.appendChild(field);
      field.focus();
      field.select();
      copy.textContent = "Copie manuelle";
    }
  });
  actions.appendChild(copy);

  const status = reportElement("button", "account-logout", report.status === "treated" ? "À retraiter" : "Marquer comme traité");
  status.type = "button";
  status.addEventListener("click", () => changeReportStatus(report, status));
  actions.appendChild(status);
  item.appendChild(actions);
  return item;
}

function updateReportAdminControls() {
  const busy = reportsLoading || reportsExporting || reportStatusChanging;
  $("refreshReportsBtn").disabled = busy;
  $("exportReportsBtn").disabled = busy || !activeAccount?.is_admin;
}

function setReportExportStatus(message = "", error = false) {
  $("exportReportsStatus").textContent = message;
  $("exportReportsStatus").classList.toggle("error", error);
}

function clearReportExport() {
  if (reportExportURL) URL.revokeObjectURL(reportExportURL);
  reportExportURL = null;
  reportExportFile = null;
  const link = $("downloadReportsLink");
  link.removeAttribute("href");
  link.removeAttribute("download");
  link.classList.add("hidden");
  $("shareReportsBtn").classList.add("hidden");
  setReportExportStatus();
}

// Les lignes sont relues à chaque export. La pagination par identifiant unique
// évite de décaler les pages si des signalements sont supprimés entre deux lectures.
async function readPendingReports(isCurrent) {
  const reports = [];
  let cursor = null;
  while (true) {
    let query = authClient.from("question_reports")
      .select("id,reporter_name,question_id,question_text,answers,selected_answer,correct_answer,article,comment,status,created_at")
      .eq("status", "new")
      .order("id", { ascending: true })
      .limit(200);
    if (cursor !== null) query = query.gt("id", cursor);
    const { data, error } = await query;
    if (!isCurrent()) return null;
    if (error || !Array.isArray(data)) throw error || new Error("Lecture incomplète");
    if (data.length === 0) break;
    reports.push(...data);
    const next = data[data.length - 1].id;
    if (!next || next === cursor) throw new Error("Pagination incomplète");
    cursor = next;
    // Un dernier appel vide garantit également la lecture des lots plus petits
    // que 200 en cas de limite de lignes configurée côté Supabase.
  }
  return reports.sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)) ||
    String(a.id).localeCompare(String(b.id)));
}

function createReportsExport(reports, date = new Date()) {
  return JSON.stringify({
    application: "Révision RCL",
    type: "signalements_non_traites",
    date_export: date.toISOString(),
    nombre_signalements: reports.length,
    note: "Les indices des réponses commencent à 0 (A = 0, B = 1, C = 2). Chaque signalement reprend la question et ses réponses enregistrées au moment du signalement.",
    signalements: reports.map(report => ({
      ...report,
      selected_answer_text: reportAnswerText(report, report.selected_answer),
      correct_answer_text: reportAnswerText(report, report.correct_answer)
    }))
  }, null, 2) + "\n";
}

async function exportPendingReports() {
  if (!activeAccount?.is_admin || reportsLoading || reportsExporting || reportStatusChanging) return;
  const account = activeAccount;
  const generation = reportsGeneration;
  const isCurrent = () => activeAccount === account && generation === reportsGeneration && activeAccount?.is_admin;
  reportsExporting = true;
  clearReportExport();
  updateReportAdminControls();
  setReportExportStatus("Récupération des signalements non traités…");

  try {
    const reports = await readPendingReports(isCurrent);
    if (!isCurrent() || reports === null) return;
    if (!reports.length) {
      setReportExportStatus("Aucun signalement non traité à exporter.");
      return;
    }
    const now = new Date();
    const filename = "signalements-RCL-" + now.toISOString().slice(0, 19).replace(/:/g, "-") + ".json";
    const content = createReportsExport(reports, now);
    const blob = new Blob([content], { type: "application/json;charset=utf-8" });
    reportExportURL = URL.createObjectURL(blob);
    const link = $("downloadReportsLink");
    link.href = reportExportURL;
    link.download = filename;
    link.classList.remove("hidden");

    if (typeof File === "function" && typeof navigator.share === "function" && typeof navigator.canShare === "function") {
      try {
        const file = new File([blob], filename, { type: "application/json" });
        if (navigator.canShare({ files: [file] })) {
          reportExportFile = file;
          $("shareReportsBtn").classList.remove("hidden");
        }
      } catch {
        // Le lien de téléchargement reste disponible si le partage n'est pas pris en charge.
      }
    }
    setReportExportStatus(reports.length + " signalement" + (reports.length > 1 ? "s" : "") +
      " non traité" + (reports.length > 1 ? "s" : "") + " dans le fichier. Aucun statut n’a été modifié.");
    // Le lien reste visible au cas où le navigateur bloque le téléchargement automatique.
    try { link.click(); } catch { /* Le lien reste utilisable manuellement. */ }
  } catch (error) {
    if (isCurrent()) {
      clearReportExport();
      setReportExportStatus("Impossible de préparer un export complet. Réessaie.", true);
      console.error("Export des signalements non confirmé", error);
    }
  } finally {
    if (isCurrent()) {
      reportsExporting = false;
      updateReportAdminControls();
    }
  }
}

$("exportReportsBtn").addEventListener("click", exportPendingReports);
$("shareReportsBtn").addEventListener("click", async () => {
  if (!activeAccount?.is_admin || !reportExportFile || reportsExporting) return;
  try {
    await navigator.share({ files: [reportExportFile] });
  } catch (error) {
    if (error?.name !== "AbortError" && activeAccount?.is_admin && reportExportFile) {
      setReportExportStatus("Le partage n’a pas abouti. Utilise le lien de téléchargement.", true);
    }
  }
});

async function loadReports() {
  if (!activeAccount?.is_admin || reportsLoading || reportsExporting) return;

  const account = activeAccount;
  const generation = ++reportsGeneration;
  reportsLoading = true;
  clearReportExport();
  updateReportAdminControls();
  $("reportsStatus").textContent = "Chargement…";
  $("reportsList").innerHTML = "";

  try {
    const reports = [];
    // Lecture par petits lots, sans limite silencieuse au nombre de signalements.
    for (let offset = 0; ; offset += 200) {
      const { data, error } = await authClient.from("question_reports")
        .select("id,reporter_name,question_id,question_text,answers,selected_answer,correct_answer,article,comment,status,created_at")
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .range(offset, offset + 199);
      if (activeAccount !== account || generation !== reportsGeneration) return;
      if (error) throw error;
      reports.push(...(data || []));
      if (!data || data.length < 200) break;
    }

    reports.sort((a, b) => Number(a.status === "treated") - Number(b.status === "treated"));
    const pending = reports.filter(report => report.status !== "treated").length;
    $("reportsStatus").textContent = reports.length
      ? pending + " à traiter · " + reports.length + " au total"
      : "Aucun signalement pour le moment.";
    reports.forEach(report => $("reportsList").appendChild(renderReportItem(report)));
  } catch (error) {
    if (activeAccount === account && generation === reportsGeneration) {
      $("reportsStatus").textContent = "Impossible de charger les signalements. Actualise pour réessayer.";
    }
  } finally {
    if (activeAccount === account && generation === reportsGeneration) {
      reportsLoading = false;
      updateReportAdminControls();
    }
  }
}

$("reportsBtn").addEventListener("click", () => {
  if (!activeAccount?.is_admin) return;
  showView("reports");
  loadReports();
});
$("refreshReportsBtn").addEventListener("click", loadReports);
$("reportsBackBtn").addEventListener("click", () => {
  renderHome();
  showView("home");
});


// =====================================================
// AUTHENTIFICATION SUPABASE
// =====================================================

const authClient = window.rclSupabase;
let authGeneration = 0;
let authRequest = 0;
let pendingAuthSession = null;
let requestsLoading = false;
let requestReviewBusy = false;
let requestsGeneration = 0;

function setAuthScreen(screen) {
  $("loginPanel").classList.toggle("hidden", screen !== "login");
  $("registerPanel").classList.toggle("hidden", screen !== "register");
  $("pendingPanel").classList.toggle("hidden", screen !== "pending");
  $("authTitle").textContent = screen === "register" ? "Créer un compte" :
    screen === "pending" ? "Accès à Révision RCL" : "Connexion";
}

function setRegisterEnabled(enabled) {
  ["registerName", "registerEmail", "registerPassword", "registerBtn", "backToLoginBtn"]
    .forEach(id => { $(id).disabled = !enabled; });
}

function setPendingEnabled(enabled) {
  $("pendingRefreshBtn").disabled = !enabled;
  $("pendingLogoutBtn").disabled = !enabled;
}

function showPending(authSession, message, error = false) {
  pendingAuthSession = authSession;
  setAuthScreen("pending");
  setAuthStatus(message, error);
  setPendingEnabled(true);
}

function clearRequestsSession() {
  ++requestsGeneration;
  requestsLoading = false;
  requestReviewBusy = false;
  $("requestsBtn").classList.add("hidden");
  $("requestCount").textContent = "0";
  $("requestCount").classList.remove("has-pending");
  $("requestsSubtitle").textContent = "Aucune demande en attente";
  $("requestsList").innerHTML = "";
  $("requestsStatus").textContent = "";
  $("refreshRequestsBtn").disabled = false;
}

function renderAccountRequest(request) {
  const item = reportElement("div", "report-item");
  item.appendChild(reportElement("strong", "", request.display_name));
  item.appendChild(reportElement("p", "report-item-meta", request.email));
  item.appendChild(reportElement("p", "report-item-meta",
    "Demande du " + reportDate(request)));
  const actions = reportElement("div", "report-item-actions request-actions");
  const approve = reportElement("button", "account-logout request-accept", "Accepter");
  const reject = reportElement("button", "account-logout request-reject", "Refuser");
  approve.type = reject.type = "button";
  approve.addEventListener("click", () => reviewAccountRequest(request, true));
  reject.addEventListener("click", () => reviewAccountRequest(request, false));
  actions.appendChild(approve);
  actions.appendChild(reject);
  item.appendChild(actions);
  return item;
}

async function loadAccountRequests() {
  if (!activeAccount?.is_admin || requestsLoading || requestReviewBusy) return;
  const account = activeAccount;
  const generation = ++requestsGeneration;
  requestsLoading = true;
  $("refreshRequestsBtn").disabled = true;
  try {
    const { data, error } = await authClient.from("account_requests")
      .select("user_id,display_name,email,created_at")
      .eq("status", "pending")
      .order("created_at", { ascending: false });
    if (activeAccount !== account || generation !== requestsGeneration) return;
    if (error) throw error;
    const requests = data || [];
    const count = requests.length;
    $("requestCount").textContent = String(count);
    $("requestCount").classList.toggle("has-pending", count > 0);
    const subtitle = count ? count + " demande" + (count > 1 ? "s" : "") + " en attente" : "Aucune demande en attente";
    $("requestsSubtitle").textContent = subtitle;
    $("requestsStatus").textContent = subtitle;
    $("requestsList").innerHTML = "";
    requests.forEach(request => $("requestsList").appendChild(renderAccountRequest(request)));
  } catch {
    if (activeAccount === account && generation === requestsGeneration) {
      $("requestsStatus").textContent = "Impossible de charger les demandes. Actualise pour réessayer.";
      $("requestsSubtitle").textContent = "Vérification des demandes impossible";
    }
  } finally {
    if (activeAccount === account && generation === requestsGeneration) {
      requestsLoading = false;
      $("refreshRequestsBtn").disabled = false;
    }
  }
}

async function reviewAccountRequest(request, accept) {
  if (!activeAccount?.is_admin || requestReviewBusy || requestsLoading) return;
  if (!window.confirm((accept ? "Accepter" : "Refuser") + " la demande de " + request.display_name + " ?")) return;
  const account = activeAccount;
  requestReviewBusy = true;
  $("refreshRequestsBtn").disabled = true;
  $("requestsStatus").textContent = "Enregistrement…";
  try {
    const { error } = await authClient.rpc("review_account_request", {
      p_user_id: request.user_id, p_accept: accept
    });
    if (activeAccount !== account) return;
    if (error) throw error;
  } catch {
    if (activeAccount === account) window.alert("La décision n'a pas pu être confirmée. Vérifie la liste avant de réessayer.");
  } finally {
    if (activeAccount === account) {
      requestReviewBusy = false;
      await loadAccountRequests();
    }
  }
}

$("requestsBtn").addEventListener("click", () => {
  if (!activeAccount?.is_admin) return;
  showView("requests");
  loadAccountRequests();
});
$("refreshRequestsBtn").addEventListener("click", loadAccountRequests);
$("requestsBackBtn").addEventListener("click", () => {
  renderHome();
  showView("home");
});

function setAuthStatus(message = "", error = false) {
  $("authMessage").textContent = message;
  $("authMessage").classList.toggle("error", error);
}

function setLoginEnabled(enabled) {
  $("loginEmail").disabled = !enabled;
  $("loginPassword").disabled = !enabled;
  $("loginBtn").disabled = !enabled;
  $("showRegisterBtn").disabled = !enabled;
}

function lockQuiz() {
  activeAccount = null;
  activeStorageKey = null;
  clearReportSession();
  clearRequestsSession();
  pendingAuthSession = null;
  setAuthScreen("login");
  setPendingEnabled(false);
  $("registerPassword").value = "";
  $("reportsBtn").classList.add("hidden");
  progressVersion = null;
  ++mutationEpoch;
  setProgressBusy(false);
  setSyncStatus("");
  state = defaultState();
  clearQuestionBanks();
  for (const id of ["questionText", "questionProgress", "answers", "feedback", "revisionsList", "themeList"]) {
    $(id).innerHTML = "";
  }
  session = {
    mode: null, chapter: "A", theme: null, pool: [],
    current: null, answeredInSession: 0, alreadyComplete: false, locked: true
  };

  closeDeleteModal();
  closeResetModal();
  Object.values(views).forEach(view => view.classList.remove("active"));
  $("homeBtn").classList.add("hidden");
  $("legacyImportCard").classList.add("hidden");
  $("accountName").textContent = "";
  $("authView").classList.remove("hidden");
}

function updateLegacyImport() {
  let available = false;

  if (activeAccount?.is_admin && activeStorageKey && progressVersion === 0 && !hasProgress(state)) {
    const legacy = normalizeProgress(loadState(STORAGE_KEY));
    available = hasProgress(legacy) && !hasProgress(normalizeProgress(loadState(activeStorageKey)));
  }

  $("legacyImportCard").classList.toggle("hidden", !available);
}

function openAccount(profile, progress) {
  activeAccount = profile;
  activeStorageKey = STORAGE_KEY + ":user:" + profile.id;
  applyProgress(progress);
  currentChapter = "A";
  $("chapterSelect").value = currentChapter;
  $("accountName").textContent = profile.display_name;
  $("reportsBtn").classList.toggle("hidden", !profile.is_admin);
  $("requestsBtn").classList.toggle("hidden", !profile.is_admin);
  pendingAuthSession = null;
  $("loginPassword").value = "";
  $("logoutBtn").disabled = false;
  $("authView").classList.add("hidden");
  setSyncStatus("Synchronisé");

  updateLegacyImport();
  renderHome();
  showView("home");
  if (profile.is_admin) loadAccountRequests();
}

// Le profil doit être lu depuis Supabase avec les droits de l'utilisateur.
// Un compte sans profil approuvé ne peut pas accéder au quiz.
async function resolveAuthSession(authSession, generation) {
  if (generation !== authGeneration) return;

  const uid = authSession?.user?.id;
  if (uid && activeAccount?.id === uid) return;

  lockQuiz();
  if (!uid) {
    $("loginPassword").value = "";
    setAuthStatus();
    setLoginEnabled(true);
    return;
  }

  setLoginEnabled(false);
  setAuthStatus("Vérification de ton compte…");

  try {
    const { data: profile, error } = await authClient
      .from("profiles")
      .select("id,display_name,is_admin")
      .eq("id", uid)
      .maybeSingle();

    if (generation !== authGeneration) return;

    if (error) throw error;

    if (!profile || profile.id !== uid) {
      const { data: request, error: requestError } = await authClient
        .from("account_requests").select("status")
        .eq("user_id", uid).maybeSingle();
      if (generation !== authGeneration) return;
      if (requestError) throw requestError;
      if (request?.status === "pending") {
        showPending(authSession, "Merci pour ton inscription ! Ta demande est en attente de validation par l’administrateur. Ton compte doit être validé avant que tu puisses accéder à l’application.");
      } else if (request?.status === "rejected") {
        showPending(authSession, "Ta demande d’inscription a été refusée. Contacte l’administrateur.", true);
      } else {
        showPending(authSession, "Ton compte n’a pas encore de profil autorisé. Contacte l’administrateur.", true);
      }
      return;
    }

    setAuthStatus("Chargement sécurisé des questions…");
    await loadQuestionBanks(generation);
    if (generation !== authGeneration) return;

    setAuthStatus("Chargement de tes résultats…");
    const progress = await initializeProgress(profile, generation);
    if (generation !== authGeneration) return;
    openAccount(profile, progress);
  } catch (error) {
    if (generation !== authGeneration) return;
    lockQuiz();
    showPending(authSession, ["RCL_UPDATE_REQUIRED", "RCL_CATALOG_ERROR"].includes(error?.code)
      ? error.message
      : "Impossible de vérifier ton accès. Vérifie ta connexion Internet et réessaie.", true);
  }
}

// Ne pas effectuer d'appel Supabase dans le callback d'authentification.
function scheduleAuthSession(authSession) {
  const generation = ++authGeneration;
  setTimeout(() => resolveAuthSession(authSession, generation), 0);
}

$("loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!authClient || $("loginBtn").disabled) return;

  const request = ++authRequest;
  const email = $("loginEmail").value.trim();
  const password = $("loginPassword").value;
  setLoginEnabled(false);
  setAuthStatus("Connexion en cours…");

  try {
    const { data, error } = await authClient.auth.signInWithPassword({ email, password });
    if (request !== authRequest) return;

    $("loginPassword").value = "";
    if (error || !data?.session) {
      setAuthStatus("Connexion impossible. Vérifie ton adresse e-mail et ton mot de passe.", true);
      setLoginEnabled(true);
      return;
    }
    scheduleAuthSession(data.session);
  } catch {
    if (request !== authRequest) return;
    $("loginPassword").value = "";
    setAuthStatus("Connexion impossible. Vérifie ta connexion Internet.", true);
    setLoginEnabled(true);
  }
});

$("showRegisterBtn").addEventListener("click", () => {
  if (!authClient || $("showRegisterBtn").disabled) return;
  setRegisterEnabled(true);
  setAuthStatus();
  setAuthScreen("register");
});

$("backToLoginBtn").addEventListener("click", () => {
  $("registerPassword").value = "";
  setAuthStatus();
  setAuthScreen("login");
  setLoginEnabled(true);
});

$("registerForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!authClient || $("registerBtn").disabled) return;
  const name = $("registerName").value.trim();
  const email = $("registerEmail").value.trim();
  const password = $("registerPassword").value;
  if (!name || name.length > 100 || !email || password.length < 8) {
    setAuthStatus("Renseigne ton nom, ton adresse e-mail et un mot de passe d’au moins 8 caractères.", true);
    return;
  }
  const request = ++authRequest;
  setRegisterEnabled(false);
  setAuthStatus("Envoi de la demande…");
  try {
    const { data, error } = await authClient.auth.signUp({
      email, password, options: { data: { display_name: name } }
    });
    if (request !== authRequest) return;
    $("registerPassword").value = "";
    if (error) {
      setAuthStatus("Inscription impossible. Si tu as déjà un compte, connecte-toi. Sinon, contacte l’administrateur.", true);
      setRegisterEnabled(true);
      return;
    }
    if (!data?.session) {
      // Supabase peut créer un utilisateur sans démarrer de session.
      // Une réponse dépourvue d'identité ne confirme pas une nouvelle inscription.
      if (data?.user?.id && data.user.identities?.length > 0) {
        $("registerName").value = "";
        $("registerEmail").value = "";
        $("loginEmail").value = email;
        setAuthScreen("login");
        setLoginEnabled(true);
        setAuthStatus("Merci pour ton inscription ! Ton compte doit être validé par un administrateur avant que tu puisses accéder à l’application.");
      } else {
        setAuthStatus("Impossible de confirmer une nouvelle inscription. Si tu as déjà un compte, connecte-toi. Sinon, contacte l’administrateur.", true);
        setRegisterEnabled(true);
      }
      return;
    }
    $("registerName").value = "";
    $("registerEmail").value = "";
    scheduleAuthSession(data.session);
  } catch {
    if (request !== authRequest) return;
    $("registerPassword").value = "";
    setAuthStatus("Connexion impossible. Vérifie ta connexion Internet et réessaie.", true);
    setRegisterEnabled(true);
  }
});

$("pendingRefreshBtn").addEventListener("click", () => {
  if (!pendingAuthSession || $("pendingRefreshBtn").disabled) return;
  setPendingEnabled(false);
  scheduleAuthSession(pendingAuthSession);
});

$("pendingLogoutBtn").addEventListener("click", async () => {
  if (!pendingAuthSession || $("pendingLogoutBtn").disabled) return;
  setPendingEnabled(false);
  ++authRequest;
  try {
    const { error } = await authClient.auth.signOut({ scope: "local" });
    if (error) throw error;
    scheduleAuthSession(null);
  } catch {
    setPendingEnabled(true);
    setAuthStatus("La déconnexion n’a pas abouti. Réessaie.", true);
  }
});

$("logoutBtn").addEventListener("click", async () => {
  if (!activeAccount || !authClient || progressBusy) return;
  $("logoutBtn").disabled = true;
  ++authRequest;

  try {
    const { error } = await authClient.auth.signOut({ scope: "local" });
    if (error) throw error;
    scheduleAuthSession(null);
  } catch {
    $("logoutBtn").disabled = false;
    window.alert("La déconnexion n’a pas abouti. Vérifie ta connexion et réessaie.");
  }
});

$("legacyImportBtn").addEventListener("click", async () => {
  if (!activeAccount?.is_admin || $("legacyImportCard").classList.contains("hidden")) return;

  if (!window.confirm("Confirme que les anciens résultats présents sur cet appareil sont bien les tiens. Les copier vers ton compte ?")) return;

  const legacy = normalizeProgress(loadState(STORAGE_KEY));
  const saved = await commitProgress((draft, version) => {
    // Ne jamais remplacer une progression distante déjà commencée.
    if (version !== 0 || hasProgress(draft)) throw new Error("Progression distante déjà existante");
    return legacy;
  });

  if (saved) {
    updateLegacyImport();
    renderHome();
  }
});

// Recharger automatiquement le compte après retour au premier plan.
function refreshOnReturn() {
  refreshProgress();
  if (activeAccount?.is_admin) loadAccountRequests();
}
window.addEventListener("focus", refreshOnReturn);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshOnReturn();
});

// Actualisation discrète pendant que l'accueil ou les révisions restent ouverts.
setInterval(() => {
  if (views.home.classList.contains("active") || views.revisions.classList.contains("active")) {
    refreshProgress();
  }
  if (!document.hidden && activeAccount?.is_admin &&
      (views.home.classList.contains("active") || views.requests.classList.contains("active"))) {
    loadAccountRequests();
  }
}, 20000);


// =====================================================
// INITIALISATION
// =====================================================

setupChapterSelect();
lockQuiz();

if (authClient) {
  authClient.auth.onAuthStateChange((event, authSession) => {
    scheduleAuthSession(authSession);
  });
} else {
  setLoginEnabled(false);
  setAuthStatus("Le service de connexion n’a pas pu être chargé. Vérifie ta connexion Internet et recharge la page.", true);
}
