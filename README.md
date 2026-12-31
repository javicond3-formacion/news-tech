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

## Origen del histórico

Volcado del registro anterior, la hoja de Google «Papers», que queda intacta y sin borrar nada. Son 136 papers en 17 ediciones, del 5 de septiembre al 27 de diciembre de 2026.

Los resúmenes y los autores proceden de las entradas publicadas del blog. Las cinco ediciones sin entrada (20 de septiembre; 4, 11, 18 y 25 de octubre) quedan con `autores` y `resumen` en `null`. En la del 5 de septiembre, cuatro trabajos no llevaban autores en la entrada y uno no tenía un número de votos.

## Cómo se añade una edición

Un fichero nuevo por domingo, sin tocar los anteriores. Para no repetir papers, la rutina semanal mira los `id` que ya aparecen en `papers/*.json`.
