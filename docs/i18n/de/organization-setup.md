# Einrichtung der Organisation für privates Entwerfen

Diese Seite richtet sich an die Administratorin oder den Administrator der Organisation, die den privaten Weg einmal einrichten, und an Planverantwortliche, die die Frage, wer die Dokumente sehen darf, mit Nein beantwortet haben.

Lesen Sie diese Seite nur, wenn die Antwort auf "Can everyone who can read this repository see all of these documents and your staffing notes?" (Dürfen alle, die dieses Repository lesen können, alle diese Dokumente und Ihre Angaben zur Besetzung sehen?) Nein lautet. Der Weg mit „Ja“ braucht nichts davon. Der private Weg fügt drei Bausteine hinzu, die eine Administratorin oder ein Administrator der Organisation einmal installiert, und eine kurze Registrierung für jedes Projekt:

- **Ein Tooling-Repository.** Es enthält den unabhängigen Prüfer und die Registrierungsdatei. Nur Release-Verantwortliche und Administratoren können hineinschreiben.
- **Ein Staging-Repository für jedes Projekt.** Es enthält Release-Kandidaten, während die planverantwortliche Person sie freigibt, bevor irgendetwas das Entwicklungs-Repository erreicht.
- **Eine Prüfer-App.** Eine GitHub App, die zwei erforderliche Prüfungen meldet. Sie hat ein eigenes Zugangsmerkmal, das nur das Tooling-Repository besitzt.

Die planverantwortliche Person führt dann zwei Prüfungen aus, den Offline- und den Live-Doctor, und liest eine kurze Tabelle. Das Entwicklungsteam sieht an seinen Pull Requests eine erforderliche Prüfung.

## Was die Administration zuerst braucht

- Die Berechtigung, in der Organisation Repositorys und eine GitHub App zu erstellen und Rulesets sowie Einstellungen für Actions in den Entwicklungs- und Staging-Repositorys zu verwalten.
- Einen Tarif, der die folgenden Funktionen unterstützt. Bevor Sie diesen Weg anbieten, belegen Sie auf Ihrem Tarif, dass App-spezifische erforderliche Prüfungen, Repository-Rulesets, die Anforderung eines aktuellen Branches, von Actions geöffnete Pull Requests und die App-Berechtigungen funktionieren. GitHub.com und GitHub Enterprise Cloud können diese Einrichtung nach Überprüfung verwenden. GitHub Enterprise Server gilt als nicht überprüft, bis Sie es auf Ihrer Serverversion getestet haben.
- Die numerischen Kennungen der Repositorys und Konten. Für ein Repository `gh api repos/OWNER/NAME --jq .id`. Für ein Konto `gh api users/LOGIN --jq .id`. Anmeldenamen sind Hinweise. Maßgeblich ist die numerische Kennung.
- Zeit, um zu lesen, was Sie installieren. Diese Seite verlinkt keinen Code, den Sie ungelesen installieren sollten.

## Schritt 1: das Tooling-Repository erstellen

1. Erstellen Sie ein privates Repository, standardmäßig `carrydown-tooling`: `gh repo create OWNER/carrydown-tooling --private`.
2. Beschränken Sie den Schreibzugriff auf die Release-Verantwortlichen und die Administratoren. Schützen Sie den Standard-Branch mit einem Ruleset, das eine Prüfung des Pull Requests verlangt, Force-Pushes und Löschen blockiert und keine Umgehung erlaubt. Änderungen am Prüfer oder an der Registrierung laufen dann über eine Prüfung.
3. Kopieren Sie zwei Ordner vollständig aus einem Klon des carrydown-Repositorys in das Tooling-Repository: `scripts/` und `verifier/`. Sie sind der festgeschriebene Prüfercode. Kopieren Sie nicht aus einem installierten Skill. Ein installierter Skill enthält nur die Skripte, die er ausführt, und der Prüfer braucht zusätzlich `release_engineering.py` und `release_scan.py`, die kein Skill enthält. Kopieren Sie `verifier/carrydown-release-verify.yml` nach `.github/workflows/carrydown-release-verify.yml` im Tooling-Repository. Mergen Sie diesen Commit zuerst. Es ist der Commit, den die Registrierung als Prüfercode festschreibt, und die Registrierung folgt in einem späteren Commit.
4. Lesen Sie `.github/workflows/carrydown-release-verify.yml`, bevor Sie ihn mergen. Der Workflow checkt die Richtlinie und den Code in getrennte Ordner aus, belegt, dass der Code-Checkout genau der festgeschriebene Commit ist, und führt den Prüfer mit `python3 -I` aus. Seine Actions sind über den vollständigen Commit-SHA (Secure Hash Algorithm) festgeschrieben. Gleichen Sie jeden festgeschriebenen Commit mit der Release-Seite der jeweiligen Action ab.

