# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 6
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *
from tkinter import messagebox

ventana = Tk()
ventana.title("Elige tu asignatura")

seleccion = StringVar(value="Mates")

Radiobutton(ventana, text="Matemáticas", value="Mates", variable=seleccion).grid(column=0, row=0, sticky=W)
Radiobutton(ventana, text="Tecnología", value="Tecno", variable=seleccion).grid(column=0, row=1, sticky=W)
Radiobutton(ventana, text="Inglés", value="Inglés", variable=seleccion).grid(column=0, row=2, sticky=W)

acepto = BooleanVar()
Checkbutton(ventana, text="Acepto las normas", variable=acepto).grid(column=0, row=3, sticky=W)

def enviar():
    if acepto.get():
        messagebox.showinfo("Elección", "Has elegido " + seleccion.get())
    else:
        messagebox.showwarning("Aviso", "Debes aceptar las normas")

Button(ventana, text="Enviar", command=enviar).grid(column=0, row=4)

ventana.mainloop()
