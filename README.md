# Minutos de Oro · Blog educativo de Primeros Auxilios

Página web (blog educativo) sobre **prevención de accidentes / primeros auxilios**, creada para la
**Actividad 4** del módulo *TIC en el proceso de Enseñanza-Aprendizaje*.

- **Público destinatario:** adultos en reconversión laboral (30–45 años).
- **Estilo:** editorial sobrio y moderno, accesible y responsivo.
- **Sin dependencias:** HTML + CSS + JavaScript puro. No necesita instalar nada.

---

## 1. Cómo verla

**Opción rápida:** doble clic en `index.html` (se abre en el navegador).

**Opción recomendada** (algunos navegadores bloquean el video si se abre como archivo): servir la carpeta
con un servidor local:

```bash
cd blog-lidia
python3 -m http.server 4178
# abrir http://localhost:4178
```

---

## 2. Archivos

| Archivo        | Contenido                                              |
|----------------|--------------------------------------------------------|
| `index.html`   | Estructura y todos los textos                          |
| `styles.css`   | Diseño (colores, tipografía, animaciones, responsive)  |
| `script.js`    | Quiz, botiquín, encuesta, menú móvil, animaciones      |
| `README.md`    | Este archivo                                           |

---

## 3. Qué tenéis que personalizar (busca los comentarios `EDITABLE` en `index.html`)

1. **Nombre del blog** → cámbialo en 3 sitios: la marca de la cabecera, el `<title>` y el pie.
   Ahora pone *“Minutos de Oro”* (es solo una propuesta).
2. **Integrantes del grupo** → en el pie de página: `[Integrante 1]`, `[Integrante 2]`, `[Integrante 3]`.
3. **Ficha de la actividad** → en la sección *Fuentes y marco pedagógico*: ajustad el **RA exacto** y los
   contenidos a los que figuran en vuestra estructura entregada.

---

## 4. Cambiar el video

El video incrustado es **oficial de Cruz Roja en Euskadi** (verificado). Si queréis otro:

1. Copiad el ID del video de YouTube (lo que va después de `watch?v=`).
2. En `index.html`, dentro de `.video__frame`, sustituid el ID en:
   `https://www.youtube-nocookie.com/embed/AQUI_EL_ID`
3. Actualizad también el título, el enlace “Ver en YouTube” y la fuente.

> **Truco para saber si un video permite incrustarse:** abrid en el navegador
> `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=EL_ID&format=json`.
> Si devuelve datos (autor, título), se puede incrustar. Usad solo canales **oficiales**.

---

## 5. Encuesta: recoger respuestas reales (opcional)

La encuesta actual funciona en la propia página y agradece al usuario, pero **no guarda los datos** en
ningún servidor. Si necesitáis recoger respuestas reales (recomendado para la lista de cotejo):

1. Cread un formulario en **Google Forms** → *Enviar* → pestaña `< >` → copiad el `<iframe>`.
2. En `index.html`, sustituid el `<form class="survey">…</form>` por ese `<iframe>`.

---

## 6. Publicarla para obtener el enlace (para el Padlet)

**Opción A — Netlify Drop (lo más fácil, sin cuenta técnica):**
1. Entrad en <https://app.netlify.com/drop>.
2. Arrastrad la carpeta `blog-lidia` completa.
3. Os da una URL pública al instante.

**Opción B — GitHub Pages:**
1. Subid la carpeta a un repositorio de GitHub.
2. *Settings → Pages → Branch: main → /(root)*.
3. En 1–2 minutos tendréis la URL `https://usuario.github.io/repositorio`.

---

## 7. Fuentes (oficiales y vigentes en 2025–2026)

- **American Heart Association** — Guías de RCP y ACE 2025 (22 de octubre de 2025).
- **European / Resuscitation Council** — Guidelines 2025, Soporte Vital Básico en adultos.
- **Cruz Roja** — Conducta PAS y primeros auxilios.
- **Cruz Roja en Euskadi** — Video oficial de RCP en adultos.
- **MedlinePlus en español** (Biblioteca Nacional de Medicina, EE. UU.).

Datos clave usados: RCP a **100–120 compresiones/min**, profundidad **5–6 cm**, **30:2** o solo con las
manos; conducta **PAS**; número de emergencias de Paraguay **141** (SEME, emergencias médicas · Policía 911 · Bomberos 132).

---

## 8. Cómo cubre la lista de cotejo de la actividad

| Requisito                         | En la página                                  |
|-----------------------------------|-----------------------------------------------|
| Textos                            | Toda la guía (PAS, RCP, atragantamiento…)     |
| Infografía propia                 | *Cadena de supervivencia* (SVG a medida)      |
| Recurso interactivo               | Quiz de 8 escenarios con puntuación           |
| Evaluación del aprendizaje        | El mismo quiz auto-corregido                  |
| Encuesta                          | Sección *Encuesta rápida*                     |
| Video                             | Video oficial de Cruz Roja incrustado         |
| Accesibilidad / inclusión         | Semántica, contraste, teclado, *reduce-motion*|
| Adaptación al público             | Tono y ejemplos para adultos                   |

---

> ⚠️ **Aviso:** este contenido es **educativo** y no sustituye una formación certificada en primeros
> auxilios. Ante una emergencia real, llamad siempre al número de emergencias.
