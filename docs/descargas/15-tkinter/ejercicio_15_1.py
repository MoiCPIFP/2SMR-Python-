# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejercicio 15.1 (solución)
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.title("Mayúsculas")

caja = Entry(ventana, width=25)
caja.grid(row=0, column=0, padx=5, pady=5)

resultado = Label(ventana, text="")
resultado.grid(row=1, column=0, columnspan=2)

def convertir():
    resultado.config(text=caja.get().upper())

Button(ventana, text="Mayúsculas", command=convertir).grid(row=0, column=1, padx=5)

ventana.mainloop()
