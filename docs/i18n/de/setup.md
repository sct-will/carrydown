# carrydown installieren und den ersten Plan beginnen

## Was Sie bekommen und was Sie brauchen

- **Was Sie bekommen.** Die Planseite in Ihrem Browser, eine Spezifikation pro Arbeitspaket, die GitHub-Issues und das Projektboard sowie den Entwickler-Skill. [Der Rundgang durch das Beispiel](https://carriedcontext.dev/sample/) zeigt jedes davon.
- **Für wen es passt.** Für neue Projekte und für neue Phasen bestehender Codebasen. Ein bereits laufendes Board umzustellen, wird derzeit nicht unterstützt.
- **Was Sie wann brauchen.** Zum Start: einen Coding-Agenten und die Werkzeuge des Installationsprogramms aus [dem kurzen Weg](#der-kurze-weg). Für die lokale Planung brauchen Sie kein GitHub-Token. Zum Veröffentlichen: ein GitHub-Repository, in das Sie schreiben dürfen, die Berechtigung, Issues und Projects anzulegen, und ein Token. Ein Board, das Ihrem Benutzerkonto gehört, braucht ein klassisches Token mit den Scopes `repo` und `project`. Sie speichern das Token in einer reinen Textdatei oder fügen es an einer Eingabeaufforderung in Ihrem eigenen Terminal ein, niemals im Chat, wie [der Abschnitt zum Token](plan-owner-guide.md#das-token) zeigt. Wenn einige Dokumente vertraulich sind, richtet zuerst eine Administratorin oder ein Administrator Ihrer Organisation [den privaten Weg](organization-setup.md) ein.
- **Das erste nützliche Ergebnis.** Nach dem Interview ein Planentwurf, dessen Arbeitspakete ihre Quellabschnitte zitieren und den Sie als Seite in Ihrem Browser prüfen.
- **Was es kostet.** Die Modellnutzung Ihres Coding-Agents. Sie wächst mit Ihren Dokumenten, Arbeitspaketen und Aktualisierungen. Gemessene Zahlen gibt es noch nicht; [die FAQ](https://carriedcontext.dev/faq/#cost) nennt die Einflussgrößen.
- **Wenn Sie mittendrin aufhören.** Öffnen Sie denselben Projektordner in einer neuen Agent-Sitzung und fragen Sie "What's next?" (Wie geht es weiter?). Der Agent sagt Ihnen, wo das Projekt steht. Eine unvollständige Aktualisierung setzen Sie mit "Resume the project update." (Projektaktualisierung fortsetzen) fort, wie [eine Projektaktualisierung fortsetzen](recovery.md#eine-projektaktualisierung-fortsetzen) zeigt.

## Der kurze Weg

1. **Was Sie brauchen.** Einen Coding-Agent, der Agent Skills unterstützt, sowie Node.js 22.20 oder neuer und Git für das einzeilige Installationsprogramm. Wenn Sie beides von Hand prüfen möchten, zeigen die Schritte für [macOS](#macos), [Windows](#windows) und [Linux](#linux) jeweils den Befehl. Wenn Sie Node.js nicht installieren können, nutzen Sie die [manuelle Installation](install-options.md#manuelle-installation-ohne-nodejs). Python müssen Sie nicht vorher installieren: Der Skill prüft Python und Git beim Start und bietet nach Ihrem Ja an, Python zu installieren. Zum Veröffentlichen brauchen Sie ein GitHub-Repository, in das Sie schreiben dürfen, die Berechtigung, Issues und Projects anzulegen, und beim Veröffentlichen ein Token; für die lokale Planung brauchen Sie nichts davon.
2. **Wo Sie das Installationsprogramm eingeben.** In Ihrem Terminal, in Ihrem Projektordner, einmal. [Ihren Projektordner öffnen](#ihren-projektordner-öffnen) zeigt, wie das geht. Wählen Sie beide Skills, Ihren Agenten und den Projektbereich, wie [die beiden Skills installieren](#die-beiden-skills-installieren) zeigt:

   ```bash
   npx skills add sct-will/carrydown
   ```

3. **Woran Sie erkennen, dass es funktioniert hat.** Die Zusammenfassung des Installationsprogramms nennt `carrydown-ground-truth` und `carrydown-plan-to-github`. Starten Sie eine neue Agent-Sitzung im selben Ordner und sagen Sie den Satz aus Schritt 4. Der Agent listet Ihre Dateien auf und fragt dann in einer Antwort, die mit `carrydown: interview, step 0 of 6` beginnt, wer sie sehen darf. Wenn keine Antwort diese Zeile enthält, hat der Agent den Skill nicht geladen: Lesen Sie [Der Agent sieht die Skills nicht](troubleshooting.md#der-agent-sieht-die-skills-nicht).
4. **Was Sie zum Start sagen.** Sagen Sie im Chat des Agenten Folgendes und geben Sie die Pfade Ihrer Dokumente an:

   > Set up a project plan from these documents.

   (Auf Deutsch: Erstelle aus diesen Dokumenten einen Projektplan.)

5. **Was Sie bereithalten sollten.** Die Speicherorte Ihrer Dokumente und die Antworten aus [Was der Agent Sie fragt](plan-owner-guide.md#was-der-agent-sie-fragt). Wenn einige Dokumente vertraulich sind, lesen Sie [wer Ihre Dokumente sehen darf](#bevor-sie-dokumente-hinzufügen-wer-sie-sehen-darf), bevor Sie etwas in ein Projekt kopieren.

## Hilfreiche Begriffe

- **Agent Skill.** Ein Ordner mit Anweisungen, den Ihr Coding-Agent lädt, um eine bestimmte Art von Arbeit zu erledigen. carrydown installiert zwei.
- **Node.js und npx.** Node.js ist ein kostenloses Programm, das JavaScript auf Ihrem Computer ausführt, und `npx` ist der mitgelieferte Befehl, der das Installationsprogramm für die Skills herunterlädt und ausführt.
- **Ground Truth.** Die Dokumente, an die sich das Projekt halten muss, etwa Architektur, Anforderungen und Unternehmensregeln.
- **Track.** Ein Arbeitsstrang, den eine Entwicklerin oder ein Entwickler verantwortet, etwa Backend oder Frontend.
- **Meilenstein und Demonstration.** Ein Meilenstein ist eine Gruppe von Arbeiten, die mit einer Demonstration endet: einem Termin, in dem die Entwicklerinnen und Entwickler den Stakeholdern zeigen, dass dieser Teil funktioniert.
- **Arbeitspaket.** Das kleinste Stück Arbeit, das eine Entwicklerin oder ein Entwickler fertigstellen und vorführen kann, mit jeweils einer Spezifikation.
- **Probelauf (Dry Run).** Eine Vorschau dessen, was ein Befehl tun würde. Er schreibt nichts, und der Agent zeigt ihn Ihnen vor dem echten Lauf.

Das [Glossar](plan-owner-guide.md#glossar) erklärt die übrigen Begriffe.

## Die Schritte im Detail

Folgen Sie den Schritten unten von der Einrichtung des Computers bis zu Ihrem ersten Gespräch mit carrydown. Sie umfassen Installation und Prüfung.

**Mein Computer ist bereit:** Springen Sie zu [Ihren Projektordner öffnen](#ihren-projektordner-öffnen).

**Die Skills sind bereits installiert:** Springen Sie zu [wer Ihre Dokumente sehen darf](#bevor-sie-dokumente-hinzufügen-wer-sie-sehen-darf) und dann zu [Ihren Plan beginnen](#ihren-plan-beginnen).

[Python](#vor-allem-anderen-python) | [Agent auswählen](#einen-coding-agent-auswählen) | [Computer vorbereiten](#ihren-computer-vorbereiten) | [Projekt öffnen](#ihren-projektordner-öffnen) | [Installieren](#die-beiden-skills-installieren) | [Prüfen](#die-installation-prüfen) | [Wer Ihre Dokumente sehen darf](#bevor-sie-dokumente-hinzufügen-wer-sie-sehen-darf) | [Plan beginnen](#ihren-plan-beginnen) | [Weitere Optionen](install-options.md) | [Einrichtung in der Organisation](organization-setup.md) | [Hilfe](#wenn-etwas-nicht-funktioniert)

## Vor allem anderen: Python

Die carrydown-Skripte brauchen Python 3.9 oder neuer. Sie müssen es nicht vorher installieren. Wenn Sie einen Skill starten, prüft Ihr Agent, ob Python vorhanden ist. Fehlt es oder ist es zu alt, fragt er einmal: „Python wird benötigt, um die carrydown-Skripte auszuführen. Jetzt installieren?“ Sagen Sie Ja, installiert er Python mit dem offiziellen Installationsprogramm für Ihr System und sagt Ihnen bei jedem Schritt, was Sie anklicken. Sagen Sie Nein, hält er an und erklärt, was ohne Python nicht laufen kann.

Wenn Sie es lieber selbst erledigen oder Ihr Agent noch nicht eingerichtet ist, folgen Sie dem Abschnitt für Ihr System. Die Links führen zu python.org, der offiziellen Python-Website.

### Python unter macOS

1. **Öffnen Sie das Terminal.** Drücken Sie gleichzeitig Befehl und Leertaste, geben Sie `Terminal` ein und drücken Sie dann den Zeilenschalter.
2. **Prüfen Sie, ob Python vorhanden ist.** Geben Sie Folgendes ein und drücken Sie den Zeilenschalter:

   ```bash
   python3 --version
   ```

   Wenn `Python 3.9` oder neuer ausgegeben wird, etwa `Python 3.12.4`, sind Sie fertig. Wenn ein Fenster Entwicklerwerkzeuge anbietet, eine Meldung sagt, dass der Befehl nicht gefunden wurde, oder die Version älter als 3.9 ist, fahren Sie fort.
3. **Installieren Sie es.** Wenn Sie Homebrew verwenden, führen Sie `brew install python` aus. Andernfalls [laden Sie das offizielle Installationsprogramm herunter](https://www.python.org/ftp/python/3.15.2/python-3.15.2-macos11.pkg), doppelklicken auf die heruntergeladene Datei, folgen den Anweisungen und geben das Passwort des Computers ein, wenn danach gefragt wird. Die [macOS-Downloadseite](https://www.python.org/downloads/macos/) führt immer die neueste Version auf. Wenn sich das Installationsprogramm nicht öffnen lässt, führen Sie `xcode-select --install` aus und folgen dem Fenster von Apple.
4. **Prüfen Sie erneut in einem neuen Fenster.** Schließen Sie das Terminal, öffnen Sie es wieder und führen Sie die Prüfung aus Schritt 2 aus.

### Python unter Windows

1. **Öffnen Sie PowerShell.** Klicken Sie auf die Schaltfläche Start, geben Sie `PowerShell` ein und klicken Sie dann auf Windows PowerShell.
2. **Prüfen Sie, ob Python vorhanden ist.** Geben Sie Folgendes ein und drücken Sie die Eingabetaste:

   ```powershell
   py -3 --version
   ```

   Wenn `Python 3.9` oder neuer ausgegeben wird, sind Sie fertig. Wenn die Meldung kommt, dass der Befehl nicht gefunden wurde, der Microsoft Store geöffnet wird oder eine ältere Version erscheint, fahren Sie fort.
3. **Installieren Sie es.** Windows 10 und 11 enthalten ein Werkzeug namens winget. Führen Sie aus:

   ```powershell
   winget install --id Python.Python.3.12 -e --source winget
   ```

   Wenn winget nicht verfügbar ist, [laden Sie das offizielle Installationsprogramm herunter](https://www.python.org/ftp/python/3.15.2/python-3.15.2-amd64.exe) (bei einem ARM-Prozessor [verwenden Sie dieses](https://www.python.org/ftp/python/3.15.2/python-3.15.2-arm64.exe)), doppelklicken darauf und setzen auf dem ersten Bildschirm das Häkchen bei „Add python.exe to PATH“, bevor Sie auf Install Now klicken. Wenn Ihr Computer das Installationsprogramm blockiert, senden Sie die [Windows-Downloadseite](https://www.python.org/downloads/windows/) an Ihre Administration und bitten Sie darum, Python 3.9 oder neuer zu installieren.
4. **Prüfen Sie erneut in einem neuen Fenster.** Schließen Sie PowerShell, öffnen Sie es wieder und führen Sie die Prüfung aus Schritt 2 aus.

### Python unter Linux

Öffnen Sie das Terminal über Ihr Anwendungsmenü und führen Sie `python3 --version` aus. Wenn Python fehlt oder älter als 3.9 ist, installieren Sie es mit Ihrer Paketverwaltung, zum Beispiel mit `sudo apt install python3` unter Debian oder Ubuntu oder `sudo dnf install python3` unter Fedora, oder fragen Sie Ihre Administration. Die [Release-Seite](https://www.python.org/downloads/release/python-3152/) führt jede offizielle Datei auf.

Die Befehle in dieser Dokumentation sind für macOS und Linux geschrieben. Unter Windows verwendet Ihr Agent aus seiner Vorabprüfung die Windows-Form jedes Befehls, Sie müssen sie also nie selbst übertragen.

## Einen Coding-Agent auswählen

Wählen Sie einen Coding-Agenten, der Agent Skills unterstützt, Projektdateien lesen und bearbeiten und Befehle ausführen kann. carrydown nutzt diese Fähigkeiten, um den Plan zu entwerfen und zu prüfen.

Wenn Ihr Team bereits einen verwendet, beginnen Sie damit. Andernfalls wählen Sie einen aus dieser Installationsliste und folgen seiner offiziellen Einrichtungsanleitung. Installieren Sie ihn, melden Sie sich an und fahren Sie dann unten fort. Konto, Abonnement und Berechtigungen in der Organisation sind von carrydown unabhängig.

| Agent | Offizielle Einrichtungsanleitung |
| --- | --- |
| Claude Code | [Installieren und anmelden](https://code.claude.com/docs/en/quickstart) |
| GitHub Copilot | [Den Agent im Editor einrichten](https://code.visualstudio.com/docs/setup/copilot) |
| Cursor | [Erste Schritte](https://cursor.com/docs) |
| Codex | [Installieren und anmelden](https://developers.openai.com/codex/quickstart) |
| Gemini CLI | [Den Agent installieren](https://geminicli.com/docs/get-started/installation/) |
| IBM Bob | [Herunterladen und loslegen](https://www.ibm.com/products/bob) |

Das Installationsprogramm unterstützt [weitere Agenten](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Verwenden Sie für diese Anleitung den lokalen Projektmodus des Agenten. Wenn Ihr Team einen entfernten Arbeitsbereich nutzt, bereiten Sie stattdessen diesen vor: Die Dateien, Werkzeuge und Skills müssen dort verfügbar sein, wo der Agent läuft.

## Ihren Computer vorbereiten

| Werkzeug | Was es tut | Erforderliche Version |
| --- | --- | --- |
| Node.js | Stellt `npx` bereit, das das Installationsprogramm für die Skills herunterlädt und ausführt. | 22.20 oder neuer. Wählen Sie für eine neue Installation eine unterstützte Version mit Langzeitunterstützung (LTS). |
| Python | Führt die carrydown-Skripte aus, die Planungsdateien erstellen und prüfen. | 3.9 oder neuer. Wählen Sie für eine neue Installation eine aktuelle Python-3-Version. |
| Git | Lädt die Skills herunter und hält Änderungen am Plan fest. | Verwenden Sie eine aktuelle Version für Ihr System. |

Wählen Sie Ihr System: [macOS](#macos), [Windows](#windows) oder [Linux](#linux). Diese Werkzeuge sind kostenlos. Ihr Coding-Agent erfordert möglicherweise ein eigenes Abonnement. Für die [manuelle Installation ohne Node.js](install-options.md#manuelle-installation-ohne-nodejs) überspringen Sie Node.js und bereiten Python und Git vor, bevor Sie Ihren Projektordner öffnen.

Führen Sie die folgenden Befehle in Ihrem Terminal aus, eine Zeile nach der anderen. Bei fehlenden Befehlen oder Installationsfehlern nutzen Sie die [Hilfe zur Installation](troubleshooting.md#installation).

### macOS

1. **Öffnen Sie das Terminal.** Drücken Sie Befehl und Leertaste, geben Sie `Terminal` ein und drücken Sie dann den Zeilenschalter.
2. **Prüfen Sie, ob Node.js vorhanden ist.** Führen Sie aus:

   ```bash
   node --version
   ```

   Stellen Sie sicher, dass Node.js die Version 22.20 oder neuer hat. Wenn der Befehl fehlt oder die Version zu alt ist, öffnen Sie die [Node.js-Downloadseite](https://nodejs.org/en/download). Wählen Sie eine LTS-Version und den macOS Installer (`.pkg`). Öffnen Sie die heruntergeladene Datei und folgen Sie dem Installationsprogramm. Schließen Sie das Terminal, öffnen Sie es wieder und führen Sie die Prüfung erneut aus.
3. **Prüfen Sie, ob Python vorhanden ist.** Folgen Sie [Python unter macOS](#python-unter-macos) oben.
4. **Prüfen Sie, ob Git vorhanden ist.** Führen Sie aus:

   ```bash
   git --version
   ```

   Wenn macOS die Befehlszeilen-Entwicklerwerkzeuge anbietet, klicken Sie auf Installieren und warten Sie, bis die Installation abgeschlossen ist. Wenn Git weiterhin fehlt, führen Sie aus:

   ```bash
   xcode-select --install
   ```

   Folgen Sie dem Installationsfenster und führen Sie dann die Git-Prüfung erneut aus. Lesen Sie die [macOS-Anleitung von Git](https://git-scm.com/install/mac), wenn die Installation nicht abgeschlossen wird.

Schließen Sie Ihren Coding-Agenten nach der Installation von Software und öffnen Sie ihn wieder, damit er die neuen Werkzeuge findet. Fahren Sie fort mit [Ihren Projektordner öffnen](#ihren-projektordner-öffnen).

### Windows

1. **Öffnen Sie PowerShell.** Klicken Sie auf Start, geben Sie `PowerShell` ein und öffnen Sie dann Windows PowerShell oder PowerShell. In diesem Fenster geben Sie die folgenden Befehle ein.
2. **Prüfen Sie, ob Node.js vorhanden ist.** Führen Sie aus:

   ```powershell
   node --version
   ```

   Achten Sie auf Version 22.20 oder neuer, etwa `v24.0.0`. Wenn Node.js fehlt oder zu alt ist, öffnen Sie die [Node.js-Downloadseite](https://nodejs.org/en/download). Wählen Sie eine LTS-Version und den Windows Installer (`.msi`). Öffnen Sie die heruntergeladene Datei und folgen Sie dem Installationsprogramm. Schließen Sie PowerShell, öffnen Sie es wieder und prüfen Sie erneut.
3. **Prüfen Sie, ob Python vorhanden ist.** Folgen Sie [Python unter Windows](#python-unter-windows) oben.
4. **Prüfen Sie, ob Git vorhanden ist.** Führen Sie aus:

   ```powershell
   git --version
   ```

   Wenn der Befehl nicht erkannt wird, laden Sie das Installationsprogramm von [Git for Windows](https://git-scm.com/install/windows) herunter und führen es aus. Die Standardeinstellungen eignen sich für diese Anleitung. Schließen Sie PowerShell, öffnen Sie es wieder und prüfen Sie erneut.

Schließen Sie Ihren Coding-Agenten nach der Installation von Software und öffnen Sie ihn wieder, damit er die neuen Werkzeuge findet. Fahren Sie fort mit [Ihren Projektordner öffnen](#ihren-projektordner-öffnen).

### Linux

1. **Öffnen Sie das Terminal** über Ihr Anwendungsmenü.
2. **Prüfen Sie die Werkzeuge.** Führen Sie jeden Befehl einzeln aus:

   ```bash
   node --version
   python3 --version
   git --version
   ```

   Sie brauchen Node.js 22.20 oder neuer, Python 3.9 oder neuer und eine Ausgabe, die mit `git version` beginnt. Überspringen Sie die Installation für jedes Werkzeug, das die Anforderung bereits erfüllt.
3. **Installieren Sie fehlendes Python oder Git.** Unter Debian oder Ubuntu führen Sie aus:

   ```bash
   sudo apt update
   sudo apt install python3 git
   ```

   Unter Fedora verwenden Sie stattdessen:

   ```bash
   sudo dnf install python3 git
   ```

   Diese Befehle erfordern Administratorrechte. Die Passworteingabe ist möglicherweise nicht sichtbar. Bei anderen Distributionen folgen Sie der [Unix-Anleitung von Python](https://docs.python.org/3/using/unix.html) und der [Linux-Anleitung von Git](https://git-scm.com/install/linux).
4. **Installieren Sie fehlendes oder veraltetes Node.js.** Öffnen Sie die [Node.js-Downloadseite](https://nodejs.org/en/download), wählen Sie Linux und eine LTS-Version und folgen Sie der Anleitung für Ihre Installationsmethode. Pakete der Distribution können älter sein, als carrydown es verlangt. Prüfen Sie das Ergebnis mit `node --version`; wenn Sie Hilfe bei der Wahl einer Methode brauchen, bitten Sie Ihre Systemadministration um Node.js 22.20 oder neuer mit verfügbarem `npx`.

Schließen Sie Ihr Terminal und Ihren Coding-Agenten nach der Installation von Software, öffnen Sie beide wieder und führen Sie die Prüfungen erneut aus. Fahren Sie unten fort, sobald alle drei Werkzeuge verfügbar sind.

## Ihren Projektordner öffnen

Verwenden Sie ein bestehendes Softwareprojekt oder legen Sie einen eigenen Ordner für den Plan an.

1. **Wählen Sie einen Ordner.** Für einen Neuanfang legen Sie mit dem Finder unter macOS, dem Datei-Explorer unter Windows oder Ihrem Linux-Dateimanager im Ordner Dokumente einen Ordner namens `carrydown-plan` an. Wenn Sie bereits ein Projekt haben, verwenden Sie stattdessen diesen Ordner.

   **Wenn Sie in einem neuen Ordner planen,** braucht die spätere Veröffentlichung ein GitHub-Repository. Bevor Sie "Put the plan on GitHub." (Stelle den Plan auf GitHub) sagen, erledigen Sie drei Dinge selbst. Legen Sie das Repository auf GitHub an, falls es noch nicht existiert. Fügen Sie es als Remote `origin` des Ordners hinzu, wobei der Branch ausgecheckt ist, der die Planungsdateien aufnehmen soll. Stellen Sie sicher, dass git es von diesem Computer aus erreicht, über Ihren Credential Helper, einen Schlüssel oder das Single Sign-on Ihrer Organisation. Der Agent erledigt nichts davon. Wenn git das Repository nicht erreicht, hält der Agent an und bittet Sie, den git-Zugang einzurichten. Sobald git es erreicht, fragt der Agent, bevor er die freigegebenen Dateien committet und pusht. Für die lokale Planung brauchen Sie nichts davon.
2. **Öffnen Sie ihn in Ihrem Coding-Agenten.** Verwenden Sie die Funktion Ordner öffnen oder Projekt öffnen der Anwendung. Wenn Ihr Agent in einem Terminal läuft, öffnen Sie ein Terminal in dem Ordner und starten Sie den Agenten gemäß seiner Einrichtungsanleitung.
3. **Öffnen Sie ein Terminal in diesem Ordner.** Wenn Ihre Anwendung ein Terminal-Menü hat, öffnen Sie dort ein neues Terminal. Andernfalls öffnen Sie das Terminal Ihres Systems, geben `cd` gefolgt von einem Leerzeichen ein und ziehen dann den Projektordner in das Terminal. Behalten Sie den eingefügten Pfad und seine Anführungszeichen bei und drücken Sie dann die Eingabetaste. Wenn das Ziehen nicht möglich ist, kopieren Sie den vollständigen Pfad des Ordners aus Ihrem Dateimanager und fügen Sie ihn nach `cd ` ein, mit Anführungszeichen um den Pfad.
4. **Prüfen Sie den Ort.** Unter macOS oder Linux führen Sie aus:

   ```bash
   pwd
   ```

   In Windows PowerShell führen Sie aus:

   ```powershell
   Get-Location
   ```

   Der ausgegebene Pfad sollte mit dem Namen Ihres Projektordners enden. Wenn er woanders hinzeigt, kehren Sie vor der Installation zu Schritt 3 zurück.

Führen Sie die übrigen Terminalbefehle aus diesem Ordner aus. Wenn Ihr Coding-Agent das Terminal belegt, verwenden Sie für die Installation ein zweites Terminal, das im selben Ordner geöffnet ist.

## Die beiden Skills installieren

Führen Sie Folgendes in Ihrem Projektordner aus:

```bash
npx skills add sct-will/carrydown
```

Das Installationsprogramm lädt die Skills in Ihr Projekt herunter. Die Installation erfordert eine Internetverbindung, aber kein GitHub-Token.

Die Auswahlmöglichkeiten können je nach Version des Installationsprogramms abweichen. Verwenden Sie diese Antworten, wenn sie erscheinen:

| Wenn das Installationsprogramm fragt nach | Wählen Sie |
| --- | --- |
| dem Herunterladen oder Ausführen des Pakets `skills` | Bestätigen Sie, um fortzufahren. |
| den zu installierenden Skills | Beide, `carrydown-ground-truth` und `carrydown-plan-to-github`. |
| dem zu verwendenden Agent | Den Coding-Agent, den Sie für dieses Projekt geöffnet haben. |
| dem Installationsbereich | **Project**, damit die Skills für diesen Ordner installiert werden. |
| der Installationsmethode | **Symlink**, die empfohlene Voreinstellung. Sie legt Verknüpfungen zu einer einzigen Kopie jedes Skills an. Wenn Ihr Computer keine Verknüpfungen erlaubt, wählen Sie stattdessen **Copy**. |
| der Bestätigung der Installation | Prüfen Sie die ausgewählten Skills, den Agenten und den Projektbereich und bestätigen Sie dann. |

Mit den Pfeiltasten bewegen Sie sich durch Terminalmenüs. In einer Liste mit Mehrfachauswahl wählt die Leertaste meist eine Option aus oder ab, und die Eingabetaste setzt fort. Folgen Sie den Tastenhinweisen Ihres Installationsprogramms.

Warten Sie, bis das Installationsprogramm den Abschluss meldet und das Terminal für einen weiteren Befehl bereit ist. In der Zusammenfassung der Installation sollten Sie beide Skill-Namen sehen. Es können auch Ergebnisse einer Sicherheitsprüfung erscheinen; der optionale [Sicherheitsleitfaden](security.md#was-skillssh-anzeigt) erklärt sie.

Es gibt keinen dritten Skill zu installieren. Der erste Skill, `carrydown-ground-truth`, deckt die erste Planung und spätere Aktualisierungen ab, und der zweite, `carrydown-plan-to-github`, veröffentlicht. Der generierte Entwickler-Skill wird separat installiert.

Um die installierten Skills später zu ändern, führen Sie das Installationsprogramm erneut aus.

Wenn Ihr Agent in der Auswahl fehlt, verwenden Sie seinen [vollständigen Installationsbefehl](install-options.md#installationsort-wählen). Fahren Sie dann mit der Prüfung der Installation fort.

## Die Installation prüfen

Führen Sie im selben Projektordner aus:

```bash
npx skills list
```

Achten Sie auf `carrydown-ground-truth` und `carrydown-plan-to-github`. Andere Skills können ebenfalls erscheinen. Eine persönliche Installation prüfen Sie stattdessen so:

```bash
npx skills list --global
```

Die Liste bestätigt die installierten Dateien. Damit der Agent sie lädt, schließen Sie die Anwendung und öffnen sie wieder, oder Sie beenden die aktuelle Agent-Sitzung und starten eine neue. Öffnen Sie denselben Projektordner. Wenn der Agent einen der beiden Skills weiterhin nicht nutzen kann, folgen Sie [Der Agent sieht die Skills nicht](troubleshooting.md#der-agent-sieht-die-skills-nicht).

## Bevor Sie Dokumente hinzufügen: wer sie sehen darf

Bevor er irgendetwas aufbereitet oder kopiert, stellt Ihnen der Agent eine Frage:

> Dürfen alle, die dieses Repository lesen können, alle diese Dokumente und Ihre Angaben zur Besetzung sehen?

Bei beiden Antworten gelten zwei Grenzen. Was das Entwicklungs-Repository erreicht, ist das, was Sie bei der Freigabe genehmigen. Ihr Coding-Agent liest Ihre Dokumente in Ihrer Sitzung, unter seinem üblichen Umgang mit Daten, für die Planung ebenso wie für Aktualisierungen.

**Wenn Sie mit Ja antworten können, sind Sie mit diesem Abschnitt fertig.** Das gilt für die meisten Teams. Sie arbeiten wie bisher: Der Agent entwirft im Repository, Sie lassen die Dokumente, wo sie sind, oder legen sie in einen ignorierten Ordner `docs/source/`, und nur Folgendes ändert sich. Ihre Angaben zur Besetzung kommen in eine private Datei auf Ihrem Rechner statt in den Plan. Originale im Projekt sind optional. Wenn Sie den Plan auf GitHub stellen, genehmigen Sie eine kurze Vorschau dessen, was geteilt wird, in derselben Abfrage wie die GitHub-Frage, die Sie ohnehin beantworten. Mehr ist nicht nötig, und Sie können die [Einrichtung in der Organisation](organization-setup.md) überspringen, die nur für den privaten Weg gedacht ist.

Wenn Sie bei einem Ja eine lokale Kopie der Dokumente möchten, verwenden Sie `docs/source/` und tragen Sie `docs/source/` in `.gitignore` ein, bevor Sie etwas hineinkopieren. Der Agent fügt diese Zeile hinzu, wenn er das Gerüst des Plans anlegt, aber nicht vorher. Lesen Sie [die Fragen zur Unternehmenssicherheit](enterprise-security.md), wenn Sie unsicher sind, was carrydown schützt.

<details>
<summary>Wenn einige Dokumente vertraulich sind, antworten Sie mit Nein und lesen Sie dies</summary>

Alle, die Ihr Projekt-Repository lesen können, können lesen, was Sie darin committen. Wenn einige Dokumente nicht für sie bestimmt sind, antworten Sie mit Nein. Dann gilt:

| | Ja | Nein |
| --- | --- | --- |
| Wo entworfen wird | Im Repository, wie bisher. | In einem privaten Arbeitsbereich auf Ihrem Rechner, auch für Dokumente, die Sie als teilbar bezeichnen. Vor der Genehmigung wird nichts im Repository entworfen. |
| Was das Repository erreicht | Markdown-Fassungen, der Plan, Spezifikationen, freigegebene Kontexte und ein Beleg. Niemals Angaben zur Besetzung. | Nur die Ergebnisse, die Sie nach einer Vorschau genehmigen, exportiert auf einen neuen Branch. |
| Was Sie brauchen | Die beiden Skills. | Eine Organisation, die die Bausteine aus der [Einrichtung in der Organisation für privates Entwerfen](organization-setup.md) installiert hat, und ein privates Staging-Repository für Ihr Projekt. |

Was das in der Praxis bedeutet:

- **Lassen Sie vertrauliche Dokumente, wo sie sind.** Geben Sie dem Agenten ihre Pfade in dem System, das Ihre Organisation bereits nutzt. Kopieren Sie kein vertrauliches Dokument in den Projektordner. Die Prüfungen bestehen in einem sauberen Klon auch ohne Originale.
- **Angaben zur Besetzung bleiben bei beiden Antworten privat.** Namen, GitHub-Logins, Fähigkeiten, Vorlieben, freie Tage, Zuteilung und Startdaten kommen in `people.yaml` im privaten Arbeitsbereich, niemals in den Plan oder eine Datei im Projekt. Die Auslastungstabelle und die Datumsprüfungen laufen auf Ihrem Rechner.
- **Eine Ignorier-Regel löscht keine Historie.** Wenn eine vertrauliche Datei jemals committet wurde, steht sie weiterhin in der Historie des Repositorys. `release.py inventory` listet erfasste Originale, Markdown-Fassungen und Felder zur Besetzung auf und zeigt, ob sie in der Historie vorkommen. carrydown kann die Historie nicht umschreiben. Es gilt [die Anleitung von GitHub zum Entfernen sensibler Daten](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
- **Der freigegebene Kontext ist für alle lesbar, die das Repository lesen können.** Version 1 kann einen Abschnitt nicht vor einem Teammitglied mit Zugriff auf das Repository verbergen. Material, das einige dieser Leserinnen und Leser nicht sehen dürfen, braucht einen Zustellmodus, der geplant, aber noch nicht verfügbar ist. Siehe [Zustellmodi](delivery-modes.md).
- **Antworten Sie einmal.** Der Agent hält Ihre Antwort für jedes Dokument fest und zeigt sie in zwei Zeilen an, zusammen mit dem Ort, an dem entworfen wird. Ändern lässt sie sich nur, indem Sie Schritt 0 erneut ausführen.

</details>

## Ihren Plan beginnen

1. Sammeln Sie die Speicherorte der Dateien, an die sich das Projekt halten muss: Architektur, Anforderungen, Governance-Regeln, Entwicklungsstandards und Unternehmenskontext nach Bedarf. Word, Markdown und reiner UTF-8-Text werden direkt aufbereitet. Der Agent kann lesbare PDF-, PNG- und andere Dateien untersuchen und geprüfte Markdown-Fassungen erstellen. Exportieren Sie ältere Word-Dateien zuerst nach `.docx`. Sie können mehr als eine Datei angeben. Sie müssen weder einen Ordner anlegen noch etwas in das Projekt kopieren. Lesen Sie zuerst [wer Ihre Dokumente sehen darf](#bevor-sie-dokumente-hinzufügen-wer-sie-sehen-darf), falls Sie das noch nicht getan haben.
2. Sagen Sie im Chat des Agenten:

   > Set up a project plan from these documents.

   Geben Sie die Pfade der zu verwendenden Dateien an. Eine Datei genügt.
3. Der Agent erfasst die Dateien und berichtet, wie jede verarbeitet wird. Er benennt unlesbare Dateien und arbeitet mit den lesbaren Quellen weiter. Er hält nur an, wenn keine der vorgesehenen Ground-Truth-Dateien verarbeitet werden kann. Er meldet eine Datei, die bereits im Projektordner liegt. Er erklärt diese Datei nicht für sicher und löscht sie nicht. Er prüft außerdem die Einrichtung und bittet um Genehmigung, falls Git initialisiert werden muss. Die Initialisierung erfolgt lokal und lädt das Projekt nicht hoch.
4. Die Antwort, die die Frage stellt, beginnt mit `carrydown: interview, step 0 of 6`; ein Bericht über die erfassten Dateien oder eine Frage zu Git kann zuerst kommen. Nach Ihrer Antwort legt der Agent den privaten Arbeitsbereich auf Ihrem Rechner an, mit Berechtigungen nur für den Eigentümer, und sagt Ihnen, wo entworfen wird. Bei der Antwort Nein gibt er außerdem die Befehle aus, die das private Staging-Repository anlegen. Er führt sie nicht aus.
5. Das Interview wird fortgesetzt. Die Antworten nennen den aktuellen Schritt als `carrydown: interview, step N of 6`. Termine, Teamgröße und andere Rahmenbedingungen können offen bleiben; der Agent schlägt Annahmen zur Prüfung vor. Angaben zur Besetzung, die Sie in Schritt 2 machen, werden im privaten Arbeitsbereich gespeichert.
   Fähigkeiten und Arbeitsvorlieben sind optional. Geben Sie sie nur an, wenn sie die vorgeschlagenen Tracks und Zuweisungen beeinflussen sollen. Fehlende oder unklare Angaben zur Besetzung halten die Planung nicht auf.

**Sie sind bereit, wenn der Agent mit dem Interview beginnt.**

**Weiter:** [Ihren Plan prüfen und veröffentlichen](plan-owner-guide.md). Dieser Leitfaden hilft Ihnen, das Interview zu beantworten, die Entwürfe zu prüfen und den genehmigten Plan nach GitHub zu bringen. Er erklärt auch, was Sie sagen, [wenn sich das Projekt ändert](plan-owner-guide.md#wenn-sich-das-projekt-ändert). Für die lokale Planung brauchen Sie kein GitHub-Token. Wenn Sie zum Veröffentlichen bereit sind, nennt sein [Abschnitt zum Token](plan-owner-guide.md#das-token) die genauen Repository- und Projektberechtigungen für Boards, die einer Organisation oder einem Benutzer gehören.

## Weitere Installationsoptionen

Um für alle Ihre Projekte zu installieren, Ihren Agenten im Befehl zu nennen oder ohne Node.js zu installieren, lesen Sie [weitere Installationsoptionen](install-options.md).

## Einrichtung in der Organisation für privates Entwerfen

Nur für den privaten Weg, wenn einige Dokumente nicht für alle bestimmt sind, die das Repository lesen können: Ihre Administration folgt der [Einrichtung in der Organisation für privates Entwerfen](organization-setup.md). Der private Weg braucht gemeinsame Bausteine, die eine Administratorin oder ein Administrator der Organisation einmal installiert: ein Werkzeug-Repository mit dem unabhängigen Prüfer, ein privates Staging-Repository für jedes Projekt und eine GitHub App, die zwei erforderliche Prüfungen meldet. Der Agent führt dann eine Prüfung aus, die angibt, welche Bausteine verifiziert sind. Ohne den Teil der Organisation ist der private Weg nicht verfügbar, und carrydown sagt das, bevor es etwas hochlädt.

## Wenn etwas nicht funktioniert

Die [Fehlerbehebung](troubleshooting.md#installation) behandelt einen fehlenden oder blockierten Installationsbefehl, fehlendes Python oder Git, einen Agenten, der die Skills nicht sieht, und das, was Sie bei Ihrer Organisation anfragen sollten.
