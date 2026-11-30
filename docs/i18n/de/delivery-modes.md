# Bereitstellungsarten: die geplanten Arten und ihre Vertragsentwürfe

Version 1 von carrydown unterstützt die eingebettete Bereitstellung: Freigegebenes Material liegt im Engineering-Repository, für alle, die es lesen können. Die beiden anderen Bereitstellungsarten unten sind geplant. Diese Seite ist der Vertrag, den die Formate von Version 1 einhalten, damit sich diese Arten später ohne Neuentwurf ergänzen lassen. Sie ist aus Teil H der Übergabespezifikation übernommen. Die Positionen zur Unterstützung in einfacher Sprache finden Sie in [den Sicherheitsfragen für Unternehmen](enterprise-security.md), die technischen Einzelheiten im [Sicherheitsleitfaden](security.md).

Eine reservierte Formaterweiterung bedeutet keine Unterstützung. Beide Arten sind **Geplant: in Version 1 nicht verfügbar**. Endpunktentwürfe, Authentifizierungsabläufe, Hosting-, Caching- und Speicherprodukte bleiben ihren künftigen Spezifikationen überlassen. Offene Entscheidungen sind gekennzeichnet.

## H1. Gemeinsame Vorgaben, die Version 1 schon jetzt einhalten muss

- Identität und Integrität eines Bundles hängen von `content_sha256` und dem Inhaltsmanifest ab, nie von einem Repository-Pfad oder einer GitHub-URL.
- Ein Release bindet ein genaues Inhaltsmanifest an die Freigabebefugnis, das Publikum, die Ziele, die Quellversionen und die Rechte zur Weiterverwendung. Künftige Arten ergänzen Felder unter `extensions`; bestehende Felder ändern sie nicht.
- Der Speicherort begründet keine Berechtigung. Ein Bundle, das in einem Speicher liegt, ist dadurch nicht für die lesende Person freigegeben.
- Die Felder `bundle_format`, `receipt_format` und `format` sind ganze Zahlen; Leseprogramme lehnen Formate ab, die sie nicht kennen. `extensions` ist eine Zuordnung, deren Schlüssel der Name der Art ist, jeweils mit einer eigenen ganzen Zahl `format`.
- Eine nicht unterstützte Art oder eine fehlende erforderliche Kontrolle führt zu einer klaren Ablehnung (`restricted-destination-unsupported`). Sie fällt nie auf die eingebettete Bereitstellung zurück.
- Private Freigabe- und Identitätsmetadaten erscheinen nicht im Engineering-Repository; der Beleg enthält nur, was der Verifier braucht, um die Nachweise zu finden.

## H2. Die beiden Entwürfe

| Vertragsbereich | Eingeschränkte gespeicherte Bereitstellung | Vermittelter Abruf |
| --- | --- | --- |
| Zweck | Freigegebene Bundles über einen Speicher verteilen, dessen Publikum enger ist als das des Engineering-Repositorys. | Freigegebenen Kontext liefern, nachdem die Berechtigung für jeden einzelnen Abruf geprüft wurde. |
| Zugriffsgrenze | Der Speicher und die Umgebung der Empfangenden setzen den Zugriff durch. | Der Abrufdienst und das Identitätssystem setzen den Zugriff durch. |
| Freigabe | Das genaue freigegebene Bundle, das Publikum, das Ziel und die erlaubten Weiterverwendungen bestimmen. | Dieselben Freigabeanforderungen beibehalten, dazu die aktuelle Abrufberechtigung. |
| Aktualität und Rücknahme | Die erlaubte Offline-Nutzung festlegen und anerkennen, dass vorhandene Kopien nicht zurückgerufen werden können. | Prüfungen des aktuellen Status, das Verhalten bei Ausfällen und die Rücknahme künftiger Abrufe festlegen. Bereits gelieferter Klartext bleibt außerhalb jeder Rücknahme. |
| Nachweise | Das verwendete Release und die Bundle-Version bestimmen. Verteilungsnachweise von tatsächlichen Lesenachweisen unterscheiden. | Anfragende Person, Release, Bundle-Version, Berechtigungsentscheidung und Zeitpunkt festhalten, ohne vertrauliche Inhalte zu protokollieren. |
| Unterstützungsstatus | Geplant; in Version 1 nicht verfügbar. | Geplant; in Version 1 nicht verfügbar. |
| Offen | Art des Speichers (privates Git-Repository, Objektspeicher, Registry); wie der Entwickler-Skill den Speicherort erfährt, ohne ihn aus einer versionierten Datei zu lesen; Richtlinie für den Offline-Cache. | Protokoll (ein Ressourcenserver über ein offenes Agentenprotokoll ist der aussichtsreichste Kandidat); Anbindung an die Identitätsverwaltung; Verhalten bei Ausfällen; welche Agenten die Identität der Nutzerin oder des Nutzers vorweisen können. |
