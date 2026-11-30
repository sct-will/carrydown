# Plan oder Veröffentlichung wiederherstellen

Eine Wiederherstellung beginnt mit einer konkreten Vorschau. Lokale Reparaturen schreiben nur mit `--apply`. Reparaturen auf GitHub verlangen zusätzlich für jeden Lauf eine eigene Freigabe. Sie löschen oder schließen nie doppelte Issues. Verantwortliche Personen, Termine, Umfang und Reihenfolge bleiben bei der planverantwortlichen Person.

## Eine Projektaktualisierung fortsetzen

Wenn eine Aktualisierung eines bestehenden Projekts angehalten hat, weil die Sitzung endete, eine Prüfung fehlschlug oder ein Veröffentlichungsschritt unterbrochen wurde, sagen Sie:

> Resume the project update.

(Auf Deutsch: Setze die Projektaktualisierung fort.)

Wenn Sie sich an diesen Satz nicht erinnern oder nicht wissen, ob eine Aktualisierung angehalten hat, fragen Sie "What's next?" (Wie geht es weiter?), und der Agent sagt Ihnen, wo das Projekt steht.

Sie brauchen keine Kennung, keinen Befehl und keinen Dateinamen. Der Agent findet den gespeicherten Vorschlag oder die unvollendete Veröffentlichung, prüft erneut, dass sich die Quellen und Entwürfe seit Ihrer Prüfung nicht geändert haben, und fährt mit der Arbeit fort, die nachweislich noch aussteht. Er stellt Ihnen nur dann eine Frage, wenn mehr als eine folgenreiche Entscheidung offen ist. Hat sich während der Pause eine Quelle oder ein Entwurf geändert, bewertet der Agent den betroffenen Teil neu und sagt Ihnen, was sich geändert hat. Er wendet keinen alten Vorschlag auf neueren Inhalt an.

Nichts, was Sie angenommen haben, geht verloren, wenn eine Aktualisierung anhält. Angenommene Änderungen an Entwürfen bleiben in Ihren Entwürfen, und der nicht abgeschlossene Teil bleibt als ausstehend sichtbar.

**Ein Fehler berechtigt weder zu einem Zurücksetzen noch zu einer erzwungenen Freigabe, einem blinden neuen Versuch oder dem Entfernen menschlicher Arbeit.** Der Agent löscht keine Issues, Labels, Projekte oder Repositorys, und er bewahrt menschliche Kommentare und Text außerhalb der verwalteten Teile eines Issues. Wurde ein verwalteter Teil seit der Veröffentlichung auf GitHub geändert, hält der Lauf an und bittet um Ihre Entscheidung.

### Wo eine Projektaktualisierung stehen kann

Jeder der sechs Zustände wird einzeln gemeldet, mit einem seiner zwei Werte: Abgleich der Entwürfe (angenommen oder noch nicht angenommen), Release (freigegeben oder noch nicht freigegeben), Aktualisierung des Entwicklungs-Repositorys (ausstehend oder verfügbar), Aktualisierungen der Issues (ausstehend oder überprüft), Aktualisierungen des Boards (ausstehend oder überprüft) und Handlungsbedarf im Entwicklungsteam (erforderlich oder keiner). Die Tabelle zeigt den Wert, auf den als Nächstes etwas folgen muss. Der Agent sagt nicht „auf dem neuesten Stand“, solange ein erforderlicher Schritt aussteht, und er behauptet nicht, dass jede Entwicklerin und jeder Entwickler die Aktualisierung erhalten oder verstanden hat.

