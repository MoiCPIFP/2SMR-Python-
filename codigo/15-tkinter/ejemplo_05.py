# Manual de Python 4º ESO · 15. Interfaces gráficas con Tkinter

from tkinter import *

ventana = Tk()
contador = IntVar(value=0)

def sumar():
    contador.set(contador.get() + 1)

Label(ventana, textvariable=contador, font=("Arial", 40)).pack(pady=10)
Button(ventana, text="+1", command=sumar).pack()

ventana.mainloop()
