# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 4
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.title("Mi primera App")
ventana.geometry("350x200")

etiqueta = Label(ventana, text="Escribe tu nombre:")
etiqueta.grid(column=0, row=0)

caja = Entry(ventana, width=15)
caja.grid(column=1, row=0)

def saludar():
    nombre = caja.get()
    etiqueta.config(text="¡Hola, " + nombre + "!")

boton = Button(ventana, text="Saludar", command=saludar)
boton.grid(column=2, row=0)

ventana.mainloop()
