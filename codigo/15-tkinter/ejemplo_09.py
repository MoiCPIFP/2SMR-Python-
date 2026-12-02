# Manual de Python 4º ESO · 15. Interfaces gráficas con Tkinter

from tkinter import *

ventana = Tk()
ventana.title("Imagen")

imagen = PhotoImage(file="logo.png")   # el archivo debe estar en la misma carpeta
lbl = Label(ventana, image=imagen)
lbl.pack()

ventana.mainloop()
