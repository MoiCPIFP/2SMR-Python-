# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejercicio 15.2 (solución)
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.title("Semáforo")

color = StringVar(value="red")
luz = Label(ventana, text="", width=20, height=6, bg="red")
luz.grid(row=0, column=0, columnspan=3, pady=10)

def cambiar():
    luz.config(bg=color.get())

Radiobutton(ventana, text="Rojo", value="red", variable=color, command=cambiar).grid(row=1, column=0)
Radiobutton(ventana, text="Ámbar", value="orange", variable=color, command=cambiar).grid(row=1, column=1)
Radiobutton(ventana, text="Verde", value="green", variable=color, command=cambiar).grid(row=1, column=2)

ventana.mainloop()
