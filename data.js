const ARTICLE_SECTIONS = [
  {
    id: "s1",
    title: "Titel und Einstieg",
    prompt: "Korrigiere den vollständigen Abschnitt, ohne den Inhalt zu verändern.",
    target:
      "Café statt Klassenzimmer: 18-Jährige organisiert ihre Matura selbst. Andrina Gantenbein hat die Kanti vorzeitig verlassen. Mit dem Online-Gymnasium ist sie schneller am Ziel, doch das verlangt viel Disziplin."
  },
  {
    id: "s2",
    title: "Café Maillardos",
    prompt: "Arbeite im ganzen Abschnitt. Alle Wörter bleiben lesbar und bearbeitbar.",
    target:
      "Andrina Gantenbein sitzt im Café Maillardos in Rheineck. Auf dem Tisch liegen Handy und Laptop, und daneben steht ein «Ice Strawberry Matcha». «Das ist mein Lieblingsort und mein Lieblingsgetränk zum Lernen», sagt die Widnauerin. Jeden Dienstagmorgen büffelt sie hier für die Maturaprüfung, die sie diesen Sommer ablegen möchte."
  },
  {
    id: "s3",
    title: "Entscheid für die Matura",
    prompt: "Korrigiere den ganzen Originalabschnitt.",
    target:
      "Die 18-Jährige hat sich im Juni 2025, nach zwei Jahren an der Kantonsschule in Heerbrugg, dazu entschieden, die Eidgenössische Matura mit dem «Swiss Online Gymnasium» abzuschliessen und den ganzen Kanti-Schulstoff im Selbststudium zu lernen."
  },
  {
    id: "s4",
    title: "Online-Unterricht",
    prompt: "Hier steckt ein längerer Abschnitt aus dem Originaltext.",
    target:
      "Sie trifft Lehrer und Klassenkameraden online. An der Kanti in Heerbrugg stünden der jungen Frau noch 1,5 Jahre Schule bevor, mit dem Online-Gymnasium macht sie ihren Abschluss bereits diesen Sommer. «Ich habe den Schulstoff von zwei Jahren in einem halben Jahr abgearbeitet und bereite mich seit einem Monat auf die Maturaprüfung vor», sagt Andrina Gantenbein."
  },
  {
    id: "s5",
    title: "Prüfungen und Aufbau",
    prompt: "Korrigiere den Abschnitt als zusammenhängenden Originaltext.",
    target:
      "Sie wird in zwölf verschiedenen Fächern mündlich und schriftlich geprüft, dazu gehören Biologie, Chemie, Physik, Geografie, Geschichte, Bildnerische Gestaltung, Pädagogik, Englisch, Französisch, Deutsch und Mathematik sowie eine weitere Prüfung in ihrem Schwerpunktfach Bildnerisches Gestalten. Die Prüfungen legt sie extern im Rahmen der eidgenössischen Matura ab, die mehrmals jährlich in Städten wie Zürich, Basel oder Zug stattfindet."
  },
  {
    id: "s6",
    title: "Kurse und Rückmeldungen",
    prompt: "Der gesamte Textabschnitt muss sprachlich korrigiert werden.",
    target:
      "Andrina Gantenbein zeigt auf ihrem Laptop, wie das Online-Gymnasium aufgebaut ist. «Ich belege verschiedene Kurse. In Physik sind es Themen wie Radioaktivität oder Kernreaktionen», erklärt sie. Es gibt zu jedem Thema ein Erklärvideo sowie Aufgaben. «Jedes Fach hat eine Lehrperson, welche die Aufgaben korrigiert und mir Tipps gibt», sagt die 18-Jährige. «Ich habe gestern und heute an einer Übersicht gearbeitet und übe mit Maturaprüfungen der letzten fünf Jahre.» Physik sei an der Kanti in Heerbrugg ihr Lieblingsfach gewesen und ist jetzt noch ihr bestes Fach."
  },
  {
    id: "s7",
    title: "Nachteile der Online-Schule",
    prompt: "Achte im ganzen Abschnitt auf alle Fehlerarten des aktuellen Levels.",
    target:
      "In den USA für die Matura büffeln. «Ich war immer sehr gut in der Schule. Wenn der Lehrer was erklärt hat, habe ich es sofort verstanden.» Doch jetzt muss sie sich alles selbst beibringen. «Das ist in Fächern wie Physik schwierig.» Hingegen in Biologie, Geschichte oder Geografie sei es oft ein Auswendiglernen. Die fehlende Lehrperson vor Ort ist für Andrina Gantenbein der einzige Nachteil an der Online-Schule. «Du hast keine Lehrperson vor dir, die schon alles weiss und es dir erklären kann. Auch die direkte Kommunikation mit den Klassenkameraden fehlt manchmal.» Mit Lehrpersonen oder anderen Online-Gymnasiasten ist sie via Mail oder Teams in Kontakt."
  },
  {
    id: "s8",
    title: "Gründe und Reisen",
    prompt: "Der Originaltext bleibt vollständig sichtbar.",
    target:
      "Für die Online-Schule hat sich Andrina Gantenbein aus verschiedenen Gründen entschieden. «Ich habe mit meiner Familie sechs Jahre lang in den USA gelebt», sagt sie. «Mein Bruder ist dort geblieben und lebt mit seiner Familie in Florida. Die Online-Schule ist perfekt, da ich von überall lernen kann und so meinen Bruder besuche, wann ich will.» Letztes Jahr war die Widnauerin dreimal in den USA, in einem Monat plant sie wieder eine Reise nach Florida."
  },
  {
    id: "s9",
    title: "Selbstdisziplin",
    prompt: "Korrigiere den vollständigen Abschnitt im Fliesstext.",
    target:
      "Online-Matura für Jugendliche mit Selbstdisziplin. Das selbstständige Einteilen der Lernzeit ist ein zweiter Grund. «An der Kanti dauert eine Lektion jeweils 45 Minuten. Ich habe gemerkt, dass ich oft erst in den letzten Minuten im Flow war, und dann wurde ich von der Schulglocke herausgerissen und musste in ein komplett anderes Fach wechseln.» Jetzt lerne sie jeweils stundenlang am Stück für das gleiche Fach. «So komme ich ins Thema und speichere es besser im Gehirn ab.» Gleichzeitig musste sie sich zu Beginn erst an die neue Freiheit gewöhnen: «Am Anfang war es schwierig, mir selbst eine klare Struktur zu geben», sagt sie. Andrina Gantenbein lernt im Café Maillardos, zu Hause in Widnau, im Starbucks in Zürich, bei ihrem Bruder in Florida oder letztens während der Skiferien mit den Eltern. «Letzten Sommer habe ich auf die fünf Wochen Sommerferien verzichtet und für die Schule gelernt.» Die 18-Jährige ist sich sicher: «Nur Menschen mit viel Selbstdisziplin und einem klaren Ziel vor Augen können das Online-Gymnasium erfolgreich absolvieren.»"
  },
  {
    id: "s10",
    title: "Zukunft und Freizeit",
    prompt: "Auch der Schluss des Originaltexts gehört vollständig dazu.",
    target:
      "Sie glaubt, dass auch der Einstieg in das Berufsleben kein Problem darstellt. «Ich lerne, selbstständig zu sein, mir die Aufgaben selbst einzuteilen und kann nicht nur Anweisungen befolgen, sondern meinen eigenen Tag strukturiert planen.» Die Online-Kanti ist kostenpflichtig: Ein Schuljahr kostet 5600 Franken, wie es auf der Webseite von «Swiss Online Gymnasium» heisst. Freizeit dazugewonnen. Die Idee, ans Online-Gymnasium zu wechseln, kam von ihrer Mutter. «Die letzten drei Monate der Kanti verbrachte ich als Austauschschülerin in den USA. Bevor ich losreiste, schlug mir meine Mama diese Schule vor.» Andrina Gantenbein war vom Gedanken, flexibler zu sein, angetan. «Ich möchte das Online-Gymnasium nutzen und reisen – in der Arbeitswelt habe ich die Chance vielleicht nicht mehr.» An der Kantonsschule Heerbrugg sei der Unterricht für sie nicht optimal abgelaufen. «In den Lektionen wird das Tempo von den Lehrpersonen vorgegeben und manche Schülerinnen und Schüler lösen ihre Aufgaben schnell, andere langsam. Das habe ich jetzt nicht mehr. Ich kann mir so meine Zeit selbst einteilen und habe dadurch sogar Freizeit gewonnen.» Andrina Gantenbein möchte sich einen Studentenjob für einen Tag in der Woche suchen. «So schnell, wie ich vorankomme, kann ich den Stoff gut in vier Tagen abarbeiten.» Nach der Matura möchte die 18-Jährige reisen gehen und interessiert sich für ein Studium im Bereich Architektur oder Innenarchitektur."
  }
];

