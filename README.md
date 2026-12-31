# Registro semanal

Un fichero JSON por semana ISO con las dos rutinas juntas: las noticias del viernes y los papers del domingo. Así el histórico no se reescribe, se ve de un vistazo qué salió cada semana y se puede filtrar por tipo de entrada.

- `semanas/<AAAA-Www>.json`: una semana ISO, con una entrada por edición.

## Formato de `semanas/<AAAA-Www>.json`

```json
{
  "semana": "2026-W52",
  "entradas": [
    {
      "tipo": "noticia",
      "edicion": "2026-12-25",
      "post": "https://javicond3-formacion.github.io/noticias_tecnologia/2026-12-25-noticias-tecnologia-semana.html",
      "noticias": [
        {
          "titulo": "Claude Opus 5.6 y Sonnet 5.6 mejoran en programación sin subir el precio por token",
          "fuente": "Anthropic y Xataka",
          "fecha": "2026-12-21",
          "seccion": "Topics",
          "tema": "IA, Anthropic, API, evaluación",
          "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
          "resumen": "Anthropic lanzó los dos modelos el 21 de diciembre. La tarifa de Opus 5.6 sigue en 4 dólares por millón de tokens de entrada y 20 de salida; Sonnet 5.…"
        }
      ]
    },
    {
      "tipo": "paper",
      "edicion": "2026-12-27",
      "post": "https://javicond3-formacion.github.io/papers_blog/2026-12-27-papers-ia-ultimo-mes.html",
      "papers": [
        {
          "id": "2612.39766",
          "titulo": "WebsiteBench: Can AI Agents Rebuild Websites Through Browser Exploration?",
          "autores": "Yuxuan Zhang, Yiwen Xie, Haoxiang Cao y cols.",
          "fecha": "2026-12-23",
          "area": "Benchmarks de agentes web",
          "votos": 233,
          "url": "https://arxiv.org/abs/2612.39766",
          "resumen": "Qué aporta: Mide si un agente puede reconstruir un sitio web completo solo interactuando con él en el navegado…"
        }
      ]
    }
  ]
}
```

### Campos de cada fichero

| Campo | Contenido |
| --- | --- |
| `semana` | Semana ISO, en formato `AAAA-Www` |
| `entradas` | Una entrada por edición publicada esa semana; las noticias van antes que los papers |

### Campos comunes a toda entrada

| Campo | Contenido |
| --- | --- |
| `tipo` | `noticia` (viernes) o `paper` (domingo) |
| `edicion` | Fecha de cierre de la edición |
| `post` | Entrada publicada en el blog correspondiente; `null` si esa edición no tiene |

### Entrada `noticia`

| Campo | Contenido |
| --- | --- |
| `noticias` | Lista de noticias de la edición |
| `titulo` | Titular |
| `fuente` | Medio o medios citados, como constan en la hoja |
| `fecha` | Fecha de publicación; puede ser un intervalo, como `2026-12-07/08` |
| `seccion` | `Topics` para IA y datos, `General` para el resto; también `Fuente extra` y `Corrección` cuando la hoja lo indica |
| `tema` | Etiquetas temáticas separadas por comas |
| `url` | Enlace principal |
| `resumen` | Primer párrafo de la entrada del blog cuando el titular coincide; si no, la nota de la hoja si describe la noticia; `null` si no hay ninguna de las dos |

### Entrada `paper`

| Campo | Contenido |
| --- | --- |
| `papers` | Lista de trabajos de la edición |
| `id` | Identificador de arXiv |
| `titulo` | Título del trabajo |
| `autores` | Autores, como figuran en la entrada del blog; `null` si no constan |
| `fecha` | Fecha de publicación en arXiv |
| `area` | Etiqueta temática de la edición |
| `votos` | Votos en Hugging Face Papers en la consulta de esa edición; `null` si no constan |
| `url` | Enlace a la página de arXiv |
| `resumen` | Resumen de la entrada del blog, con sus cuatro apartados; `null` si esa edición no tiene entrada |

## Filtrar

```bash
# las noticias de una semana
jq '.entradas[] | select(.tipo == "noticia")' semanas/2026-W52.json

# los papers de una semana
jq '.entradas[] | select(.tipo == "paper")' semanas/2026-W52.json

# todos los papers de todas las semanas, en una sola lista
jq -s '[.[].entradas[] | select(.tipo == "paper") | .papers[]]' semanas/*.json
```

## Origen del histórico

### Papers

Volcado de la hoja de Google «Papers», que queda intacta y sin borrar nada. Son 136 papers en 17 ediciones, del 5 de septiembre al 27 de diciembre de 2026.

Los resúmenes y los autores proceden de las entradas publicadas del blog. Las cinco ediciones sin entrada (20 de septiembre; 4, 11, 18 y 25 de octubre) quedan con `autores` y `resumen` en `null`: 40 papers. En la del 5 de septiembre, cuatro trabajos no llevaban autores en la entrada y uno no tenía un número de votos.

### Noticias

Volcado de la hoja «Registro noticias», también intacta. Son 154 entradas en 18 ediciones, del 5 de septiembre al 25 de diciembre de 2026. La del 6 de septiembre recoge la reentrega v2 del noticiero de esa semana, tal como figuraba en la hoja. Las 18 ediciones tienen entrada en el blog.

El resumen sale del primer párrafo de la entrada del blog en 79 entradas; en 43 se usa la nota de la hoja, que en las primeras ediciones describía la noticia; y 32 quedan con `resumen` en `null`, porque la hoja solo guardaba notas de proceso o el titular no coincide con el publicado. No se ha inventado ningún campo.

## Cómo se añade una edición

- Viernes: se crea el fichero de la semana ISO en curso o, si ya existe, se añade una entrada `noticia`. Las entradas `paper` de esa semana no se tocan.
- Domingo: se añade la entrada `paper` a la semana en curso.
- No se reescriben semanas anteriores: cada edición es una entrada nueva.
- Para no repetir noticias, se miran `titulo` y `url` de las entradas `noticia`; para no repetir papers, los `id` de las entradas `paper`.
