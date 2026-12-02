# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 11
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.geometry("300x150")

Label(ventana, text="Esquina", bg="orange").place(x=10, y=10)
Label(ventana, text="Centro", bg="lightblue").place(relx=0.5, rely=0.5, anchor=CENTER)

ventana.mainloop()
