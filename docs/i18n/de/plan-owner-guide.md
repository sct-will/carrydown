# Ihren Plan prüfen und veröffentlichen

Nutzen Sie diesen Leitfaden, sobald die Skills installiert sind und Ihr Agent mit dem Interview beginnt. Er führt Sie durch die Antworten auf die Fragen, die Prüfung der Entwürfe, die Veröffentlichung auf GitHub und die Pflege des Projekts, wenn es sich ändert.

Wenn Sie carrydown noch nicht installiert haben, folgen Sie zuerst [carrydown installieren und den ersten Plan beginnen](setup.md). Sobald das Interview beginnt, lesen Sie hier weiter. Die Referenzseiten bieten optionalen Hintergrund.

Haben Sie bereits einen Entwurf? Springen Sie zu [den Plan prüfen](#den-plan-prüfen). Ist er freigegeben und bereit zur Veröffentlichung? Springen Sie zu [freigeben, was die Entwicklerinnen und Entwickler sehen](#freigeben-was-die-entwicklerinnen-und-entwickler-sehen) und [GitHub vorbereiten](#github-vorbereiten).

[Das Interview beantworten](#was-der-agent-sie-fragt) | [Den Plan prüfen](#den-plan-prüfen) | [Zweitprüfung](#die-zweitprüfung-durch-den-agenten) | [Die Spezifikationen prüfen](#die-spezifikationen-prüfen) | [Freigabe](#freigeben-was-die-entwicklerinnen-und-entwickler-sehen) | [GitHub vorbereiten](#github-vorbereiten) | [Veröffentlichen](#der-github-schritt) | [Übergeben](#die-arbeit-an-die-entwicklerinnen-und-entwickler-übergeben) | [Wenn sich das Projekt ändert](#wenn-sich-das-projekt-ändert) | [Den Plan aktualisieren](#den-plan-aktualisieren) | [Hilfe erhalten](#wenn-etwas-schiefgeht)

## Wer was ausführt

| Rolle | Aufgaben |
| --- | --- |
| Planverantwortliche | Eine Engineering-Managerin, ein Produktmanager oder eine andere Person, die für den Plan verantwortlich ist. Beantwortet das Interview, prüft die Entwürfe, gibt die Veröffentlichung frei und gibt den Entwicklerinnen und Entwicklern ihren generierten Skill. |
| Entwicklerinnen und Entwickler | Installieren den generierten Skill, arbeiten auf Grundlage ihrer Spezifikationen, melden ein Problem mit einer Spezifikation, wenn sie eines finden, und demonstrieren abgeschlossene Arbeit. |
| Stakeholder | Die Personen, die für das Ergebnis verantwortlich sind. Sie sehen sich die Demonstrationen an und entscheiden, ob die Akzeptanzkriterien erfüllt sind. Sie führen nichts aus. |

Der Agent entwirft, prüft und befüllt. Sie entscheiden über Verantwortliche, Termine, Umfang und Reihenfolge.

**Holen Sie eine technische Leitung hinzu, wenn Sie die Codebasis nicht gut kennen.** Tun Sie das für das Interview und die Prüfung des Plans. Manche Fragen erfordern dieses Wissen: welches Dokument gilt, wenn sich zwei widersprechen, welche Coding-Agents die Entwicklerinnen und Entwickler nutzen und wie Code gebaut, getestet und zusammengeführt wird. Der Agent arbeitet mit Ihren Antworten. Ihr System kennt er nicht.

**Was Sie sagen.** Der normale Einstieg ist gewöhnliche Sprache. Dieselben Tabellen stehen in [der README](documentation.md#was-sie-ihrem-agenten-sagen-und-wann).

Planverantwortliche:

| Was Sie tun möchten | Was Sie sagen |
| --- | --- |
| Einen Plan erstellen | "Set up a project plan from these documents." (Einen Projektplan aus diesen Dokumenten erstellen.) |
| Den freigegebenen Plan veröffentlichen | "Put the plan on GitHub." (Den Plan auf GitHub stellen.) |
| Ein bestehendes Projekt aktualisieren | "This changed: [describe the change or provide revised documents]." (Das hat sich geändert: [Änderung beschreiben oder überarbeitete Dokumente angeben].) |

Entwicklerinnen und Entwickler:

| Was Sie tun möchten | Was Sie sagen |
| --- | --- |
| Ein Arbeitspaket beginnen | "Work on WI-03." (An WI-03 arbeiten.) |
| Ein Problem mit einer Spezifikation melden | "This specification seems wrong because [explanation]." (Diese Spezifikation scheint falsch zu sein, weil [Erklärung].) |

Die Planverantwortlichen nutzen die beiden installierten Skills, die Entwicklerinnen und Entwickler nutzen den Entwickler-Skill, den carrydown generiert, und die Stakeholder prüfen die Ergebnisse der Meilensteine. Wenn Ihr Agent nicht den richtigen Skill aufgreift, nennen Sie ihn:

> "Use carrydown-ground-truth to update this existing project." (carrydown-ground-truth verwenden, um dieses bestehende Projekt zu aktualisieren.)

> **Wichtig: wenn sich das Projekt ändert**
>
> Wenn sich Anforderungen, Architektur oder Unternehmensregeln wesentlich ändern oder eine Entwicklerin oder ein Entwickler ein Problem mit einer Spezifikation findet, sagen Sie:
>
> **"This changed: [describe the change or provide revised documents]."**
>
> Ihr Agent prüft das bestehende Projekt, bewahrt die Korrekturen der Entwicklerinnen und Entwickler und zeigt vorgeschlagene Aktualisierungen zur Freigabe.

Die Schritte stehen unter [wenn sich das Projekt ändert](#wenn-sich-das-projekt-ändert).

## Was der Agent Sie fragt

Das Interview beginnt mit Schritt 0, der Frage, wer Ihre Dokumente sehen darf, und hat danach sechs Schritte. Antworten beginnen mit `carrydown: interview, step N of 6`, wobei anstelle von `N` die Nummer des aktuellen Schritts steht. Die Spalte „Schritt“ nennt diese Nummer für jede Frage. Die Fragen zeigen Ihnen, was Sie bereithalten sollten. Die [hilfreichen Definitionen](setup.md#hilfreiche-begriffe) der Einrichtungsanleitung erklären die Begriffe in je einem Satz, und das [Glossar](#glossar) enthält den Rest.

Für die Schritte 1, 5 und 6 brauchen Sie jemanden, der das System kennt. Wenn Sie das nicht sind, beantworten Sie sie gemeinsam mit einer technischen Leitung.

| Schritt | Der Agent fragt | Sie antworten mit |
| --- | --- | --- |
| 0 | Bevor er etwas aufbereitet oder nach Personen fragt: Darf jede Person, die dieses Repository lesen kann, alle diese Dokumente und Ihre Angaben zur Besetzung sehen? | Ja oder Nein. Bei Nein: welche Dokumente vertraulich sind (standardmäßig alle), wer ihre Weitergabe freigeben darf (GitHub-Logins, standardmäßig Sie) und ob die Rohdaten nach einer Freigabe aufbewahrt werden (standardmäßig ja, im privaten Arbeitsbereich und nie im Repository). |
| 1 | Welche Dokumente muss das Projekt einhalten, und welches gilt, wenn sich zwei widersprechen? | Dateipfade und das vorrangige Dokument |
| 2 | Wer erledigt die Arbeit, welchen Teil des Systems verantwortet jede Person, ab wann und mit welchem Anteil ihrer Zeit? | Namen, je einen Track (einen Arbeitsstrang, den eine Person verantwortet, etwa Backend oder Frontend), Prozentsätze der Zuteilung, Startdaten, freie Tage. Der Agent speichert diese Angaben in einer privaten Datei auf Ihrem Rechner, und der Plan enthält nur IDs und Tracks. |
| 2, optional | Sollen Fähigkeiten oder Arbeitspräferenzen die vorgeschlagenen Zuweisungen beeinflussen? | Optionale Fähigkeiten und bevorzugte Arbeit für einige oder alle Entwicklerinnen und Entwickler. Lassen Sie sie weg, wenn sie unbekannt sind. |
| 3 | Wann muss es ausgeliefert werden, oder wie viele Wochen haben Sie? | Ein Datum, eine Anzahl Wochen oder "derive the date" (das Datum ableiten) |
| 4 | Welches Repository soll die Issues enthalten? | owner/repo |
| 5 | Welche Coding-Agents nutzen die Entwicklerinnen und Entwickler, und was müssen die Stakeholder bei jeder Meilenstein-Demonstration sehen, um sie als erledigt zu werten? | Die Agents und die Worte der Stakeholder, die zu Akzeptanzkriterien werden. Zum Beispiel: „Eine genehmigende Person kann eine eingereichte Abrechnung aus ihrem Posteingang genehmigen.“ |
| 6 | Wie wird der Code hier gebaut, getestet und zusammengeführt? | Die Befehle und die Branch-Regel |

Ihre Quelldateien sind erforderlich. Geben Sie dem Agenten das technische Dokument und den weiteren Kontext dort an, wo Sie sie aufbewahren. Sie müssen sie nicht in das Projekt kopieren, und ein vertrauliches Dokument sollte bleiben, wo es ist. Wenn Sie einen lokalen Ordner möchten, verwenden Sie `docs/source/` und tragen Sie ihn zuerst in `.gitignore` ein.

Der Agent erfasst Word-, Markdown-, Text-, PDF-, Bild- und andere lesbare Dateien und erstellt daraus prüfbare Markdown-Fassungen. Eine Datei, die bereits im Projekt liegt, meldet er, ohne sie als unbedenklich zu bezeichnen. Er benennt unlesbare Dateien und arbeitet mit den übrigen weiter. Er hält nur an, wenn keine der vorgesehenen Quellen verarbeitet werden kann. Bei der Antwort Ja schreibt er die Markdown-Fassungen unter `docs/ground-truth/`. Bei der Antwort Nein schreibt er jede Markdown-Fassung in den privaten Arbeitsbereich, auch die von Dokumenten, die Sie als teilbar bezeichnen. Was jede Antwort in der Praxis bedeutet, lesen Sie unter [wer Ihre Dokumente sehen darf](setup.md#bevor-sie-dokumente-hinzufügen-wer-sie-sehen-darf).

Teamgröße, Zuteilung und Zieltermine dürfen noch offen sein. Wenn Sie ein Team und kein Datum haben, leitet der Agent ein Datum ab. Wenn Sie ein Datum und kein Team haben, schlägt er die benötigte Kapazität vor. Wenn beides unbekannt ist, schlägt er einen Ausgangspunkt vor und bittet Sie, ihn zu bestätigen. Fähigkeiten und Arbeitspräferenzen sind immer optional. Wenn Sie sie angeben, schlägt der Agent die beste Zuordnung vor und erklärt sie. Fehlen sie oder sind sie unklar, verwendet der Agent das Standardverfahren für Zuweisungen und arbeitet weiter.

Erforderliche Fähigkeiten, feste Besetzungsentscheidungen, Verfügbarkeit, Abhängigkeiten und Lieferbedingungen haben Vorrang vor Präferenzen. Der Agent hält für jede vorgeschlagene Zuordnung seine Begründung und die Abwägungen fest, und Sie geben die Zuweisungen frei. Das Standardverfahren weist nach Tracks, Kapazität, Abhängigkeiten und möglichst wenigen Kontextwechseln zu. Das Prüfskript meldet angegebene Besetzungsinformationen, bewertet oder verwirft eine Zuordnung aber nicht.

Die Zuteilung ist der Anteil der Arbeitszeit einer Person, der für diesen Plan verfügbar ist. Der Agent geht von 100 Prozent aus und bittet Sie um Bestätigung. Für jemanden, der an drei von fünf Tagen verfügbar ist, sagen Sie 60 Prozent. Nennen Sie Startdaten, freie Tage, Pausen, Arbeit, die außerhalb des Teams verantwortet wird, und ein bereits vorhandenes übergeordnetes Epic. Ein Epic ist das übergeordnete GitHub-Issue für den gesamten Plan.

Arbeit, die außerhalb des Teams verantwortet wird, etwa ein Pilotteam, eine Genehmigung oder ein Review, wird zu einem [externen Element](#glossar). Der Plan terminiert es nicht, daher ist es kein Issue im Plan. Elemente, die darauf warten, tragen den Hinweis "external input" (externer Beitrag).

Namen und persönliche Angaben bleiben bei beiden Antworten privat. Der Agent schreibt sie in `people.yaml` in Ihrem privaten Arbeitsbereich, mit denselben IDs wie der Plan, und zeigt Ihnen den Pfad. Die Auslastungstabelle, die Termine und die Namensprüfungen laufen auf Ihrem Rechner, wo diese Datei liegt. In einem sauberen Klon, etwa bei den Prüfungen, die bei jedem Pull Request laufen, melden diese Prüfungen `people overlay not loaded: capacity, dates and names not checked` und werden übersprungen. Das ist zu erwarten.

Namen bleiben aus `plan.yaml` und den Spezifikationen heraus, weil Personen wechseln und Namen persönlich sind. Der Plan enthält IDs und Tracks. Das Prüfskript führt die private Datei ein, wenn Sie es ausführen, sodass die Spezifikationsdateien gültig bleiben, wenn jemand anderes einspringt. Die Verantwortlichen stehen in den GitHub-Issues, und Sie entscheiden, ob Logins veröffentlicht werden.

Bestätigen Sie die Engineering-Befehle und Branch-Regeln mit dem Entwicklungsteam oder markieren Sie sie mit "decide later" (später entscheiden). Der Agent fasst Ihre Antworten zusammen, bevor er den Plan schreibt. Prüfen und korrigieren Sie die Zusammenfassung, bevor Sie sie freigeben.

Wenn Ihr Dokument keine nummerierten Abschnitte hat, bitten Sie den Agenten, eine Nummerierung im Quelldokument vorzuschlagen. Prüfen Sie diese Änderungen, bevor er das Dokument für die Planung aufbereitet.

Bei der Veröffentlichung stellt der zweite Skill einmalig eine weitere Frage: Wer erhält die Klärungsanfrage einer Entwicklerin oder eines Entwicklers? Die Antwort ist entweder eine Erwähnung einer benannten Person am Arbeitspaket oder ein bestehendes Issue, das Sie oder jemand aus Ihrem Team bereits für diesen Zweck verantwortet. Geben Sie einen GitHub-Login oder eine Issue-Nummer an. Der Agent verwendet, was das Projekt bereits festhält, errät keinen Empfänger aus einem Organisationsnamen und bittet um Ihre Freigabe, bevor er den Login einer Person veröffentlicht. Ohne Empfänger wird eine Anfrage als nicht gesendet angezeigt, und die Entwicklerin oder der Entwickler übermittelt sie selbst.

Optionale Vorbereitung: Die [ausführliche Checkliste der Eingaben](inputs.md) enthält Beispiele, Standardwerte und ein Formular zum Kopieren. Sie können die Fragen auch beantworten, wenn der Agent sie stellt.

## Den Plan prüfen

Der Agent schreibt die Planseite, eine Seite in Ihrem privaten Arbeitsbereich, die Sie im Browser öffnen, und nennt Ihnen ihren Pfad. Die Seite wird aus dem Plan, den Spezifikationen und dem Prüfskript erzeugt und zeigt daher dieselben Zahlen, die auch die Prüfungen verwenden. Sie hat fünf Teile: den Projektüberblick, Personen und Machbarkeit, die Meilensteine, die Arbeitspakete mit ihren Akzeptanzkriterien und Quellen sowie die Ergebnisse der Prüfung. Bitten Sie im Gespräch um Änderungen, zum Beispiel „Verschieben Sie Meilenstein 2 um eine Woche nach hinten.“ Der Agent bearbeitet die Dateien, führt die Prüfungen aus und aktualisiert die Seite. Geben Sie die Fassung frei, die Sie gelesen haben: Die Seite zeigt, wann sie geschrieben wurde. Mit der Freigabe des Zeitplans geben Sie nicht jede Spezifikation frei, lesen Sie also auch die Arbeitspakete und ihre Quellen. Wenn sich das Projekt später ändert, beginnt die Seite mit dem, was sich geändert hat und was Ihre Entscheidung braucht.

Der Agent entwirft. Sie entscheiden. Er zeigt Ihnen:

- die **Meilensteine**, jeweils mit einem Abschlusskriterium, das Sie bei einer Demonstration prüfen können,
- die **Arbeitseinheiten** (die Zeitblöcke), mit Terminen und Ihren Pausen,
- jedes **Arbeitspaket** mit einer verantwortlichen Person, einem Termin, seinen Abhängigkeiten und einer Größe wie "Small, about 2 days" (die Auslastungstabelle liest die Zahl nach "about"),
- die **Auslastungstabelle**: wie viel Arbeit jede Person in jeder Arbeitseinheit hat, als Prozentsatz der Kapazität, die ihre Zuteilung ergibt, wobei jede Arbeitseinheit über 100 Prozent markiert ist,
- den **kritischen Pfad**, die Kette von Elementen, die das Enddatum bestimmt, und ob er Ihr Ziel erreicht,
- die **Arbeit außerhalb des Plans**, die außerhalb des Teams verantwortet wird und als Lücken in der Nummerierung bleibt,
- die **Begründung**: für jeden Meilenstein, warum er seine Elemente enthält und was die Entwicklerinnen und Entwickler bei seiner Demonstration gemeinsam zeigen, und für jeden Track, warum seine Elemente in dieser Reihenfolge stehen,
- die **Planungsprüfung**, den letzten Block des Prüfberichts, der die Tracks jedes Meilensteins, Elemente ohne Puffer vor ihrem Prüfpunkt, Themenwechsel, die Verantwortlichen auf dem kritischen Pfad und das Auslastungsverhältnis auflistet.

Fragen, die sich lohnen:

- Was passiert, wenn eine der Entwicklerinnen oder einer der Entwickler in Woche drei ausfällt?
- Welches Element kann sich um eine Woche verzögern, ohne das Enddatum zu verschieben? Welches nicht?
- Hat jemand an irgendeinem Tag nichts zu tun oder drei Dinge gleichzeitig fällig?
- Welche Elemente warten auf Arbeit, die außerhalb des Teams verantwortet wird?
- Welcher Meilenstein hat das schwächste Abschlusskriterium?
- Stimmt jede angegebene Begründung mit den Terminen überein? Wählen Sie eine aus und prüfen Sie sie am Zeitplan.

Prüfen Sie nach Änderungen am Zeitplan die aktualisierte Auslastungstabelle und den kritischen Pfad, bevor Sie den Plan freigeben.

## Die Zweitprüfung durch den Agenten

Nachdem der fertige Plan und die Spezifikationen das normale Prüfskript bestanden haben, führt der Agent eine separate, kritische Prüfung durch, die gezielt nach Schwächen sucht. Er kehrt zum Quellmaterial und zu den bestätigten Rahmenbedingungen zurück und hinterfragt Abdeckung, Abhängigkeiten, Personen, Zuteilung, Tracks, Zuordnungen nach angegebenen Fähigkeiten und Präferenzen sowie Zusammensetzung und Zeitpunkt der Meilensteine. Er zieht auch Verbesserungen und ihre Abwägungen in Betracht. Fehlende Fähigkeiten oder Präferenzen sind zulässig und führen zu keinem Befund. Dies ist ein eigener Durchgang, auch wenn kein frischer Agentenkontext verfügbar ist.

Lesen Sie `docs/spec/plan-review.md` oder dieselbe Datei in Ihrem konfigurierten Spezifikationsverzeichnis. Die Abdeckungstabelle zeigt, welche Anforderungen und Prüfbereiche bewertet wurden. Die Befundtabelle nennt Belege, Begründung, Wahrscheinlichkeit, Auswirkung, Sicherheit und eine vorgeschlagene Änderung. Die Entscheidungstabelle hält fest, was Sie annehmen, ablehnen oder zurückstellen und wie angenommene Korrekturen überprüft wurden.

Sie entscheiden über Änderungen an Verantwortlichen, Terminen, Umfang und Reihenfolge. Der Agent setzt die Korrekturen um, die Sie annehmen, aktualisiert betroffene Spezifikationen und Meilensteininhalte, erneuert die generierten Kopfzeilen und führt das Prüfskript und den Zeitplanbericht erneut aus. Prüfen Sie den korrigierten Plan und die verbleibenden Risiken vor der endgültigen Freigabe. Ein fehlerfreies Prüfskript oder eine Prüfung durch den Agenten ohne Befunde garantiert nicht, dass der Plan richtig ist.

Für einen bestehenden lokalen Plan sagen Sie "Review this plan with the second-pass prompt." (Diesen Plan mit dem Prompt für die Zweitprüfung prüfen.) Für einen veröffentlichten Plan sagen Sie "Review and repair the published plan." (Den veröffentlichten Plan prüfen und korrigieren.) Der Weg für veröffentlichte Pläne sichert den alten Plan, prüft die tatsächlichen GitHub-Artefakte und zeigt externe Korrekturen in einer Vorschau, nachdem die lokalen Änderungen angenommen wurden. Er bewahrt Issue-Nummern und menschliche Bearbeitungen. Der Agent hält jede Aktualisierung fest, deren Veröffentlichung noch aussteht.

## Die Spezifikationen prüfen

Prüfen Sie jede generierte Spezifikation vor der Veröffentlichung gemeinsam mit dem Agenten. Prüfen Sie, ob eine Entwicklerin oder ein Entwickler allein anhand der Datei mit der Arbeit beginnen könnte. Beginnen Sie mit "Why this work item exists" und "Acceptance criteria" und gleichen Sie dann die Annahmen mit dem vorhandenen Code ab, auf den sich die Spezifikation stützt. Fordern Sie bei Bedarf Überarbeitungen an. Der Agent bearbeitet die Dateien und führt das Prüfskript erneut aus.

Das Prüfskript vergleicht jede Spezifikation mit dem Plan. Es läuft auf Ihrem Computer, und der Agent kann es in die Continuous Integration (CI, die automatischen Prüfungen bei jedem Pull Request) aufnehmen. In der CI schlägt es deutlich sichtbar fehl: mit einer roten Markierung an jedem Pull Request, der eine Spezifikation in Widerspruch zum Plan bringt. Bitten Sie den Agenten, das Prüfskript für Spezifikationen in die CI aufzunehmen. Der Agent schreibt dann den Prüf-Workflow, eine Pull-Request-Vorlage mit den Zeilen `Work items:` und `Outside the plan:` und die Kopie des Prüfskripts. Die Entwicklerinnen und Entwickler füllen diese beiden Zeilen in jedem Pull Request aus, und der Workflow lässt einen Pull Request fehlschlagen, der kein Arbeitspaket nennt und keinen Grund angibt.

## Freigeben, was die Entwicklerinnen und Entwickler sehen

Eine Freigabe macht aus Ihrem freigegebenen Plan und Ihren Spezifikationen einen exakt festgelegten Inhalt und hält Ihre Entscheidung darüber fest. Vorher gelangt nichts in das Repository oder auf GitHub. Die Freigabe ist das Erste, was der Agent tut, nachdem Sie "Put the plan on GitHub." gesagt haben und das Token eingerichtet ist. **Bei der Antwort Ja beantworten Sie eine zusätzliche Zeile, im selben Prompt wie die GitHub-Frage, die Sie schon immer beantwortet haben.** Sie antworten und geben frei, der Agent führt die Befehle aus. Er bittet Sie nie, eine Request-ID, eine Repository-ID, eine Zielgruppe oder ein Ziel einzutippen. Ausnahmen sind die optionale Eingabeaufforderung für das Token in Ihrem eigenen Terminal sowie ein Commit und Push durch Ihr eigenes Team, wenn Sie das so wählen. Sie entscheiden. Der Agent zeigt die Vorschau, führt die Befehle aus und berichtet, was sie ausgeben.

**Was Sie bei der Antwort Ja sehen.**

1. Sie geben den Plan wie bisher am Ende der Planung frei: „Der Plan und die Spezifikationen sind korrekt.“
2. Nach "Put the plan on GitHub." und dem Token zeigt der Agent eine kurze Vorschau in einfacher Sprache: was geteilt wird, mit wem, wo und was privat bleibt. Danach listet er auf, was sich seit der vorigen Freigabe geändert hat und was noch ungeklärt ist. carrydown prüft maschinell, dass jeder zitierte Abschnitt im freigegebenen Kontext eines Arbeitspakets steht. Ob dieser Kontext für die Arbeit ausreicht, prüfen Sie selbst: Lesen Sie einige davon so, wie es eine Entwicklerin oder ein Entwickler tun würde.
3. Er stellt zwei Zeilen in einem Prompt. „Diese exakten Ausgaben dürfen mit allen geteilt werden, die dieses Repository lesen können“ ist die eine neue Zeile. Ist das Repository öffentlich, steht dort stattdessen „öffentlich veröffentlicht“, weil es alle lesen können. „carrydown darf diese GitHub-Elemente erstellen oder aktualisieren“, mit den Anzahlen, ist die Frage, die Sie schon immer beantwortet haben, bevor etwas auf GitHub geschrieben wurde. Sie umfasst jetzt die Issues und das Board in einer Antwort und nennt das Board, wenn carrydown es erstellen muss. Ein Ja zu einer Zeile ist nie ein Ja zur anderen.
4. Nach Ihrem Ja erstellt der Agent das leere Board, falls es noch nicht existiert, erzeugt den exakten Inhalt, hält Ihre Freigabe fest und schreibt die freigegebenen Dateien, einen kleinen Beleg und den Entwickler-Skill in Ihr Arbeitsverzeichnis. Danach prüft der Agent, ob diese Dateien committet und gepusht sind. Wenn nicht, nennt er die Dateien und den Branch und stellt eine weitere Frage: ob er sie committen und pushen darf. Vor Ihrem Ja tut er nichts. Die Freigabe ist Ihre eigene Bestätigung. Sie ist als nicht authentifiziert gekennzeichnet, und es wird kein geschützter Anspruch dafür erhoben. Hat sich eine Datei geändert, nachdem Sie die Vorschau gesehen haben, wird nichts geschrieben, und der Agent zeigt Ihnen die neue Vorschau.

<details>
<summary>Was der Agent bei der Antwort Ja für Sie ausführt</summary>

Was der Agent ausführt; Sie tippen diese Befehle nicht. Jeder Befehl, der schreibt, ist ein Probelauf (Dry Run), bis `--apply` angegeben wird.

```bash
python3 scripts/release.py release --root .            # the preview and the lines to ask; writes nothing to the project or GitHub
python3 scripts/release.py release --root . --apply    # after your yes: the empty board if needed, then prepare, your approval and the export
```

Der Befehl liest mit dem GitHub-Token die numerische ID des Repositorys, leitet die Zielgruppe aus der Sichtbarkeit des Repositorys ab und sucht das Board anhand des Projekttitels aus dem Plan unter dem Konto, dem es gehört. Der Probelauf legt einen Digest der Vorschau in Ihrem privaten Arbeitsbereich ab, und `--apply` gibt nur Inhalt und einen Geltungsbereich frei, die dazu passen. Die Release-ID benennt den exakten Inhalt. Die Request-ID benennt eine Berechtigungsentscheidung darüber: dieser Inhalt, für diese Zielgruppe, diese Ziele und diese nachgelagerten Verwendungen. Derselbe Inhalt kann mehrere Requests haben, zum Beispiel für eine zweite Zielgruppe, und die Freigabe eines Requests gibt nie einen anderen frei. Findet ein erneuter Versuch denselben Inhalt und Geltungsbereich, verwendet er den gespeicherten Request wieder, und eine früher erteilte Freigabe wird nie in einen neuen Request kopiert.

`export` weigert sich, eine Datei zu überschreiben, die Sie seit der Freigabe bearbeitet haben (`working-copy-differs`). Nach der ersten Freigabe ist `docs/spec/plan.yaml` im Projekt der freigegebene Plan, genau so, wie er freigegeben wurde: Er führt jede Quelle mit ID, Name und Version auf, und ihn lesen ein sauberer Klon und die Prüfungen bei jedem Pull Request. Ihr Arbeitsplan, mit seinen Kommentaren und Quellpfaden, wandert nach `drafts/plan.yaml` in Ihrem privaten Arbeitsbereich, und der Agent bearbeitet ab dann diese Datei. Die Spezifikationen bleiben im Projekt.

</details>

**Was eine Freigabe verhindert.** Zugangsdaten, private Pfade und Besetzungsfelder in einer Ausgabe können nie freigegeben werden. Eine kopierte Passage aus einer vertraulichen Quelle oder eine Formulierung, die Ihre Organisation aufgeführt hat, kann nur mit einer Ausnahme freigegeben werden, die Sie namentlich genehmigen, und sie erscheint in der Vorschau. Die Aufbereitung hält außerdem an bei einer Word-Kennzeichnung, die Ihrer Antwort widerspricht, und bei verborgenem oder nachverfolgtem Text, den Sie nicht aufgelöst haben.

**Wenn sich etwas ändert.** Eine Änderung am Plan, an einer Spezifikation oder an einer Quelle nach der Freigabe erfordert eine neue Vorschau und eine neue Freigabe. Der Agent nennt die betroffenen Arbeitspakete. Eine private Änderung an einer Quelle ist für die Entwicklerinnen und Entwickler erst sichtbar, wenn Sie erneut freigeben. Der neue Request ersetzt den alten, der neue Beleg nennt den, den er ersetzt, und der alte Beleg bleibt als ersetzt erhalten. Bearbeiten Sie nie eine Datei unter `docs/context/` oder `docs/release/` von Hand. Um eine Freigabe zu beenden, bitten Sie den Agenten, sie zurückzuziehen, und nennen Sie einen Grund. Der zurückgezogene Inhalt kann nicht mehr veröffentlicht werden, und sonst ändert sich nichts.

**Was Sie den Entwicklerinnen und Entwicklern sagen.** Sie erfahren von einer Ersetzung oder einem Rückzug erst, wenn dessen Beleg den Standard-Branch erreicht, den sie abrufen, und wer offline arbeitet, erfährt davon erst bei der nächsten Aktualisierung. Eine Entwicklerin oder ein Entwickler kann nach einer erfolgreichen Aktualisierung dieses Klons während der Kulanzfrist im Beleg (standardmäßig 7 Tage) offline arbeiten. Eine Freigabe hat nur dann ein Ablaufdatum, wenn Sie den Agenten bitten, eines festzulegen. Ab diesem Datum kann die Freigabe nicht mehr veröffentlicht werden, und die Prüfung der Entwicklerinnen und Entwickler hält bei ihren Arbeitspaketen an, bis Sie eine neue Freigabe erteilen. Bereits übermittelter Text, in einem Klon, einem Fork oder dem Verlauf eines Agenten, kann nicht zurückgeholt werden. [Die Sicherheitsfragen für Unternehmen](enterprise-security.md) nennen die Grenzen in einfacher Sprache, die Sie mit Ihrem Sicherheitsteam teilen können.

<details>
<summary>Wenn Sie mit Nein geantwortet haben: der private Weg</summary>

Die Freigabe ist keine Antwort im Chat. Nach der Vorschau lädt der Agent den Kandidaten in Ihr privates Staging-Repository hoch, sobald die Prüfungen Ihrer Organisation bestanden sind, und bittet Sie zuerst um die Erlaubnis, auf GitHub zu schreiben. Ein vertrauenswürdiger Workflow im Staging-Repository öffnet einen Pull Request, sodass Sie nicht dessen Autorin oder Autor sind. Sie prüfen seine letzte Revision auf GitHub und genehmigen sie. Fügt danach jemand einen Commit hinzu, verwirft GitHub Ihr Review, und Sie genehmigen die neue Revision. Sie führen mit einem Merge-Commit zusammen. carrydown überprüft Ihr Review über GitHub, bevor es etwas exportiert. Dann erstellt es in einer isolierten Kopie Ihres Repositorys einen neuen Branch, kopiert nur die freigegebenen Dateien und den Beleg, committet in Ihrem Namen und gibt die Befehle für den Push und `gh pr create` aus. Der Agent nennt den Branch und das Ziel und führt die Befehle erst nach Ihrem Ja aus, denn der Push und das Erstellen des Engineering-Pull-Requests sind ein eigener Schreibvorgang. Die Administration Ihrer Organisation richtet das einmal ein. Die Schritte und Befehle stehen unter [den Freigabebefehlen der Planverantwortlichen](organization-setup.md#schritt-7-die-freigabebefehle-der-planverantwortlichen-person).

Auf diesem Weg wird ein vertrauliches Arbeitspaket, das Sie mit einer Zusammenfassung gekennzeichnet haben, überall weggelassen und als externes Element nur mit Ihrer Zusammenfassung angezeigt.

</details>

## GitHub vorbereiten

Sie können lokal entwerfen und prüfen, bevor Sie veröffentlichen. Wenn Berechtigungen Zeit brauchen könnten, beantragen Sie sie schon während der Prüfung. Vor der Veröffentlichung benötigen Sie:

- Ein GitHub-Repository, angegeben als `owner/repository`, und den Branch, der die Planungsdateien enthalten soll.
- Wenn Sie in einem neuen Ordner geplant haben, legen Sie dieses Repository selbst an, fügen Sie es als Remote `origin` des Ordners hinzu, mit ausgechecktem Branch, und stellen Sie sicher, dass Git es von diesem Computer aus erreicht. Der Agent tut nichts davon, hält an, wenn Git das Repository nicht erreicht, und fragt, bevor er committet und pusht, wie unter [Ihren Projektordner öffnen](setup.md#ihren-projektordner-öffnen) beschrieben.
- Ihre Freigabe des Plans. Die Freigabe aus dem vorigen Abschnitt erfolgt, nachdem Sie "Put the plan on GitHub." gesagt haben. Die Veröffentlichung schreibt nur, was diese Freigabe genehmigt hat, und jeder Veröffentlichungsbefehl prüft die Freigabe erneut, bevor er schreibt.
- Die Berechtigung, in diesem Repository Issues zu erstellen und ein Projektboard in dem Konto oder der Organisation anzulegen, dem es gehören soll. Bei der Antwort Ja erstellt die Freigabe das leere Board, falls es noch nicht existiert, Sie legen es also nicht selbst an.
- Die Issue-Nummer des übergeordneten Epics, falls es eines gibt, oder die Freigabe, eines zu erstellen.
- Die GitHub-Benutzernamen der Entwicklerinnen und Entwickler, wenn ihnen die Issues zugewiesen werden sollen. Sie werden in der privaten Personaldatei aufbewahrt. Ob sie veröffentlicht werden, ist eine eigene Entscheidung, die in der Vorschau unter "With whom" erscheint, und ob veröffentlicht wird, wie viel Zeit jeder Person in den Plan fließt, ist eine weitere eigene Entscheidung.
- Ein GitHub-Token, das Sie im nächsten Abschnitt vorbereiten. Wenn Ihre Organisation Single Sign-on (SSO) nutzt, kann eine Autorisierung oder die Zustimmung der Administration nötig sein.

Wenn Sie bereit sind, sagen Sie dem Agenten:

> Put the plan on GitHub.

Der zweite Skill prüft die Dateien und Voraussetzungen, bevor er mit der Veröffentlichung fortfährt.

## Das Token

Verwenden Sie ein persönliches GitHub-Zugriffstoken (Personal Access Token), um das Erstellen von Issues und Projekten zu autorisieren. Öffnen Sie den Link zum Erstellen des Tokens, den der Agent bereitstellt.

| Eigentümer des Boards | Token | Erforderlicher Zugriff |
| --- | --- | --- |
| Organisation | Fine-grained Token, auf das Repository beschränkt | Repository-Berechtigungen **Issues: read and write** und **Metadata: read**; Organisationsberechtigung **Projects: read and write** |
| Ihr Benutzerkonto | Classic Token | Scopes `repo` und `project` |

Das sind GitHub-Berechtigungen. Das Token kann nur im Rahmen des Zugriffs handeln, den Ihr GitHub-Konto bereits hat. Eine Organisation kann für ein Fine-grained Token zusätzlich die Zustimmung der Administration verlangen. GitHub empfiehlt Fine-grained Tokens, wenn sie die Aufgabe unterstützen, aber [Fine-grained Tokens können nicht auf Projekte zugreifen, die einem Benutzerkonto gehören](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#fine-grained-personal-access-tokens-limitations).

1. **Wählen Sie die Art.** Wenn eine Organisation das Board besitzt, erstellen Sie ein Fine-grained Token auf [GitHubs Seite für neue Fine-grained Tokens](https://github.com/settings/personal-access-tokens/new) für das eine Repository, mit Issues read and write, Metadata read und der Organisationsberechtigung Projects read and write. Nur wenn Ihr eigenes Benutzerkonto das Board besitzt, verwenden Sie ein Classic Token von [der vorausgefüllten Seite für Classic Tokens](https://github.com/settings/tokens/new?scopes=repo,project&description=carrydown). Sie setzt die Häkchen bei `repo` und `project` für Sie.
2. **Setzen Sie die Gültigkeit auf 7 Tage.** Klicken Sie auf Generate token. Kopieren Sie das Token. GitHub zeigt es nur einmal an.
3. **Speichern Sie es in einer reinen Textdatei außerhalb Ihres Projekts**, zum Beispiel `Downloads/token.txt`. Wählen Sie in TextEdit vor dem Speichern Format und dann In reinen Text umwandeln.
4. **Nennen Sie dem Agenten den Dateipfad.** Fügen Sie das Token nicht in den Chat ein. Der Agent öffnet die Datei nie. Er führt das Token-Skript mit `--from-file` aus. Das Skript liest die Datei, speichert das Token unter `~/.config/carrydown/github_token`, wo nur Sie es lesen können, und prüft, was das Token darf. Ihre Datei lässt es bestehen.
5. **Lesen Sie die Prüfung.** Der Agent führt die Prüfung aus. Sie zeigt, wem das Token gehört, was es darf und ob das Repository erreichbar ist.
6. **Löschen Sie Ihre Datei.** Sie enthält das Token noch als Klartext.

Wenn der Plan und das Board auf GitHub sind, widerrufen Sie das Token auf [Ihrer GitHub-Seite für Tokens](https://github.com/settings/tokens). Erstellen Sie ein neues, wenn Sie es wieder brauchen.

Anstelle der Schritte 3, 4 und 6 kann Ihnen der Agent einen Befehl geben, den Sie in Ihrem eigenen Terminal ausführen. Fügen Sie das Token an der Eingabeaufforderung ein. Die Zeichen erscheinen beim Tippen nicht. Kehren Sie dann in den Chat zurück und sagen Sie, dass es erledigt ist.

Schlägt die Prüfung fehl, nennt sie die Lösung:

- **Single Sign-on.** Öffnen Sie [Ihre GitHub-Seite für Tokens](https://github.com/settings/tokens), suchen Sie das Token, klicken Sie auf die Schaltfläche "Configure SSO" und dann neben Ihrer Organisation auf "Authorize". Bitten Sie den Agenten anschließend, die Prüfung erneut auszuführen.
- **Fehlende Organisationsberechtigung.** Bitten Sie eine Administratorin oder einen Administrator der Organisation um die Berechtigung, Issues und Projects zu erstellen.

Wenn Sie vermuten, dass das Token offengelegt wurde, widerrufen Sie es auf [Ihrer GitHub-Seite für Tokens](https://github.com/settings/tokens) und erstellen Sie ein neues. [security.md](security.md) enthält die Einzelheiten.

## Der GitHub-Schritt

Was die Veröffentlichung auf GitHub leistet und was nicht, lesen Sie vor diesem Schritt in [den Sicherheitsfragen für Unternehmen](enterprise-security.md). Die Texte der Issues sind für alle sichtbar, die das Repository lesen können, und frühere Offenlegungen lassen sich nicht rückgängig machen.

1. **Genehmigen Sie die Freigabe und bringen Sie dann die Dateien in das Repository.** Der Agent zeigt die Vorschau der Freigabe und stellt die zwei Zeilen, die unter [freigeben, was die Entwicklerinnen und Entwickler sehen](#freigeben-was-die-entwicklerinnen-und-entwickler-sehen) beschrieben sind. Der Export legt die freigegebenen Dateien, den Beleg und den Entwickler-Skill in Ihr Arbeitsverzeichnis, bei der Antwort Nein auf einen neuen Branch. Jedes Issue verlinkt seine Spezifikation auf dem vorgesehenen Branch, daher müssen die Dateien zuerst dort sein. Der Agent prüft das selbst und sagt Ihnen, was er vorgefunden hat. Sind die Dateien nicht committet und gepusht, nennt er sie und den Branch und fragt, ob er sie committen und pushen darf. Das ist eine eigene Frage, getrennt von den zwei Zeilen der Freigabe, und der Agent tut nichts vor Ihrem Ja. Wenn Sie Nein sagen, committen und pushen Sie oder Ihr Entwicklungsteam die Dateien und kehren dann in den Chat zurück.
2. **Prüfen Sie den Probelauf für die Issues.** Ein Probelauf zeigt die Änderungen vorab. Der Agent führt zuerst die Vorabprüfung der Ziele aus, die für jedes Ziel eine Zeile zur Sichtbarkeit ausgibt und ein Ziel ablehnt, das die freigegebene Zielgruppe nicht zulässt. Dann gibt er Anzahlen aus wie "1 Epic, 5 sub-epics, 9 work item issues" und nennt das Repository. Prüfen Sie das Ziel, die Anzahlen und die vorgeschlagenen Inhalte. Bei einer genehmigten Freigabe deckt Ihr Ja zur Zeile über externe Schreibvorgänge diesen Lauf bereits ab; der Agent fragt nur erneut, wenn der Probelauf etwas zeigt, das diese Zeile nicht genannt hat. Bei einem Projekt ohne Freigaberichtlinie sagen Sie, ob es weitergehen soll. Bricht ein Lauf mittendrin ab, setzt ein erneuter Lauf anhand der gespeicherten Liste des bereits Veröffentlichten fort und erstellt nichts doppelt. Hat jemand einen verwalteten Teil eines Issues auf GitHub bearbeitet, hält der Lauf mit `target changed since publication` für Ihre Entscheidung an und überschreibt ihn nie.
3. **Prüfen Sie den Probelauf für das Board.** Prüfen Sie Eigentümer, Name, Felder und Termine. Bei einer genehmigten Freigabe ist er durch dieselbe Zeile über externe Schreibvorgänge abgedeckt. Bei einem Projekt ohne Freigaberichtlinie hat das Board eine eigene Freigabe.
4. **Schließen Sie die Einstellungen des Boards ab.** Nach der Veröffentlichung überprüft der Agent die Ergebnisse und gibt Ihnen den Link zum Board. Er listet Einstellungen auf, die Sie in GitHub wählen müssen, etwa Gruppierung und Sortierung. Folgen Sie dieser Liste, um die Ansicht fertigzustellen.
5. **Prüfen Sie den Entwickler-Skill.** Der Agent generiert ihn aus Ihren Spezifikationen und den freigegebenen Kontexten und bittet Sie, die Projektkonventionen zu prüfen. Er ist Teil der Freigabe, kam also mit dem Export und war im Commit aus Schritt 1 enthalten. Wenn Sie seine `SKILL.md` oder `README.md` von Hand bearbeiten, behält die nächste Freigabe Ihre Änderungen bei. Der Agent committet und pusht sie nach Ihrem Ja, wie in Schritt 1.

Sie sind bereit zur Übergabe, wenn die Issues auf ihre Spezifikationen verlinken, das Board den Plan zeigt und der generierte Skill auf dem vorgesehenen Branch verfügbar ist. Ist ein Ziel öffentlich, prüfen Sie den Inhalt auf seine Eignung zur Veröffentlichung, bevor Sie den Schreibvorgang freigeben.

**Was Sie sehen, wenn eine Phase abgeschlossen ist.** Nach der Planung sagt der Agent:

> **Your plan is ready for review.**
>
> Review it with your agent. When you approve it, say "Put the plan on GitHub."

(Ihr Plan ist bereit zur Prüfung. Prüfen Sie ihn mit Ihrem Agenten. Wenn Sie ihn freigeben, sagen Sie "Put the plan on GitHub.")

Nach der Veröffentlichung sagt er:

> **Your approved project has been published.**
>
> Engineers can start with "Work on [work item ID]."

(Ihr freigegebenes Projekt wurde veröffentlicht. Die Entwicklerinnen und Entwickler können mit "Work on [work item ID]." beginnen.)

Am Ende beider Phasen zeigt der Agent den Hinweis „Wichtig: wenn sich das Projekt ändert“ vom Anfang dieses Leitfadens, vor den üblichen Anzahlen und Links. Sie können jederzeit "What's next?" (Was kommt als Nächstes?) oder "Is this project up to date?" (Ist dieses Projekt auf dem neuesten Stand?) fragen. Der Agent antwortet anhand des Projektzustands und nennt, was er geprüft hat und was er nicht beobachten konnte.

## Die Arbeit an die Entwicklerinnen und Entwickler übergeben

Der Agent liefert einen vollständigen Installationsbefehl für den generierten Skill Ihres Projekts. Senden Sie diesen Befehl und den Link zum Board an die Entwicklerinnen und Entwickler. Sie benötigen einen Coding-Agenten, der Agent Skills unterstützt, Git und Python 3.9 oder neuer sowie Node.js, wenn sie die Installationszeile verwenden; die README des Skills nennt die Möglichkeiten. Sie installieren den generierten Skill einmal in ihren Coding-Agenten. Jede Person beginnt ein Element, indem sie seine Kennung nennt, zum Beispiel "Work on [work item ID]". Ihr Agent führt zuerst die Prüfung des Skills für den freigegebenen Kontext des Elements aus, liest dann die Spezifikation und diesen Kontext, der den exakten Text jedes vom Element zitierten Quellabschnitts enthält, und wendet die festgehaltenen Entscheidungen an, bevor er den Code plant. Die Quelldokumente öffnet er nicht. Wenn die Eingaben bereit sind, gibt er einen kurzen Block aus, der eine Zeile `baseline:` enthält; sie benennt die genehmigte Freigabe und die Spezifikation, von der die Person ausgegangen ist. Haben sich die freigegebenen Eingaben seit der letzten Prüfung der Person geändert, zeigt er außerdem das freigegebene Delta: welche Dateien sich geändert haben und die geänderten Passagen, damit die Person ihren Plan neu bewerten kann. Kann die Prüfung nicht fortfahren, gibt sie eine von sechs einfachen Meldungen aus und hält an: kein freigegebener Kontext für das Element, der freigegebene Kontext ist veraltet, das Element zitiert eine Verpflichtung, die nicht in seinem Kontext steht, das Element hat ein vertrauliches Ziel, das das Projekt nicht veröffentlicht, die Spezifikation passt nicht zu ihrer genehmigten Freigabe, oder die freigegebenen Eingaben stammen aus mehr als einer Freigabe. Die README für die Entwicklerinnen und Entwickler führt sie mit den nötigen Schritten auf. Die Prüfung läuft im eigenen Checkout der Person, sie ist also eine Hilfe und eine Integritätsprüfung, nicht die Kontrolle. Die Kontrollen sind Ihr Freigabeprozess und der unabhängige Prüfer bei Pull Requests.

Die Entwicklerinnen und Entwickler folgen drei Rhythmen:

- **Jedes Arbeitspaket:** einen abschließenden Kommentar posten mit dem, was sie demonstrieren können, den Belegen, Entscheidungen und allem, was ein anderer Track wissen muss.
- **Jeder Prüfpunkt:** sich zur geplanten Integrationsprüfung treffen und die gemeinsame Prüfung ausführen, den Test, der beweist, dass die Tracks zusammenpassen. Das Ergebnis posten.
- **Jeder Meilenstein:** den Stakeholdern die fertige Fähigkeit anhand ihrer schriftlichen Akzeptanzkriterien demonstrieren. Bestanden oder nicht bestanden im Sub-Epic des Meilensteins festhalten.

Die Stakeholder entscheiden, ob das Ergebnis die Kriterien erfüllt. Sie halten den Plan aktuell, während das Team dazulernt.

## Wenn sich das Projekt ändert

Änderungen erreichen ein Projekt aus zwei Richtungen. Eine Quelle ändert sich: eine Anforderung, eine Architekturentscheidung oder eine Unternehmensregel. Oder eine Entwicklerin oder ein Entwickler stellt fest, dass eine Spezifikation falsch, unvollständig, mehrdeutig oder nicht praktikabel ist. Beides kann den Plan, die Spezifikationen, die Akzeptanzkriterien, gemeinsame Verträge, den freigegebenen Kontext, die GitHub-Elemente und bereits gebaute Arbeit betreffen.

Sagen Sie mit Ihren eigenen Worten, was sich geändert hat:

> This changed: [describe the change or provide revised documents].

Öffnen Sie Ihren Agenten im eigenen Ordner des Projekts. Um ein überarbeitetes Dokument zu übergeben, nennen Sie im selben Satz, wo es liegt, zum Beispiel "This changed: the revised architecture document is at ~/Documents/architecture.docx." Bewahren Sie es dort auf, wo Sie Ihre Quellen aufbewahren: Sie müssen es nicht in das Projekt verschieben. Sie können die Änderung auch in Worten beschreiben oder die geänderte Passage einfügen.

Sie müssen weder einen Skill noch ein Skript nennen. Wenn der Agent nicht den Weg für Aktualisierungen einschlägt, nennen Sie den Skill, wie die Tabelle am Anfang dieses Leitfadens zeigt. Der Agent geht vom bestehenden Projekt aus. Er beginnt keinen neuen Plan und überschreibt den freigegebenen Plan nicht, als wäre er Ihr Arbeitsentwurf. Er fragt nur nach, wenn das Projekt oder die Menge der Quellen mehrdeutig ist.

### Was als wesentliche Änderung gilt

Eine Änderung muss bewertet werden, wenn sie einen dieser Punkte verändern könnte:

- Was gebaut wird oder wie Erfolg beurteilt wird.
- Eine gemeinsame Schnittstelle oder eine Annahme zur Integration.
- Eine anwendbare Regel oder eine zulässige Verwendung.
- Die Arbeit einer anderen Entwicklerin oder eines anderen Entwicklers.
- Liefertermine, Personalkapazität, Abhängigkeiten oder Umfang.
- Die Gültigkeit bereits abgeschlossener Arbeit.

Redaktionelle Änderungen können einen leichteren Weg nehmen. Eine kleine Änderung an einer Zahl, einer Ausnahme, einer Bedingung oder einem Verbot kann dennoch weitreichende Folgen haben, daher behandelt der Agent eine geänderte Menge, Ausnahme oder Verneinung als möglicherweise bedeutsam. Der Agent bewertet die Änderung, nicht Sie: Wenn Sie unsicher sind, sagen Sie es trotzdem. Der Agent beobachtet keine Dokumente, die in einem anderen System liegen, sagen Sie ihm also Bescheid, wenn sich eines davon ändert.

Bei jeder Meilensteinprüfung fragen Sie das Team:

> „Haben sich seit der letzten Prüfung Quellentscheidungen, Anforderungen, Rahmenbedingungen oder Erkenntnisse aus der Umsetzung geändert?“

Das ist eine Frage an Menschen. Sie ist keine automatische Freigabe und bedeutet nicht, dass irgendeine Quelle geprüft wurde.

### Die eine Prüfung

Bei einer gewöhnlichen Aktualisierung, mit verfügbarem überarbeitetem Material und ohne ungelösten Konflikt, sagen Sie einen Satz, sehen eine zusammengefasste Prüfung und erteilen eine abschließende Freigabe. Sie tippen keinen Skriptbefehl und haben mit keiner internen Kennung zu tun.

Diese abschließende Freigabe nimmt die Entwürfe an. Sie veröffentlicht nichts. Die Veröffentlichung ist der nächste Satz, "Put the plan on GitHub.", und der Veröffentlichungs-Skill fragt dann nach seinen eigenen Freigaben: was offengelegt werden darf, wem und wo, und ob er auf GitHub schreiben darf. Um freizugeben, sagen Sie es mit Ihren eigenen Worten, zum Beispiel "Approve the update." (Die Aktualisierung freigeben.)

Die Prüfung beginnt mit einer einfachen Zusammenfassung, zum Beispiel: „Zwei Spezifikationen müssen aktualisiert werden. Ein abgeschlossenes Element braucht eine Folgeentscheidung. Eine Korrektur einer Entwicklerin steht im Widerspruch zur überarbeiteten Quelle.“ Danach zeigt sie:

- Die vorgeschlagenen Patches, jeder klein und gezielt, nie eine ganze Spezifikation, die neu geschrieben wurde, weil das Neugenerieren einfacher ist.
- Warum jeder andere Kandidat geprüft und unverändert gelassen wurde.
- Wie eine verträgliche Korrektur einer Entwicklerin oder eines Entwicklers bewahrt wurde und welche Korrekturen im Widerspruch stehen.
- Die Entscheidungen, die Sie brauchen, und was jede Wahl beeinflussen würde.
- Ob die Aktualisierung ändert, was offengelegt würde, wem und wo. Die Freigabe der Offenlegung selbst kommt später, vom Veröffentlichungs-Skill.

Jede Änderung, die der Agent in den Quellen gefunden hat, erhält eine Disposition, ihr festgehaltenes Ergebnis: bestehende Arbeit aktualisieren, Arbeit hinzufügen, abgeschlossene Arbeit bewerten (prüfen, ob fertige Arbeit noch gilt), keine nachgelagerte Auswirkung mit Begründung, zurückstellen mit der akzeptierten Folge, oder ungelöst mit Nennung der fehlenden Entscheidung. „Kein vorgeschlagener Patch“ bedeutet nicht „keine Auswirkung“. Eine entfernte Anforderung löscht kein Issue und schreibt nichts Abgeschlossenes um. Über jede Folgearbeit entscheiden Sie.

Ein Konflikt, eine fehlende Entscheidung oder eine Freigabe, die Ihre Organisation verlangt, kann eine weitere Frage bedeuten. Jede solche Frage nennt die folgenreiche Entscheidung, die sie nötig macht. Unterschiedliche Berechtigungen bleiben getrennt: Die Freigabe einer Aktualisierung der Entwürfe ist keine Erlaubnis, sie offenzulegen oder auf GitHub zu schreiben.

Der Agent liest den kompakten Index aller Arbeitspakete und dann die vollständigen Spezifikationen der Kandidaten. Bevor er bewertet, nennt er Ihnen den Umfang dessen, was er lesen wird, eine Schätzung der Modellnutzung Ihres Agenten. Eine weitreichende Regeländerung kann trotzdem umfangreiches Lesen erfordern. Er sagt, was er geprüft hat und was er nicht beobachten konnte. Wenn er etwas aufführt, das er nicht beobachten konnte, etwa eine Quelle, die anderswo liegt, geben Sie ihm dieses Material oder akzeptieren Sie die Grenze. Er behauptet nicht, jedes betroffene Element gefunden zu haben, und ein unabhängiger Prüfdurchgang sieht sich die ursprünglichen Änderungen, die behauptete fehlende Auswirkung und die vorgeschlagenen Patches erneut an, bevor Sie die Prüfung sehen. Diesen Durchgang führen Sie nicht selbst aus und warten auch nicht gesondert darauf. Was die Änderungen bedeuten, entscheiden Menschen.

Der Agent bewahrt eine private Kopie jeder von Ihnen geprüften Quellversion in Ihrem privaten Arbeitsbereich auf Ihrem Rechner auf, damit er die nächste Änderung damit vergleichen kann. [Die Sicherheitsanleitung](security.md#lokale-quellenhistorie) sagt, was diese Kopie enthält und was das Löschen einer Rohdatei nicht entfernt. Fehlt ein vorheriger vollständiger Quellen-Checkpoint, sagt der Agent, was er nicht vergleichen kann, und bittet Sie, die aktuellen Quellen zu prüfen, um einen neuen festzulegen. In diesem Fall können frühere, nicht zitierte Änderungen nicht automatisch bewertet werden.

### Anfragen von Entwicklerinnen und Entwicklern

Eine Entwicklerin oder ein Entwickler, die oder der ein Problem findet, sagt "This specification seems wrong because [explanation]." (Diese Spezifikation scheint falsch zu sein, weil [Erklärung].) Der generierte Skill entwirft einen `Rule clarification request` mit dem Arbeitspaket, der Stelle in der Spezifikation, dem Problem und den Belegen, der vorgeschlagenen Korrektur oder Frage, der freigegebenen Baseline, von der die Person ausgeht, der Angabe, ob nicht betroffene Arbeit weitergehen kann, und dem, was Sie als Nächstes tun müssen. Er braucht keinen Zugriff auf Ihre vertraulichen Dokumente oder Ihren privaten Arbeitsbereich.

Ein Entwurf im Chat ist keine übermittelte Anfrage. Die Entwicklerin oder der Entwickler entscheidet, ob sie gepostet wird. Der generierte Skill besitzt keine Zugangsdaten zum Posten, daher postet die Person selbst oder ein autorisiertes Werkzeug die Anfrage, und bis dahin trägt sie das Label "not sent".

Ihre Antwort auf die Frage nach dem Empfänger bei der Veröffentlichung entscheidet, wohin Anfragen gehen: eine Erwähnung der Person, die Sie am Arbeitspaket benannt haben, oder ein bestehendes Issue, das Sie für diesen Zweck verantworten. Eine Erwähnung oder eine Zuweisung lenkt Aufmerksamkeit. Sie garantiert weder die Zustellung einer E-Mail noch eine Bestätigung. Zustellung, Ihre Entscheidung und die abgeschlossene Aktualisierung sind drei getrennte Zustände.

Jede Anfrage behält eine Disposition in der Unterhaltung des Issues:

| Disposition | Bedeutung |
| --- | --- |
| `pending` | Gemeldet und noch nicht entschieden. |
| `accepted` | Sie haben zugestimmt. Die Entscheidung und die daraus folgende Aktualisierung sind verlinkt, sobald es sie gibt. |
| `declined` | Sie haben sich dagegen entschieden. Die Begründung bleibt bei der Anfrage. |
| `deferred` | Sie haben entschieden zu warten. Die akzeptierte Folge und die betroffene Arbeit bleiben sichtbar. |

Menschliche Kommentare bleiben, wie sie geschrieben wurden. Nichts schließt eine Anfrage stillschweigend. Wenn Sie die Planung oder eine Aktualisierung fortsetzen, liest der Agent offene Anfragen, sofern Sie Lesezugriffe auf das Projekt autorisiert haben. Kann er sie nicht lesen, sagt er es. Diese Meldung bedeutet, dass der Veröffentlichungs-Skill die Arbeitspakete noch nicht gelesen hat: Sagen Sie "Put the plan on GitHub." oder bitten Sie den Agenten, zuerst die Anfragen der Entwicklerinnen und Entwickler zu lesen. Der Veröffentlichungs-Skill listet die offenen Anfragen auf, je eine Zeile, und hält Ihre Entscheidung im Issue fest, sodass Sie im Chat antworten, zum Beispiel "Accept the request on WI-08." (Die Anfrage zu WI-08 annehmen.), und die Antwort bei der Anfrage aufbewahrt wird. Nur Ihre Entscheidung zählt: Eine Disposition, die von der Person geschrieben wurde, die Sie für Erwähnungen benannt haben, oder von dem Konto, mit dem Sie veröffentlichen, wird festgehalten. Eine Disposition von jemand anderem wird als nicht verifiziert aufgeführt und lässt die Anfrage unverändert.

Die Anfrage einer Entwicklerin oder eines Entwicklers ändert keine übergeordnete Verpflichtung. Eine festgehaltene Umsetzungsnotiz auch nicht. Das tut nur eine freigegebene Aktualisierung. Eine Korrektur an einer Quelle braucht die Entscheidung ihrer Autorin oder ihres Autors, und der Agent sagt nie, Ihr Originaldokument sei korrigiert worden, wenn nur eine Anfrage entworfen wurde. Der Agent entwirft diese Anfrage in der Prüfung, gekennzeichnet mit "Nothing has been sent." (Es wurde nichts gesendet.), und Sie senden sie selbst an die Autorin oder den Autor.

### Die Projektaktualisierung fortsetzen

Wenn eine Aktualisierung abgebrochen ist, sagen Sie:

> Resume the project update.

(Die Projektaktualisierung fortsetzen.) Wenn Sie nicht wissen, ob eine Aktualisierung abgebrochen ist, fragen Sie "What's next?" oder "Is this project up to date?". Der Agent findet den gespeicherten Vorschlag oder die unvollendete Veröffentlichung und setzt beim verifizierten Stand fort. Zuerst sagt er Ihnen, wo die Dinge stehen. Er fragt nur nach, wenn mehr als eine folgenreiche Wahl übrig bleibt. Bevor er etwas schreibt, prüft er die Quellen und Entwürfe erneut, denn eine Eingabe, die sich während der Prüfung geändert hat, braucht eine neue Bewertung. [Einen Plan oder eine Veröffentlichung wiederherstellen](recovery.md#eine-projektaktualisierung-fortsetzen) listet die Zustände auf, in denen eine Aktualisierung anhalten kann.

### Wenn die Aktualisierung abgeschlossen ist

Der Agent meldet jeden Zustand einzeln und sagt nicht „auf dem neuesten Stand“, solange ein erforderlicher Schritt aussteht. Das sind die sechs Zustände mit ihren möglichen Werten. [Einen Plan oder eine Veröffentlichung wiederherstellen](recovery.md#wo-eine-projektaktualisierung-stehen-kann) erklärt, was jeder bedeutet.

- Abgleich der Entwürfe: angenommen oder noch nicht angenommen.
- Freigabe: freigegeben oder noch nicht freigegeben.
- Aktualisierung des Engineering-Repositorys: ausstehend oder verfügbar.
- Aktualisierungen der Issues: ausstehend oder verifiziert.
- Aktualisierungen des Boards: ausstehend oder verifiziert.
- Handlungsbedarf bei den Entwicklerinnen und Entwicklern: erforderlich, mit den Arbeitspaketen, oder keiner. Es handeln die Entwicklerinnen und Entwickler dieser Elemente, nicht Sie.

carrydown benachrichtigt die Entwicklerinnen und Entwickler nicht. Nichts wird an sie gepusht oder gesendet. GitHub kann Personen benachrichtigen, die ein aktualisiertes Issue beobachten, was keine Zustellgarantie ist. Nachdem die Freigabe veröffentlicht ist, zeigt der nächste Lauf der Prüfung für ein Arbeitspaket das freigegebene Delta: welche Dateien und Passagen sich seit der letzten Prüfung geändert haben. Wer nicht pullt oder die Prüfung nicht ausführt, behält das frühere Material, sagen Sie dem Team also Bescheid, wenn der Zeitpunkt wichtig ist.

Wenn ein Arbeitspaket eine freigegebene Aktualisierung hat, sieht eine Entwicklerin oder ein Entwickler einen Hinweis wie: **Action required: WI-03 has an approved update.** Delegated approval behavior and one acceptance criterion changed. Review the update and reassess your implementation plan before continuing. (Handlungsbedarf: Für WI-03 gibt es eine freigegebene Aktualisierung. Das Verhalten delegierter Genehmigungen und ein Akzeptanzkriterium haben sich geändert. Prüfen Sie die Aktualisierung und bewerten Sie Ihren Umsetzungsplan neu, bevor Sie weiterarbeiten.)

Der Agent behauptet nicht, dass jede Entwicklerin und jeder Entwickler die Aktualisierung erhalten oder verstanden hat. Ein Offline-Checkout und eine laufende Unterhaltung können früheres Material behalten. Die Prüfung der Entwicklerinnen und Entwickler vergleicht die Spezifikation, ihren freigegebenen Kontext, die README und die Skill-Dateien mit einem aktiven Beleg und validiert alle Entscheidungsnotizen, die das Projekt zulässt.

Sie nehmen die Aktualisierung zuerst für die Entwürfe an. Der bestehende Veröffentlichungs-Skill übernimmt dann die Freigabe, die Freigabe der Offenlegung, die Schreibberechtigung für GitHub, den exakten Commit und Push, die Aktualisierungen der Issues und des Boards und die anschließenden Prüfungen. Ihre frühere Freigabe gilt nur innerhalb ihres unveränderten Geltungsbereichs. Die vorige Freigabe bleibt aktiv, während Sie prüfen, es sei denn, Sie ziehen sie gesondert zurück.

## Den Plan aktualisieren

Öffnen Sie dasselbe Projekt in Ihrem Coding-Agenten und beschreiben Sie, was sich geändert hat. Prüfen Sie die betroffenen Elemente und Termine, bevor Sie eine weitere Aktualisierung veröffentlichen. Für eine geänderte Quelle oder die Korrektur einer Entwicklerin oder eines Entwicklers verwenden Sie [wenn sich das Projekt ändert](#wenn-sich-das-projekt-ändert). Für eine Änderung an Personen, Terminen oder Abhängigkeiten können Sie diese Prompts verwenden.

### Personen, Termine oder Abhängigkeiten ändern

> Update the plan for these changes. Show me the effects on each person's load, the critical path and the checkpoints. Refresh the specification headers and run the checker. Show me the differences before changing GitHub.

(Den Plan für diese Änderungen aktualisieren. Die Auswirkungen auf die Auslastung jeder Person, den kritischen Pfad und die Prüfpunkte zeigen. Die Kopfzeilen der Spezifikationen erneuern und das Prüfskript ausführen. Die Unterschiede zeigen, bevor GitHub geändert wird.)

Nennen Sie die Namen, die Verfügbarkeit, die Termine oder die Abhängigkeiten, die sich geändert haben. Der Agent aktualisiert Ihren Arbeitsplan für IDs, Tracks und Termine (`docs/spec/plan.yaml` vor der ersten Freigabe, `drafts/plan.yaml` im privaten Arbeitsbereich danach) und die private Personaldatei für die persönlichen Angaben. Er erneuert die betroffenen Kopfzeilen der Spezifikationen und prüft die Dateien. Lesen Sie den überarbeiteten Zeitplan und geben Sie ihn nur frei, wenn er passt. Eine Änderung nach der Freigabe braucht eine neue Freigabe, bevor sie die Entwicklerinnen und Entwickler oder GitHub erreicht.

### Das Quelldokument ändern

> This changed: the source document has a new version at [path]. Render it again, identify the affected specifications and update the plan with me. Run the checker before we publish anything.

(Das hat sich geändert: Das Quelldokument hat eine neue Version unter [Pfad]. Es erneut aufbereiten, die betroffenen Spezifikationen ermitteln und den Plan mit mir aktualisieren. Das Prüfskript ausführen, bevor wir etwas veröffentlichen.)

Bearbeiten Sie das Quelldokument, nicht seine aufbereitete Kopie. Das Prüfskript markiert Zitate von Abschnitten, die es nicht mehr gibt; prüfen Sie die betroffenen Inhalte zusätzlich mit dem Agenten. Eine gültige Abschnittsnummer allein beweist nicht, dass eine Spezifikation noch zum überarbeiteten Dokument passt. carrydown hält die Version jeder Quelle und einen Fingerabdruck ihres Inhalts fest. Nachdem Sie die neue Version aufbereitet haben, nennt die Vorschau des Agenten die Arbeitspakete, deren freigegebener Kontext sich ändern würde, und die alte Freigabe bleibt in Kraft, bis Sie eine neue freigeben. carrydown kann eine Änderung der Berechtigungen eines Dokuments in Ihrem eigenen Dokumentensystem nicht sehen, prüfen Sie das also selbst, wann immer Sie ändern, wer eine Quelle lesen darf.

### Eine Freigabe erneut genehmigen oder zurückziehen

> Show me what changed since the active release, then prepare a new request.

(Zeigen, was sich seit der aktiven Freigabe geändert hat, und dann einen neuen Request vorbereiten.)

Ein neuer Request ersetzt den aktiven in einem einzigen geprüften Schritt. Sie können denselben Inhalt auch erneut freigeben, zum Beispiel für eine andere Zielgruppe. Das erzeugt einen neuen Request und lässt jede frühere Freigabe und ihren Verlauf unverändert. Um eine Freigabe zu beenden, ziehen Sie sie mit einem Begründungscode zurück. Auch der Rückzug ist eine geprüfte Zustandsänderung, und der Export nur des Belegs veröffentlicht ihn, ohne dass dabei Inhalt veröffentlicht werden kann. Siehe [die Freigabebefehle der Planverantwortlichen](organization-setup.md#schritt-7-die-freigabebefehle-der-planverantwortlichen-person).

### Eine freigegebene Aktualisierung veröffentlichen

> Show me a dry run to bring GitHub up to date with this approved plan. Include the existing issue bodies that need updating.

(Einen Probelauf zeigen, der GitHub auf den Stand dieses freigegebenen Plans bringt. Die bestehenden Issue-Texte einbeziehen, die aktualisiert werden müssen.)

Geben Sie die Aktualisierung zuerst frei. Der Agent committet und pusht sie nach Ihrem Ja, wie im GitHub-Schritt. Die Synchronisierungsskripte ordnen bestehende Issues zu, fügen neue Elemente hinzu und lassen bestehende Texte unverändert, sofern keine Aktualisierung angefordert wird. Bitten Sie den Agenten zu zeigen, welche Texte er neu schreiben würde. Geben Sie die Aktualisierungen der Issues und des Boards nach ihren Vorschauen frei. Die gewöhnliche Synchronisierung löscht keine Issues und ändert keine Issue-Titel. Nach einer Zweitprüfung kann der Agent in einem eigenen Korrekturschritt generierte Titel, die Zuweisung an die Planverantwortlichen, Track-Labels und Elternverknüpfungen anhand des gesicherten Plans vor der Korrektur in einer Vorschau zeigen und korrigieren. Von Menschen geänderte Titel und eingestellte Arbeit erfordern Ihre Entscheidung. Lesen Sie das [Verfahren zur Korrektur veröffentlichter Pläne](../../../skills/carrydown-plan-to-github/references/plan-review-repair.md), bevor Sie es anwenden.

Wenn sich Spezifikationen oder Engineering-Konventionen geändert haben, generiert die Freigabe den Entwickler-Skill zusammen mit den anderen freigegebenen Dateien neu, es gibt also keinen eigenen Schritt. Entwicklerinnen und Entwickler, deren installierte Kopie ihrem Checkout nicht folgt, installieren ihn erneut, wie es die README für die Entwicklerinnen und Entwickler beschreibt.

## Wenn etwas schiefgeht

- **Der Agent erkennt eine Phase nicht.** Nennen Sie ihren Skill ausdrücklich: "Use the carrydown-ground-truth skill" für die Planung oder "Use the carrydown-plan-to-github skill" für die Veröffentlichung. Beschreiben Sie dann, was Sie tun möchten.
- **Ein Prüfskript meldet Befunde.** Bitten Sie den Agenten, jeden Befund zu erklären und den Plan oder die Spezifikationen mit Ihnen zu korrigieren. Verlangen Sie vor der Veröffentlichung eine fehlerfreie Prüfung.
- **Ein Freigabebefehl wird abgelehnt.** Die Ablehnung ist ein fester Begründungscode, etwa `not-approved`, `working-copy-differs`, `approval-scope-mismatch`, `withdrawn`, `superseded`, `expired`, `mixed-release` oder `staging-access-not-verified`. Bitten Sie den Agenten zu sagen, was der Code bedeutet und was Sie tun können. Für keinen davon gibt es eine Umgehung. Suchen Sie keine: Bearbeiten Sie keine Datei unter `docs/context/` oder `docs/release/`, generieren Sie keine freigegebenen Dateien neu, um eine Abweichung zu beseitigen, und verlangen Sie nicht, dass eine Freigabe erzwungen wird. Bereiten Sie stattdessen einen neuen Request vor.
- **Ein Veröffentlichungsschritt wird abgelehnt.** Bitten Sie den Agenten, die Prüfung des Tokens oder der Berechtigungen zu erklären. Bestätigen Sie das Repository, den Eigentümer des Boards und eine etwaige Autorisierung für Single Sign-on. Fügen Sie kein Token in den Chat ein.
- **Ein Veröffentlichungslauf bricht mittendrin ab.** Bitten Sie den Agenten zu prüfen, was bereits existiert, und einen weiteren Probelauf zu zeigen. Ein erneuter Lauf ordnet bestehende Issues zu und repariert fehlende Verknüpfungen. Prüfen Sie die Vorschau, bevor Sie sie freigeben.
- **Eine Aktualisierung ist mittendrin abgebrochen.** Sagen Sie "Resume the project update." Ein Fehler ist keine Erlaubnis zum Zurücksetzen, zum Erzwingen einer Freigabe, zu blinden Wiederholungen oder zum Entfernen menschlicher Arbeit. [Einen Plan oder eine Veröffentlichung wiederherstellen](recovery.md#eine-projektaktualisierung-fortsetzen) erklärt jeden Zustand.
- **Sie möchten den Entwurf neu aufbauen.** Bitten Sie den Agenten, die vorgeschlagenen Änderungen zu zeigen und geprüfte Arbeit zu bewahren, bevor er Dateien ersetzt.

Bei Problemen mit der Installation verwenden Sie die [Anleitung zur Fehlerbehebung](troubleshooting.md#installation). Die [Planungsmethode](method.md) und die [Sicherheitsanleitung](security.md) bieten optionalen Hintergrund.

## Glossar

- **Agent Skills.** Ein offenes Format, um Anweisungen für einen Coding-Agenten als Ordner mit einer Datei `SKILL.md` zu bündeln.
- **Freigegebener Kontext (approved context).** Eine Datei pro Arbeitspaket, `docs/context/<id>.md`, mit dem exakten Text der Quellabschnitte, die das Element zitiert. Sie geben ihn für alle frei, die das Repository lesen können.
- **Baseline.** Die genehmigte Freigabe und Spezifikation, von der eine Entwicklerin oder ein Entwickler ausgegangen ist. Die Prüfung der Entwicklerinnen und Entwickler gibt sie aus.
- **Prüfpunkt (checkpoint).** Eine terminierte Integrationsprüfung zwischen den Tracks, aufgeführt unter `checkpoints` in `plan.yaml`. Jeder führt eine gemeinsame Prüfung aus, und jedes Arbeitspaket nennt den Prüfpunkt, bis zu dem es erledigt sein muss.
- **Kritischer Pfad.** Die längste Kette voneinander abhängiger Elemente über die geplanten Termine. Er bestimmt das Enddatum des Plans; der früheste Abschluss allein aus den Größen kann früher liegen.
- **Demonstration.** Ein Termin am Ende einer Arbeitseinheit, bei dem die Entwicklerinnen und Entwickler den Stakeholdern den funktionierenden Meilenstein zeigen, gemessen an vorab festgelegten Kriterien.
- **Disposition.** Das festgehaltene Ergebnis für eine geänderte Quellpassage oder eine Anfrage einer Entwicklerin oder eines Entwicklers, etwa aktualisiert, keine nachgelagerte Auswirkung, zurückgestellt oder ungelöst.
- **Probelauf (Dry Run).** Eine Vorschau dessen, was ein Befehl tun würde. Er schreibt nichts. Der Agent zeigt Ihnen den Probelauf und fragt, bevor der echte Lauf etwas schreibt.
- **Epic.** Ein übergeordnetes GitHub-Issue, das für das gesamte Projekt steht.
- **Abschlusskriterium (exit gate).** Der eine Satz, der zutreffen muss, damit eine Arbeitseinheit als erledigt gilt.
- **Externes Element (external item).** Arbeit außerhalb des Plans, die außerhalb des Teams verantwortet wird, etwa die Gewinnung eines Pilotteams oder das Einholen einer Genehmigung. Es behält eine ID, die als Lücke in der Nummerierung bleibt, und wird unter `external` in `plan.yaml` aufgeführt. Ein Element, das darauf wartet, trägt den Hinweis "external input".
- **Ground Truth.** Das Dokument oder die Dokumente, die das Projekt einhalten muss, etwa ein Architekturdokument, Anforderungen, Regeln und Standards.
- **Iterationsfeld (iteration field).** Ein Feld in GitHub Projects, das Elemente in Zeitblöcke mit Startdaten und Längen gruppiert. Hier heißt es Work unit.
- **Gemeinsame Prüfung (joint check).** Der Test, den ein Prüfpunkt ausführt, in einem Satz im Plan beschrieben: was die Tracks gemeinsam ausführen, um zu beweisen, dass die von ihnen gebauten Teile zusammenpassen, etwa eine Abrechnung, die vom Formular bis in die Datenbank gelangt.
- **Gemeinsame Demonstration (joint demonstration).** Was die Entwicklerinnen und Entwickler, deren Tracks zusammentreffen, am Ende eines Meilensteins gemeinsam zeigen: eine Demonstration der abgeschlossenen Elemente, die als Ganzes funktionieren. Der Plan sagt, was jede Person zeigt.
- **Auslastungstabelle (load table).** Eine Tabelle, wie viel Arbeit jede Person in jeder Arbeitseinheit hat.
- **Planseite (plan page).** Die Prüfseite, die der Agent aus dem Plan, den Spezifikationen und dem Prüfskript in Ihren privaten Arbeitsbereich schreibt. Sie öffnen sie im Browser und bitten im Gespräch um Änderungen. Sie gelangt nie in das Repository.
- **Privater Arbeitsbereich (private workspace).** Ein versionierter Ordner auf Ihrem Rechner, außerhalb des Projekts, auf den nur Sie zugreifen. Er enthält die Personaldatei, vertrauliche Dokumente und ihre Markdown-Fassungen, Entwürfe und jeden Freigabedatensatz. carrydown kopiert ihn nie irgendwohin.
- **Vorschlag (proposal).** Der gespeicherte Vergleich einer Aktualisierung, aufbewahrt in Ihrem privaten Arbeitsbereich, damit eine unterbrochene Aktualisierung fortgesetzt werden kann.
- **Beleg (receipt).** Die kleine öffentliche Datei in `docs/release/`, die eine Freigabe, ihren Zustand und ihr Ablaufdatum nennt.
- **Abgleich (reconciliation).** Der Schritt, in dem Ihr Agent überarbeitete Quellen oder die Korrektur einer Entwicklerin oder eines Entwicklers mit den geprüften Quellen und der aktuellen Arbeit vergleicht, gezielte Korrekturen vorbereitet und Konflikte zu Ihrer Entscheidung vorlegt.
- **Freigabe (release).** Freigegebener Inhalt, benannt durch seine Release-ID, zusammen mit einer Berechtigungsentscheidung, benannt durch ihre Request-ID.
- **Quellen-Checkpoint (source checkpoint).** Eine private Kopie der von Ihnen geprüften Markdown-Fassungen der Quellen, aufbewahrt in Ihrem privaten Arbeitsbereich, mit der die nächste Änderung verglichen wird.
- **Staging-Repository.** Ein privates Repository, in dem ein Freigabekandidat geprüft und freigegeben wird, bevor etwas das Engineering-Repository erreicht. Nur auf dem privaten Weg.
- **Sub-Epic.** Ein Issue für einen Meilenstein, unter dem Epic eingeordnet.
- **Sub-Issue.** Ein Issue, das unter einem anderen Issue eingeordnet ist. Jedes Arbeitspaket ist ein Sub-Issue seines Sub-Epics.
- **Tooling-Repository und Registrierung (tooling repository and enrollment).** Das geschützte Repository der Organisation, das den unabhängigen Prüfer und die Liste der Repositorys enthält, die den privaten Weg nutzen. Nur auf dem privaten Weg.
- **Track.** Ein Arbeitsstrang, den eine Person verantwortet, etwa Backend oder Frontend. Jedes Arbeitspaket gehört zu einem Track.
- **Arbeitseinheit (work unit).** Ein Zeitblock mit eigener Länge und einem Abschlusskriterium. Er ersetzt den Sprint fester Länge.
- **Arbeitsentwürfe (working drafts).** Ihre Kopie des Plans und der Spezifikationen, die eine Aktualisierung ändert. Der freigegebene Plan ist das, was die Entwicklerinnen und Entwickler sehen. Er ändert sich nur mit einer neuen Freigabe.
- **YAML.** Ein reines Textformat für strukturierte Daten. `plan.yaml` enthält den Plan in diesem Format.
