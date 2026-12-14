# Biblioteca Bíblica — notas para continuar el trabajo

App de estudio bíblico (PWA) con orientación pentecostal apostólica (unicitaria). Todo en español.
Publicada en GitHub Pages: https://luisito123blip.github.io/biblioteca-biblica/ (rama main, se despliega sola al hacer push).
También existe una copia como artifact de Claude (slug 9c8d8b2c-b4bf-472b-b945-f36c00b76e04).

## Estructura
- `app.js`: SPA en JS puro (rutas con hash, `render()` en `#view`).
- `styles.css`, `index.html`, `sw.js` (service worker), `manifest.webmanifest`.
- `data/`: Biblias de dominio público (rv1909, rv1865…), Strong, diccionario, lugares, personajes, intro.json, nombres.json, comentarios en español `data/com/<poole|gill|barnes>/<libro>.json` (Poole, Gill, Barnes; trad. La suma de la Palabra, CC BY 4.0; se actualizan con `tools/comentarios.py`).
- `icons/icon.svg`: fuente del icono (Biblia abierta con lupa, texto «Biblioteca Bíblica»).

## Al publicar una versión nueva (siempre)
Subir el número N en TODOS estos sitios:
1. `const APPV = N` en app.js
2. `version.json` → `{"v":N}`
3. `?v=N` en index.html, sw.js y manifest.webmanifest
4. Nombre de caché `'bb-vN'` en sw.js
La app compara version.json y se actualiza sola.

Luego: commit, push a main y esperar a que termine el despliegue de Pages antes de avisar.

## Preferencias
- Solo versiones de la Biblia libres (no RVR1960 sin licencia).
- Contenido doctrinal pentecostal unicitario, con fuentes verificables.
- Pruebas: servir con `python3 -m http.server` y revisar con Playwright (tocar `#spGo` para cerrar la portada de bienvenida).
