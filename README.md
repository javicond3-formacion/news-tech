# Registro de ediciones

Registro en JSON de las ediciones que se publican cada semana. Un fichero por edición, para que el histórico no se reescriba y sea fácil buscar o comprobar si algo ya salió.

- `papers/<AAAA-MM-DD>.json`: resúmenes semanales de papers.
- `noticias/<AAAA-MM-DD>.json`: resúmenes semanales de noticias.

## Formato de `papers/<AAAA-MM-DD>.json`

```json
{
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
      "resumen": "Qué aporta: ...\n\nCómo lo hace: ...\n\nResultados: ...\n\nLimitaciones: ..."
    }
  ]
}
```

| Campo | Contenido |
| --- | --- |
| `id` | Identificador de arXiv |
| `titulo` | Título del trabajo |
| `autores` | Autores, como figuran en la entrada del blog; `null` si no constan |
| `fecha` | Fecha de publicación en arXiv |
| `area` | Etiqueta temática de la edición |
| `votos` | Votos en Hugging Face Papers en la consulta de esa edición; `null` si no constan |
| `url` | Enlace a la página de arXiv |
| `resumen` | Resumen de la entrada del blog, con sus cuatro apartados; `null` si esa edición no tiene entrada |

## Formato de `noticias/<AAAA-MM-DD>.json`

```json
{
  "edicion": "2026-12-11",
  "post": "https://javicond3-formacion.github.io/noticias_tecnologia/2026-12-11-noticias-tecnologia-semana.html",
  "noticias": [
    {
      "titulo": "Meta lanza en España Muse, su agente personal de IA",
      "fuente": "Xataka y Europa Press",
      "fecha": "2026-12-07/08",
      "seccion": "Topics",
      "tema": "IA, agentes, Meta, España",
      "url": "https://www.xataka.com/robotica-e-ia/meta-lanza-espana-muse-su-agente-ia-gratuito-capaz-realizar-compras-gestionar-correos-reservar-viajes",
      "resumen": "Meta anunció el 7 de diciembre la disponibilidad en España de su agente personal de inteligencia artificial, Muse."
    }
  ]
}
```

| Campo | Contenido |
| --- | --- |
| `edicion` | Fecha de cierre de la edición (el viernes) |
| `post` | Entrada publicada en el blog de noticias; `null` si esa edición no tiene |
| `titulo` | Titular de la noticia |
| `fuente` | Medio o medios citados, como constan en la hoja |
| `fecha` | Fecha de publicación de la noticia; puede ser un intervalo, como `2026-12-07/08` |
| `seccion` | `Topics` para IA y datos, `General` para el resto; también `Fuente extra` y `Corrección` cuando la hoja lo indica |
| `tema` | Etiquetas temáticas separadas por comas |
| `url` | Enlace principal de la noticia |
| `resumen` | Primer párrafo de la entrada del blog cuando el titular coincide; si no, la nota de la hoja si describe la noticia; `null` si no hay ninguna de las dos |

## Origen del histórico

Volcado del registro anterior, la hoja de Google «Papers», que queda intacta y sin borrar nada. Son 136 papers en 17 ediciones, del 5 de septiembre al 27 de diciembre de 2026.

Los resúmenes y los autores proceden de las entradas publicadas del blog. Las cinco ediciones sin entrada (20 de septiembre; 4, 11, 18 y 25 de octubre) quedan con `autores` y `resumen` en `null`. En la del 5 de septiembre, cuatro trabajos no llevaban autores en la entrada y uno no tenía un número de votos.

### Noticias

Volcado de la hoja «Registro noticias», que queda intacta y sin borrar nada. Son 154 entradas en 18 ediciones, del 5 de septiembre al 25 de diciembre de 2026. La del 6 de septiembre recoge la reentrega v2 del noticiero de esa semana, tal como figuraba en la hoja. Las 18 ediciones tienen entrada en el blog.

El resumen sale del primer párrafo de la entrada del blog en 79 entradas; en 43 se usa la nota de la hoja, que en las primeras ediciones describía la noticia; y 32 quedan con `resumen` en `null`, porque la hoja solo guardaba notas de proceso o el titular no coincide con el publicado. No se ha inventado ningún campo.

## Cómo se añade una edición

Un fichero nuevo por domingo, sin tocar los anteriores. Para no repetir papers, la rutina semanal mira los `id` que ya aparecen en `papers/*.json`. Para no repetir noticias, mira los `titulo` y `url` de `noticias/*.json`.
