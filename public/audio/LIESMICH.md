# Hörproben

Hier kommen die eigenen Audio-Schnipsel rein. **Ohne sie braucht der Besucher
zwei Klicks, um einen Song zu starten** — mit ihnen genau einen.

## Warum das so ist

Browser verbieten es, ein fremdes `<iframe>` per JavaScript zu starten. Ein
Klick auf unserer Seite überträgt die sogenannte User-Geste nicht in das
Spotify-iframe. Beim Spotify-Player muss der Besucher deshalb unten in der
Leiste ein zweites Mal auf Play drücken. Das ist keine Einstellungssache,
sondern eine Sicherheitsregel von Chrome, Safari und Firefox.

Eine eigene Datei liegt dagegen auf unserer Domain und darf sofort losspielen.

## So fügst du eine Hörprobe hinzu

1. Aus dem fertigen Master einen Ausschnitt von 20–30 Sekunden exportieren
   (am besten der Refrain), als **MP3, 192 kbps**.
2. Datei hier ablegen, z.B. `augen-rot.mp3`. Dateinamen klein und ohne
   Umlaute/Leerzeichen.
3. In `src/data/works.ts` beim passenden Song die Zeile eintragen:

   ```ts
   {
     url: 'https://open.spotify.com/track/3pd1AedflPdHFoqOntVBDx',
     audio: '/audio/augen-rot.mp3',
     title: 'Augen Rot',
     ...
   }
   ```

Fertig. Der Song startet dann sofort beim Klick auf die Karte, mit eigenem
Fortschrittsbalken. Der Knopf „Ganzer Song auf Spotify" bleibt daneben stehen.

Songs ohne `audio`-Zeile funktionieren weiterhin über den Spotify-Player —
nur eben mit dem zusätzlichen Klick.

## Rechtliches

Es sind deine eigenen Masterrechte, daher unproblematisch. Bei Features mit
anderen Künstlern oder Label-Releases vorher kurz abklären, ob du den
Ausschnitt selbst hosten darfst.
