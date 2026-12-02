# Manual de Python 2º SMR (módulo optativo) · 15. Interfaces gráficas con Tkinter

from tkinter import *

ventana = Tk()
ventana.title("Imagen")

imagen = PhotoImage(file="logo.png")   # el archivo debe estar en la misma carpeta
lbl = Label(ventana, image=imagen)
lbl.pack()

ventana.mainloop()