const LEVEL_REPLACEMENTS = {
  1: {
    s1: [
      { from: "18-Jährige", to: "18-jährige", category: "Gross-/Kleinschreibung" },
      { from: "Kanti", to: "kanti", category: "Gross-/Kleinschreibung" }
    ],
    s2: [
      { from: "Andrina", to: "andrina", category: "Gross-/Kleinschreibung" },
      { from: "Laptop,", to: "Laptop", category: "Komma" },
      { from: "Widnauerin.", to: "widnauerin.", category: "Gross-/Kleinschreibung" }
    ],
    s3: [
      { from: "Juni", to: "juni", category: "Gross-/Kleinschreibung" },
      { from: "entschieden,", to: "entschieden", category: "Komma" },
      { from: "Eidgenössische", to: "eidgenössische", category: "Gross-/Kleinschreibung" }
    ],
    s4: [
      { from: "Klassenkameraden", to: "klassenkameraden", category: "Gross-/Kleinschreibung" },
      { from: "Monat", to: "monat", category: "Gross-/Kleinschreibung" }
    ],
    s5: [
      { from: "geprüft,", to: "geprüft", category: "Komma" },
      { from: "Zürich,", to: "zürich,", category: "Gross-/Kleinschreibung" }
    ],
    s6: [
      { from: "Erklärvideo", to: "erklärvideo", category: "Gross-/Kleinschreibung" },
      { from: "Tipps", to: "tipps", category: "Gross-/Kleinschreibung" }
    ],
    s7: [
      { from: "Mail", to: "mail", category: "Gross-/Kleinschreibung" }
    ]
  },
  2: {
    s3: [
      { from: "hat", to: "haben", category: "Konjugation" },
      { from: "Jahren", to: "Jahre", category: "Fall" }
    ],
    s4: [
      { from: "macht", to: "machte", category: "Zeit" },
      { from: "bereite", to: "bereitete", category: "Zeit" }
    ],
    s5: [
      { from: "verschiedenen", to: "verschiedene", category: "Fall" },
      { from: "gehören", to: "gehörten", category: "Zeit" }
    ],
    s6: [
      { from: "belege", to: "belegte", category: "Zeit" },
      { from: "ist jetzt noch", to: "war jetzt noch", category: "Zeit" }
    ],
    s7: [
      { from: "muss", to: "musste", category: "Zeit" }
    ],
    s8: [
      { from: "habe", to: "hat", category: "Konjugation" },
      { from: "kann", to: "konnte", category: "Zeit" },
      { from: "meinen", to: "meinem", category: "Fall" }
    ],
    s9: [
      { from: "dauert", to: "dauerte", category: "Zeit" }
    ],
    s10: [
      { from: "glaubt", to: "glaubte", category: "Zeit" },
      { from: "das", to: "dem", category: "Fall", marker: "in das Berufsleben" }
    ]
  },
  3: {
    s2: [
      { from: "liegen", to: "liegt", category: "Satzkongruenz" }
    ],
    s7: [
      { from: "fehlt", to: "fehlen", category: "Satzkongruenz" }
    ],
    s9: [
      { from: "können", to: "kann", category: "Satzkongruenz" }
    ],
    s10: [
      { from: "lösen", to: "löst", category: "Satzkongruenz", marker: "Schüler lösen" },
      { from: "möchte", to: "möchten", category: "Satzkongruenz", marker: "Andrina Gantenbein möchte" }
    ]
  }
};

