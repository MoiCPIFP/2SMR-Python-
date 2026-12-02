# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 10
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.title("Formulario")

Label(ventana, text="Nombre:").grid(row=0, column=0, sticky=E, padx=5, pady=5)
Entry(ventana).grid(row=0, column=1, padx=5, pady=5)
Label(ventana, text="Email:").grid(row=1, column=0, sticky=E, padx=5, pady=5)
Entry(ventana).grid(row=1, column=1, padx=5, pady=5)
Button(ventana, text="Enviar").grid(row=2, column=0, columnspan=2, pady=10)

ventana.mainloop()