| Zustand | Was er bedeutet | Was als Nächstes geschieht |
| --- | --- | --- |
| Abgleich der Entwürfe: angenommen | Sie haben die vorgeschlagenen Änderungen an Plan und Spezifikationen angenommen. Noch ist nichts freigegeben oder veröffentlicht. | Sagen Sie "Put the plan on GitHub." (Stelle den Plan auf GitHub.) Der Veröffentlichungs-Skill zeigt eine Vorschau der Release und bittet um Ihre Freigaben. |
| Release: freigegeben | Die Release ist für ihr Publikum und ihre Zielorte freigegeben. Die frühere Release bleibt aktiv, bis die neue es ist. | Die exportierten Dateien werden committet und gepusht, dann folgen die Aktualisierungen von Issues und Board. |
| Aktualisierung des Entwicklungs-Repositorys: ausstehend | Die freigegebenen Dateien sind noch nicht auf dem Branch, den das Entwicklungsteam abruft. | Der Agent prüft den Branch, nennt die Dateien und bittet um Ihre Freigabe, sie zu committen und zu pushen. Bis dahin sieht das Entwicklungsteam die Aktualisierung nicht. |
| Aktualisierungen der Issues: ausstehend | Einige Aktualisierungen von Issues sind nicht geschrieben oder nicht zurückgelesen. | Fortsetzen. Aktualisierungen, die zurückgelesen wurden und übereinstimmen, werden übersprungen, und nichts wird doppelt erstellt. |
| Aktualisierungen des Boards: ausstehend | Die Felder des Boards stimmen noch nicht mit dem Plan überein. | Fortsetzen. Das Board wird getrennt von den Issues überprüft. |
| Handlungsbedarf im Entwicklungsteam: erforderlich | Die Aktualisierung ist veröffentlicht, und eine Entwicklerin oder ein Entwickler muss sie prüfen. | carrydown benachrichtigt niemanden. Der nächste Lauf der Prüfung zum Arbeitspaket zeigt der betroffenen Person die freigegebene Änderung. Sie prüft, was sich geändert hat, und bewertet den Implementierungsplan neu, bevor sie weitermacht. |

