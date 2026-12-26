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

const QUESTION_BANKS = {

  A: {

    1:
      typeof QUESTIONS_PARTIE_1 !== "undefined"
        ? QUESTIONS_PARTIE_1
        : [],

    2:
      typeof QUESTIONS_PARTIE_2 !== "undefined"
        ? QUESTIONS_PARTIE_2
        : [],

    3:
      typeof QUESTIONS_PARTIE_3 !== "undefined"
        ? QUESTIONS_PARTIE_3
        : [],

    4:
      typeof QUESTIONS_PARTIE_4 !== "undefined"
        ? QUESTIONS_PARTIE_4
        : [],

    5:
      typeof QUESTIONS_PARTIE_5 !== "undefined"
        ? QUESTIONS_PARTIE_5
        : [],

    6:
      typeof QUESTIONS_PARTIE_6 !== "undefined"
        ? QUESTIONS_PARTIE_6
        : []

  },


  B: {

    1:
      typeof QUESTIONS_PARTIE_B1 !== "undefined"
        ? QUESTIONS_PARTIE_B1
        : [],

    2:
      typeof QUESTIONS_PARTIE_B2 !== "undefined"
        ? QUESTIONS_PARTIE_B2
        : [],

    3:
      typeof QUESTIONS_PARTIE_B3 !== "undefined"
        ? QUESTIONS_PARTIE_B3
        : [],

    4:
      typeof QUESTIONS_PARTIE_B4 !== "undefined"
        ? QUESTIONS_PARTIE_B4
        : [],

    5:
      typeof QUESTIONS_PARTIE_B5 !== "undefined"
        ? QUESTIONS_PARTIE_B5
        : [],

    6:
      typeof QUESTIONS_PARTIE_B6 !== "undefined"
        ? QUESTIONS_PARTIE_B6
        : []

  },


  C: {

    1:
      typeof QUESTIONS_PARTIE_C1 !== "undefined"
        ? QUESTIONS_PARTIE_C1
        : [],

    2:
      typeof QUESTIONS_PARTIE_C2 !== "undefined"
        ? QUESTIONS_PARTIE_C2
        : [],

    3:
      typeof QUESTIONS_PARTIE_C3 !== "undefined"
        ? QUESTIONS_PARTIE_C3
        : []

  },


  D: {

    1:
      typeof QUESTIONS_PARTIE_D1 !== "undefined"
        ? QUESTIONS_PARTIE_D1
        : [],

    2:
      typeof QUESTIONS_PARTIE_D2 !== "undefined"
        ? QUESTIONS_PARTIE_D2
        : []

  },


  E: {

    1:
      typeof QUESTIONS_PARTIE_E1 !== "undefined"
        ? QUESTIONS_PARTIE_E1
        : [],

    2:
      typeof QUESTIONS_PARTIE_E2 !== "undefined"
        ? QUESTIONS_PARTIE_E2
        : [],

    3:
      typeof QUESTIONS_PARTIE_E3 !== "undefined"
        ? QUESTIONS_PARTIE_E3
        : [],

    4:
      typeof QUESTIONS_PARTIE_E4 !== "undefined"
        ? QUESTIONS_PARTIE_E4
        : [],

    5:
      typeof QUESTIONS_PARTIE_E5 !== "undefined"
        ? QUESTIONS_PARTIE_E5
        : []

  },


  F: {

    1:
      typeof QUESTIONS_PARTIE_F1 !== "undefined"
        ? QUESTIONS_PARTIE_F1
        : [],

    2:
      typeof QUESTIONS_PARTIE_F2 !== "undefined"
        ? QUESTIONS_PARTIE_F2
        : [],

    3:
      typeof QUESTIONS_PARTIE_F3 !== "undefined"
        ? QUESTIONS_PARTIE_F3
        : [],

    4:
      typeof QUESTIONS_PARTIE_F4 !== "undefined"
        ? QUESTIONS_PARTIE_F4
        : [],

    5:
      typeof QUESTIONS_PARTIE_F5 !== "undefined"
        ? QUESTIONS_PARTIE_F5
        : [],

    6:
      typeof QUESTIONS_PARTIE_F6 !== "undefined"
        ? QUESTIONS_PARTIE_F6
        : [],

    7:
      typeof QUESTIONS_PARTIE_F7 !== "undefined"
        ? QUESTIONS_PARTIE_F7
        : []

  }

};