function replaceOnce(text, from, to, marker = null) {
  if (marker) {
    const markerIndex = text.indexOf(marker);
    if (markerIndex === -1) {
      throw new Error(`Marker "${marker}" not found.`);
    }
    const relativeIndex = text.indexOf(from, markerIndex);
    if (relativeIndex === -1) {
      throw new Error(`Replacement source "${from}" not found after marker "${marker}".`);
    }
    return `${text.slice(0, relativeIndex)}${to}${text.slice(relativeIndex + from.length)}`;
  }

  const index = text.indexOf(from);
  if (index === -1) {
    throw new Error(`Replacement source "${from}" not found.`);
  }
  return `${text.slice(0, index)}${to}${text.slice(index + from.length)}`;
}

function buildSource(sectionId, target, levelNumber) {
  let text = target;
  for (let currentLevel = 1; currentLevel <= levelNumber; currentLevel += 1) {
    const replacements = LEVEL_REPLACEMENTS[currentLevel]?.[sectionId] || [];
    replacements.forEach((replacement) => {
      text = replaceOnce(text, replacement.from, replacement.to, replacement.marker);
    });
  }
  return text;
}

function collectCategories(sectionId, levelNumber) {
  const categories = new Set();
  for (let currentLevel = 1; currentLevel <= levelNumber; currentLevel += 1) {
    (LEVEL_REPLACEMENTS[currentLevel]?.[sectionId] || []).forEach((replacement) => {
      categories.add(replacement.category);
    });
  }
  return Array.from(categories);
}

