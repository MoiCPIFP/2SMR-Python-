<p align="center"><img src="docs/assets/img/cabecera.jpg" alt="Python de Cero a Experto" width="520"></p>

# Python de Cero a Experto · 2º SMR (módulo optativo)

Manual de Python con **ejemplos interactivos**, uso del **depurador de Visual Studio Code** e **interfaces gráficas con Tkinter**.

🌐 **Web del manual:** https://moicpifp.github.io/2SMR-Python-

En la web cada ejemplo es un editor: se cambia el código y se pulsa **▶ Ejecutar** para ver el resultado, con Python funcionando dentro del navegador. En este repositorio están además todos los programas en archivos `.py`, separados por capítulos, para descargarlos y abrirlos en VS Code.

## Capítulos

| Nº | Capítulo | Teoría | Programas |
| --- | --- | --- | --- |
| 1 | Introducción y preparación del entorno | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/01-introduccion.html) | [5 archivos](capitulos/01-introduccion) |
| 2 | Variables y tipos de datos | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/02-variables.html) | [7 archivos](capitulos/02-variables) |
| 3 | Cadenas de texto (strings) | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/03-cadenas.html) | [10 archivos](capitulos/03-cadenas) |
| 4 | Operadores | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/04-operadores.html) | [3 archivos](capitulos/04-operadores) |
| 5 | Condicionales: if, elif, else | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/05-condicionales.html) | [7 archivos](capitulos/05-condicionales) |
| 6 | Bucles: while y for | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/06-bucles.html) | [10 archivos](capitulos/06-bucles) |
| 7 | El depurador de VS Code | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/07-depurador.html) | [3 archivos](capitulos/07-depurador) |
| 8 | Listas y tuplas | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/08-listas-tuplas.html) | [6 archivos](capitulos/08-listas-tuplas) |
| 9 | Diccionarios | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/09-diccionarios.html) | [7 archivos](capitulos/09-diccionarios) |
| 10 | Funciones | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/10-funciones.html) | [8 archivos](capitulos/10-funciones) |
| 11 | Excepciones: try y except | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/11-excepciones.html) | [5 archivos](capitulos/11-excepciones) |
| 12 | Clases y objetos | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/12-clases-objetos.html) | [6 archivos](capitulos/12-clases-objetos) |
| 13 | Herencia | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/13-herencia.html) | [3 archivos](capitulos/13-herencia) |
| 14 | Módulos y paquetes | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/14-modulos-paquetes.html) | [6 archivos](capitulos/14-modulos-paquetes) |
| 15 | Interfaces gráficas con Tkinter | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/15-tkinter.html) | [13 archivos](capitulos/15-tkinter) |
| 16 | Proyectos resueltos con Tkinter | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/16-proyectos-tkinter.html) | [4 archivos](capitulos/16-proyectos-tkinter) |
| — | Chuleta final | [web](https://moicpifp.github.io/2SMR-Python-/capitulos/17-chuleta.html) | — |

## Estructura

```
├── capitulos/                 Programas de cada capítulo (.py) + README
│   ├── 01-introduccion/
│   ├── 06-bucles/
│   │   ├── ejemplo_01.py
│   │   ├── ejercicio_6_4.py   (solución)
│   │   └── README.md
│   └── ...
└── docs/                      La web (GitHub Pages publica esta carpeta)
    ├── index.html             Portada e índice
    ├── capitulos/             Una página por capítulo
    ├── descargas/             Los .py y un .zip por capítulo, para descargar desde la web
    └── assets/                Estilos, código del editor e imágenes
```

## Descargar los programas

- **Todo el curso:** botón verde **Code → Download ZIP** de esta página, o desde la web.
- **Un capítulo:** al final de cada página de la web hay un botón «Descargar todo (.zip)».
- **Un programa:** cada ejemplo de la web tiene su botón «Descargar .py».

Para usarlos: en VS Code, **Archivo → Abrir carpeta**, elige la carpeta del capítulo, abre un `.py` y pulsa ▶. Los de Tkinter (capítulos 15 y 16) solo funcionan así, porque abren ventanas de escritorio. Los archivos `ejercicio_X_Y.py` son las soluciones.

## Acceso solo con cuentas @g.educaand.es

La web pide **iniciar sesión con Google** y solo deja pasar cuentas `@g.educaand.es`; sin sesión se ve únicamente la portada. Para activarlo hay que crear un «ID de cliente» de Google (una vez):

1. Entra en [Google Cloud Console](https://console.cloud.google.com/) y crea un proyecto (por ejemplo «Manual Python SMR»).
2. **APIs y servicios → Pantalla de consentimiento de OAuth**: tipo *Externo*, nombre de la app y correo de soporte. Publica la app (estado *En producción*). Solo usa datos básicos (nombre y correo), así que no necesita verificación.
3. **APIs y servicios → Credenciales → Crear credenciales → ID de cliente de OAuth**, tipo **Aplicación web**. En **Orígenes de JavaScript autorizados** añade `https://moicpifp.github.io`.
4. Copia el ID de cliente (termina en `.apps.googleusercontent.com`) y pégalo en [`docs/assets/js/acceso-config.js`](docs/assets/js/acceso-config.js), en `clientId`.

> **Importante:** es una puerta en el navegador, no una protección real. El repositorio es público (GitHub Pages gratis lo exige), así que el código y los textos se pueden ver en GitHub o en el código fuente de la página. Si el administrador de `g.educaand.es` bloquea apps de terceros, tendrá que autorizar este ID de cliente.

## Publicar la web (GitHub Pages)

**Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta **`/docs`**, y **Save**.

## Créditos

Editor: [CodeMirror 5](https://codemirror.net/5/) · Python en el navegador: [Pyodide](https://pyodide.org) · Estilo inspirado en la sencillez del [tutorial de Python de W3Schools](https://www.w3schools.com/python/).
