# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 2
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.geometry("350x200")

lbl = Label(ventana, text="Hola", font=("Arial", 30, "bold"))
lbl.grid(column=0, row=0)

ventana.mainloop()
