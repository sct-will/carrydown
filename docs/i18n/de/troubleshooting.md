# Fehlerbehebung

Diese Seite führt die Probleme auf, denen Sie beim Installieren, Planen, Veröffentlichen und Aktualisieren begegnen können, jeweils mit Ursache und Lösung. Fragen zur Methode beantwortet die [FAQ zur Entwicklung mit weitergetragenem Kontext (carried-context development)](https://carriedcontext.dev/faq/).

## Installation

### Der Installationsbefehl fehlt oder ist blockiert

**`npx: command not found` oder `npx` wird nicht erkannt.** Installieren Sie Node.js gemäß [der Anleitung für Ihr System](setup.md#ihren-computer-vorbereiten), schließen Sie dann Terminal und Agent und öffnen Sie beide wieder. Prüfen Sie:

```bash
node --version
npx --version
```

Beide sollten Versionsnummern ausgeben. Wenn Node.js funktioniert, `npx` aber nicht, reparieren oder installieren Sie Node.js neu, einschließlich seiner Paketwerkzeuge.

**PowerShell meldet, dass `npx.ps1` nicht ausgeführt werden kann, weil Skripte deaktiviert sind.** Verwenden Sie stattdessen diesen Befehl:

```powershell
npx.cmd skills add sct-will/carrydown
```

Für die Prüfung der Installation führen Sie aus:

```powershell
npx.cmd skills list
```

Damit nutzen Sie den Befehlsstarter von Windows, ohne Ihre Ausführungsrichtlinie zu ändern.

**Das Installationsprogramm kann die Skills nicht herunterladen.** Prüfen Sie Ihre Internetverbindung. Fragen Sie auf einem verwalteten Computer Ihr Support-Team, ob Downloads aus der Node-Paket-Registry und von GitHub erlaubt sind. Kopieren Sie die Fehlermeldung, wenn Sie um Hilfe bitten.

### Auf diesem Computer fehlt etwas

carrydown braucht einen Coding-Agenten, Node.js für das Installationsprogramm, Python 3.9 oder neuer für die Skripte und Git. Zum Installieren und Prüfen der Skills verwenden Sie ein Terminal. Nach der Installation arbeiten Sie im Chat Ihres Agents.

Als Erstes prüft jeder Skill, ob Python 3.9 oder neuer vorhanden ist. Fehlt Python, fragt er einmal, ob er es installieren soll, und installiert es nach Ihrem Ja aus der offiziellen Quelle. Node.js und Git installieren Sie weiterhin selbst. Die [Schritte zur Vorbereitung des Computers](setup.md#ihren-computer-vorbereiten) nennen Versionen und Prüfungen. Wenn Sie Python lieber selbst installieren, [folgen Sie den Schritten für Ihr System](setup.md#vor-allem-anderen-python). Die [Installationsanleitung](setup.md#die-beiden-skills-installieren) erklärt, wo Sie die Befehle eingeben und was Sie auswählen. Die [manuelle Installation](install-options.md#manuelle-installation-ohne-nodejs) steht zur Verfügung, wenn Sie Node.js nicht verwenden können.

### Python oder Git fehlt

**Der Agent findet Python nicht.** Unter macOS oder Linux prüfen Sie:

```bash
python3 --version
```

Unter Windows prüfen Sie:

```powershell
python --version
```

Wenn Sie es erst kürzlich installiert haben, schließen Sie den Agenten und öffnen Sie ihn wieder. Wenn die Prüfung weiterhin fehlschlägt, kehren Sie zu [den Vorbereitungsschritten für Ihr System](setup.md#vor-allem-anderen-python) zurück. Sagen Sie dem Agenten, welcher Befehl funktioniert hat, damit er diesen Befehl für die Skripte verwendet.

**`git` wird nicht erkannt oder nicht gefunden.** Folgen Sie [den Schritten zur Git-Installation für Ihr System](setup.md#ihren-computer-vorbereiten) und öffnen Sie dann Terminal und Agent erneut.

**Der Ordner ist kein Git-Repository.** Das ist etwas anderes, als wenn Git fehlt. Bitten Sie den Agenten, Git in Ihrem Projektordner zu initialisieren. Prüfen Sie den Ordner, den er nennt, und genehmigen Sie dann. Sie können einen Plan lokal entwerfen, bevor Sie ein GitHub-Repository verbinden.

### Der Agent sieht die Skills nicht

Prüfen Sie Folgendes der Reihe nach:

1. Öffnen Sie denselben Projektordner, in dem Sie die Skills installiert haben. Eine Projektinstallation ist in diesem Ordner verfügbar.
2. Folgen Sie [Die Installation prüfen](setup.md#die-installation-prüfen) für den gewählten Bereich. Beide Skill-Namen sollten erscheinen. Bei einer manuellen Installation prüfen Sie die kopierten Ordner, die [die manuelle Installation](install-options.md#manuelle-installation-ohne-nodejs) nennt.
3. Beenden Sie die Agent-Sitzung und starten Sie eine neue, oder schließen Sie die Anwendung und öffnen Sie sie wieder. Aktivieren Sie Agent Skills in den Einstellungen, falls der Agent das verlangt.
4. Sagen Sie in seinem Chat:

   > Use the carrydown-ground-truth skill. Set up a project plan from these documents.

   (Auf Deutsch: Verwende den Skill carrydown-ground-truth. Erstelle aus diesen Dokumenten einen Projektplan.)

5. Wenn die Skills weiterhin fehlen, verwenden Sie den vollständigen Befehl für Ihren Agenten aus der [Liste der Agent-Befehle](install-options.md#installationsort-wählen) und wiederholen Sie die Prüfung. Wenn das Installationsprogramm beim Anlegen eines Symlinks einen Berechtigungsfehler meldet, wählen Sie **Copy** oder nutzen Sie den Weg der manuellen Installation.

### Sie brauchen Hilfe von Ihrer Organisation

Wenn Sie keine Software installieren können, senden Sie Ihrem Support-Team diese Anfrage:

> Ich muss die carrydown-Planungsskills in einem lokalen Projektordner ausführen. Bitte helfen Sie mir, einen zugelassenen Coding-Agent mit Datei- und Befehlszugriff einzurichten, dazu Node.js 22.20 oder neuer mit npx, eine aktuelle Python-3-Version und Git. Das Installationsprogramm braucht Zugriff auf die Node-Paket-Registry und auf GitHub. Später, wenn ich den geprüften Plan veröffentliche, brauche ich Berechtigungen für Repository und Projektboard.

### Ein gehosteter Coding-Agent kann die Prüfung des Entwickler-Skills nicht aktualisieren

Gehostete Coding-Agents können die freigegebenen Kontexte aus dem Repository lesen und brauchen daher keinen lokalen Arbeitsbereich. Die Prüfung des Entwickler-Skills aktualisiert sich mit einem `git fetch` des Standard-Branches, und ob eine gehostete Umgebung das erlaubt, hängt vom Anbieter ab. Wenn der Fetch fehlschlägt, wendet die Prüfung die Offline-Kulanzregel an oder hält an.

Die Tests von carrydown laufen nicht in einem gehosteten Agent. Klären Sie das Verhalten beim Fetch also für Ihren.

### Ich möchte carrydown entfernen

Das Installationsprogramm hat die Skill-Ordner in Ihr Projekt gelegt. Führen Sie `npx skills remove` aus oder löschen Sie die Skill-Ordner. Die Dateien unter `docs/` in Ihrem Projekt gehören Ihnen.

## Der Testlauf mit dem Beispiel

[Der Testlauf im Rundgang durch das Beispiel](https://carriedcontext.dev/sample/#run) führt den Entwickler-Skill des öffentlichen Beispiels für WI-03 aus und endet bei einem Plan. Er braucht Git, Python 3.9 oder neuer, einen Coding-Agenten, der Dateien liest und Befehle ausführt, und für die erste Prüfung Netzwerkzugang. Er braucht kein Node.js, kein GitHub-Konto und kein Token.

### Das Klonen schlägt fehl

Führen Sie `git --version` aus. Wenn keine Version ausgegeben wird, folgen Sie [Python oder Git fehlt](#python-oder-git-fehlt). Andernfalls prüfen Sie die Netzwerkverbindung: Der Klon wird von GitHub heruntergeladen, und auf einem verwalteten Computer kann Ihr Support-Team sagen, ob GitHub erreichbar ist. Wenn der Ordner `carrydown-sample` bereits existiert, klonen Sie in einen neuen, leeren Ordner.

### Der Agent findet die Skill-Datei nicht oder folgt ihr nicht

Öffnen Sie im Agent den Ordner `carrydown-sample` selbst als Arbeitsordner, nicht den Ordner darüber. Bitten Sie den Agenten dann, `docs/dev/skills/expense-approvals-dev/SKILL.md` zu lesen und zu befolgen, und sagen Sie den Satz des Testlaufs erneut. Wenn der Agent beginnt, Code zu schreiben, halten Sie ihn an und wiederholen Sie das Ende des Satzes: vor jeder Implementierung anhalten.

### Die Prüfung gibt einen Fehler aus

Der erste Befehl des Skills ist seine Prüfung, `check_context.py WI-03` im Ordner `scripts/` des Skills. Wenn sie besteht, gibt sie `carrydown: approved context for WI-03 is ready` aus. Andernfalls gibt sie eine Meldung aus, die mit `carrydown:` beginnt, eine zweite Zeile mit dem Grund, und endet mit einem dieser Exit-Codes:

- **10, kein freigegebener Kontext.** Der Klon enthält keinen freigegebenen Kontext für diese ID. Prüfen Sie, ob die ID WI-03 lautet, und klonen Sie dann erneut in einen neuen Ordner.
- **11, der freigegebene Kontext ist veraltet.** Eine neuere Freigabe hat ihn ersetzt, er wurde zurückgezogen oder ist abgelaufen, oder die Prüfung konnte den Standard-Branch nicht abrufen und hat keine frühere Aktualisierung, auf die sie sich stützen kann. Beim ersten Lauf liegt das meist am Netzwerk: Prüfen Sie die Verbindung und führen Sie die Prüfung erneut aus.
- **12, eine Verpflichtung steht nicht im freigegebenen Kontext.** Die Spezifikation zitiert einen Abschnitt, den ihr freigegebener Kontext nicht enthält, also wurde eine Datei im Klon geändert. Klonen Sie erneut. Suchen Sie nicht nach dem Quelldokument.
- **13, ein eingeschränktes Ziel.** Das Arbeitspaket ist für ein Ziel gekennzeichnet, an das dieses Projekt nicht veröffentlicht. Das Beispiel hat keines, also klonen Sie erneut, und melden Sie einen Fehler, wenn es bestehen bleibt.
- **14, die Spezifikation passt nicht zu ihrer Freigabe.** Die Spezifikation weicht von ihrem freigegebenen Text ab, oder git kann den freigegebenen Text nicht anzeigen. Machen Sie Ihre Änderungen daran rückgängig, die `git status` auflistet, oder klonen Sie erneut.
- **15, Eingaben aus mehr als einer Freigabe.** Die freigegebenen Dateien im Klon stammen aus verschiedenen Freigaben. Pullen Sie den Standard-Branch oder klonen Sie erneut.

Eine Zeile `warning: freshness not confirmed; within offline grace` bedeutet, dass die Eingaben bestanden haben, GitHub aber nicht erreichbar war. Der Testlauf kann weitergehen. Wenn keine Zeile mit `carrydown:` beginnt, fehlt Python, ist älter als 3.9, oder der Befehl wurde nicht gefunden. Der Hinweis zur Vorabprüfung des Skills, `references/preflight.md` im Skill-Ordner, prüft Python und fragt, bevor er etwas installiert. [Python oder Git fehlt](#python-oder-git-fehlt) enthält die manuellen Prüfungen.

### Den Entwickler-Skill stattdessen installieren

Statt den Agenten zu bitten, die Skill-Datei zu lesen, können Sie den Skill mit dem Installationsprogramm für Skills installieren. Dieser Weg braucht Node.js 22.20 oder neuer, wie [Ihren Computer vorbereiten](setup.md#ihren-computer-vorbereiten) zeigt. Führen Sie im Ordner `carrydown-sample` aus:

```bash
npx skills add https://github.com/sct-will/carrydown-sample/tree/main/docs/dev/skills/expense-approvals-dev --agent <your agent>
```

Ersetzen Sie `<your agent>` durch den Wert Ihres Agents aus der [Liste der Agent-Befehle](install-options.md#installationsort-wählen): das Wort nach `--agent` in seinem Befehl. Starten Sie eine neue Agent-Sitzung im selben Ordner und sagen Sie dann den Satz des Testlaufs.

## Planung

### Mein Agent wählt nicht den richtigen Skill

Nennen Sie den Skill in Ihrem ersten Satz. Das ist ein Ausweichweg, nicht der Hauptsatz:

> "Use carrydown-ground-truth to update this existing project."

(Auf Deutsch: Verwende carrydown-ground-truth, um dieses bestehende Projekt zu aktualisieren.)

Für einen neuen Plan sagen Sie "Use the carrydown-ground-truth skill." Zum Veröffentlichen sagen Sie "Use the carrydown-plan-to-github skill."

### Mein Dokument ist eine Word-Datei ohne Abschnittsnummern

Der Agent kann sie aufbereiten, aber nummerierte Abschnitte machen Zitate leichter wartbar. Bitten Sie den Agenten, im Quelldokument eine Nummerierung vorzuschlagen, und prüfen Sie sie vor der Planung.

### Meine Quelle ist ein PDF, ein Bild oder reiner Text

Word, Markdown und reiner UTF-8-Text werden direkt aufbereitet. Der Agent kann lesbare PDF-, Bild- und andere Dateien untersuchen und eine Markdown-Fassung mit nummerierten Abschnitten und Herkunftsangaben erstellen.

Geben Sie dem Agenten die Dateien dort, wo Sie sie aufbewahren, oder halten Sie eine lokale Kopie in einem ignorierten Ordner `docs/source/`. Prüfen Sie extrahierte Regeln, Tabellen und die Bedeutung von Diagrammen vor der Planung. Wenn eine Datei nicht zuverlässig gelesen werden kann, hält der Agent die Grenze der Abdeckung fest und arbeitet mit den lesbaren Quellen weiter. Er hält nur an, wenn keine der vorgesehenen Ground-Truth-Dateien verarbeitet werden kann.

## Veröffentlichen und Aktualisieren

### Ich weiß nicht, welche Token-Berechtigungen ich anfordern soll

Für die lokale Planung ist kein Token nötig. Um Issues und ein Projektboard zu veröffentlichen, brauchen Sie ein persönliches GitHub-Zugriffstoken (Personal Access Token). Die Berechtigungen hängen davon ab, wem das Board gehört:

| Eigentümer des Boards | Token | Erforderlicher Zugriff |
| --- | --- | --- |
| Organisation | Fine-grained Token, auf das Repository beschränkt | Repository-Berechtigungen **Issues: read and write** und **Metadata: read**; Organisationsberechtigung **Projects: read and write** |
| Ihr Benutzerkonto | Klassisches Token | Scopes `repo` und `project` |

GitHub erlaubt Fine-grained Tokens derzeit keinen Zugriff auf Projekte, die einem Benutzer gehören. Das Token kann Ihnen keinen Zugriff geben, den Ihr GitHub-Konto nicht bereits hat, und eine Organisation kann die Genehmigung durch eine Administratorin oder einen Administrator verlangen. Folgen Sie [der Anleitung zum Token](plan-owner-guide.md#das-token), um es anzulegen, zu prüfen, zu speichern und zu widerrufen, ohne es ins Repository oder in den Chat zu bringen.

### Ich muss sicher sein, dass ein Dokument nie das Projekt-Repository erreicht

Ein Dokument erreicht das Projekt-Repository nur, wenn Sie sagen, dass alle, die das Repository lesen können, es sehen dürfen. Das Projekt enthält die Ergebnisse, die Sie genehmigt haben, niemals ein eingeschränktes Original oder dessen vollständige Markdown-Fassung. Originale im Projekt sind auch dann optional, wenn ein Dokument öffentlich ist, und die Prüfungen bestehen in einem sauberen Klon auch ohne sie.

Antworten Sie auf die erste Frage des Agenten für dieses Dokument mit Nein, und lassen Sie es, wo es ist. Eine Ignorier-Regel hält neue Dateien aus git heraus, löscht aber keine Datei, die ein früherer Commit bereits enthält. Der Inventarbefehl `release.py inventory` listet auf, was ein Altprojekt erfasst und ob es in der Historie steht. carrydown kann die Historie nicht umschreiben. Siehe [wer Ihre Dokumente sehen darf](setup.md#bevor-sie-dokumente-hinzufügen-wer-sie-sehen-darf) und für das Modell den [Sicherheitsleitfaden](security.md).

### Ein freigegebenes Dokument muss zurückgerufen werden

Bereits zugestellter Text, in einem Klon, einem Fork, einem Issue, einer gespeicherten Kopie oder einem Agent-Transkript, lässt sich nicht zurückrufen. Ein sofortiger Widerruf ist bei eingebetteter Zustellung nicht zugesagt.

Bitten Sie den Agenten, die Freigabe zurückzuziehen, und nennen Sie einen Grund, wie [eine Freigabe erneut genehmigen oder zurückziehen](plan-owner-guide.md#eine-freigabe-erneut-genehmigen-oder-zurückziehen) zeigt. Ein Rückzug stoppt weitere Veröffentlichungen und weist die Prüfung des Entwickler-Skills an, bei der nächsten Aktualisierung anzuhalten. Er entfernt nichts.

### Das Board braucht Einstellungen von Hand, und die Roadmap zeigt Pausen

Die Programmierschnittstelle (API) von GitHub kann nicht jede Board-Einstellung setzen. Nachdem er das Board angelegt hat, gibt Ihnen der Agent eine Liste. Sie umfasst Ansichtseinstellungen wie Gruppierung, Sortierung und Roadmap-Daten sowie Workflows. Schließen Sie diese Einstellungen in GitHub als Teil [der Veröffentlichungsschritte](plan-owner-guide.md#der-github-schritt) ab.

Zwischen zwei Iterationen mit einer Lücke in den Daten zeigt GitHub eine Pause. Die Skripte lassen die Lücken aus Ihrer Liste `breaks` frei, die Pausen in der Roadmap sind also zu erwarten.

### Eine festgehaltene Entscheidung einer Entwicklerin oder eines Entwicklers widerspricht einer Quellenänderung

Wenn die Entscheidung und die überarbeitete Quelle zusammenpassen, behält die Aktualisierung beides, und die Prüfung erklärt das Ergebnis. Wenn sie sich widersprechen, zeigt die Prüfung beide Seiten, und die Planverantwortlichen entscheiden. Der Agent überschreibt keine Korrektur einer Entwicklerin oder eines Entwicklers, um eine neu erzeugte Spezifikation einfacher zu machen.

Entscheiden Sie den Konflikt in der Prüfung. Eine festgehaltene Entscheidung ändert eine Verpflichtung nicht von selbst. Eine freigegebene Aktualisierung tut es.

### Eine Aktualisierung wurde mittendrin unterbrochen

Der Agent hat einen Vorschlag gespeichert oder eine Veröffentlichung begonnen, die nicht abgeschlossen wurde. Ein Fehler berechtigt nicht zu einem Zurücksetzen, einer erzwungenen Genehmigung, einem blinden erneuten Versuch oder dem Entfernen menschlicher Arbeit.

Sagen Sie "Resume the project update." (Projektaktualisierung fortsetzen). Der Agent findet den gespeicherten Vorschlag oder die unvollständige Veröffentlichung und setzt beim verifizierten Stand fort. Siehe [eine Projektaktualisierung fortsetzen](recovery.md#eine-projektaktualisierung-fortsetzen).

### Ich bin nicht sicher, ob das Projekt auf dem neuesten Stand ist

„Auf dem neuesten Stand“ bedeutet: Für die Quellen, die der Agent sehen konnte, hat jede Änderung eine festgehaltene Entscheidung, Sie haben die Aktualisierung genehmigt, und jeder erforderliche Veröffentlichungsschritt ist verifiziert. Es bedeutet nicht, dass der Agent Quellen gesehen hat, die ihm nicht gegeben wurden, dass keine Auswirkung übersehen wurde oder dass alle Entwicklerinnen und Entwickler die Aktualisierung erhalten haben.

Fragen Sie den Agenten. Solange ein Veröffentlichungsschritt aussteht, sagt er das.

### Der Plan muss sich ändern, nachdem die Issues existieren

Sie können den Plan ändern, nachdem die Issues existieren. Bestehende Issue-Texte werden nur auf Anforderung aktualisiert, und die Skripte löschen niemals Issues.

Prüfen Sie zuerst die lokalen Änderungen und sehen Sie sich dann die Vorschau der Aktualisierungen für GitHub an. Eine geänderte Quelle oder eine Korrektur aus dem Entwicklungsteam nimmt denselben Weg: Sagen Sie, was sich geändert hat, prüfen Sie die eine vorgeschlagene Aktualisierung und genehmigen Sie sie. Folgen Sie [den Plan aktualisieren](plan-owner-guide.md#den-plan-aktualisieren).

### Ich habe einen Fehler oder ein Sicherheitsproblem gefunden

Ein Fehler wird öffentlich gemeldet. Ein Sicherheitsproblem wird vertraulich gemeldet.

Melden Sie einen Fehler mit [dem Formular für Fehlerberichte](https://github.com/sct-will/carrydown/issues/new?template=bug_report.yml) im carrydown-Repository. Lassen Sie jedes Token, jedes Passwort und jeden privaten Dokumenttext weg.

Melden Sie ein Sicherheitsproblem vertraulich. Eröffnen Sie dafür kein öffentliches Issue. Nutzen Sie die private Meldung von Sicherheitslücken auf GitHub über [das Formular für vertrauliche Meldungen](https://github.com/sct-will/carrydown/security/advisories/new) im carrydown-Repository. Nur der Maintainer kann lesen, was Sie senden. [SECURITY.md](../../../SECURITY.md) erklärt, was in die Meldung gehört und wann Sie mit einer Antwort rechnen können.
