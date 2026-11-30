# Checkliste für die Eingaben

Diese optionale Checkliste hilft Ihnen, sich auf das Planungsinterview vorzubereiten. Der Ground-Truth-Skill fragt Sie im Interview nach diesen Eingaben. Sie können sie vorher vorbereiten oder antworten, wenn er fragt. Verwenden Sie Voreinstellungen oder kennzeichnen Sie offene Details mit "decide later" (später entscheiden).

## Drei Eingaben

0. **Wer die Dokumente sehen darf.** Erforderlich und als Erstes gefragt. Eine Frage: „Dürfen alle, die dieses Repository lesen können, alle diese Dokumente und Ihre Angaben zur Besetzung sehen?“ Siehe [Abschnitt 0](#0-wer-die-dokumente-sehen-darf) unten.
1. **Die Ground Truth.** Erforderlich. Lassen Sie eine oder mehrere Quelldateien dort, wo Sie sie jetzt aufbewahren, und geben Sie dem Agenten ihre Pfade. Sie müssen sie nicht in das Projekt kopieren. Word, Markdown und reiner Text werden direkt aufbereitet. Der Agent kann lesbare PDF-, Bild- und andere Dateien untersuchen und geprüfte Markdown-Fassungen erstellen. Er meldet unlesbare Dateien und arbeitet weiter, wenn mindestens eine vorgesehene Quelle verarbeitet werden kann.
2. **Die Rahmenbedingungen Ihres Projekts.** Optional, in jeder Kombination: die Personen, jeweils mit einem Track, einem prozentualen Anteil, einem Startdatum und freien Tagen, und das Ziel, ein Datum oder eine Anzahl Arbeitswochen, dazu Pausen als Datumsbereiche. Sie können auch Fähigkeiten und Arbeitsvorlieben der Entwicklerinnen und Entwickler angeben. Der Agent stellt eine Frage: „Welche Rahmenbedingungen haben Sie? Die Personen, das Zieldatum oder die Wochen, beides oder vorerst nichts davon.“

Der prozentuale Anteil ist der Teil der Arbeitszeit einer Person, der in diesen Plan fließt. Der Agent nimmt für alle 100 Prozent an und bittet Sie einmal um Bestätigung: „Ich nehme an, dass alle in Vollzeit für diesen Plan eingeplant sind. Stimmt das, oder soll der Anteil bei jemandem niedriger sein?“ Wenn jemand an drei von fünf Tagen am Plan arbeitet, sagen Sie 60.

Die Regel: Geben Sie beides an, passt sich der Plan an beides an. Geben Sie eines an, leitet der Agent das andere daraus ab. Geben Sie keines an, schlägt er eine Voreinstellung vor und fragt nach. Es gibt vier Modi.

- **Einpassen.** Personen und Ziel sind angegeben. Der Plan passt sich an, und die Prüfung meldet Überlastung und verfehlte Ziele.
- **Das Datum ableiten.** Personen sind angegeben, kein Ziel. Das Enddatum des Plans ist das Ende des kritischen Pfads. Es wird in `plan.yaml` als `target: {date: ..., derived: true}` geschrieben.
- **Die Kapazität ableiten.** Ein Ziel ist angegeben, keine Personen. Der Agent schlägt Tracks und eine Personenzahl bei 100 Prozent vor, die das Datum einhält, als `people`-Einträge mit `derived: true` und Platzhalternamen wie "Engineer 1". Ersetzen Sie sie durch echte Personen.
- **Nichts angegeben.** Keine Personen und kein Ziel. Der Agent schlägt ein Standardteam aus zwei Tracks vor, "Engineer 1" und "Engineer 2" mit 100 Prozent, sowie ein abgeleitetes Datum, kennzeichnet beides als abgeleitet und bittet Sie, es zu bestätigen oder echte Rahmenbedingungen anzugeben.

Ein ausgearbeitetes Beispiel für „Das Datum ableiten“, erzeugt durch einen Lauf der Prüfung auf dem Beispiel ohne dessen Ziel, finden Sie in [derive-the-date.md](derive-the-date.md).

Jedes Arbeitspaket bekommt eine Größe, geschrieben als Wort und Anzahl Tage, zum Beispiel "Small, about 2 days" oder "Medium, about 3 days". Der Agent schlägt die Größen vor. Die Prüfung liest für die Auslastungstabelle die Zahl nach "about", behalten Sie diese Form also bei, wenn Sie `plan.yaml` selbst bearbeiten.

In Ihrer Arbeitsfassung von `plan.yaml` erscheinen die Eingaben unter `sources`, in der Reihenfolge ihrer Rangfolge. Jeder Eintrag hält eine ID, einen Anzeigenamen, die Originaldatei, den Pfad der Markdown-Fassung, die Version, den Status, die Grenze der Abdeckung, die Verwendung und die Einstufung (`repo-readers`, `restricted` oder `public`) fest, mit den Prüfsummen des Originals und der Markdown-Fassung. Der freigegebene und committete Plan behält von jeder Quelle nur die ID, den Namen und die Version, sodass ein sauberer Klon weder das Original noch die Markdown-Fassung braucht. `project.ground_truth` ist optional und wird nur für ältere Werkzeuge beibehalten. Arbeitspakete zitieren mit `source_refs` Abschnitte aus einer oder mehreren Quellen. Tracks und spezialisierte Arbeitspakete können `skill_needs` festhalten. Der optionale Block `target` enthält `date` oder `weeks`, neben der Liste `breaks`.

Die Liste `people` in `plan.yaml` enthält für jede Person eine ID und einen Track, sonst nichts. Alles Persönliche kommt in `people.yaml` in Ihrem privaten Arbeitsbereich, mit denselben IDs: der Name, der GitHub-Login, `allocation` (eine ganze Zahl von 1 bis 100, 100 wenn weggelassen), das Startdatum, freie Tage sowie optional `skills`, `preferences` und `assignment_rationale`. Der Agent schreibt diese Datei für Sie.

Fähigkeiten und Vorlieben sind Empfehlungen. Lassen Sie sie weg, wenn sie unbekannt oder unerheblich sind. Der Agent verteilt die Arbeit dann weiter nach den bestehenden Regeln für Tracks, Kapazität, Abhängigkeiten, thematische Kontinuität und weniger Übergaben. Wenn Sie sie angeben, leiten sie eine vorgeschlagene beste Zuordnung. Unklare oder unvollständige Angaben zur Besetzung halten den Plan nie auf und lassen ihn nie scheitern.

Zwei weitere Dinge entstehen im Planungsgespräch, und es lohnt sich, darüber nachzudenken. Themen: die Teile des Systems, die jeder Track berührt, jeweils in wenigen Worten, etwa „Web-Client“ oder „Export-Job“. Jedes Arbeitspaket bekommt eines, damit der Plan eine Person jeweils bei einem Teil halten kann. Begründung: warum jeder Meilenstein seine Arbeitspakete enthält, was die Entwicklerinnen und Entwickler bei der Demonstration gemeinsam zeigen und warum die Arbeitspakete jedes Tracks in ihrer Reihenfolge stehen. Der Agent entwirft das mit Ihnen und schreibt es als `theme`, `rationale`, `joint_demonstration` und `order_rationale` in `plan.yaml`. Die Prüfung lässt einen Plan ohne Begründung scheitern.

Die Abschnitte unten führen diese und die kleineren Eingaben auf, nach denen das Interview ebenfalls fragt.

## 0. Wer die Dokumente sehen darf

| Fragen Sie sich | Beispiel | Voreinstellung |
| --- | --- | --- |
| Dürfen alle, die dieses Repository lesen können, alle diese Dokumente und Ihre Angaben zur Besetzung sehen? | Ja: ein Team, dessen Dokumente für alle mit Zugriff auf das Repository freigegeben sind. Nein: eine Governance-Richtlinie, die nur die Eigentümerin und zwei Prüfende lesen dürfen. | Fragen. Es gibt keine Voreinstellung, und die Antwort wird nie geraten. |
| Wenn Nein: Welche Dokumente sind eingeschränkt? | Die Governance-Richtlinie des Unternehmens. Das Architekturdokument ist teilbar. | Alle. |
| Wenn Nein: Wer darf genehmigen, dass ein Dokument mit den Leserinnen und Lesern des Repositorys geteilt wird? | Zwei GitHub-Logins. | Sie. Sammeln Sie Logins, niemals E-Mail-Adressen. |
| Wenn Nein: Werden die Roheingaben nach einer Freigabe aufbewahrt? | Im privaten Arbeitsbereich aufbewahren. | Im Arbeitsbereich aufbewahrt, niemals im Repository. Wenn Sie Löschen wählen, löscht der Export nach der Freigabe die Dateien im Ordner `sources/` des Arbeitsbereichs und hält fest, was er gelöscht hat. Kopien an anderen Orten bleiben bestehen. |

Die Antwort bestimmt den Weg:

| | Ja | Nein |
| --- | --- | --- |
| Wo entworfen wird | Im Repository, wie bisher. | Im privaten Arbeitsbereich auf Ihrem Rechner. |
| Wo die Dokumente liegen können | Dort, wo Sie sie aufbewahren, oder in einem ignorierten lokalen `docs/source/`. | In Ihrem zugelassenen Dokumentensystem oder im Arbeitsbereich. Niemals in den Projektordner kopiert. |
| Lokale Dateien, die nicht committet werden | `.carrydown/local.yaml` (der Verweis auf Ihren privaten Arbeitsbereich), `.carrydown/cache/` und `people.yaml`, alle von git ignoriert. | Dieselben. |
| Was Sie über die beiden Skills hinaus brauchen | Nichts. | Die Bausteine der Organisation aus der [Einrichtung in der Organisation für privates Entwerfen](organization-setup.md) und ein privates Staging-Repository. |
| Prüfungen vor dem Start | Keine. | Der Agent führt zwei Prüfungen aus, eine offline und eine gegen GitHub, und zeigt Ihnen aus jeder eine kurze Tabelle dessen, was verifiziert, nicht verifizierbar oder fehlend ist. Ein fehlender Eintrag nennt seinen Grundcode. |

Wenn ein Dokument bereits im Projekt liegt, meldet der Agent es und erklärt es nicht für sicher. Der Agent listet erfasste Originale, Markdown-Fassungen und Felder zur Besetzung auf und zeigt, ob sie in der git-Historie stehen. Eine Ignorier-Regel hält neue Dateien aus git heraus und löscht keine Historie. Siehe [die Fragen zur Unternehmenssicherheit](enterprise-security.md).

## 1. Ground-Truth-Dokumente

| Fragen Sie sich | Beispiel | Voreinstellung |
| --- | --- | --- |
| An welche Dateien muss sich das Projekt halten? | Ein Architekturdokument in Word. Anforderungen in Markdown. Governance-Regeln als PDF. Ein Entwicklungsstandard als reiner Text. Ein Diagramm als PNG. | Mindestens eine lesbare Quelle. |
| Welche gilt, wenn zwei sich widersprechen? | Governance, dann Standard, dann Architektur, dann Anforderungen, dann Notizen. | Diese Reihenfolge. |
| Welche Version ist endgültig genug? | Version 0.3, an einem bestimmten Datum geprüft. | Die neueste. |
| Sind die Abschnitte nummeriert? | Überschriften wie 3.2 und 4.1. | Nummerieren Sie sie. Der Agent kann eine Nummerierung vorschlagen. |
| Wurde jede Datei zuverlässig aufbereitet? | Das PDF der Richtlinie wurde aufbereitet. Ein Bild mit niedriger Auflösung ist als unlesbar festgehalten. | Extraktionen prüfen und jede Grenze der Abdeckung festhalten. |

Geben Sie die Pfade der Dateien dort an, wo sie liegen. Kopieren Sie kein vertrauliches Dokument in den Projektordner, und verwenden Sie ein ignoriertes `docs/source/`, wenn Sie eine lokale Kopie möchten. Die direkte Aufbereitung akzeptiert `.docx`, `.md`, `.markdown` und UTF-8-`.txt`. Der vom Agent geprüfte Extraktionsweg deckt lesbare PDF-, Bild- und andere Formate ab. Kennzeichnungen in Kopf- und Fußzeile, verborgener Text und nachverfolgte Änderungen eines Word-Dokuments werden Ihnen gezeigt, bevor etwas in eine Datei aufbereitet wird, die Sie teilen.

## 2. Personen und Tracks

Alles, was Sie hier beantworten, wird in `people.yaml` in Ihrem privaten Arbeitsbereich gespeichert. Der Plan behält nur IDs und Tracks.

| Fragen Sie sich | Beispiel | Voreinstellung |
| --- | --- | --- |
| Wer erledigt die Arbeit? | Zwei Entwicklerinnen oder Entwickler. | Wenn Sie weder ein Team noch ein Ziel angeben, schlägt der Agent zwei Tracks mit 100 Prozent und ein abgeleitetes Datum vor und bittet Sie um Bestätigung. Mit Ziel und ohne Team leitet er die Kapazität ab. |
| Welchen Track verantwortet jede Person? | Workflow und Experience. | Je einen Track. |
| Fähigkeiten, die die Zuordnung beeinflussen sollen? | Python-Dienste, barrierefreie Oberflächen, Datenbankentwurf. | Optional. Ohne Angabe gilt das Standardverfahren für Zuweisungen. |
| Arbeitsvorlieben, die die Zuordnung beeinflussen sollen? | Schnittstellenentwurf, Arbeitsabläufe für Nutzerinnen und Nutzer. | Optional, als weiche Orientierung. |
| Welche Teile des Systems berührt jeder Track? | Web-Client, Benachrichtigungs-Worker, Spesendienst, Export-Job. | Fragen. Sie werden zu den Themen. |
| Prozentualer Anteil? | 100, oder 60 für drei von fünf Tagen. | 100 für alle. Der Agent fragt einmal zur Bestätigung. |
| Startdaten und freie Tage? | Start am 2027-02-01. Frei am 2027-02-22. | Gleiches Startdatum, keine freien Tage. |
| Wer berät und verantwortet keine Arbeitspakete? | Jemand aus der Sicherheit oder die Autorin einer Richtlinie. | Niemand. |
| Ihre GitHub-Logins, falls ihnen etwas zugewiesen werden soll? | Leer lassen für keine. | Leer. |

## 3. Das Ziel und die Pausen

| Fragen Sie sich | Beispiel | Voreinstellung |
| --- | --- | --- |
| Zieldatum oder Anzahl Wochen? (optional) | 2027-04-23 oder 11 Wochen Arbeit. | Fragen. |
| Pausen? | Eine Woche Firmenklausur, als Datumsbereich. | Keine. |
| Längste Arbeitseinheit? | Drei Wochen. | Drei Wochen. |
| Tag und Dauer der Integrationsprüfung? Der Plan legt das Datum jedes Prüfpunkts fest. | Freitags, 30 Minuten. | Freitag, 30 Minuten. |

## 4. Repository und Epic

| Fragen Sie sich | Beispiel | Voreinstellung |
| --- | --- | --- |
| Welches Repository enthält die Issues? | your-org/your-repo | Fragen. |
| Gibt es ein übergeordnetes Epic-Issue? | Issue 262 oder keines. | Keines. Das Skript kann eines anlegen. |
| Welche Labels gibt es? | Alle, die Sie behalten möchten. | Ignorieren. |
| Welcher Branch enthält den Spezifikationsordner? | main | main |

## 5. Eingesetzte Agenten

Welche agentischen Editoren verwenden die Entwicklerinnen und Entwickler? Jeder Editor und jeder Befehlszeilen-Agent, der Agent Skills liest, funktioniert. Die Einrichtungsanleitung enthält die Installationsliste der Agenten. Der Entwickler-Skill wird einmal pro Person und pro Agent installiert.

## 6. Publikum der Demonstration

| Fragen Sie sich | Beispiel | Voreinstellung |
| --- | --- | --- |
| Wer sind die Stakeholder, also die Personen, die für das Ergebnis verantwortlich sind, die Demonstrationen verfolgen und über Bestehen oder Nichtbestehen entscheiden? | Die Produktmanagerin und der Leiter des Betriebs. | Fragen. |
| Wie viel Zeit haben sie? | 45 Minuten. | 45 Minuten. |
| Was müssen sie sehen, um einen Meilenstein für erledigt zu erklären? | „Eine Führungskraft genehmigt eine Abrechnung aus dem Posteingang.“ | Schreiben Sie es in ihren Worten. |
| Wer führt jede Demonstration vor? | Die Entwicklerinnen und Entwickler, deren Tracks im Meilenstein zusammenkommen, gemeinsam. | So. |

## 7. Arbeit außerhalb des Plans

| Fragen Sie sich | Beispiel | Voreinstellung |
| --- | --- | --- |
| Welche Arbeit wird außerhalb des Teams verantwortet und bleibt aus dem Plan heraus? | Pilotteams gewinnen. Genehmigungen. Sicherheitsprüfung. Rechtstexte. | Keine. |
| Welche Entwicklungsarbeitspakete warten darauf? | Das Pilot-Arbeitspaket wartet auf das Pilotteam. | Keine. |

## 8. Engineering-Konventionen

| Fragen Sie sich | Beispiel | Voreinstellung |
| --- | --- | --- |
| Testbefehl? | `npm test` | Fragen. |
| Lint-Befehl? | `npm run lint` | Fragen. |
| Feature-Flag? | `MY_FEATURE_ENABLED`, standardmäßig aus. | Keines. |
| Regeln für Geheimnisse, Logs oder personenbezogene Daten? | Keine Geheimnisse in Logs. | Dieselben. |
| Regel für Größe oder Review von Pull Requests? | Unter 400 geänderten Zeilen. | Keine. |

## Ein Formular zum Kopieren

```text
Can everyone who can read the repository see all the documents and the staffing notes (yes or no):
If no, restricted documents (default all), who may approve sharing (GitHub logins), keep raw inputs:
Ground truth files:
Wins on conflict:
Version:
People (name, track if fixed, percent allocation, start date, days off, GitHub login):
Optional skills and work preferences:
Parts of the system each track touches (themes):
Advisors:
Target date or weeks:
Breaks (date ranges):
Longest work unit:
Repository:
Epic number or none:
Agents in use:
Demonstration audience and length:
Who gives each demonstration:
What they must see:
Work owned outside the team and the items that wait for it:
Test command / lint command / feature flag:
Other rules for the definition of done:
```
