# Die Methode

Ein KI-Agent plant das Projekt um echte Menschen herum, auf Wunsch auch mit ihren Fähigkeiten und Arbeitsvorlieben, und trägt die Architektur dann zu jedem Issue und zum Coding-Agent jeder Entwicklerin und jedes Entwicklers. Zwei Skills installieren Sie, ein Skill wird für Ihr Entwicklungsteam generiert.

Die carrydown-Skills tragen eine vereinbarte Menge von Quellen der Ground Truth (der maßgeblichen Projektdokumente) hinunter in einen kontrollierten Plan. Diese Menge kann technische Dokumente, Anforderungen, Governance-Regeln, Standards und Unternehmenskontext in mehreren Dateiformaten verbinden. Der Plan umfasst eine Spezifikation pro Arbeitspaket, eine Reihe von GitHub-Issues, ein Projektboard und den Entwickler-Skill, auf den jedes Issue verweist. Diese optionale Referenz erklärt die Planungsregeln und warum sie wichtig sind. Die Planverantwortlichen und das Entwicklungsteam treffen die Entscheidungen; die Skills entwerfen und prüfen die Dateien.

**Halten Sie Ihr Team abgestimmt, während sich das Projekt ändert.**

Sagen Sie Ihrem Agenten, was sich geändert hat oder wo eine Spezifikation falsch zu sein scheint. Er ermittelt möglicherweise betroffene Arbeit, bewahrt Korrekturen der Entwicklerinnen und Entwickler und trägt freigegebene Aktualisierungen in die Übergabe an das Entwicklungsteam.

Die Idee ist im Systems Engineering alt und heißt dort Flow-down: Eine Anforderung an der Spitze wird bis zu jedem Teil darunter verfolgt. Die carrydown-Skills wenden dieselbe Idee auf Softwarearbeit mit Coding-Agents an. Vereinbarter Kontext folgt einer nachvollziehbaren Linie durch den Plan, die Spezifikationen, die Issues, das Board und den Agenten.

## Die fünf Schritte

| Schritt | Was geschieht | Wer entscheidet | Was dabei entsteht |
| --- | --- | --- | --- |
| 1. Erzeugen, mit `carrydown-ground-truth` | Der Agent fragt, wer die Dokumente sehen darf. Er befragt die planverantwortliche Person zu Menschen, Zeit und Terminen und hält die persönlichen Angaben in einer privaten Datei. Er entwirft den Plan und eine Spezifikation pro Arbeitspaket. | Die planverantwortliche Person entscheidet, der Agent entwirft | Die Markdown-Fassungen, der Plan mit Auslastungstabelle und kritischem Pfad, der planverantwortlichen Person als Planseite gezeigt, und eine Spezifikation pro Arbeitspaket. |
| 2. Prüfen | Nach den üblichen Prüfungen macht der Agent einen eigenen, kritischen Durchgang über die fertige Menge. Er hält Abdeckung, Belege, Begründung und Risiko fest. Die planverantwortliche Person entscheidet über die Korrekturen, und der Agent setzt angenommene Änderungen um und prüft sie. | Planverantwortliche | Ein Prüfbericht, angenommene Korrekturen und ein Plan, den die planverantwortliche Person freigibt, mit 0 Befunden des Prüfskripts. |
| 3. Freigeben | Der Agent zeigt eine Vorschau mit vier Fragen, stellt den genauen Inhalt zusammen, und die planverantwortliche Person gibt ihn für ein benanntes Publikum frei. Nur die freigegebenen Dateien und ein kleiner Beleg gelangen in das Repository. | Planverantwortliche, bei jeder benannten Freigabe | Ein freigegebener Kontext für jedes Arbeitspaket, ein Beleg und die in das Repository exportierten Dateien. |
| 4. Hinunter zu GitHub tragen, mit `carrydown-plan-to-github` | Nach einem Probelauf (Dry Run) und dem Ja der planverantwortlichen Person erstellt der Agent die Issues und das Board aus der freigegebenen Release. Zuletzt generiert er den Entwickler-Skill. | Planverantwortliche, nach jedem Probelauf | Issues, das Board und der Entwickler-Skill mit der Installationszeile, die Sie jeder Entwicklerin und jedem Entwickler schicken. |
| 5. Ein Arbeitspaket beginnen | Jede Entwicklerin und jeder Entwickler installiert den Entwickler-Skill einmal und nennt die Kennung des Arbeitspakets, zum Beispiel "Work on [work item ID]" (Arbeite an [Kennung des Arbeitspakets]). Der Skill prüft den freigegebenen Kontext des Pakets. Der Agent liest die Spezifikation, den freigegebenen Kontext und die Konventionen und plant dann den Code. | Das Entwicklungsteam zeigt, die Stakeholder entscheiden | Code, abschließende Kommentare mit Belegen, Kommentare zu Prüfpunkten und eine Notiz zur Demonstration an jedem Sub-Epic. |