## Schritt 2: die Prüfer-App erstellen

1. Erstellen Sie eine GitHub App, die der Organisation gehört. Schalten Sie Webhooks ab. Vergeben Sie nur diese Repository-Berechtigungen: Contents read, Pull requests read, Checks write und Metadata read.
2. Installieren Sie die App im Tooling-Repository und in jedem Entwicklungs- und Staging-Repository, das Sie registrieren. Gewähren Sie keinem anderen Repository Zugriff.
3. Notieren Sie die numerische Kennung der App. Sie wird in der Registrierung zu `verifier_app_id`, und beide erforderlichen Prüfungen müssen von dieser App kommen.
4. Erzeugen Sie einen privaten Schlüssel. Speichern Sie die App-Kennung und den Schlüssel als zwei Repository-Secrets ausschließlich im Tooling-Repository, mit den Namen `CARRYDOWN_APP_ID` und `CARRYDOWN_APP_PRIVATE_KEY`. Verwenden Sie nie ein Organisations-Secret, und speichern Sie sie nie in einem Entwicklungs- oder Staging-Repository. Mit der GitHub-Befehlszeile liest `gh secret set CARRYDOWN_APP_PRIVATE_KEY --repo OWNER/carrydown-tooling < key.pem` den Schlüssel aus der Datei, sodass er nie in einer Befehlszeile erscheint. Löschen Sie die Datei anschließend.

Der Prüfer erzeugt zu Beginn jedes Laufs aus diesen beiden Secrets einen kurzlebigen Installations-Token. Er gibt den Token nie aus.

## Schritt 3: das Staging-Repository und seine Regeln erstellen

Für jedes Entwicklungs-Repository:

1. Erstellen Sie ein privates Repository für Release-Kandidaten. Der Befehl `python3 scripts/workspace.py init --root . --answer no --apply` der planverantwortlichen Person gibt die genauen Befehle aus. Das Staging-Repository erhält nur Snapshots und Manifeste, nie Originale oder Personaldaten.
2. Kopieren Sie `templates/staging/open-release-request.yml` auf dessen Standard-Branch nach `.github/workflows/open-release-request.yml`. Eine zweite Administratorin oder ein zweiter Administrator prüft die Datei, und danach bearbeitet sie niemand mehr, weil die Registrierung ihren Digest festschreibt: `shasum -a 256 .github/workflows/open-release-request.yml`. Der Workflow läuft vom Standard-Branch aus nach Zeitplan und bei manuellem Start. Er liest die Branches `request/*` und `state/*` als Daten ein und öffnet für jeden einen Pull Request, nur mit `contents: read` und `pull-requests: write`. Er führt nie eine Datei aus einem Kandidaten-Branch aus und importiert keine. Der Befehl `release.py approve --github` der planverantwortlichen Person startet ihn, wenn deren Berechtigungen es erlauben, andernfalls greift der Zeitplan den Branch auf. Eine Verzögerung ist normal, und ein Warten, das ohne Pull Request endet, hinterlässt einen ausstehenden Kandidaten und keine Freigabe.
3. Erlauben Sie unter Settings, Actions, General, dass GitHub Actions Pull Requests erstellt. Auf diese Weise ist die planverantwortliche Person nicht die Autorin der Anfrage.
4. Erlauben Sie nur Merge-Commits. Squash und Rebase würden den Prüfer daran hindern, den geprüften Head mit dem gemergten Baum zu vergleichen.
5. Erstellen Sie die Rulesets. Geben Sie sie mit eingesetzter App-Kennung aus und importieren Sie dann jede JSON-Datei unter Settings, Rules, Rulesets:

   ```bash
   python3 verifier/verify_release.py ruleset --kind staging --app-id <app id> > staging-ruleset.json
   python3 verifier/verify_release.py ruleset --kind engineering --app-id <app id> > engineering-ruleset.json
   ```

   Das Staging-Ruleset verlangt eine zustimmende Prüfung, verwirft veraltete Zustimmungen, wenn neue Commits eintreffen, schränkt Force-Pushes und Löschen ein, erlaubt keine Umgehung, verlangt die Prüfung `carrydown-staging-verifier` von der App und verlangt, dass Branches vor dem Mergen aktuell sind. Es setzt `require_last_push_approval` bewusst auf false. Die planverantwortliche Person pusht den Kandidaten und ist möglicherweise der einzige berechtigte Mensch. Schalten Sie diese Einstellung nicht ein. Das Entwicklungs-Ruleset verlangt `carrydown-release-verifier` von derselben App, blockiert Force-Pushes und Löschen und erlaubt keine Umgehung.
