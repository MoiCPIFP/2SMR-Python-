# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 5
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
contador = IntVar(value=0)

def sumar():
    contador.set(contador.get() + 1)

Label(ventana, textvariable=contador, font=("Arial", 40)).pack(pady=10)
Button(ventana, text="+1", command=sumar).pack()

ventana.mainloop()