// =====================================================
// TOUTES LES QUESTIONS
// =====================================================

const QUESTIONS =
  Object.values(QUESTION_BANKS)
    .flatMap(
      chapter =>
        Object.values(chapter).flat()
    );


const STORAGE_KEY = "revisionRCL_v1";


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

    seen: {},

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
  const validMap = value => value && typeof value === "object" && !Array.isArray(value);
  return {
    seen: validMap(value?.seen) ? value.seen : {},
    errors: validMap(value?.errors) ? value.errors : {},
    revisions: validMap(value?.revisions) ? value.revisions : {},
    totalAnswers: Number.isSafeInteger(value?.totalAnswers) && value.totalAnswers >= 0 ? value.totalAnswers : 0,
    correctAnswers: Number.isSafeInteger(value?.correctAnswers) && value.correctAnswers >= 0 ? value.correctAnswers : 0
  };
}

function hasProgress(value) {
  return value.totalAnswers > 0 ||
    Object.keys(value.seen).length > 0 ||
    Object.keys(value.errors).length > 0 ||
    Object.keys(value.revisions).length > 0;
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

async function initializeProgress(profile) {
  let row = await readProgress(profile.id);
  if (row) return row;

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
    if (row) return row;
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
      const nextState = mutate(draft, Number(base.version)) || draft;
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
      window.alert("L’enregistrement n’a pas pu être confirmé. Tu as été ramené à l’accueil. Vérifie ta connexion Internet et actualise l’application avant de continuer.");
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
    applyProgress(row);
    setSyncStatus("Synchronisé");
    updateLegacyImport();
    renderHome();
    if (views.revisions.classList.contains("active")) renderRevisions();
  } catch (error) {
    if (activeAccount === account && mutationEpoch === epoch && !progressBusy) {
      setSyncStatus("Connexion à vérifier", true);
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

  return list.filter(

    question =>
      state.seen[
        question.id
      ]

  ).length;

}


function percentage(list) {

  return list.length

    ? Math.round(

        (
          seenCount(list) /
          list.length
        ) * 100

      )

    : 0;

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


  const chapterEyebrow =
    $("chapterEyebrow");


  if (
    chapterEyebrow
  ) {

    chapterEyebrow.textContent =
      `CHAPITRE ${currentChapter}`;

  }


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


  $("totalQuestionsStat")
    .textContent =
      QUESTIONS.length;


  $("answeredStat")
    .textContent =
      Object.keys(state.seen)
        .filter(
          id =>
            state.seen[id] &&
            QUESTIONS.some(
              question =>
                question.id === id
            )
        )
        .length;


  $("successStat")
    .textContent =

      state.totalAnswers

        ? `${Math.round(

            state.correctAnswers /
            state.totalAnswers *
            100

          )} %`

        : "—";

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
      pool.every(
        question =>
          state.seen[
            question.id
          ]
      ),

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

          !state.seen[
            question.id
          ]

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
    session.pool.every(
      question =>
        state.seen[
          question.id
        ]
    )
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
    draft.totalAnswers++;
    if (correct) draft.correctAnswers++;
    draft.seen[q.id] = true;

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

    setAuthStatus("Chargement de tes résultats…");
    const progress = await initializeProgress(profile);
    if (generation !== authGeneration) return;
    openAccount(profile, progress);
  } catch (error) {
    if (generation !== authGeneration) return;
    showPending(authSession, "Impossible de vérifier ton accès. Vérifie ta connexion Internet et réessaie.", true);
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