6. Prüfen Sie, wer das Staging-Repository lesen kann. Zulässig sind die planverantwortliche Person, die freigegebenen Prüferinnen und Prüfer der Offenlegung, die nötigen Administratoren der Organisation und ausdrücklich freigegebene Dienste. Berücksichtigen Sie die Basisberechtigungen der Organisation, Teams, externe Mitwirkende, Repository-Administratoren, installierte Apps und Deploy Keys. Private Sichtbarkeit allein belegt diesen Kreis nicht.

## Schritt 4: das Projekt registrieren

1. Fügen Sie in `enrollment.yaml` im Tooling-Repository einen Eintrag hinzu. [Die Referenz zur Registrierung](../../../verifier/enrollment.schema.md) führt jedes Feld mit einem durchgerechneten Beispiel auf. Setzen Sie `verifier_sha` auf den Commit aus Schritt 1 und `verifier_app_id` auf die App-Kennung.
2. Tragen Sie die beiden Digests ein. `python3 verifier/verify_release.py digests --policy-file enrollment.yaml` gibt die `enrollment_id` und den `policy_sha256` aus, die jeder Eintrag tragen sollte, und sagt, ob die Datei sie bereits enthält. Führen Sie den Befehl nach jeder Bearbeitung erneut aus. Jede Änderung an einer Berechtigung ändert den Digest der Richtlinie, und das erzwingt eine Neubewertung jeder früheren Freigabe.
3. Mergen Sie die Registrierung über einen geprüften Pull Request. Der Merge-Commit ist der Richtlinien-Commit. Er muss später liegen als der Prüfer-Commit.
4. Legen Sie im Entwicklungs-Repository den Verweis `.carrydown/release-policy.yaml` an:

   ```yaml
   format: 1
   tooling_repository: OWNER/carrydown-tooling
   enrollment_id: <the enrollment_id of the entry>
   ```

   Der Verweis ist nur ein Verweis. Der Prüfer ermittelt das Projekt über die numerische Kennung des Repositorys und vergleicht den Verweis mit der Registrierung. Wer den Verweis oder den Block zur Handhabung löscht, lässt die Prüfung scheitern. Ein registriertes Projekt wird dadurch nie zu einem Altprojekt.

## Schritt 5: bestätigen, was die planverantwortliche Person nicht einsehen kann

