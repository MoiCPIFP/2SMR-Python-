# Manual de Python 2º SMR (módulo optativo) · 15. Interfaces gráficas con Tkinter

from tkinter import *

ventana = Tk()
ventana.geometry("350x200")

lbl = Label(ventana, text="Hola", font=("Arial", 30, "bold"))
lbl.grid(column=0, row=0)

ventana.mainloop()