function buildEditTasks(levelNumber) {
  return ARTICLE_SECTIONS.map((section) => ({
    id: `l${levelNumber}-${section.id}`,
    title: section.title,
    prompt: section.prompt,
    categories: collectCategories(section.id, levelNumber),
    source: buildSource(section.id, section.target, levelNumber),
    target: section.target
  }));
}

window.FEHLERTEXT_DATA = {
  title: "Fehlertext Online-Schule",
  source: {
    title: "Café statt Klassenzimmer: 18-Jährige organisiert ihre Matura selbst",
    author: "Krisztina Scherrer",
    date: "06.04.2026",
    note:
      "Der vollständige Artikeltext wurde in Abschnitte gegliedert und auf drei Niveaus mit sinnvollen Fehlern versehen."
  },
  levels: [
    {
      id: "level-1",
      label: "Level 1",
      shortLabel: "L1",
      threshold: 80,
      focus: "Ganzer Originaltext mit 15 Fehlern zu Rechtschreibung, Gross-/Kleinschreibung und Komma",
      intro:
        "Hier ist der vollständige Originaltext eingebaut. Auf diesem Niveau stecken insgesamt 15 Basisfehler im ganzen Artikel.",
      editTasks: buildEditTasks(1),
      dragTasks: []
    },
    {
      id: "level-2",
      label: "Level 2",
      shortLabel: "L2",
      threshold: 80,
      focus: "Ganzer Originaltext mit 30 Fehlern inklusive Fall, Konjugation und Zeit",
      intro:
        "Dieses Niveau zeigt wieder den ganzen Artikel, jetzt aber mit den 15 Basisfehlern plus 15 zusätzlichen Grammatikfehlern.",
      editTasks: buildEditTasks(2),
      dragTasks: []
    },
    {
      id: "level-3",
      label: "Level 3",
      shortLabel: "L3",
      threshold: 80,
      focus: "Ganzer Originaltext mit zusätzlichen Kongruenzfehlern plus Syntax per Drag-and-drop",
      intro:
        "Im höchsten Niveau bleibt der ganze Originaltext erhalten. Zusätzlich kommen weitere Kongruenzfehler hinzu; die Syntax wird im zweiten Modus mit Drag-and-drop trainiert.",
      editTasks: buildEditTasks(3),
      dragTasks: [
        {
          id: "l3-d1",
          title: "Satzbau 1",
          prompt: "Ordne die Satzteile aus dem Originaltext richtig.",
          categories: ["Syntax", "Drag-and-drop"],
          segments: [
            "Mit dem Online-Gymnasium",
            "macht sie",
            "ihren Abschluss",
            "bereits diesen Sommer."
          ],
          startOrder: [2, 0, 3, 1]
        },
        {
          id: "l3-d2",
          title: "Satzbau 2",
          prompt: "Bringe die Struktur des Originals wieder in Ordnung.",
          categories: ["Syntax", "Drag-and-drop"],
          segments: [
            "Jetzt lerne sie",
            "jeweils stundenlang",
            "am Stück",
            "für das gleiche Fach."
          ],
          startOrder: [2, 0, 3, 1]
        },
        {
          id: "l3-d3",
          title: "Satzbau 3",
          prompt: "Ordne den Satz aus dem Artikel korrekt.",
          categories: ["Syntax", "Drag-and-drop"],
          segments: [
            "Am Anfang",
            "war es schwierig,",
            "mir selbst",
            "eine klare Struktur",
            "zu geben."
          ],
          startOrder: [3, 0, 4, 1, 2]
        },
        {
          id: "l3-d4",
          title: "Satzbau 4",
          prompt: "Stelle die Aussage wieder richtig her.",
          categories: ["Syntax", "Drag-and-drop"],
          segments: [
            "Letzten Sommer",
            "habe ich",
            "auf die fünf Wochen Sommerferien",
            "verzichtet."
          ],
          startOrder: [2, 0, 3, 1]
        },
        {
          id: "l3-d5",
          title: "Satzbau 5",
          prompt: "Ordne die Satzteile in die korrekte Reihenfolge.",
          categories: ["Syntax", "Drag-and-drop"],
          segments: [
            "Nach der Matura",
            "möchte die 18-Jährige",
            "reisen gehen",
            "und interessiert sich",
            "für Architektur oder Innenarchitektur."
          ],
          startOrder: [4, 0, 2, 1, 3]
        }
      ]
    }
  ]
};
