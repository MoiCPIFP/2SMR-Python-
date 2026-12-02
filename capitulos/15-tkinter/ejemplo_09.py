# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 9
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.geometry("300x200")

Label(ventana, text="Arriba", bg="lightblue").pack(side=TOP, fill=X)
Label(ventana, text="Abajo", bg="lightgreen").pack(side=BOTTOM, fill=X)
Label(ventana, text="Izquierda", bg="khaki").pack(side=LEFT, fill=Y)
Label(ventana, text="Centro", bg="white").pack(expand=True)

ventana.mainloop()