Planungsentscheidungen bleiben bei der planverantwortlichen Person. Der Agent entwirft, validiert und befüllt. Er entscheidet nicht, wer was wann oder in welcher Reihenfolge erledigt.

Die fünf Schritte sind keine Einbahnstraße. Schritt 1 umfasst auch Änderungen nach der ersten Release, wie der nächste Abschnitt erklärt. Es bleibt bei zwei Skills, die Sie installieren, und einem Skill, der für Ihr Entwicklungsteam generiert wird. Der erste Skill deckt nun die erste Planung und Aktualisierungen ab.

## Wenn sich das Projekt ändert

Projekte ändern sich nach der Planung. Eine Anforderung wird überarbeitet, eine Unternehmensregel ändert sich, oder eine Entwicklerin stellt fest, dass eine Spezifikation nicht zur Implementierung passt. Der Ground-Truth-Skill vergleicht diese Information mit den geprüften Quellen und der aktuellen Arbeit. Er bereitet gezielte Korrekturen vor und zeigt Konflikte der planverantwortlichen Person. Nach der Freigabe trägt der bestehende Veröffentlichungs-Skill die Aktualisierung in die Übergabe an das Entwicklungsteam.

Prüfungen im Repository bewerten das Material, das sie sehen können. Für Quellen, die anderswo liegen, stellen Sie das überarbeitete Material bereit. Eine eingerichtete Integration kann später eine automatische Beobachtung ergänzen. Die Hinweise für Planverantwortliche fordern außerdem zur Prüfung auf, wenn das Team wichtige Entscheidungen trifft.

Die Methode nennt diesen Schritt Abgleich. Er vergleicht drei Fassungen des nachgelagerten Inhalts: den zuvor freigegebenen Inhalt aus der bestehenden Release, den aktuellen Inhalt einschließlich jeder Korrektur aus dem Entwicklungsteam und den vorgeschlagenen Inhalt, der aus der überarbeiteten Quelle oder der angenommenen Klarstellung folgt.

| Situation | Was geschieht |
| --- | --- |
| Der aktuelle Inhalt ist seit der Freigabe unverändert | Der Agent bereitet einen gezielten Patch vor. |
| Die Änderung einer Entwicklerin oder eines Entwicklers und die Quellenänderung passen zusammen | Beide bleiben erhalten, und die Prüfung erklärt das Ergebnis. |
| Sie widersprechen sich | Die planverantwortliche Person sieht den Konflikt und entscheidet. Vorher wird nichts überschrieben. |
| Eine Korrektur aus dem Entwicklungsteam deckt einen Fehler in einer Quelle auf | Der Agent schlägt der verantwortlichen Person der Quelle eine Korrektur vor. carrydown ändert das Originaldokument nicht. |
| Die Historie ist unvollständig | Die Prüfung sagt, was unsicher ist, und bittet um eine Prüfung durch einen Menschen. |

