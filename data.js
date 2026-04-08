window.FEHLERTEXT_DATA = {
  title: "Fehlertext Online-Schule",
  source: {
    title: "Café statt Klassenzimmer: 18-Jährige organisiert ihre Matura selbst",
    author: "Krisztina Scherrer",
    date: "06.04.2026",
    note:
      "Die Sätze wurden aus dem bereitgestellten Artikel didaktisch ausgewählt und leicht gekürzt."
  },
  levels: [
    {
      id: "level-1",
      label: "Level 1",
      shortLabel: "L1",
      threshold: 80,
      focus: "Rechtschreibung, Gross-/Kleinschreibung und Komma",
      intro:
        "In diesem Einstieg stecken 15 Fehler in fünf Sätzen. Alle Wörter bleiben editierbar, damit das Layout keine Lösung verrät.",
      editTasks: [
        {
          id: "l1-1",
          title: "Lernort",
          prompt: "Korrigiere den Satz, ohne den Inhalt zu verändern.",
          categories: ["Gross-/Kleinschreibung", "Komma"],
          source:
            "andrina Gantenbein sitzt im Café Maillardos in Rheineck auf dem Tisch liegen Handy und Laptop und daneben steht ein «Ice Strawberry Matcha».",
          target:
            "Andrina Gantenbein sitzt im Café Maillardos in Rheineck, auf dem Tisch liegen Handy und Laptop, und daneben steht ein «Ice Strawberry Matcha»."
        },
        {
          id: "l1-2",
          title: "Entscheid",
          prompt: "Korrigiere nur die sprachlichen Fehler.",
          categories: ["Gross-/Kleinschreibung", "Komma"],
          source:
            "Die 18-Jährige hat sich im juni 2025 dazu entschieden die eidgenössische Matura im Selbststudium zu machen.",
          target:
            "Die 18-Jährige hat sich im Juni 2025 dazu entschieden, die Eidgenössische Matura im Selbststudium zu machen."
        },
        {
          id: "l1-3",
          title: "Lehrperson",
          prompt: "Setze Grossschreibung und Komma korrekt.",
          categories: ["Gross-/Kleinschreibung", "Komma"],
          source:
            "Jedes fach hat eine Lehrperson welche die Aufgaben korrigiert und ihr tipps gibt.",
          target:
            "Jedes Fach hat eine Lehrperson, welche die Aufgaben korrigiert und ihr Tipps gibt."
        },
        {
          id: "l1-4",
          title: "Neue Freiheit",
          prompt: "Der Inhalt stimmt schon, die Zeichensetzung noch nicht.",
          categories: ["Gross-/Kleinschreibung", "Komma"],
          source:
            "Am Anfang war es schwierig sich selbst eine klare struktur zu geben sagt sie.",
          target:
            "Am Anfang war es schwierig, sich selbst eine klare Struktur zu geben, sagt sie."
        },
        {
          id: "l1-5",
          title: "Selbstdisziplin",
          prompt: "Finde die drei Grundfehler.",
          categories: ["Gross-/Kleinschreibung", "Rechtschreibung"],
          source:
            "Nur menschen mit viel Selbstdisziplin und einem klaren Ziel vor augen können das online-gymnasium erfolgreich absolvieren.",
          target:
            "Nur Menschen mit viel Selbstdisziplin und einem klaren Ziel vor Augen können das Online-Gymnasium erfolgreich absolvieren."
        }
      ],
      dragTasks: []
    },
    {
      id: "level-2",
      label: "Level 2",
      shortLabel: "L2",
      threshold: 80,
      focus: "Fallfehler, Konjugation und Zeitgebrauch",
      intro:
        "Jetzt kommen 15 zusätzliche Grammatikfehler dazu. Die Sätze bleiben nah an der Vorlage, fordern aber genaueres Sprachbewusstsein.",
      editTasks: [
        {
          id: "l2-1",
          title: "Prüfungsfächer",
          prompt: "Korrigiere Fall und Verbformen.",
          categories: ["Fall", "Konjugation"],
          source:
            "Sie wird in zwölf verschiedene Fächer geprüft, dazu gehörten Biologie, Chemie und Geschichte.",
          target:
            "Sie wird in zwölf verschiedenen Fächern geprüft, dazu gehören Biologie, Chemie und Geschichte."
        },
        {
          id: "l2-2",
          title: "Arbeitstempo",
          prompt: "Achte auf Form und Zeit.",
          categories: ["Fall", "Konjugation", "Zeit"],
          source:
            "Ich habe den Schulstoff von zwei Jahren in einem halbe Jahr abarbeite und bereitete mich nun auf die Maturaprüfung vor.",
          target:
            "Ich habe den Schulstoff von zwei Jahren in einem halben Jahr abgearbeitet und bereite mich nun auf die Maturaprüfung vor."
        },
        {
          id: "l2-3",
          title: "Lernen von überall",
          prompt: "Die Aussage bleibt gleich, die Grammatik nicht.",
          categories: ["Konjugation", "Zeit"],
          source:
            "Die Online-Schule ist perfekt, da sie von überall lernte, reisen und ihrem Bruder besuchen konnte.",
          target:
            "Die Online-Schule ist perfekt, da sie von überall lernen, reisen und ihren Bruder besuchen kann."
        },
        {
          id: "l2-4",
          title: "Reisepläne",
          prompt: "Korrigiere Fall und Zeit.",
          categories: ["Fall", "Zeit"],
          source:
            "Letztes Jahr war die Widnauerin dreimal in der USA, in einem Monat plante sie wieder ein Reise nach Florida.",
          target:
            "Letztes Jahr war die Widnauerin dreimal in den USA, in einem Monat plant sie wieder eine Reise nach Florida."
        },
        {
          id: "l2-5",
          title: "Berufsleben",
          prompt: "Korrigiere nur die Grammatikfehler.",
          categories: ["Fall", "Konjugation", "Zeit"],
          source:
            "Sie glaubte, dass auch der Einstieg in dem Berufsleben kein Problem dargestellt.",
          target:
            "Sie glaubt, dass auch der Einstieg in das Berufsleben kein Problem darstellt."
        }
      ],
      dragTasks: []
    },
    {
      id: "level-3",
      label: "Level 3",
      shortLabel: "L3",
      threshold: 80,
      focus: "Satzkongruenz und Syntax",
      intro:
        "Im höchsten Niveau kommen zehn weitere Punkte dazu: fünf Fehler zur Satzkongruenz und fünf Syntaxaufgaben mit Drag-and-drop.",
      editTasks: [
        {
          id: "l3-1",
          title: "Tischszene",
          prompt: "Korrigiere den Kongruenzfehler.",
          categories: ["Satzkongruenz"],
          source: "Auf dem Tisch liegt Handy und Laptop.",
          target: "Auf dem Tisch liegen Handy und Laptop."
        },
        {
          id: "l3-2",
          title: "Lieblingsfach",
          prompt: "Achte auf die grammatische Übereinstimmung.",
          categories: ["Satzkongruenz"],
          source: "Physik und Mathematik ist für sie besonders anspruchsvoll.",
          target: "Physik und Mathematik sind für sie besonders anspruchsvoll."
        },
        {
          id: "l3-3",
          title: "Einziger Nachteil",
          prompt: "Korrigiere die Verbform.",
          categories: ["Satzkongruenz"],
          source: "Die fehlende Lehrperson vor Ort bleiben für sie der einzige Nachteil.",
          target: "Die fehlende Lehrperson vor Ort bleibt für sie der einzige Nachteil."
        },
        {
          id: "l3-4",
          title: "Selbstdisziplin",
          prompt: "Auch hier steckt genau ein Kongruenzfehler.",
          categories: ["Satzkongruenz"],
          source: "Nur Menschen mit viel Selbstdisziplin kann das Online-Gymnasium erfolgreich absolvieren.",
          target: "Nur Menschen mit viel Selbstdisziplin können das Online-Gymnasium erfolgreich absolvieren."
        },
        {
          id: "l3-5",
          title: "Austausch",
          prompt: "Subjekt und Verb passen noch nicht zusammen.",
          categories: ["Satzkongruenz"],
          source: "Die direkte Kommunikation mit den Klassenkameraden fehlen manchmal.",
          target: "Die direkte Kommunikation mit den Klassenkameraden fehlt manchmal."
        }
      ],
      dragTasks: [
        {
          id: "l3-d1",
          title: "Fachfokus",
          prompt: "Ordne die Satzteile zu einem korrekten Satz.",
          categories: ["Syntax", "Drag-and-drop"],
          segments: [
            "Jetzt lernt sie",
            "jeweils stundenlang",
            "am Stück",
            "für das gleiche Fach."
          ],
          startOrder: [2, 0, 3, 1]
        },
        {
          id: "l3-d2",
          title: "Anfangsphase",
          prompt: "Bringe den Satz in die richtige Reihenfolge.",
          categories: ["Syntax", "Drag-and-drop"],
          segments: [
            "Am Anfang",
            "war es schwierig,",
            "sich selbst",
            "eine klare Struktur",
            "zu geben."
          ],
          startOrder: [3, 0, 4, 1, 2]
        },
        {
          id: "l3-d3",
          title: "Vorsprung",
          prompt: "Setze die Satzteile wieder sinnvoll zusammen.",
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
          id: "l3-d4",
          title: "Sommerplanung",
          prompt: "Stelle die korrekte Satzstruktur wieder her.",
          categories: ["Syntax", "Drag-and-drop"],
          segments: [
            "Letzten Sommer",
            "hat sie",
            "auf die fünf Wochen Sommerferien",
            "verzichtet."
          ],
          startOrder: [2, 0, 3, 1]
        },
        {
          id: "l3-d5",
          title: "Studieninteresse",
          prompt: "Ordne die Teile zu einem grammatisch sauberen Satz.",
          categories: ["Syntax", "Drag-and-drop"],
          segments: [
            "Nach der Matura",
            "interessiert sie sich",
            "für Architektur",
            "oder Innenarchitektur."
          ],
          startOrder: [2, 0, 3, 1]
        }
      ]
    }
  ]
};
