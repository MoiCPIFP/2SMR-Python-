# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 3
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.geometry("350x200")

lbl = Label(ventana, text="Hola")
lbl.grid(column=0, row=0)

def clic():
    lbl.config(text="¡Has pulsado el botón!")

btn = Button(ventana, text="Púlsame", command=clic)
btn.grid(column=1, row=0)

ventana.mainloop()
