<p align="center"><img src="assets/img/logo-banner.png" alt="Python de Cero a Experto" width="560"></p>

# Manual de Python · 2º SMR (módulo optativo)

Manual de iniciación a Python con **ejemplos interactivos**, uso del **depurador de Visual Studio Code** e **interfaces gráficas con Tkinter**.

Cada ejemplo de la web es un editor: se puede cambiar el código y pulsar **▶ Ejecutar** para ver el resultado debajo. Python se ejecuta dentro del navegador con [Pyodide](https://pyodide.org), sin instalar nada.

🌐 **Web:** se publica con GitHub Pages en `https://<usuario>.github.io/<repositorio>/`

## Capítulos

| Nº | Capítulo | Página | Código |
| --- | --- | --- | --- |
| 1 | Introducción y preparación del entorno (Python + VS Code) | [ver](capitulos/01-introduccion.html) | [código](codigo/01-introduccion) |
| 2 | Variables y tipos de datos | [ver](capitulos/02-variables.html) | [código](codigo/02-variables) |
| 3 | Cadenas de texto (strings) | [ver](capitulos/03-cadenas.html) | [código](codigo/03-cadenas) |
| 4 | Operadores | [ver](capitulos/04-operadores.html) | [código](codigo/04-operadores) |
| 5 | Condicionales: if, elif, else | [ver](capitulos/05-condicionales.html) | [código](codigo/05-condicionales) |
| 6 | Bucles: while y for | [ver](capitulos/06-bucles.html) | [código](codigo/06-bucles) |
| 7 | El depurador de VS Code | [ver](capitulos/07-depurador.html) | [código](codigo/07-depurador) |
| 8 | Listas y tuplas | [ver](capitulos/08-listas-tuplas.html) | [código](codigo/08-listas-tuplas) |
| 9 | Diccionarios | [ver](capitulos/09-diccionarios.html) | [código](codigo/09-diccionarios) |
| 10 | Funciones | [ver](capitulos/10-funciones.html) | [código](codigo/10-funciones) |
| 11 | Excepciones: try y except | [ver](capitulos/11-excepciones.html) | [código](codigo/11-excepciones) |
| 12 | Clases y objetos | [ver](capitulos/12-clases-objetos.html) | [código](codigo/12-clases-objetos) |
| 13 | Herencia | [ver](capitulos/13-herencia.html) | [código](codigo/13-herencia) |
| 14 | Módulos y paquetes | [ver](capitulos/14-modulos-paquetes.html) | [código](codigo/14-modulos-paquetes) |
| 15 | Interfaces gráficas con Tkinter | [ver](capitulos/15-tkinter.html) | [código](codigo/15-tkinter) |
| 16 | Proyectos resueltos con Tkinter | [ver](capitulos/16-proyectos-tkinter.html) | [código](codigo/16-proyectos-tkinter) |
| 17 | Chuleta final | [ver](capitulos/17-chuleta.html) | — |

## Estructura del repositorio

```
├── index.html              Portada e índice
├── capitulos/              Una página HTML por capítulo
├── codigo/                 Los programas de cada capítulo (.py), listos para VS Code
│   ├── 06-bucles/
│   │   ├── ejemplo_01.py
│   │   └── ejercicio_6_4.py
│   └── ...
├── assets/
│   ├── css/manual.css      Estilos
│   ├── js/manual.js        Editor (CodeMirror) y ejecución de Python (Pyodide)
│   └── img/                Portada y capturas de las ventanas Tkinter
└── .nojekyll               Indica a GitHub Pages que sirva los archivos tal cual
```

## Usar el código en VS Code

1. Descarga el repositorio (botón **Code → Download ZIP**) o clónalo con `git clone`.
2. En VS Code: **Archivo → Abrir carpeta** y elige la carpeta `codigo`.
3. Abre cualquier `.py` y pulsa ▶. Los ejemplos de Tkinter (capítulos 15 y 16) solo funcionan así, en el ordenador, porque abren ventanas de escritorio.

Los archivos `ejercicio_X_Y.py` contienen la **solución**. Intenta resolver el ejercicio en la web antes de mirarla.

## Publicar en GitHub Pages

En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)` y **Save**. En uno o dos minutos la web aparece en la dirección indicada arriba.

## Créditos

- Basado en *Aprende Python desde cero a experto*, de Jon Vadillo (Leanpub, 2020), y en los apuntes *Interfaces gráficas en Python con Tkinter*.
- Estilo inspirado en la sencillez del [tutorial de Python de W3Schools](https://www.w3schools.com/python/).
- Editor: [CodeMirror 5](https://codemirror.net/5/). Python en el navegador: [Pyodide](https://pyodide.org).
