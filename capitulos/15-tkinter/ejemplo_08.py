# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 8
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.
# Necesita el archivo logo.png en la misma carpeta (está incluido).

from tkinter import *

ventana = Tk()
ventana.title("Imagen")

imagen = PhotoImage(file="logo.png")   # el archivo debe estar en la misma carpeta
lbl = Label(ventana, image=imagen)
lbl.pack()

ventana.mainloop()
