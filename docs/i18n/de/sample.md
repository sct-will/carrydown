# Beispiel: Spesenfreigaben

Ein KI-Agent plant das Projekt um echte Personen herum und trägt dann die Architektur in jedes Issue und zum Coding-Agenten jeder Entwicklerin und jedes Entwicklers. Zwei Skills installieren Sie, ein Skill wird für Ihre Entwicklerinnen und Entwickler generiert.

Wenn Sie das Beispiel ansehen möchten, ohne die Dateien zu öffnen, lesen Sie [den Rundgang durch das Beispiel](https://carriedcontext.dev/sample/): was der Agent generiert hat, jedes Artefakt mit einem Auszug und einem Link zu seiner Datei, und eine Änderung, die durch das Projekt verfolgt wird.

Dies ist ein Beispiel. Das Projekt ist fiktiv. Die Personen, das Unternehmen und die Zahlen sind erfunden. Ersetzen Sie alles durch Ihr eigenes Material.

Es zeigt, was die beiden carrydown-Skills aus einer kurzen Ground Truth erzeugen, einschließlich des Skills, den sie für die Entwicklerinnen und Entwickler generieren. Es ist ein Projekt nach seiner Freigabe: Die planverantwortliche Person hat die Frage „Dürfen alle, die dieses Repository lesen können, alle diese Dokumente und Ihre Angaben zur Besetzung sehen?“ mit Ja beantwortet, die genauen Ergebnisse freigegeben und sie mit einem Beleg exportiert.

Dieser Ordner wird zweimal veröffentlicht. Er liegt im [carrydown-Hauptrepository](https://github.com/sct-will/carrydown) unter `sample/expense-approvals/` und ist das Stammverzeichnis des [Repositorys carrydown-sample](https://github.com/sct-will/carrydown-sample), wo die carrydown-Skripte aus diesem Plan die echten Issues und das Projektboard erstellt haben. Die README dieses Repositorys zeigt die Markdown-Fassungen und die Ausgabe des Beispiels.

## Was hier liegt

| Pfad | Was es ist | Erstellt von |
| --- | --- | --- |
| `ground-truth/architecture.md` | Das Quelldokument. Etwa acht Seiten: Kontext, Anforderungen, Architektur, zwei Governance-Regeln, ein Entwicklungsstandard, eine Notiz der Business-Analyse, Schnittstellen und Risiken. Eine öffentliche, fiktive Testvorlage. Ein echtes Projekt braucht seine Originale nicht in Git. | Die planverantwortliche Person |
| `people.yaml` | Zwei Personen mit Tracks, prozentualem Anteil (eine mit 100, eine mit 60), freien Tagen und einer beratenden Person. Eine öffentliche, fiktive Testvorlage. In einem echten Projekt liegt diese Datei im privaten Arbeitsbereich und nie in Git. | Das Interview |
| `timeline.yaml` | Startdatum, Zieldatum, 11 Wochen Arbeit, eine Pausenwoche, die außerhalb des Teams verantwortete Arbeit, Konventionen. | Das Interview |
| `docs/ground-truth/architecture.md` | Die Markdown-Fassung mit einem Abschnittsverzeichnis. In einem Projekt optional: Die Prüfungen bestehen auch ohne sie. | `render_ground_truth.py` |
| `docs/ground-truth/architecture.index.txt` | Eine Zeile pro Überschrift mit ihrer Zeilennummer. | `render_ground_truth.py` |
| `docs/spec/plan.yaml` | Der freigegebene Plan: fünf Meilensteine, neun Arbeitspakete, zwei Tracks, eine Pause, Prüfpunkte. Er enthält für die Personen IDs und Tracks und für jede Quelle nur eine ID, einen Namen und eine Version. Keinen Namen, keinen Quellpfad, keine Einstufung, keine Prüfsumme. | `release.py prepare`, aus dem Plan der planverantwortlichen Person |
| `docs/spec/README.md` | Konventionen, Zeitplan, Kommentarvorlagen und das Verzeichnis. Sie nennt keinen Quellpfad. | `scaffold_spec.py` |
| `docs/spec/m*/milestone.md` | Eine Datei pro Meilenstein: der Inhalt des Sub-Epics. | `scaffold_spec.py`, dann ausformuliert |
| `docs/spec/m*/wi-NN-*.md` | Eine Spezifikation pro Arbeitspaket. Sie zitiert Quellabschnitte als Zeilen der Form `architecture section 3.5`. | `scaffold_spec.py --stubs`, dann ausformuliert |
| `docs/context/wi-NN.md` und `wi-NN.bundle.json` | Der freigegebene Kontext jedes Arbeitspakets: der genaue Text der Abschnitte, die es zitiert, die Entscheidungen, die Konflikte auflösen, und wofür der Text verwendet werden darf, mit seinem Integritätsnachweis. | `compile_bundles.py`, über `release.py prepare` |
| `docs/release/<request id>.receipt.json` | Der öffentliche Beleg der Freigabe: ihre IDs, ihr Status, ihr Publikum, ihre Ziele, die Quellversionen und die Prüfsumme jeder Datei. Er enthält lokale Nachweise der planverantwortlichen Person, gekennzeichnet als nicht authentifiziert. | `release.py export` |
| `docs/dev/skills/expense-approvals-dev/` | Der Entwickler-Skill für dieses Projekt, mit `scripts/check_context.py`. | `generate_dev_skill.py`, der letzte Schritt von `carrydown-plan-to-github` |
| `.github/workflows/check-specs.yml` und `tools/carrydown/` | Die Prüfung in der Continuous Integration und ihre Kopie. | `scaffold_spec.py --ci` |
| `.gitignore` | Die vier Ignorierzeilen, die das Gerüst schreibt: `docs/source/`, `people.yaml`, `.carrydown/local.yaml` und `.carrydown/cache/`. | `scaffold_spec.py --init` |

Die IDs 5 und 10 fehlen absichtlich. Sie stehen für Arbeit, die der Plan nicht einplant und die außerhalb des Teams verantwortet wird (die Gewinnung des Pilotteams, die Freigabe durch die Finanzabteilung). In den Spezifikationen erscheinen sie nur als "external input" (externe Eingabe).

## Warum die Originale und die Besetzung hier liegen

Ein echtes Projekt kopiert keine Personalunterlagen und keine vertraulichen Originale in Git. Das Beispiel behält `people.yaml` und `ground-truth/architecture.md`, weil beide ausdrücklich öffentlich und fiktiv sind und weil Sie damit jeden Schritt ausführen können. `.gitignore` führt `people.yaml` so auf, wie es ein echtes Projekt tun würde, und Git verfolgt die Datei hier trotzdem, weil sie vor dieser Zeile hinzugefügt wurde.

Das freigegebene Projekt braucht sie nicht. Ein frischer Klon ohne privaten Arbeitsbereich, ohne Original, ohne Markdown-Fassung und ohne `people.yaml` besteht die Prüfung (`check_specs.py --view released`, 0 Befunde) und die Kontextprüfung der Entwicklerinnen und Entwickler (`check_context.py WI-06`, Exit-Code 0, sobald der Klon ein `origin` hat, von dem er aktualisieren kann). Die Zeile `people overlay not loaded: capacity, dates and names not checked` ist dort zu erwarten. Diese Planungsprüfungen laufen auf dem Rechner der planverantwortlichen Person, wo die Personaldatei liegt.

Die Seite der planverantwortlichen Person liegt als Testvorlage im carrydown-Hauptrepository, unter `tests/fixtures/sample-workspace/`. Sie enthält den Arbeitsplan der planverantwortlichen Person, `drafts/plan.yaml`, mit der Einstufung der Quelle (`repo-readers`), dem Pfad des Originals und der Markdown-Fassung samt ihren Prüfsummen, sowie die Freigabeunterlagen: den Snapshot, das Manifest, die Anfrage, die lokale Freigabe und das Aktivierungsereignis. `python3 tests/rebuild_sample_release.py --check` baut die gesamte Freigabe aus diesem Ordner neu und vergleicht jedes Byte.

## Ausführen

Vom Stammverzeichnis des carrydown-Hauptrepositorys aus. Das ist der Ordner, in den Sie das carrydown-Repository geklont haben, der Ordner mit `scripts/` und `sample/`: Öffnen Sie dort ein Terminal oder wechseln Sie mit `cd` hinein. Diese Befehle ändern nichts. Sie prüfen das Beispiel, berichten über seinen Plan, zeigen eine Vorschau des Renderers und der GitHub-Synchronisierung und bauen die Freigabe in einem temporären Ordner neu, um sie zu vergleichen. Keiner von ihnen braucht ein Token oder das Netzwerk.

Beginnen Sie mit der Vorschau des Renderers. Sie ist die erste Stufe eines Plans: die Ground Truth aufbereiten. Eine Markdown-Fassung ist die Markdown-Kopie eines Quelldokuments mit stabilen Abschnittsnummern, die der Plan und die Spezifikationen zitieren.

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --version 0.3 --date 2026-10-24 --dry-run
```

Der Befehl gibt aus, was er schreiben würde, und endet mit der Zeile, die besagt, dass nichts geschrieben wurde:

```text
would write docs/ground-truth/architecture.md: 344 lines, 31 headings, 0 figures
would write docs/ground-truth/architecture.index.txt
1 document(s) checked
note: docs/spec/plan.yaml is a released plan, so content_sha256 and rendering_sha256 for architecture are not recorded in it. They are recorded in the workspace plan when the project has one
Dry run: nothing was written.
```

Der Hinweis bedeutet, dass der freigegebene Plan keinen Fingerabdruck der Quelle behält. Der Arbeitsplan der planverantwortlichen Person im privaten Arbeitsbereich behält ihn, damit eine spätere Änderung an der Quelle auffällt.

Dann die anderen fünf. Die Prüfung des Beispielplans und seiner neun Spezifikationen:

```bash
python3 scripts/check_specs.py --root sample/expense-approvals
```

Dieselbe Prüfung so, wie ein frischer Klon sie sieht: der freigegebene Plan gegen seine freigegebenen Kontexte und Belege:

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --view released
```

Der Zeitplan, die Auslastungstabelle und der kritische Pfad, mit der Personaldatei für die Prüfungen von Kapazität, Terminen und Namen:

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --report --people sample/expense-approvals/people.yaml
```

Die Vorschau der GitHub-Synchronisierung, allein aus dem Plan:

```bash
python3 scripts/github_sync.py --root sample/expense-approvals --offline
```

Die Freigabe, in einem temporären Ordner neu gebaut und Byte für Byte mit dem verglichen, was das Repository enthält:

```bash
python3 tests/rebuild_sample_release.py --check
```

Die Form `--offline` von `github_sync.py` zeigt den Plan, ohne GitHub zu lesen. Wenn Sie die Freigabebefehle an einer Wegwerfkopie des Beispiels sehen möchten, mit dem Arbeitsplan der planverantwortlichen Person an seinem Platz, lesen Sie den ersten Abschnitt [des aufgezeichneten Laufs](https://github.com/sct-will/carrydown/blob/main/docs/sample-run.md) im Hauptrepository: Er zeigt `release.py release`, den einen Befehl des Ja-Wegs, als Probelauf (Dry Run) und mit `--apply`, jeweils mit seiner Ausgabe.

Der Renderer schreibt lokale Dateien, sofern Sie nicht `--dry-run` angeben: die Markdown-Fassung, ihr Verzeichnis und, in einem Arbeitsplan, die Fingerabdrücke der Quelle. Das Gerüst und der Skill-Generator schreiben lokale Dateien nur mit `--apply`. Jeder Befehl, der auf GitHub schreibt, ist ein Probelauf, bis Sie `--apply` angeben. Verwenden Sie für jeden Schreibvorgang auf GitHub ein eigenes Wegwerf-Repository, und fügen Sie `--apply` erst hinzu, wenn Sie gelesen haben, was der Befehl tun würde.

## Eine Markdown-Fassung schreiben (dies ändert das Beispiel)

Dieser Befehl schreibt Dateien in das Beispiel. Führen Sie ihn nur in einer Wegwerfkopie des carrydown-Repositorys aus, etwa in einem frischen Klon, den Sie danach löschen, nie in einer Kopie, die Sie behalten möchten. Er schreibt die Markdown-Fassung in einen eigenen Ordner, `sample/expense-approvals/my-test/`, überschreibt also nicht die mitgelieferte Markdown-Fassung und lässt den freigegebenen Plan unverändert. Git ignoriert diesen Ordner.

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --out-dir my-test/ground-truth --version 0.3
```

## Auf GitHub

Die Issues und das öffentliche Board für diesen Plan liegen im Beispiel-Repository: [seine Issues](https://github.com/sct-will/carrydown-sample/issues) und [das öffentliche Board](https://github.com/users/sct-will/projects/2). Beginnen Sie mit der Ansicht Board. Die Ansicht Roadmap zeigt erst Balken, nachdem ihre Datumsfelder einmal von Hand gewählt wurden (Complete by, und Checkpoint für Markierungen), weil das Skript sie noch nicht setzt. Dieser Klick steht in der Liste, die `github_project.py` am Ende jedes Laufs ausgibt.

## Für Ihr eigenes Projekt

[Installieren Sie carrydown](https://github.com/sct-will/carrydown/blob/main/docs/setup.md), geben Sie dann in Ihrem eigenen Projektordner Ihrem Agenten die Pfade zu Ihren Projektdokumenten und sagen Sie "Set up a project plan from these documents." (Erstellen Sie aus diesen Dokumenten einen Projektplan.) Setzen Sie "Use the carrydown-ground-truth skill." (Verwenden Sie den Skill carrydown-ground-truth.) davor, wenn der Agent den Skill nicht von selbst aufgreift. Die Dokumente können bleiben, wo sie sind. Der Agent fragt zuerst, wer sie sehen darf. Lesen Sie [wer Ihre Dokumente sehen darf](https://github.com/sct-will/carrydown/blob/main/docs/setup.md#before-you-add-documents-who-may-see-them), bevor Sie antworten.