Die technischen Wiederherstellungen hinter diesen Zuständen stehen unter [Eine unterbrochene Freigabe fortsetzen](#eine-unterbrochene-freigabe-fortsetzen) und [Veröffentlichte Issues und das Board abgleichen](#veröffentlichte-issues-und-das-board-abgleichen).

### Wenn ein früherer Quellen-Checkpoint fehlt

Eine Aktualisierung vergleicht die neuen Quellen mit den Quellfassungen, die Sie zuletzt geprüft haben. Diese Fassungen werden privat aufbewahrt, in Ihrem privaten Arbeitsbereich. Sind sie nicht dort, weil der Arbeitsbereich verschoben wurde oder eine frühere Prüfung sie nie festgehalten hat, sagt der Agent:

> Ein früherer vollständiger Quellen-Checkpoint ist nicht verfügbar. Prüfen Sie die aktuellen Quellen, um einen anzulegen. Frühere, nicht zitierte Änderungen lassen sich nicht automatisch bewerten.

Dieser Satz meint genau, was er sagt. Der Agent kann weiterhin die Zitate verwenden, die der Plan festhält, und Sie können die aktuellen Quellen prüfen, damit spätere Änderungen eine Vergleichsgrundlage haben. Was sich in der Vergangenheit außerhalb dieser Zitate geändert hat, kann er nicht ermitteln. Das Löschen von Roheingaben oder das Leeren eines Arbeitsbereichs bringt die fehlende Historie nicht zurück. Bewahren Sie den Arbeitsbereich und seine Sicherungen daher nach den Aufbewahrungsregeln Ihrer Organisation auf.

## Lokale Identitäten und Quellenverweise reparieren

Der Agent führt diese Befehle im Stammverzeichnis des Projekts aus und zeigt Ihnen jede Vorschau. Sie sind aufgeführt, damit Sie sehen, was geschieht. `<skill>` ist einer der beiden installierten carrydown-Skill-Ordner.

```bash
python3 <skill>/scripts/plan_repair.py --root .
python3 <skill>/scripts/plan_repair.py --root . --apply
```

Die Vorschau führt geänderte Einträge, betroffene Verweise und einen Plan-Diff auf. Genau identische Personen, Tracks, externe Pakete und Prüfpunkte werden zusammengeführt. Doppelte Anzeigenamen erhalten ihre vorhandenen Track-Kennungen. Kennungen externer Pakete werden eindeutig, ohne dass sich Kennungen von Arbeitspaketen ändern. Verschiedene Personen erhalten Kennungen aus ihren Namen. Verschiedene Tracks erhalten Kennungen aus ihren Bezeichnungen. Die Zuständigkeit ändert sich nur, wenn genau ein Kandidat zum Track des Pakets passt. Mehrdeutige Track-Verweise bleiben Entscheidungen.

Verschiedene Prüfpunkte am selben Datum verlangen die Bestätigung eines zusammengeführten Prüfpunkts. Sein vorgeschlagener Name und seine gemeinsame Prüfung bewahren beide Einträge. Sein Datum bleibt gleich. Die Frage und die bestätigte Aktion nennen jeden betroffenen Verweis auf einen Prüfpunkt eines Pakets und auf eine Meilenstein-Demonstration. Keine Quelle wird nur deshalb gewählt, weil sie in einer Liste zuerst steht.

Bleiben Entscheidungen offen, gibt der Befehl 1 zurück, ohne zu schreiben. Er gibt JSON-Einträge mit `path`, `question` und `options` aus und bittet dann um eine gemeinsame Entscheidung. Der Agent speichert Ihre Wahl als JSON-Zuordnung von jedem Pfad zur gewählten konkreten Option:

```json
{
  "items.1.owner": "alex-quill",
  "items.2.track": "frontend"
}
```

```bash
python3 <skill>/scripts/plan_repair.py --root . --decisions docs/repair-decisions.json
python3 <skill>/scripts/plan_repair.py --root . --decisions docs/repair-decisions.json --apply
```

Verwenden Sie genau den Wert, der in einer Option ausgegeben wird, bei einem zusammengeführten Prüfpunkt das gesamte Objekt. Die planverantwortliche Person kann stattdessen den maßgeblichen Plan bearbeiten und ausdrückliche Quellabschnitte angeben. Die nächste Vorschau prüft diesen Plan erneut.

Jedes Paket braucht im Plan einen Herkunftsnachweis. Eine Zeile in einer Spezifikation allein erfüllt diese Anforderung nicht. Ein altes `ground_truth`-Zitat wird umgewandelt, wenn es eine geprüfte Quelle nennt oder die ausdrücklich eingestellte alte Hauptquelle verwendet. Es muss eine ausdrückliche Abschnittsangabe enthalten, etwa `Sections 3.1, 3.2`, und jeder Abschnitt muss eine Überschrift in dieser lesbaren Quelle sein. Eine Versionsnummer, eine Paketkennung oder eine Zahl im Fließtext ist kein Abschnittszitat.

Eine Spezifikation kann nur dann als Nachweis für die Wiederherstellung dienen, wenn sie eine geprüfte Quelle und ausdrückliche Abschnitte nennt. Ohne belegbare Abschnitte schlägt die Vorschau eine Abdeckung `whole document` vor, die die planverantwortliche Person bestätigt. Unbekannte Quellen, unlesbare Quellen und leere Verweise brauchen eine Entscheidung. Wiederholte Quellenverweise werden zusammengeführt, ohne dass unterschiedliche Abschnitte verloren gehen. Unlesbare Quellen werden nie automatisch übernommen.

Apply schreibt zuerst den maßgeblichen Plan. Es validiert den Plan, aktualisiert die Kopfzeilen der Spezifikationen und den generierten Planungstext, aktualisiert vorhandene Verweise im Entwickler-Skill und führt das vollständige Prüfskript aus. Verbleibende Probleme ergeben einen Rückgabewert ungleich null. Formatierung und Kommentare werden durch eine normalisierte Darstellung in der unterstützten YAML-Teilmenge ersetzt. Prüfen Sie deshalb den Diff, bevor Sie anwenden. Eine wiederholte Reparatur nimmt keine weiteren Änderungen am maßgeblichen Plan vor.

Beide Skills enthalten `plan_repair.py`, `scaffold_spec.py` und `generate_dev_skill.py`, weil die Wiederherstellung vorhandenes, lokal generiertes Material aktualisiert. Der erste Skill veröffentlicht weiterhin nie. Der Veröffentlichungs-Skill enthält die Gerüstvorlagen, die für die Wiederherstellung nötig sind. Die Bibliothek des Prüfskripts im Beispiel erhält dieselben Validierungsänderungen über die Synchronisierung der Dateien.

## Die Identität von GitHub-Issues klären

Die Skripte speichern überprüfte Zuordnungen von Repository, Issue-Nummer und Issue-Kennung in `docs/spec/github-issues.json`, und zwar nur beim Anwenden. Bewahren Sie diese Datei zusammen mit dem Plan auf. Eine Zuordnung wird bei jedem Lauf überprüft. Andernfalls vergleichen die Skripte alle passenden Markierungen und alten Titel. Ein Duplikat wird nur übernommen, wenn genau ein Kandidat maßgeblichen verwalteten Inhalt und maßgebliche Metadaten hat. Die Reihenfolge der Issue-Nummern entscheidet nie über die Identität.

Bei Gleichstand wird eine Tabelle mit Markierung, Titel, Zustand, Labels und zugewiesenen Personen ausgegeben. Wählen Sie ein Issue mit `--select-issue WI-01=123`, sehen Sie sich die Vorschau an und bitten Sie dann um Freigabe, bevor Sie `--apply` hinzufügen. Die Vorschau nennt jede doppelte Markierung, die durch einen Hinweis auf ein nicht passendes Duplikat ersetzt würde. Kommentare, menschlicher Text, Labels und der Zustand des Issues bleiben erhalten. Der Befehl zur Reparatur der Metadaten akzeptiert dasselbe Auswahl-Flag.

## Veröffentlichte Issues und das Board abgleichen

```bash
python3 <skill>/scripts/github_sync.py --root . --reconcile
python3 <skill>/scripts/github_sync.py --root . --reconcile --apply
python3 <skill>/scripts/github_sync.py --root . --verify
python3 <skill>/scripts/github_project.py --root .
python3 <skill>/scripts/github_project.py --root . --apply
python3 <skill>/scripts/github_project.py --root . --verify
```

Jedes Anwenden braucht eine eigene Vorschau und Freigabe. Jeder Befehl führt zuerst die Vorabprüfung des Zielorts aus, die einen Zielort verweigert, dessen Publikum die freigegebene Release nicht zulässt, etwa ein öffentliches Repository für eine Release, die für die Leser des Repositorys freigegeben wurde. Es gibt kein Flag, das sie außer Kraft setzt. Die Überprüfung der Issues vergleicht bei jedem Issue Titel, verwalteten Text und Links, Markierung, erforderliche Labels, geplante zugewiesene Person, übergeordnetes Issue und den maßgeblichen Zustand. Berichte enthalten Kennung des Arbeitspakets, Issue-Nummer, erwarteten Wert und tatsächlichen Wert. Offen und geschlossen sind gültig, sofern ein Paket nicht ausdrücklich `state` angibt. Fremde Labels und zugewiesene Personen bleiben erhalten. Fremde untergeordnete Issues unter einem Meilenstein bleiben erhalten und blockieren die Überprüfung nicht. Das übergeordnete Issue jedes erwarteten Arbeitspakets muss weiterhin zu seinem geplanten Meilenstein passen.

Neue Issue-Texte haben verwaltete Start- und Endkommentare. Der Abgleich ändert diesen Bereich und bewahrt den Text außerhalb davon. Alte Issue-Texte haben keine verlässliche Grenze der Zuständigkeit. Weicht ihr Inhalt ab, bewahrt der Abgleich den gesamten bisherigen Text unter `Preserved existing issue text` und setzt zugleich den maßgeblichen verwalteten Bereich ein. Menschliche Kommentare werden nie umgeschrieben.

Das Anwenden auf das Board stellt fehlende Mitgliedschaften und verwaltete Felder wieder her. Es fügt fehlende Track-Optionen hinzu und bewahrt dabei fremde Kennungen, Namen, Farben und Beschreibungen. Vorhandene Optionskennungen werden in die Aktualisierung aufgenommen, wie es die [GitHub-Eingabereferenz](https://docs.github.com/en/graphql/reference/projects#projectv2singleselectfieldoptioninput) verlangt, damit vorhandene Werte der Einträge zugeordnet bleiben. Optionsnamen werden ohne Beachtung der Groß- und Kleinschreibung abgeglichen. Optionen, die sich nur in der Schreibweise unterscheiden, brauchen vor einem neuen Versuch eine ausdrückliche Umbenennung. Das Feld wird nach der Änderung erneut gelesen, um neue und vorhandene Optionskennungen zu überprüfen. Änderungen an den Iterationen der Arbeitseinheiten brauchen weiterhin `--reconfigure-iterations`.

Verbindungen für Projekt, Feld, Ansicht, Eintrag, Eintragswert und verschachteltes Ansichtsfeld folgen den Fortsetzungs-Token bis zur letzten Seite. Ein Fehler auf einer späteren Seite nennt seine Verbindung und seinen Fortsetzungs-Token. Vorübergehend fehlgeschlagene Lesevorgänge und idempotente Feldzuweisungen werden eine begrenzte Anzahl von Malen wiederholt. Dazu gehören das Ersetzen der Iterationen der Arbeitseinheiten, Repository-Links sowie Zuweisungen von Ansichtsnamen oder sichtbaren Feldern. Fehler bei Arbeitseinheiten nennen das Projekt, das Feld und die beabsichtigte Iterationskonfiguration. Fehler bei Feldern von Einträgen nennen das Issue, das Feld und den beabsichtigten Wert. Erstellvorgänge werden nie blind wiederholt. Erfolgreiche Teilaktualisierungen bleiben bestehen. Neue Läufe reparieren nur die verbleibenden Abweichungen.

Beide Wege des Anwendens überprüfen nach dem Schreiben und geben bei erforderlichen Abweichungen einen Wert ungleich null zurück. Führen Sie beide Überprüfungsbefehle aus: Jeder deckt seine eigene Veröffentlichungsfläche ab. Gruppierung, Sortierung und Workflows der Ansichten brauchen weiterhin die manuellen Klicks, die der Board-Befehl ausgibt.

## Eine unterbrochene Freigabe fortsetzen

Eine Release hat fünf Stellen, an denen sie anhalten kann. Jede wird über die Anfrage-Kennung und die Ereignis-Kennung fortgesetzt, die die Befehle ausgeben, nie durch eine Neuerzeugung. Der Agent führt den angehaltenen Befehl erneut aus, nachdem Sie dessen Probelauf (Dry Run) gelesen haben. Jeder Befehl wiederholt zuerst seine Prüfungen, sodass ein neuer Versuch keine fehlgeschlagene Überprüfung überspringen kann.

Keine dieser Wiederherstellungen löscht eine Ressource, erzwingt eine Aktivierung, erzeugt freigegebene Bytes neu, um eine Abweichung zu beseitigen, oder umgeht eine fehlgeschlagene Überprüfung. Version 1 hat keinen solchen Befehl, und eine Verweigerung mit einem Grundcode bedeutet, dass der Prozess von diesem Zustand aus nicht weitermachen darf. In diesem Fall bereiten Sie eine neue Anfrage vor.

| Wo es angehalten hat | Was zutrifft | Wie es weitergeht |
| --- | --- | --- |
| **Upload des Kandidaten.** Der Push in das private Staging-Repository wurde unterbrochen, oder das Warten auf den Pull Request hat die Zeit überschritten. | Der Kandidat ist privat und ausstehend. Er ist nicht freigegeben. Eine Zeitüberschreitung gibt `candidate uploaded; approval request pending` aus. | Der Agent führt `release.py approve --root . --request <request id> --github --apply` erneut aus, mit der Anfrage-Kennung, die der Befehl ausgegeben hat. Er findet den vorhandenen Branch `request/<request id>` und dessen Pull Request und öffnet keine zweite Anfrage. Einen vorhandenen Branch mit anderem Inhalt verweigert er, und er führt nie einen Force-Push aus. Der Aktivierungsstapel ist gespeichert, sodass ein neuer Versuch dasselbe Ereignis hochlädt. |
| **Ausstehende Prüfung.** Der Pull Request ist offen, und niemand hat ihm zugestimmt. | Nichts ist freigegeben. Der Export verweigert (`approval-not-found` oder `approver-not-authorized`). Die Staging-Prüfung bleibt rot, bis eine autorisierte Prüfung der letzten Revision vorliegt. | Prüfen Sie die letzte Revision in GitHub, stimmen Sie zu und mergen Sie sie mit einem Merge-Commit. Ein nach Ihrer Prüfung hinzugefügter Commit verwirft sie, und Sie stimmen der neuen Revision zu. Danach exportiert der Agent. |
| **Export.** Das Kopieren in das Entwicklungs-Repository hat angehalten. | Die Freigabe im Staging ist unverändert. Eine teilweise Kopie gibt im Entwicklungs-Repository nichts frei, und der Prüfer prüft das Ergebnis. | Der Agent führt `release.py export --root . --request <request id> --apply` erneut aus. Bereits übereinstimmende Dateien werden übersprungen, sodass keine Duplikate entstehen. Auf dem gemeinsamen Weg hält eine Datei, die Sie seit der Release bearbeitet haben, den Vorgang mit `working-copy-differs` an. Auf dem privaten Weg entfernt er nur einen übrig gebliebenen Branch, der genau auf den Basis-Commit zeigt, und beginnt in einer sauberen, isolierten Kopie neu. Einen fremden vorhandenen Branch verweigert er. Ein fehlender Snapshot des Arbeitsbereichs wird aus den überprüften Staging-Objekten neu aufgebaut. |
| **Veröffentlichung.** `github_sync.py` oder `github_project.py` hat nach einigen Schreibvorgängen angehalten. | Das Journal im Arbeitsbereich, `publication/<request id>.journal.json`, hält jedes Ziel als begonnen oder abgeschlossen fest, mit dem Digest dessen, was gesendet wurde. | Der Agent führt denselben Befehl erneut aus. Er überprüft die Freigabe erneut, liest jedes abgeschlossene Ziel zurück und überspringt die übereinstimmenden. Er erstellt nichts doppelt. Wurde ein verwaltetes Feld auf GitHub geändert, hält er mit `target changed since publication: <key>` für Ihre Entscheidung an und schreibt es nie um. |
| **Zustand des Belegs.** Ein Ersatz oder ein Zurückziehen wurde im Staging gemergt, aber die Aktualisierung des Belegs hat das Entwicklungs-Repository nicht erreicht. | Der Zustand im Staging ist für Schreibvorgänge der planverantwortlichen Person sofort maßgeblich, und jeder Veröffentlichungsweg für Inhalte verweigert eine zurückgezogene Anfrage. Das Entwicklungsteam erfährt den neuen Zustand erst, wenn der Beleg den Standard-Branch erreicht, den es abruft. | Der Agent führt `release.py export-state --root . --request <request id> --apply` erneut aus. Er erzeugt nur Belege neu, die bereits veröffentlicht waren, und erstellt kein neues Ereignis. Er schreibt sonst nichts, und eine Spezifikation, die einer reinen Zustandsänderung hinzugefügt wird, wird verweigert. Bis der Pull Request, der nur den Beleg enthält, gemergt ist, sagen Sie, dass die Weitergabe aussteht. Ein offener Pull Request oder ein Klon ohne Netzverbindung zeigt die Änderung nicht. |

Braucht derselbe Inhalt nach einem Zurückziehen oder für ein anderes Publikum eine zweite Freigabe, ist das eine neue Anfrage mit einer frischen Nonce. Sie verwendet die alte nicht wieder, und die alte abgeschlossene Historie bleibt bestehen.

## Token-Quellen sicher halten

`github_token.py --from-file PATH --delete-after --repo owner/name` löscht nur die ausdrücklich genannte reguläre Datei, und zwar erst, nachdem Authentifizierung, Repository-Zugriff und Berechtigungsprüfungen bestanden sind. Es weist symbolische Links und Verzeichnisse zurück und prüft die Identität der Datei vor dem Löschen erneut. Eine Umgebungsvariable ist nie ein Ziel des Löschens. Bei Fehlern bleibt die Quelle erhalten, und es wird gemeldet, dass sie erhalten blieb.

Fein abgestufte Schreibberechtigungen lassen sich über die schreibgeschützte API nicht alle belegen. In diesem Fall wird das automatische Löschen verweigert. Klären Sie die Berechtigungen mit der planverantwortlichen Person und löschen Sie die Quelle nach erfolgreicher Veröffentlichung von Hand. Standardmäßig bleibt sie erhalten.

## Offline-Tests ausführen

```bash
python3 scripts/selftest.py
python3 scripts/lint_prose.py
python3 scripts/check_specs.py --root sample/expense-approvals --report
python3 -m unittest discover -s tests -v
python3 scripts/sync_skill_assets.py --check
```

Die Testsuite verwendet getrennte temporäre Projekte und nachgebildete REST- und GraphQL-Antworten. Die Continuous Integration (CI) führt den Selbsttest bei jedem Push auf `main` und nächtlich mit Python 3.9 und dem aktuellen stabilen Python auf Ubuntu, macOS und Windows aus, und bei einem Pull Request auf Ubuntu mit Python 3.9 und auf Windows mit dem aktuellen Python. Diese Testsuite läuft in den Zellen für Ubuntu und macOS. Sie wurde noch nicht auf Windows portiert. Die Tests decken Pfadtrenner, Unicode, Zeilenumbrüche, temporäre Dateien, Paginierung, Identitätsentscheidungen, Abgleich, Berechtigungsfehler, neue Versuche und das Aufbewahren von Token ab.

Tests mit echten Änderungen auf GitHub bleiben optional. Eine planverantwortliche Person kann sie in einem privaten Wegwerf-Repository freigeben, nachdem sie den genauen Probelauf geprüft hat. Halten Sie den Token außerhalb des Projekts. Die Standardsuite führt sie nie aus.

Der standardmäßige Prosa-Lint umfasst versionierte Kandidaten und nicht versionierte, nicht ignorierte Kandidaten. Ignorierte Entwurfsdateien können ihn nicht scheitern lassen. Ausdrücklich genannte Dateinamen funktionieren auch bei ignorierten Dateien. `--all` schließt ignorierte Kandidaten ein, aber Ordner für Builds, Abhängigkeiten und virtuelle Umgebungen aus. Außerhalb von Git werden Pfade mit denselben Ordnerausschlüssen sortiert. Jeder Befund nennt Datei und Zeile.
