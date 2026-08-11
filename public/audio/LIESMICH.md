# Hörproben

Hier liegen die Audio-Ausschnitte, mit denen ein Song **mit einem einzigen
Klick** auf die Karte startet.

## Warum es diese Dateien braucht

Browser verbieten es, ein fremdes `<iframe>` per JavaScript zu starten. Ein
Klick auf unserer Seite überträgt die sogenannte User-Geste nicht in das
Spotify-iframe. Beim Spotify-Player müsste der Besucher deshalb unten in der
Leiste ein zweites Mal auf Play drücken. Das ist keine Einstellungssache,
sondern eine Sicherheitsregel von Chrome, Safari und Firefox.

Eine Datei auf unserer eigenen Domain darf dagegen sofort losspielen.

## Aktueller Stand

Die vorhandenen MP3s wurden automatisch von Spotify geholt:

```
npm run sync-previews
```

Das Skript liest `src/data/works.json`, holt zu jedem Song den Ausschnitt aus
dem Spotify-Embed, legt ihn hier ab und trägt den Pfad ein. Vorhandene Dateien
werden nicht überschrieben (mit `--force` doch).

Nach einem neuen Song in der Referenzliste einfach noch einmal ausführen.

## Empfehlung: durch eigene Exporte ersetzen

Spotifys Vorschau ist auf **96 kbps** heruntergerechnet und teils nur 15–25
Sekunden lang. Für ein Mixing- und Mastering-Portfolio ist das eigentlich zu
wenig — ausgerechnet die Klangqualität ist ja das Verkaufsargument.

Besser, sobald du dazu kommst:

1. Aus dem fertigen Master 20–30 Sekunden exportieren (am besten der Refrain),
   als **MP3, 192 kbps**.
2. Die Datei hier ablegen und dabei **denselben Dateinamen** verwenden, z.B.
   `augen-rot.mp3`. Dann muss in `works.json` nichts geändert werden.

Alternativ geht das auch über die Oberfläche unter `/admin` beim jeweiligen
Song im Feld „Hörprobe".

## Rechtliches

Es sind deine eigenen Masterrechte, daher unproblematisch. Bei Features mit
anderen Künstlern oder Label-Releases kurz abklären, ob du den Ausschnitt
selbst hosten darfst — bei `Sag mir wann (ft. Dima.Wav)` und ähnlichen Tracks
also einmal nachfragen.
