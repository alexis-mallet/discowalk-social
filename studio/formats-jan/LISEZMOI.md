# Studio des 6 Reels d'essai (24/12/2026)

Paris 3D lumineux en Three.js, rendu dans Chrome sans écran, 0 crédit.

- `lib.js` : moteur (ville haussmannienne, arbres, passants, voitures, eau, sous-titres mot à mot, gros chiffres, boîte d'accroche, signature)
- `pmap.js` : carte de Paris (Seine, quatre murs, périph). 1 unité = 100 m, tracés approximatifs
- `r_<id>.js` : une scène par Reel (faux, sacre, fil, murs, louvre, gel). Chaque plan démarre sur une ligne de sous-titre
- `chunks.py` : sous-titres français et anglais ; `scripts.json` : textes lus
- `gen.py` : voix Qwen3-TTS (gratuite, licence Apache 2.0, sur processeur, environ 4 min par Reel). `ref.wav` = la voix inventée, qui n'est celle de personne
- `tim.py <id>` : resserre la voix et cale les mots (faster-whisper)
- `render.py stills <id> t1 t2…` : images de contrôle ; `go.sh 3 <id>` : rendu complet en 3 morceaux
- `mix.py <id>` : voix + bruitages réels très bas

Avant de lancer : copier le dossier hors du montage, ajouter three 0.170 (npm), les polices InterDisplay-Black/Bold.otf, puis `python3 -m http.server 8790`.
Changer la voix : remplacer le wav, relancer tim.py puis go.sh. Les plans se recalent tout seuls.