**Jede beobachtete Änderung wird erfasst.** Jede geänderte Passage einer Quelle erhält eine Einordnung: bestehende Arbeit aktualisieren, Arbeit hinzufügen, abgeschlossene Arbeit bewerten, keine nachgelagerte Auswirkung mit Begründung, zurückstellen mit der akzeptierten Folge oder ungeklärt mit Nennung der fehlenden Entscheidung. Eine Passage ohne vorgeschlagenen Patch ist deshalb noch keine Passage ohne Auswirkung. Eine entfernte Anforderung löscht kein Issue und schreibt nicht um, was abgeschlossen wurde. Über jede Folgearbeit entscheidet die planverantwortliche Person.

**Die Auswirkung wird über die Zitate hinaus bewertet.** Eine geänderte Regel kann für ein Paket wichtig sein, das sie nie zitiert hat. Der Agent findet direkte Abnehmer über Zitate und liest dann einen kompakten Index mit einer Zeile pro Arbeitspaket: Umfang, Abnahmekriterien, Quellen, gemeinsame Verträge, Abhängigkeiten und festgehaltene Entscheidungen, jeweils auf eine angegebene Länge gekürzt. Er benennt Kandidaten, liest deren vollständige Spezifikationen und weitet die Suche aus, wenn ein Auszug den Schluss „keine Auswirkung“ nicht trägt. Die Kategorie der Quelle bestimmt die Reihenfolge der Untersuchung, nicht ob ein Paket betrachtet wird. Eine reine Terminabhängigkeit macht ein Paket noch nicht zum Abnehmer einer geänderten Regel. Ein eigener Durchgang prüft dann die ursprünglichen Änderungen gegen die vorgeschlagenen Patches und die behauptete fehlende Auswirkung. Skripte prüfen die Erfassung, und Menschen entscheiden, was eine Änderung bedeutet.

**Entscheidungen aus dem Entwicklungsteam bleiben erhalten.** Wo ein Projekt dem Entwicklungsteam erlaubt, Einträge unter "Decisions recorded" anzufügen, werden diese gegen die freigegebene Spezifikation validiert und fließen in die Prüfung ein. Ein Eintrag allein kann keinen Vertrag und keine Abnahmepflicht ändern. Dafür braucht es die Prüfung durch die planverantwortliche Person und eine veröffentlichte Aktualisierung. Wer ein Problem in einer Spezifikation findet, stellt stattdessen eine Anfrage. Sie erreicht die planverantwortliche Person als Erwähnung oder als zugewiesenes Issue und behält genau eine Einordnung: ausstehend, angenommen, abgelehnt oder zurückgestellt.

**Die Quellenhistorie bleibt privat.** Der Agent vergleicht eine Änderung mit den Quellfassungen, die die planverantwortliche Person zuletzt geprüft hat. Er bewahrt diese Fassungen in der eigenen Git-Historie des privaten Arbeitsbereichs auf, und der Ablauf pusht sie nie und legt sie nie in eine Release. Eine neue Markdown-Fassung einer Quelle macht sie noch nicht zur geprüften. Ist kein früherer vollständiger Checkpoint verfügbar, sagt der Agent, dass der Vergleich unvollständig ist, und bittet die planverantwortliche Person, die aktuellen Quellen zu prüfen.

**Was „auf dem neuesten Stand“ bedeutet.** Es bedeutet, dass für die Quellen, die der Agent sehen konnte, jede Änderung eine festgehaltene Einordnung hat, die planverantwortliche Person die Aktualisierung freigegeben hat und jeder erforderliche Veröffentlichungsschritt überprüft wurde. Es bedeutet nicht, dass der Agent Quellen gesehen hat, die er nicht erhalten hat, dass keine Auswirkung übersehen wurde oder dass jede Entwicklerin und jeder Entwickler die Aktualisierung erhalten oder verstanden hat. Ein Checkout ohne Netzverbindung und eine laufende Coding-Unterhaltung können älteres Material enthalten. Solange ein Veröffentlichungsschritt nicht überprüft ist, meldet der Agent ihn als ausstehend und sagt nicht „auf dem neuesten Stand“.

