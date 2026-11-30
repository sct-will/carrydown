# carrydown

carrydown ist die quelloffene Referenzimplementierung der [Entwicklung mit weitergetragenem Kontext (carried-context development)](https://carriedcontext.dev). Ihr KI-Agent nutzt zwei Skills, um aus Ihren abgestimmten Projektdokumenten und den Rahmenbedingungen Ihres Teams einen zusammenhängenden Plan, Spezifikationen, GitHub-Issues und ein Projektboard zu erstellen. Außerdem generiert er einen projektspezifischen Skill für die Coding-Agenten Ihrer Entwicklerinnen und Entwickler.

- **Projektentscheidungen bleiben über alle Spezifikationen hinweg verbunden.** Der Plan und die Spezifikationen nutzen dieselben abgestimmten Quellen. Abhängigkeiten, gemeinsame Schnittstellen und Akzeptanzkriterien werden gemeinsam auf Lücken und Widersprüche geprüft.
- **Entscheidungen und Quellen erreichen jeden Coding-Agenten.** Der generierte Projekt-Skill weist den Coding-Agenten jeder Entwicklerin und jedes Entwicklers an, die freigegebene Spezifikation, die zitierten Quellenauszüge und die Projektkonventionen zu lesen, bevor er Code plant.
- **Die Übergabe bleibt stimmig, wenn sich das Projekt ändert.** Melden Sie eine geänderte Quelle oder ein Problem mit einer Spezifikation. Ihr Agent schlägt Aktualisierungen für möglicherweise betroffene Arbeit vor und behält Korrekturen der Entwicklerinnen und Entwickler, die weiterhin passen. Sie lösen Konflikte und geben Aktualisierungen vor der Veröffentlichung frei.

[![Continuous-Integration-Status](https://github.com/sct-will/carrydown/actions/workflows/ci.yml/badge.svg)](https://github.com/sct-will/carrydown/actions/workflows/ci.yml) [![Lizenz](https://img.shields.io/github/license/sct-will/carrydown?v=2)](../../../LICENSE) [![Agent Skills](https://img.shields.io/badge/Agent%20Skills-2%20skills-BC5A2E)](https://agentskills.io)

[Hier beginnen](#hier-beginnen) | [Was Sie Ihrem Agenten sagen, und wann](#was-sie-ihrem-agenten-sagen-und-wann) | [Häufige Fragen](https://carriedcontext.dev/faq/) | [So funktioniert es](#so-funktioniert-es) | [Das Beispiel erkunden](#das-beispiel-erkunden) | [Was Sie bekommen](#was-sie-bekommen) | [KI-Governance](#wie-unterstützt-carrydown-die-ki-governance) | [Mitwirken und Lizenz](#mitwirken-und-lizenz)

<br />

## Hier beginnen

**Sie beginnen einen neuen Plan?** Folgen Sie der Anleitung [carrydown installieren und den ersten Plan beginnen](setup.md), dem einen Ort, an dem Sie die Skills installieren und loslegen. Sie behandelt die Einrichtung des Computers, die Installation und das erste Gespräch mit Ihrem Agenten. Wenn Sie vor der Installation sehen möchten, was die Skills erzeugen, lesen Sie [den Rundgang durch das Beispiel](https://carriedcontext.dev/sample/). Wenn Sie die Skills bereits installiert haben, nutzen Sie die Abkürzung oben in dieser Anleitung. Der Agent stellt vor dem Start eine zusätzliche Frage: ob alle, die das Repository lesen können, alle Ihre Dokumente und Angaben zur Besetzung sehen dürfen. Die meisten Teams antworten mit Ja, und sonst ändert sich nichts. Wenn einige Dokumente vertraulich sind, lesen Sie zuerst [wer Ihre Dokumente sehen darf](setup.md#bevor-sie-dokumente-hinzufügen-wer-sie-sehen-darf).

**Voraussetzungen.** Ein Coding-Agent, der Agent Skills unterstützt, und Node.js 22.20 oder neuer für den Standard-Installer, der auch Git verwendet. Ohne Node.js nutzen Sie die [manuelle Installation](install-options.md#manuelle-installation-ohne-nodejs). Die Skills brauchen außerdem Python 3.9 oder neuer und Git. Sie prüfen beides beim Start und bieten nach Ihrem Ja an, Python zu installieren. Die [Einrichtungsanleitung](setup.md#vor-allem-anderen-python) zeigt die manuellen Python-Schritte für macOS, Windows und Linux. Zum Veröffentlichen brauchen Sie ein GitHub-Repository, in das Sie schreiben dürfen, die Berechtigung, Issues und Projects anzulegen, und beim Veröffentlichen ein Token; für die lokale Planung brauchen Sie nichts davon.

**Drei Begriffe, denen Sie zuerst begegnen.** Die Ground Truth ist die Gesamtheit der Dokumente, an die sich Ihr Projekt halten muss, ein Skill ist ein Ordner mit Anweisungen, den Ihr Coding-Agent lädt, und ein Probelauf (Dry Run) zeigt vorab, was ein Befehl tun würde, und schreibt nichts. Das [Glossar](plan-owner-guide.md#glossar) erklärt die übrigen Begriffe.

**Sie haben einen Plan zum Prüfen oder Veröffentlichen?** Lesen Sie weiter unter [Ihren Plan prüfen und veröffentlichen](plan-owner-guide.md).

**Das Projekt hat sich nach der Planung geändert?** Lesen Sie [wenn sich das Projekt ändert](#wenn-sich-das-projekt-ändert) und sagen Sie, was sich geändert hat.

**Etwas funktioniert nicht?** Lesen Sie die [Fehlerbehebung](troubleshooting.md): Installation, Quellformate, GitHub-Berechtigungen, Veröffentlichung und Aktualisierungen.

<br />

## Was Sie Ihrem Agenten sagen, und wann

Mit den Formulierungen unten beginnen Sie die Planung, veröffentlichen freigegebene Arbeit, melden eine Änderung oder beginnen ein Arbeitspaket. Ihr Agent führt Sie durch die Schritte, fragt nach Ihren Entscheidungen und Freigaben und sagt Ihnen, was als Nächstes zu tun ist.

**Planverantwortliche**

| Was Sie tun möchten | Was Sie sagen |
| --- | --- |
| Einen neuen Plan beginnen | "Set up a project plan from these documents." (Erstellen Sie aus diesen Dokumenten einen Projektplan.) |
| Einen freigegebenen Plan oder eine Aktualisierung veröffentlichen | "Put the plan on GitHub." (Stellen Sie den Plan auf GitHub.) |
| Einen bestehenden carrydown-Plan aktualisieren | "This changed: [describe the change or provide revised documents]." (Dies hat sich geändert: [beschreiben Sie die Änderung oder geben Sie überarbeitete Dokumente an].) |

**Entwicklerinnen und Entwickler**

| Was Sie tun möchten | Was Sie sagen |
| --- | --- |
| Ein Arbeitspaket beginnen | "Work on WI-03." (Arbeiten Sie an WI-03.) |
| Ein Problem mit einer Spezifikation melden | "This specification seems wrong because [explanation]." (Diese Spezifikation scheint falsch zu sein, weil [Erklärung].) |

Wenn Sie ein Problem mit einer Spezifikation melden, entwirft Ihr Agent eine Anfrage, die Sie prüfen und veröffentlichen.

<br />

## So funktioniert es

![Vier Stufen. Erstens: Ihre Dokumente und die Rahmenbedingungen Ihres Teams. Zweitens: Ihr KI-Agent entwirft den zusammenhängenden Plan und die Spezifikationen. Drittens: Sie prüfen den Plan und die Spezifikationen und geben dann die Veröffentlichung frei. Viertens: Der Coding-Agent jeder Entwicklerin und jedes Entwicklers prüft und liest seine freigegebene Übergabe: die Spezifikation, die freigegebenen Quellenauszüge und die Projektkonventionen. Eine bernsteinfarbene Linie trägt die freigegebenen Quellenauszüge vom Entwurf über Ihre Freigabe bis zum Coding-Agenten. Jede Entwicklerin und jeder Entwickler installiert den generierten Skill einmal und bittet dann den eigenen Agenten, ein Arbeitspaket zu beginnen. Ein Rückpfeil sagt: Teilen Sie Ihrem Planungsagenten mit, was sich geändert hat, und prüfen Sie die vorgeschlagenen Aktualisierungen vor der Veröffentlichung. Ihre Dokumente können bleiben, wo sie sind, und Sie geben frei, welche Quellenauszüge die Entwicklerinnen und Entwickler erreichen.](../../images/handoff.png)

*Ihr Agent entwirft, Sie geben frei, und jeder Coding-Agent beginnt mit seiner freigegebenen Übergabe.*

1. **Planen Sie für Ihr Team.** Sagen Sie dem Agenten, wo die Ground Truth liegt. Sie kann Word-, Markdown-, Text-, PDF- und Bilddateien zu Architektur, Anforderungen, Governance-Regeln, Entwicklungsstandards und Unternehmenskontext umfassen. Der Agent erfasst die Dateien und erstellt prüfbare Markdown-Fassungen. Er meldet Dateien, die er nicht lesen kann, und arbeitet mit den Quellen weiter, die er verarbeiten kann. Stellen Sie Quellen mit höherem Rang an den Anfang, wenn sie sich widersprechen können. Wenn Sie die Teamgröße und die angestrebte Projektdauer kennen, geben Sie sie an. Sie können auch die Fähigkeiten und bevorzugten Aufgaben jeder Entwicklerin und jedes Entwicklers angeben. Der Agent nutzt sie, um passende Tracks und Zuordnungen vorzuschlagen, erklärt die Abwägungen und greift auf die Standardzuordnung zurück, wenn die Angaben fehlen oder unklar sind. Fehlen die Angaben zur Besetzung oder sind sie unklar, läuft die Planung mit den Standardregeln für Kapazität, Abhängigkeiten und Kontextwechsel weiter. Der Skill `carrydown-ground-truth` befragt Sie und entwirft dann einen Plan und eine Spezifikation pro Arbeitspaket, ausgerichtet an Ihren Rahmenbedingungen. Jede Entwicklerin und jeder Entwickler hat einen Track, also einen Arbeitsstrang. Jeder Meilenstein endet mit einer gemeinsamen Demonstration. Namen, Fähigkeiten, freie Tage und Anteile stehen in einer privaten Datei auf Ihrem Rechner, nicht im Plan. Vertrauliche Dokumente können außerhalb des Projekts bleiben: Die erste Frage des Agenten entscheidet, ob der Entwurf im Repository oder in einem privaten Arbeitsbereich entsteht.
2. **Hinterfragen, nachbessern und freigeben.** Nach den normalen Prüfungen geht der Agent in einem eigenen, kritischen Durchgang den fertigen Plan und die Spezifikationen durch. Er sucht nach fehlendem Umfang, Ressourcenkonflikten, Fehlern bei Abhängigkeiten und einer besseren Reihenfolge. Prüfen Sie seine Tabellen zu Abdeckung und Risiken in `docs/spec/plan-review.md` und lassen Sie den Agenten dann die Nachbesserungen umsetzen, die Sie annehmen. Sie entscheiden über Verantwortliche, Termine, Umfang und Reihenfolge.
3. **Auf GitHub veröffentlichen.** Sagen Sie "Put the plan on GitHub." (Stellen Sie den Plan auf GitHub.) Der Skill `carrydown-plan-to-github` zeigt eine kurze Vorschau, was mit wem und wo geteilt wird, und fragt in einer einzigen Abfrage, ob diese Ergebnisse geteilt werden dürfen und ob er die GitHub-Elemente anlegen darf. Dann schreibt er die freigegebenen Dateien, einen kleinen Beleg und den Entwickler-Skill und committet und pusht sie nach einem eigenen Ja von Ihnen. Nach Probeläufen legt er ein übergeordnetes Epic für den Plan an, ein Sub-Epic für jeden Meilenstein, ein Issue mit einem Link zur Spezifikation jedes Arbeitspakets und das Board.
4. **Ein Arbeitspaket beginnen.** Jede Entwicklerin und jeder Entwickler installiert den generierten Skill einmal und nennt dann die Kennung des Arbeitspakets, zum Beispiel "Work on [work item ID]" (Arbeiten Sie an [Kennung des Arbeitspakets]). Der Skill prüft, ob der freigegebene Kontext des Pakets unversehrt und aktuell ist. Dann liest sein Agent die Spezifikation, den freigegebenen Kontext und die Projektkonventionen, bevor er den Code plant. Der freigegebene Kontext enthält den genauen Text der Quellabschnitte, die das Paket zitiert, und sonst nichts aus Ihren Dokumenten. Alle, die das Repository lesen können, können ihn lesen, daher steht darin nur Text, der für alle von ihnen freigegeben ist. Der generierte Skill trägt den Namen des Projekts.
5. **Aktualisieren, wenn sich das Projekt ändert.** Sagen Sie "This changed: [describe the change or provide revised documents]." (Dies hat sich geändert: [beschreiben Sie die Änderung oder geben Sie überarbeitete Dokumente an].) Der Skill `carrydown-ground-truth` vergleicht die Änderung mit den geprüften Quellen und der aktuellen Arbeit, und die planverantwortliche Person gibt die Aktualisierung frei. Der Skill `carrydown-plan-to-github` trägt sie dann in die Übergabe an die Entwicklung.

<br />

## Wenn sich das Projekt ändert

Öffnen Sie Ihren Agenten im bestehenden Projektordner und sagen Sie:

> **“This changed: [describe the change or give the revised document’s path].”**

(Dies hat sich geändert: [beschreiben Sie die Änderung oder geben Sie den Pfad des überarbeiteten Dokuments an].)

Ihre Dokumente können bleiben, wo sie sind. Der Agent ermittelt Arbeit, die betroffen sein kann, behält Korrekturen der Entwicklerinnen und Entwickler, die weiterhin passen, und legt Ihnen Konflikte zur Entscheidung vor. Prüfen Sie die vorgeschlagenen Aktualisierungen gemeinsam und geben Sie frei, was sich ändern soll.

Wenn Sie zur Veröffentlichung bereit sind, sagen Sie:

> **“Put the plan on GitHub.”**

(Stellen Sie den Plan auf GitHub.)

Der Agent zeigt eine Vorschau dessen, was geteilt wird, und bittet vor der Veröffentlichung um Ihre Freigabe.

Die Entwicklerinnen und Entwickler sehen Aktualisierungen, nachdem sie die veröffentlichten Dateien gepullt haben und ihr Agent die Prüfung des Arbeitspakets ausgeführt hat. Informieren Sie das Team, wenn eine Änderung bereits laufende Arbeit betrifft.

Der [Leitfaden für Planverantwortliche](plan-owner-guide.md#wenn-sich-das-projekt-ändert) erklärt die Prüfung. Bei einer unterbrochenen Aktualisierung lesen Sie [Wiederherstellung](recovery.md#eine-projektaktualisierung-fortsetzen).

<br />

## Das Beispiel erkunden

[Der Rundgang durch das Beispiel](https://carriedcontext.dev/sample/) zeigt, was ein KI-Agent mit carrydown für ein fiktives Projekt zu Spesenfreigaben generiert hat: sechs Artefakte, vom Plan bis zum Projektboard, und eine Änderung, die durch das Projekt verfolgt wird. Jedes Artefakt verlinkt auf seine echte Datei. Alles, was die beiden Skills erstellt haben, ist öffentlich in [carrydown-sample](https://github.com/sct-will/carrydown-sample).

<br />

## Was Sie bekommen

Ihr KI-Agent generiert diese Artefakte mit den carrydown-Skills. Der Plan hält jede Quelle in ihrer Rangfolge fest. Jedes Arbeitspaket kann Abschnitte aus einer oder mehreren Quellen zitieren, wobei Termine und Kapazität gegen das benannte Team geprüft werden.

- **Ein Plan**, den Sie als Seite in Ihrem Browser prüfen: Meilensteine, Tracks, Verantwortliche und Termine, abgestimmt auf Ihre Leute und Ihre Zeit, mit einer Auslastungstabelle, einem kritischen Pfad und einer schriftlichen Begründung für jeden Meilenstein. Optionale Angaben zu Fähigkeiten und Arbeitsvorlieben fließen in nachvollziehbare, passende Zuordnungen ein, ohne zur Voraussetzung zu werden. Der Agent schreibt die Planseite in Ihren privaten Arbeitsbereich, aus denselben Daten, die die Prüfungen verwenden, und aktualisiert sie nach jeder Änderung; Änderungen wünschen Sie sich im Gespräch. Der committete Plan, `docs/spec/plan.yaml`, enthält nur IDs und Tracks. Namen, Fähigkeiten, freie Tage und Anteile bleiben in einer privaten Datei auf Ihrem Rechner, und die Auslastungstabelle und die Terminprüfungen laufen dort.
- **Eine Spezifikation pro Arbeitspaket**, dem kleinsten Stück Arbeit, das eine Entwicklerin oder ein Entwickler fertigstellen und zeigen kann. Sie zitiert die Abschnitte, aus denen sie stammt, und wird von einem Skript gegen den Plan geprüft, das auch in der Continuous Integration läuft (automatische Prüfungen bei jedem Pull Request). Die Prüfungen bestehen in einem sauberen Klon, ohne privaten Arbeitsbereich und ohne die Originaldokumente.
- **Ein freigegebener Kontext pro Arbeitspaket** in `docs/context/`: der genaue Text der Quellabschnitte, die das Paket zitiert, die Entscheidungen, die Konflikte zwischen ihnen auflösen, und wofür der Text verwendet werden darf. Sie geben diesen Text für alle frei, die das Repository lesen können, und er ist der einzige Teil Ihrer Dokumente, der die Agenten der Entwicklerinnen und Entwickler erreicht.
- **Ein Freigabebeleg** in `docs/release/`: eine kleine öffentliche Datei, die die freigegebene Version, ihren Status und ihr Ablaufdatum nennt, damit die Prüfungen und der Entwickler-Skill sie finden.
- **Ein Bericht der Zweitprüfung** mit Quellenabdeckung, Belegen, Begründungen und Risiken sowie Ihren Entscheidungen und den Prüfungen der angenommenen Nachbesserungen. Der Agent hinterfragt, wie der Plan für jede Entwicklerin und jeden Entwickler funktionieren wird, über die Konsistenzprüfungen des Skripts hinaus.
- **GitHub-Issues**, eines pro Arbeitspaket unter einem Sub-Epic pro Meilenstein, jedes mit der Angabe, was der Agent der Entwicklerin oder des Entwicklers lesen soll.
- **Ein Board in GitHub Projects** mit ausgefüllten Arbeitseinheiten, Tracks, Terminen und Prüfpunkten.
- **Der Entwickler-Skill**, aus Ihren Spezifikationen generiert und in Ihrem Repository committet, sodass "Work on [work item ID]" den Coding-Agenten anweist, die Spezifikation und den freigegebenen Kontext dieses Pakets zu prüfen und zu lesen, bevor er Code anfasst.

<details>
<summary>Wo die Dateien in Ihrem Projekt liegen</summary>

```text
docs/
  spec/
    plan.yaml          the schedule as data: ids, tracks and decisions, no staffing details
    README.md          conventions, schedule, comment templates, index
    plan-review.md     second-pass coverage, findings, decisions, repair evidence
    m1-.../            one folder per milestone
      milestone.md     the sub-epic content
      <id>-<slug>.md   one specification per work item
  context/
    <id>.md            the approved text of the sections the item cites
    <id>.bundle.json   its integrity record
  release/
    <request-id>.receipt.json   the public receipt of one approval
  dev/skills/<project>-dev/
    SKILL.md  README.md  references/  scripts/check_context.py  scripts/check_python.py
  ground-truth/        optional. Renderings, only when you answered yes to the one question
  source/              optional, ignored by git. Originals, only if you want a local copy
```

Ihr privater Arbeitsbereich liegt nicht im Projekt. Er befindet sich unter `~/.carrydown/workspaces/<slug>/` und enthält die Personaldatei, die Originale und Markdown-Fassungen eingeschränkter Dokumente sowie jeden Entwurf, jeden Snapshot und jeden Freigabenachweis. Ein Verweis darauf, `.carrydown/local.yaml`, ist die einzige Spur im Projekt, und Git ignoriert ihn.

</details>

[Lesen Sie die Planungsmethode](method.md), um die Regeln hinter Meilensteinen, Tracks, Kapazität und Prüfpunkten kennenzulernen.

<br />

## Wie unterstützt carrydown die KI-Governance?

Sie können dem Agenten zusammen mit dem technischen Dokument Governance-Regeln, Engineering-Standards und unternehmensspezifischen Kontext geben. Word, Markdown und reiner Text werden direkt aufbereitet. Aus lesbaren PDF-, Bild- und anderen Dateien kann der Agent geprüfte Markdown-Auszüge erstellen. Der Plan hält die Version und den Rang jeder Quelle fest, und jedes Arbeitspaket hält quellenspezifische Abschnittsverweise fest. Die Prüfung validiert diese Verweise während des Entwurfs gegen das aufbereitete Dokument und in einem sauberen Klon gegen den freigegebenen Kontext des Pakets. Der generierte Entwickler-Skill prüft diesen Kontext und verweist den Coding-Agenten darauf, sodass der Agent die geltenden Regeln liest, bevor er Code plant.

So wird der Kontext Ihrer Organisation Teil der gewöhnlichen Übergabe an die Entwicklung. Ein Unternehmen kann Regeln für Sicherheit, Datenschutz, Barrierefreiheit, Datenverarbeitung, freigegebene Muster oder Prüfnachweise in gepflegten Quelldokumenten festschreiben und dann jede geltende Regel bis in Spezifikationen, Issues und den agentischen Editor verfolgen. Sie prüfen die Entwürfe und geben genau frei, was mit wem und wo geteilt wird, nachdem Sie eine Vorschau und einen Probelauf gesehen haben. Der Plan, die Spezifikationen, die Quellversionen und die festgehaltenen Entscheidungen bleiben in Ihrem Repository, damit Sie sie prüfen können, während sich das Projekt ändert.

Die automatischen Prüfungen validieren die Konsistenz mit dem Plan und ob zitierte Abschnitte existieren. Die Zweitprüfung durch den Agenten untersucht, ob die fertige Arbeit die Quellen abdeckt und zu den Rahmenbedingungen des Teams passt, und hält die Belege und Risiken für Ihre Entscheidung fest. Eine Prüfung durch einen Agenten kann Probleme übersehen. Ihr Team beurteilt weiterhin selbst, ob die Auslegung und die daraus entstandene Arbeit die Anforderungen Ihrer Organisation erfüllen.

Manche Dokumente sind nicht für alle bestimmt, die das Projekt-Repository lesen können. carrydown kann sie in einem privaten Arbeitsbereich halten und nur die Abschnitte teilen, die Sie freigeben. Es kann keinen Text vor einem Teammitglied verbergen, das das Repository lesen kann, und es kann keinen Text zurückholen, der bereits ausgeliefert wurde. Was carrydown schützt und was nicht, lesen Sie in den [Sicherheitsfragen für Unternehmen](enterprise-security.md).

<br />

## Mitwirken und Lizenz

[CONTRIBUTING.md](../../../CONTRIBUTING.md) zeigt, wie Sie die Skripte und Prüfungen selbst ausführen, nach dem [Verhaltenskodex](../../../CODE_OF_CONDUCT.md); [SECURITY.md](../../../SECURITY.md) behandelt vertrauliche Meldungen. Alles in diesem Repository steht unter der Lizenz [Apache 2.0](../../../LICENSE). Optional zum Weiterlesen: [Fehlerbehebung](troubleshooting.md), [Sicherheitsfragen für Unternehmen](enterprise-security.md) neben dem [Sicherheitsleitfaden](security.md), [Änderungsprotokoll](../../../CHANGELOG.md).

Wenn carrydown Ihnen geholfen hat, geben Sie dem Repository einen Stern, damit die nächste planverantwortliche Person es findet. Wenn Sie einen Fehler sehen, eröffnen Sie ein [Issue](https://github.com/sct-will/carrydown/issues).
