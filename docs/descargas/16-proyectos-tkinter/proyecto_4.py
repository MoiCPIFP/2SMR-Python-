# Python de Cero a Experto · 2º SMR (módulo optativo)
# 16. Proyectos resueltos con Tkinter · Proyecto 4
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *
from random import randint

secreto = randint(1, 100)
intentos = 0

ventana = Tk()
ventana.title("Adivina el número")

Label(ventana, text="He pensado un número del 1 al 100").pack(pady=5)
caja = Entry(ventana, width=8, font=("Arial", 16), justify="center")
caja.pack()

pista = Label(ventana, text="", font=("Arial", 12))
pista.pack(pady=5)

def comprobar():
    global intentos
    try:
        n = int(caja.get())
    except ValueError:
        pista.config(text="Escribe un número entero", fg="black")
        return
    intentos += 1
    if n < secreto:
        pista.config(text="Más alto ↑", fg="orange")
    elif n > secreto:
        pista.config(text="Más bajo ↓", fg="orange")
    else:
        pista.config(text=f"¡Acertaste en {intentos} intentos!", fg="green")
        boton.config(state="disabled")
    caja.delete(0, END)

boton = Button(ventana, text="Probar", command=comprobar)
boton.pack(pady=5)

ventana.mainloop()