**Grenzen der Beobachtung.** Die Skripte vergleichen das Material im Repository und im privaten Arbeitsbereich. Sie beobachten kein Dokumentensystem, und eine Änderung daran, wer eine Quelle lesen darf, liegt außerhalb dessen, was sie sehen können. Die planverantwortliche Person stellt das überarbeitete Material bereit, und die Aufforderung zur Meilensteinprüfung fragt, ob sich etwas geändert hat. Prüfungen an den Grenzen von Skript, Arbeitspaket und Pull Request decken die Arbeit ab, die der Agent nicht selbst ausführt. Ein Skill, der einen Agenten anweist, eine Prüfung auszuführen, ist eine Anweisung, bis die Prüfung tatsächlich läuft.

Was die planverantwortliche Person tut, steht im [Leitfaden für Planverantwortliche](plan-owner-guide.md#wenn-sich-das-projekt-ändert). Was mittendrin abbricht und wie es weitergeht, steht unter [Plan oder Veröffentlichung wiederherstellen](recovery.md#eine-projektaktualisierung-fortsetzen).

## Den Plan freigeben

Ein Plan besteht aus Dateien in Git, die viele Menschen lesen können. Was die Hände der planverantwortlichen Person verlässt, ist deshalb ein bewusster Akt. Version 1 regelt das mit vier Gedanken.

**Zuerst eine Frage.** Bevor der Agent ein Dokument aufbereitet oder nach Menschen fragt, fragt er: Dürfen alle, die dieses Repository lesen können, alle diese Dokumente und Ihre Angaben zur Besetzung sehen? Die Antwort wählt gemeinsames Entwerfen im Repository oder privates Entwerfen in einem Arbeitsbereich auf dem Rechner der planverantwortlichen Person. Namen, Fähigkeiten, freie Tage und Zuteilung bleiben bei beiden Antworten privat. Der Plan enthält Kennungen und Tracks, und die Prüfungen, die die persönlichen Angaben brauchen, laufen auf dem Rechner der planverantwortlichen Person.

**Genauer Inhalt, eine Entscheidung.** Eine Release führt jede Datei mit ihrem Digest auf. Der Digest dieser Liste ist die Release-Kennung, und sie benennt Inhalt. Die Freigabe durch die planverantwortliche Person ist eine eigene Anfrage mit eigener Kennung. Sie benennt den Inhalt zusammen mit dem Publikum, den Zielorten, den genauen GitHub-Zielen, dem erlaubten Verwendungszweck des Textes und einem Ablaufdatum. Derselbe Inhalt kann mehrere Anfragen haben, und die Freigabe der einen gibt nie eine andere frei. Weil die Freigabe Bytes benennt, macht ein geändertes Byte, ein geänderter Zielort oder ein geändertes Publikum sie ungültig.

**Eine Vorschau vor jeder Freigabe.** Die planverantwortliche Person sieht, was geteilt wird, mit wem, wo und was privat bleibt, dann, was sich seit der letzten Release geändert hat und was ungeklärt ist. Auf dem privaten Weg ist die Freigabe die Prüfung der letzten Revision eines Pull Requests in einem privaten Staging-Repository durch die planverantwortliche Person. Ein vertrauenswürdiger Workflow öffnet diesen Pull Request, damit die planverantwortliche Person nicht seine Autorin ist. Ein unabhängiger Prüfer im Tooling-Repository der Organisation prüft dieselben Fakten am Pull Request für das Entwicklungsteam noch einmal. Auf dem gemeinsamen Weg ist die Freigabe die eigene Bestätigung der planverantwortlichen Person, festgehalten als nicht authentifiziert.

**Ein geprüfter Lebenszyklus.** Eine Anfrage wird aktiv, wenn ihre Aktivierung freigegeben und gemergt ist. Ein Ersatz löst die alte Anfrage ab und aktiviert die neue in einem einzigen geprüften Schritt, und es ist immer nur eine Anfrage aktiv. Ein Zurückziehen ist ein weiterer geprüfter Schritt. Jeder Schritt wird als Ereignis festgehalten, und die Belege im Repository folgen den Ereignissen. Eine Änderung an einem Plan, einer Spezifikation oder einer Quelle nach der Freigabe startet eine neue Anfrage. Sie bearbeitet nie eine alte. Die Prüfung des Entwicklungsteams sieht einen Ersatz oder ein Zurückziehen erst, wenn der zugehörige Beleg den Branch erreicht, den das Team abruft, und bereits ausgelieferter Text lässt sich nicht zurückholen.

Was die planverantwortliche Person in jedem Moment tut, steht im [Leitfaden für Planverantwortliche](plan-owner-guide.md#freigeben-was-die-entwicklerinnen-und-entwickler-sehen). Was die Kontrollen belegen und was nicht, steht in den [Sicherheitsfragen für Unternehmen](enterprise-security.md).

## Zweitprüfung durch den Agenten

Der Ground-Truth-Skill führt diesen Durchgang aus, nachdem die fertigen Spezifikationen das Prüfskript bestanden haben und bevor die planverantwortliche Person endgültig freigibt. Seine Anweisung liegt in `templates/plan-review-prompt.md`, mit einer Berichtsvorlage daneben. Jeder installierte Skill trägt eigene Kopien. Ausführliche Prüfanweisungen werden erst geladen, wenn diese Phase beginnt.

![Der fertige Plan und die Spezifikationen werden gegen die Ground Truth und die bestätigten Rahmenbedingungen geprüft. Der Agent hinterfragt Umfang, Menschen, Termine, Tracks, Meilensteine, Abhängigkeiten und Übergaben und legt dann Tabellen zu Abdeckung und Befunden vor, ohne den Plan zu ändern. Die planverantwortliche Person nimmt Befunde an, lehnt sie ab oder stellt sie zurück. Der Agent setzt angenommene Korrekturen um, führt die Prüfungen erneut aus und hält das verbleibende Risiko fest.](../../images/second-pass-review.png)

Die Prüfung verwendet die tatsächliche Ground Truth, die bestätigten Rahmenbedingungen und die fertigen Artefakte. Sie prüft die Abdeckung der Anforderungen, Menschen und Zuteilung, die Tracks der Entwicklerinnen und Entwickler, Abhängigkeiten, Meilensteine, Integration, Demonstrationen und Terminrisiko. Sie liest die Arbeit jeder Person Woche für Woche. Die Berechnung des frühesten Endtermins im Prüfskript ordnet die Pakete einer Person nicht nacheinander an, deshalb berücksichtigt der Agent auch konkurrierende Anforderungen innerhalb der verfügbaren Zeit. Unsichere Eingaben und abgeleitete Tagesabfolgen werden als Grenzen festgehalten.

Der Bericht unter `docs/spec/plan-review.md` enthält Tabellen zu Abdeckung, Befunden und Korrekturen. Jeder Befund nennt Belege und erklärt Risiko, Sicherheit der Einschätzung und vorgeschlagene Änderung. Die planverantwortliche Person nimmt ihn an, lehnt ihn ab oder stellt ihn zurück. Der Agent setzt die angenommenen Änderungen zuerst in den maßgeblichen Dateien um, aktualisiert generierte Inhalte und prüft das Ergebnis. Auch ein Bericht ohne Befunde hält fest, was bewertet wurde und was sich nicht überprüfen ließ. Eine Prüfung durch einen Agenten beweist keine Korrektheit.

Für einen veröffentlichten Plan bietet der Veröffentlichungs-Skill dieselbe Prüfung und einen eigenen Korrekturweg an. Er bewahrt Issue-Kennungen und Änderungen von Menschen, zeigt externe Änderungen vorab und überprüft nach der Freigabe die Werte von Issues und Board. Die bestehenden Befehle zum Erstellen, das Planformat und das Beispiel bleiben ohne Prüfbericht gültig. Es gibt keinen neuen installierten Skill und keinen erforderlichen Dienst.

## Vor Schritt 1: eine Ground Truth, die stillhält

Eine Ground Truth ist eine beliebige Mischung aus:

- einem Architekturdokument,
- Anforderungen,
- Notizen aus der Geschäftsanalyse,
- Governance-Regeln des Unternehmens,
- Entwicklungsstandards,
- unternehmensspezifischem Kontext wie Regeln zu Sicherheit, Datenschutz und Barrierefreiheit,
- Diagrammen, Screenshots und anderen visuellen Quellen, deren Bedeutung die Arbeit beeinflusst.

Lassen Sie die Dateien dort, wo Ihre Organisation sie ablegt, und geben Sie dem Agenten ihre Pfade. Fragen Sie, wer sie sehen darf, bevor Sie eine davon in ein Projekt kopieren. Word, Markdown und reiner Text werden direkt aufbereitet. Der Agent kann lesbare PDF-, Bild- und andere Formate in geprüfte Markdown-Fassungen extrahieren. Unlesbare Dateien hält er als Grenzen der Abdeckung fest und arbeitet mit den lesbaren Quellen weiter. Er stoppt nur, wenn sich keine der vorgesehenen Quellen der Ground Truth verarbeiten lässt.

Überprüfen Sie beim Schreiben Aussagen über die bestehende Welt. Lesen Sie den Code. Führen Sie die Testsuite aus. Prüfen Sie den laufenden Dienst. Messen Sie. Was Sie nicht belegen können, kennzeichnen Sie mit „bei der Implementierung überprüfen“, statt es zu behaupten. Führen Sie dann kritische Durchgänge aus: Bitten Sie den Agenten in einem frischen Kontext, zu finden, was fehlt, falsch ist oder sich widerspricht, und arbeiten Sie die Befunde mit einem Changelog-Eintrag ein, bei Architekturentscheidungen zusätzlich mit einem Entscheidungsprotokoll.

Die carrydown-Skills können Ihr Dokument nicht für Sie schreiben. Sie können Ihnen helfen, es zu prüfen: Der Ground-Truth-Skill bringt Interviewfragen und Prüfanweisungen mit.

## Schritt 1 im Detail: der Plan

Arbeitseinheiten sind Zeitfenster unterschiedlicher Länge. Ein schmaler erster Schnitt kann eine Woche dauern, der Kern drei. Dazwischen liegen Pausen. Es gibt kein Sprint-Vokabular, keine Story Points und keine Velocity. Jede Arbeitseinheit hat ein Ausgangskriterium, und jeder Meilenstein hat Abnahmekriterien, die vor Beginn der Arbeit geschrieben werden.

Warum keine Sprints? Gleich lange Zeitfenster zwingen die Arbeit in das Fenster. Arbeitseinheiten haben die Länge, die die Arbeit braucht. Das Prüfskript weist Begriffe wie Sprint, Story Point und Velocity zurück, sofern Sie es nicht anders einstellen.

Pakete sind die kleinsten Teile, die eine Entwicklerin oder ein Entwickler fertigstellen, zeigen und abschließen kann, meist zwei bis fünf Tage. Jedes hat eine verantwortliche Person auf einem Track, einen Fertigstellungstermin, Abhängigkeiten, eine Größe und die Abschnitte der Ground Truth, die es zitiert. Die Auslastungstabelle zeigt Pakete und Tage pro Person und Arbeitseinheit. Der kritische Pfad zeigt die längste Abhängigkeitskette.

Pakete, die von Arbeit außerhalb des Teams abhängen (ein Pilotteam, eine Genehmigung, eine Prüfung), tragen einen Hinweis „external input“ (externe Eingabe). Diese Arbeit ist ein externes Paket: Der Plan terminiert es nicht, und es hinterlässt eine Lücke in der Nummerierung.

## Sorgfalt in der Planung

Eine generierte Aufgabenliste und ein Plan sehen auf einem Board gleich aus. Was sie unterscheidet, ist die Begründung, deshalb schreibt der Plan sie auf. Diese elf Regeln wurden von Hand mit einem echten Team erarbeitet. Der Ground-Truth-Skill entwirft nach ihnen, und die Planungsprüfung des Prüfskripts liest den Plan gegen sie.

1. Ein Meilenstein ist der schmalste vertikale Schnitt, der eine für Nutzerinnen und Nutzer sichtbare Fähigkeit von Anfang bis Ende belegt, benannt nach dem, was jemand danach tun kann. Der erste belegt den ganzen Weg mit dem geringsten Verhalten. Der letzte belegt, dass das Projekt veröffentlicht und betrieben werden kann.
2. Ein Meilenstein enthält Pakete aus jedem Track, den die Fähigkeit berührt, und die Tracks treffen sich vor der Demonstration bei einer benannten gemeinsamen Prüfung. Ein Meilenstein, der in einem Track bleibt, sagt, warum.
3. Das Ausgangskriterium ist ein Satz, den die Stakeholder live prüfen können. Die Entwicklerinnen und Entwickler, deren Tracks sich treffen, geben die Demonstration gemeinsam, und der Plan sagt, was sie gemeinsam zeigen.
4. Innerhalb eines Meilensteins kommt der gemeinsame Vertrag zuerst, damit beide Tracks ohne Warten beginnen können. In der ersten Woche sitzt niemand untätig herum.
5. Die aufeinanderfolgenden Pakete einer Person bleiben in einem Teil des Systems, einem Thema. Zusammengehörige Pakete derselben Person liegen an benachbarten Tagen, um Kontextwechsel zu verringern.
6. Größe in Tagen geteilt durch Zuteilung ergibt Arbeitstage im Kalender: Vier Tage bei 60 Prozent sind fast sieben Arbeitstage. Niemand wird in einer Arbeitseinheit über 100 Prozent der zugeteilten Kapazität verplant, Ziel sind etwa 80, und freie Tage und Pausen sind real.
7. Fähigkeiten und Arbeitsvorlieben sind optionale, beratende Eingaben. Wenn sie vorliegen, schlagen Sie damit die beste Zuordnung vor und halten die Begründung fest. Fehlen sie oder sind sie unklar, gelten die Standardregeln für Tracks, Kapazität, Abhängigkeiten und Kontextwechsel. Weder ihr Fehlen noch eine unvollkommene Zuordnung lässt den Plan scheitern.
8. Puffer liegt vor jedem Prüfpunkt und jeder Demonstration. Ein Paket, das an seinem Prüfpunkttermin fertig wird, hat keinen.
9. Beim kritischen Pfad wird geprüft, wem jedes Paket darauf gehört, denn eine einzige abwesende Person dort würde den Endtermin verschieben. Läuft er über eine einzige Person, sagt der Plan das und bietet eine Alternative an.
10. Arbeit außerhalb des Plans, die außerhalb des Teams verantwortet wird, behält ihre Kennungen als Lücken in der Nummerierung.
11. Der Plan hält seine Begründung dort fest, wo jede und jeder ihr widersprechen kann: für jeden Meilenstein, warum diese Pakete ihn bilden und was die gemeinsame Demonstration belegt, und für jeden Track, warum seine Pakete in dieser Reihenfolge stehen. Die planverantwortliche Person liest den Plan Woche für Woche kritisch, bevor irgendetwas angelegt wird.

In `plan.yaml` steht die Begründung in `rationale`, `joint_demonstration` und, falls nötig, `single_track_reason` an jedem Meilenstein, in `order_rationale` an jedem Track und in `theme` an jedem Paket. Das Gerüstskript kopiert sie in jede `milestone.md` und in den Abschnitt "How this plan was composed" der README der Spezifikationen. Das Prüfskript lässt einen Plan scheitern, dem eine Begründung fehlt, und `check_specs.py --report` endet mit der Planungsprüfung, die die planverantwortliche Person lesen sollte.

## Schritt 1 im Detail: die Spezifikationen

Jede Spezifikation hat dieselben Abschnitte in derselben Reihenfolge: warum es das Paket gibt, Ergebnis, Kontext für den Agenten, Vertrag oder Protokoll, Implementierungsleitfaden, Abnahmekriterien, Nachweis der Fertigstellung, Integrationspunkte, außerhalb des Umfangs, worauf zu achten ist, Referenzen, festgehaltene Entscheidungen. Auszüge aus Verträgen werden wörtlich übernommen. Findet die verfassende Person einen Widerspruch in der Ground Truth, hält die Spezifikation fest, welche Seite gilt, und der Widerspruch kommt auf die Liste für die nächste Version des Dokuments.

Das Prüfskript validiert Kopfzeilen gegen `plan.yaml`, die Reihenfolge der Abschnitte, die Länge, gesperrtes Vokabular, die Kennungen externer Pakete, defekte Links und die zitierten Abschnittsnummern.

## Was die Grenzen setzt

- Beliebig viele Tracks. Jede Entwicklerin und jeder Entwickler ist auf einem Track. Prüfpunkte verbinden sie.
- Meilensteine und Pakete. Das Prüfskript und die Skripte setzen keine Obergrenze für ihre Anzahl. Die Methode wurde an einem Projekt mit fünf Meilensteinen und siebenunddreißig Paketen erprobt. Sub-Epics gruppieren sie. Spezifikationen werden parallel geschrieben, ein Subagent pro Stapel von zwei oder drei Paketen. Ein Subagent ist eine eigene Agent-Sitzung, die ihren Stapel aus derselben Ground Truth und derselben Vorlage schreibt.
- Arbeit außerhalb des Plans. Arbeit, die außerhalb des Teams verantwortet wird, bleibt als Lücken in der Nummerierung und als Hinweise „external input“ außerhalb des Plans.
- Ein Skill in jedem Editor. Dieselben Konventionen und dieselbe Definition von „fertig“ erreichen jede Entwicklerin und jeden Entwickler, in dem Agenten, den sie bereits verwenden.

## Wo es an Grenzen stößt

- Die Ground Truth muss existieren und vertrauenswürdig sein. Ist sie dünn, ist auch der Plan dünn.
- Der erste Tag bedeutet für die planverantwortliche Person viel Prüfarbeit. Der Agent entwirft schnell, und ein Mensch muss lesen, was er entworfen hat.
- Demonstrationen setzen voraus, dass die Stakeholder erscheinen.
- Das Prüfskript braucht Pflege, wenn sich Ihre Konventionen ändern.
- Der Agent entwirft, Menschen entscheiden, und die planverantwortliche Person muss weiter entscheiden.

## Das Ergebnis

Alles lässt sich zurückverfolgen. Jedes Issue nennt die Abschnitte der Ground Truth, aus denen es entstanden ist. Verträge werden zu einem Termin eingefroren. Jede Spezifikation hat einen Abschnitt „außerhalb des Umfangs“, damit die Entwicklerin oder der Entwickler und der Agent wissen, was nicht gebaut wird. Der Plan besteht aus Dateien in Git und lässt sich deshalb neu erzeugen. Das Board wird für Sie aufgebaut. Die Stakeholder können das Board und die Abnahmekriterien lesen und wissen, wo die Dinge stehen.