Manche Fakten lassen sich mit einem gewöhnlichen Token nicht lesen: die im Staging-Repository installierten Apps, die Leser eines Projektboards, die Entwicklungs-Rulesets, wenn der planverantwortlichen Person der administrative Lesezugriff fehlt, die Secret-Namen eines Repositorys und die Agent-Umgebung der Organisation. Eine Administratorin oder ein Administrator kann sich für jeden Fakt mit einer eng gefassten Bestätigung (Attestation) in der Registrierung verbürgen, [beschrieben in der Referenz](../../../verifier/enrollment.schema.md#attestations). Regeln, die immer gelten:

- Die verfassende Person muss, über ihre numerische Kennung, zu den Administratoren der Registrierung gehören, und die Bestätigung muss in der geschützten Historie von `enrollment.yaml` stehen. Halten Sie in `note` die Prüfung des Pull Requests im Tooling-Repository fest, die sie freigegeben hat.
- Der Gegenstand muss genau zur Komponente passen. Eine Änderung am Leserkreis, am Repository oder an der App führt dazu, dass die alte Bestätigung nicht mehr passt.
- Sie hat ein Ablaufdatum. Wählen Sie eine Laufzeit, die Sie regelmäßig verlängern werden. carrydown liefert keine Bestätigung, die nie abläuft.
- Sie ersetzt nie einen aktuellen Inhalts-Hash, eine Freigabeidentität, einen Ereigniszustand, ein Ablaufdatum oder den Scan-Zustand des Prüfers.

Eine abgelaufene oder fehlende Bestätigung blockiert den ersten Upload in das Staging, nicht die spätere Prüfung. Verlängern Sie sie, bevor sie abläuft.

## Schritt 6: den Doctor ausführen

Den Doctor gibt es in zwei Formen. Beide geben eine kurze Tabelle der Komponenten mit dem Status verified (überprüft), not verifiable (nicht überprüfbar) oder missing (fehlt) aus.

```bash
python3 scripts/workspace.py doctor --root .
python3 scripts/release.py doctor --root .
```

- **Der Offline-Doctor** (`workspace.py doctor`) prüft die Berechtigungen des Arbeitsbereichs, dass der Arbeitsbereich außerhalb des Repositorys liegt, die Ignore-Regeln und das lokale Planschema. Er ruft kein Netz auf. Er führt jede entfernte Komponente als nicht überprüfbar auf, weil der erste Skill keinen Token-Code enthält.
- **Der Live-Doctor** (`release.py doctor`) ergänzt die entfernten Komponenten, gelesen mit dem Token der planverantwortlichen Person: die über die numerische Kennung des Repositorys gefundene Registrierung, den festgeschriebenen Prüfer-Commit und das Fehlen eines Prüfer-Zugangsmerkmals in den Entwicklungs- und Staging-Repositorys, Identität, Privatheit und tatsächliche Leser des Staging-Repositorys, den installierten Anfrage-Workflow gegenüber seinem registrierten Digest, beide Rulesets (einschließlich der App, der jede erforderliche Prüfung gehört), die Konten der freigebenden Personen und der Administratoren, die Zielorte, den Scan-Zustand des Prüfers und die Bestätigung zur Laufzeitisolation. Er endet mit zwei Zeilen, die sagen, ob ein privater Upload in das Staging erlaubt ist und ob Export und Veröffentlichung erlaubt sind. Dieselben Prüfungen laufen vor jedem Upload, jedem Export und jeder Veröffentlichung erneut.

Auf dem privaten Weg muss jede Pflichtkomponente überprüft sein, bevor irgendetwas hochgeladen oder freigegeben wird. Eine nicht überprüfbare oder fehlende Komponente blockiert den Schritt, der sie braucht, und nennt den Grundcode. Auf dem Weg mit „Ja“ dienen die entfernten Prüfungen nur der Information.

Bei einem installierten Skill liegt `workspace.py` im Ordner `scripts/` von `carrydown-ground-truth` und `release.py` im Ordner `scripts/` von `carrydown-plan-to-github`. Die Beispiele verwenden die Pfade eines carrydown-Klons.

Für den Doctor braucht der Token der planverantwortlichen Person nur Lesezugriff: Metadata, Contents, Pull requests und Administration (read) für die Entwicklungs- und Staging-Repositorys sowie Actions (read) für das Tooling-Repository. Er liest Rulesets, Mitwirkende, Deploy Keys und den letzten abgeschlossenen Lauf des Prüfers.

Der Doctor meldet außerdem den Zustand des Prüfers. Ein Scan gilt als gesund, wenn sein letzter abgeschlossener Lauf jeden offenen Pull Request erfasst hat und nicht älter ist als `check_health_max_age_seconds` (standardmäßig 900 Sekunden). Ist der Prüfer veraltet, verweigern Schreibvorgänge auf Seiten der planverantwortlichen Person den Dienst, und der Doctor fordert Sie auf, den Prüfer wiederherzustellen oder den Workflow von Hand auszuführen. Die Zustandsprüfung ist eine betriebliche Schutzmaßnahme. Sie kann eine Prüfung, die GitHub bereits als erfolgreich anzeigt, nicht ablaufen lassen.

## Schritt 7: die Freigabebefehle der planverantwortlichen Person

Dieser Schritt gilt für den privaten Weg. Wer mit Ja geantwortet hat, braucht ihn nicht: Der Agent führt die Freigabe für Sie aus, und [der Leitfaden für Planverantwortliche](plan-owner-guide.md#freigeben-was-die-entwicklerinnen-und-entwickler-sehen) zeigt, was er ausführt. Auch auf dem privaten Weg führt der Agent diese Befehle aus und zeigt Ihnen jeden Probelauf (Dry Run), und Sie tippen nie eine Anfrage-Kennung ein. Sie sind aufgeführt, damit Sie und Ihre Administration sehen, was geschieht. Jeder schreibende Befehl ist ein Probelauf, bis Sie `--apply` angeben. Führen Sie diese Befehle im Stammverzeichnis des Projekts aus.

```bash
python3 scripts/release.py preview --root .
python3 scripts/release.py prepare --root .
python3 scripts/release.py prepare --root . --apply
```

`preview` beantwortet vier Fragen in dieser Reihenfolge: was geteilt wird, mit wem, wo und was privat bleibt. Danach führt es die Änderungen seit der letzten Release auf. `prepare --apply` schreibt nur in den privaten Arbeitsbereich. Es gibt zwei Kennungen aus. Die Release-Kennung benennt den genauen Inhalt. Die Anfrage-Kennung benennt eine Berechtigungsentscheidung über diesen Inhalt. Derselbe Inhalt kann mehrere Anfragen haben, und die Freigabe der einen gibt nie eine andere frei.

Führen Sie den Live-Doctor aus, laden Sie dann den Kandidaten hoch, prüfen Sie ihn in GitHub und exportieren Sie.

```bash
python3 scripts/release.py doctor --root .
python3 scripts/release.py approve --root . --github
python3 scripts/release.py approve --root . --github --apply
```

Keiner dieser Befehle braucht eine Anfrage-Kennung: `approve` nimmt die Anfrage, die `prepare` zuletzt gespeichert hat, `export` und `withdraw` die aktive Anfrage und `export-state` die Anfrage, die die jüngste Zustandsänderung beendet hat. Jeder Befehl gibt die verwendete Kennung aus, und `--request <request id>` benennt eine andere. Der Probelauf von `approve --github` prüft das Staging-Repository, ohne etwas zu pushen. Der Lauf mit `--apply` wiederholt zuerst die Live-Prüfungen und pusht dann den Branch `request/<request id>` mit Ihren eigenen Git-Zugangsdaten in das Staging-Repository. Kein Token landet in einer URL. Der Befehl wartet bis zu zwei Minuten darauf, dass der Staging-Workflow den Pull Request öffnet. Eine Zeitüberschreitung gibt `candidate uploaded; approval request pending` und den Befehl für einen neuen Versuch aus. Das ist weder eine Freigabe noch ein Grund, erneut hochzuladen. Prüfen Sie in GitHub die letzte Revision des Pull Requests, stimmen Sie zu und mergen Sie ihn mit einem Merge-Commit. Exportieren Sie dann:

```bash
python3 scripts/release.py export --root .
python3 scripts/release.py export --root . --apply
```

`export --apply` überprüft die Freigabe über die GitHub-API, bevor es irgendetwas schreibt. Es legt einen isolierten Worktree auf einem neuen Branch `carrydown/request-<request id>` an, kopiert nur die freigegebenen Dateien und den Beleg und committet in Ihrem Namen. Es gibt die Befehle für den Push und `gh pr create` aus. Der Agent nennt den Branch und das Ziel und führt sie erst nach Ihrem Ja aus, weil das Pushen und das Erstellen des Pull Requests für das Entwicklungsteam ein eigener Schreibvorgang sind.

Wenn sich etwas ändert, nennt `release.py diff --root .` die Arbeitspakete, die eine Änderung berührt, und es folgen ein neues `preview`, `prepare` und eine neue Freigabe. Um die aktive Anfrage zu beenden, führen Sie `release.py withdraw --root . --reason <code>` und `--apply` aus, geben die Zustandsänderung auf dieselbe Weise frei und führen dann `release.py export-state --root . --apply` aus, um den abschließenden Beleg zu veröffentlichen. [Plan oder Veröffentlichung wiederherstellen](recovery.md#eine-unterbrochene-freigabe-fortsetzen) erklärt, wie Sie jeden Schritt nach einer Unterbrechung fortsetzen.

Mindestzugriff auf GitHub für diese Befehle:

| Befehl | Benötigter Zugriff |
| --- | --- |
| `doctor`, `approve --github`, `export`, `export-state` auf dem Weg mit „Nein“ | Der oben genannte schreibgeschützte Token für die Prüfungen. Ihre Git-Zugangsdaten mit Schreibzugriff auf das Staging-Repository, um den Kandidaten-Branch zu pushen. |
| Den Export-Branch pushen und den Pull Request für das Entwicklungsteam öffnen | Ihre Git-Zugangsdaten mit Schreibzugriff auf das Entwicklungs-Repository und Ihre eigene Anmeldung bei `gh`, um den Pull Request zu erstellen. |
| Issues und das Board mit `carrydown-plan-to-github` veröffentlichen | Der Token aus [dem Leitfaden für Planverantwortliche](plan-owner-guide.md#das-token): Issues read and write, Metadata read sowie Projects read and write. |

## Wer welches Zugangsmerkmal besitzt

| Zugangsmerkmal | Wo es liegt | Was es kann |
| --- | --- | --- |
| Der Token der planverantwortlichen Person | Auf deren Rechner, nie in einem Repository | Die oben genannten Fakten lesen. Die Git-Zugangsdaten der planverantwortlichen Person pushen Kandidaten-Branches in das Staging. |
| Der Schlüssel der Prüfer-App | Nur in den Secrets des Tooling-Repositorys | Inhalte und Pull Requests registrierter Repositorys lesen und Prüfungen schreiben. |
| Der `GITHUB_TOKEN` des Staging-Workflows | Im Actions-Lauf des Staging-Repositorys | Inhalte lesen und Pull Requests schreiben, damit er eine Anfrage öffnen kann. Sonst nichts. |
| Entwicklungs-Repositorys | Nichts | Sie enthalten keinen Prüfer-Workflow und kein Prüfer-Secret. Der Doctor prüft das. |

## Grenzen, die Sie Ihren Prüfenden nennen sollten

- **Fünf Minuten sind ein gewünschter Abstand, keine Frist.** GitHub dokumentiert, dass geplante Läufe sich verzögern oder ausfallen können. Eine Administratorin oder ein Administrator kann den Workflow mit Run workflow von Hand starten, und ein optionaler, von der Organisation betriebener Webhook kann einen früheren Lauf anfordern. Keines von beiden beseitigt Warteschlangen oder die unten beschriebene Wettlaufsituation.
- **Eine erfolgreiche Prüfung kann ihre Eingaben überdauern.** GitHub lässt einen alten Erfolg nicht ablaufen. Hält der Zeitplaner an, kann ein alter Erfolg weiterhin einen Merge erlauben. Die Prüfung des Scan-Zustands lässt Schreibvorgänge auf Seiten der planverantwortlichen Person verweigern, wenn der Prüfer veraltet ist. Einen bereits vorhandenen Erfolg macht sie nicht ungültig.
- **Der Zustand kann sich zwischen einer Abfrage und einem Merge ändern.** Die Referenzbereitstellung verspricht eine Überprüfung an den beobachteten Revisionen. Sie verspricht keine fortlaufende Autorisierung und keinen sofortigen Widerruf im Moment des Merges. Eine Organisation, die eine aktuelle Autorisierung genau beim Merge durchsetzen muss, muss einen eigenen vertrauenswürdigen Merge-Controller bereitstellen. Diese Bereitstellung gibt nicht vor, einer zu sein.
- **Ein Zurückziehen erreicht das Entwicklungsteam erst, wenn die Aktualisierung des Belegs gemergt ist.** Der Zustand im Staging ist für Schreibvorgänge der planverantwortlichen Person sofort maßgeblich. Das Entwicklungsteam erfährt ihn aus den Belegen auf seinem abgerufenen Standard-Branch.
- **Laufzeitisolation wird bestätigt, nicht bewiesen.** Die Tests belegen, dass ein Klon des Entwicklungsteams keinen Verweis auf den Arbeitsbereich und keinen zurückgehaltenen Text enthält. Sie belegen nicht, dass der Agent einer Entwicklerin oder eines Entwicklers einen Ordner nicht lesen kann, der nur der planverantwortlichen Person gehört. Die Bestätigung zur Laufzeitisolation hält die Aussage einer Administratorin oder eines Administrators über die reale Umgebung fest.

## Abnahme auf dem echten GitHub

Die Tests mit nachgebildeter API decken die Logik jedes unten genannten Punkts ab. Sie können nicht zeigen, wie GitHub Prüfungen zählt oder welche Identität die Anfrage verfasst hat, deshalb ist dieser Lauf der Abnahmeschritt für den privaten Weg. Die planverantwortliche Person führt ihn erst aus, nachdem sie ihn ausdrücklich autorisiert hat. Verwenden Sie eine eigene Testorganisation, einen fiktiven Kandidaten, eine einzige menschliche planverantwortliche Person, die echte App und die exportierten Rulesets. Löschen Sie keine Ressource, die der Lauf erstellt.

Führen Sie diese Schritte in der angegebenen Reihenfolge aus und halten Sie das Ergebnis jedes Schritts in der Tabelle fest.

1. Richten Sie das Tooling-Repository, die App, das Staging-Repository und das Entwicklungs-Repository wie oben beschrieben ein. Führen Sie den Live-Doctor aus. Jede Komponente muss überprüft sein.
2. Bereiten Sie einen fiktiven Kandidaten vor, geben Sie ihn mit `release.py approve --root . --github --apply` frei und bestätigen Sie, dass der Anfrage-Pull-Request von der Actions-Identität geöffnet wurde und nicht von der planverantwortlichen Person.
3. Stimmen Sie als planverantwortliche Person dem letzten Head zu. Pushen Sie einen weiteren Commit und bestätigen Sie, dass die Zustimmung als veraltet verworfen wird. Stimmen Sie dem neuen Head erneut zu.
4. Bestätigen Sie, dass `require_last_push_approval` ausgeschaltet ist und dass die planverantwortliche Person, die den Branch gepusht hat, ihm zustimmen kann.
5. Bestätigen Sie, dass `carrydown-staging-verifier` erst nach der autorisierten Prüfung des letzten Heads besteht und vorher scheitert.
6. Mergen Sie mit einem Merge-Commit. Bestätigen Sie, dass die Aktivierung stattgefunden hat: Die Anfrage ist aktiv, und `release.py export` akzeptiert sie.
7. Exportieren Sie, öffnen Sie den Pull Request für das Entwicklungsteam und bestätigen Sie, dass `carrydown-release-verifier` besteht. Ändern Sie dann ein Byte einer exportierten Datei und bestätigen Sie, dass die Prüfung scheitert.
8. Bereiten Sie einen Ersatz vor, geben Sie ihn frei, mergen Sie ihn und bestätigen Sie, dass die erste Anfrage in einem Schritt abgelöst wird und die Belege im Entwicklungs-Repository aktualisiert werden.
9. Ziehen Sie die aktive Anfrage zurück. Bestätigen Sie, dass der Pull Request, der nur den Beleg enthält, besteht und dass eine Veröffentlichung von Inhalt weiterhin verweigert wird.
10. Halten Sie den geplanten Workflow an, warten Sie länger als `check_health_max_age_seconds` und bestätigen Sie, dass der Doctor den Scan-Zustand als fehlend meldet. Starten Sie den Workflow wieder.

Drei Fakten, die Sie vor dem Lauf einplanen sollten:

- **Ein zweites GitHub-Konto.** Die Pull Requests für das Entwicklungsteam in den Schritten 7 bis 9 brauchen ein zweites Konto mit Schreibzugriff auf das Entwicklungs-Repository, um ihnen zuzustimmen und sie zu mergen. Das Entwicklungs-Ruleset verlangt eine zustimmende Prüfung, die planverantwortliche Person öffnet diese Pull Requests, und GitHub lässt niemanden dem eigenen Pull Request zustimmen.
- **Das Tooling-Ruleset kommt zuletzt.** Aus demselben Grund wird in diesem Lauf das Ruleset, das den Standard-Branch des Tooling-Repositorys schützt, am Ende von Schritt 5 der Organisationseinrichtung erstellt, nachdem der Prüfer-Commit, die Registrierung und die Bestätigungen gemergt sind, nicht in Schritt 1. Mit nur einem Menschen ließe sich ein geprüfter Pull Request im Tooling-Repository vorher nicht freigeben. Der Endzustand ist der, den die Schritte der Organisationseinrichtung beschreiben.
- **Veröffentlichen Sie im Lauf ein Board.** Ein Lauf, der kein Board veröffentlicht, registriert nur das Ziel `engineering`. Nehmen Sie deshalb ein Board-Ziel auf, um jede Prüfung zu durchlaufen.

Halten Sie die Ergebnisse in dieser Tabelle fest.

| Punkt | Eintrag |
| --- | --- |
| Datum des Laufs | |
| Plattform und Tarif | |
| Repository-Kennungen (Tooling, Entwicklung, Staging) | |
| App-Kennung und Berechtigungen | |
| Ruleset-Kennungen und ihre Einstellungen | |
| Anfrage von der Actions-Identität geöffnet (Schritt 2) | |
| Zustimmung der planverantwortlichen Person und Verwerfen veralteter Prüfungen (Schritt 3) | |
| Einstellung zur letzten pushenden Person ausgeschaltet (Schritt 4) | |
| Ergebnisse der Staging-Prüfung (Schritt 5) | |
| Aktivierung durch Merge (Schritt 6) | |
| Ergebnisse der Entwicklungs-Prüfung (Schritt 7) | |
| Ersatz (Schritt 8) | |
| Zurückziehen nur mit Beleg (Schritt 9) | |
| Scan-Zustand und Verhalten des Zeitplaners (Schritt 10) | |
| Bereinigte Prüfergebnisse (nur Kennungen und Grundcodes) | |

### Mit dem Runner ausführen

Das Repository enthält einen Runner für diesen Abschnitt: `tests/acceptance/live_github_run.py`. Er deckt die sieben Schritte der Organisationseinrichtung und die zehn Abnahmeschritte oben in dieser Reihenfolge ab. Er erledigt, was ein Programm erledigen kann, hält an, wo ein Mensch gebraucht wird, prüft jedes Ergebnis über `gh api` und hängt pro Schritt einen Datensatz an eine Datei an. Er braucht das Befehlszeilenwerkzeug `gh`, angemeldet als Eigentümer der Wegwerf-Organisation. Er liest, druckt oder protokolliert nie einen Token, er löscht nie eine Ressource, und er verweigert eine Organisation, sofern Sie nicht `--throwaway` angeben.

```bash
python3 tests/acceptance/live_github_run.py doctor --org NAME
python3 tests/acceptance/live_github_run.py plan
python3 tests/acceptance/live_github_run.py run --org NAME --throwaway --record run.jsonl --apply
python3 tests/acceptance/live_github_run.py render --record run.jsonl
```

`doctor` gibt aus, welche Voraussetzungen überprüft sind. `plan` führt die 17 Schritte auf und kennzeichnet, welche automatisch ablaufen und welche einen Menschen brauchen. `run` ohne `--apply` liest nur. Mit `--apply` schreibt es in die Wegwerf-Organisation, und die planverantwortliche Person autorisiert das zuvor ausdrücklich. Der Lauf hält an jedem menschlichen Schritt an, gibt aus, was zu tun und was zu bestätigen ist, wartet, bis Sie die Eingabetaste drücken, und prüft den Zustand erneut, bevor er weitermacht. Diese Schritte sind: die Prüfer-App im Browser erstellen, sich für die Bestätigungen verbürgen, den Staging-Pull-Requests als planverantwortliche Person zustimmen sowie den Pull Requests für das Entwicklungsteam mit einem zweiten Konto zustimmen und sie mergen, weil GitHub niemanden dem eigenen Pull Request zustimmen lässt. Ein abgebrochener Lauf setzt mit demselben Befehl fort, und `--from STEP` beginnt bei einem bestimmten Schritt. `render` gibt die Tabelle oben aus den Datensätzen aus, mit denselben Zeilen in derselben Reihenfolge. Fügen Sie sie anstelle der Tabelle ein. Eine Zeile ohne Datensatz sagt das.
