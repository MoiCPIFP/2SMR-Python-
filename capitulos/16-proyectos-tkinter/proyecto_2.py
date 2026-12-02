# Python de Cero a Experto · 2º SMR (módulo optativo)
# 16. Proyectos resueltos con Tkinter · Proyecto 2
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.title("Conversor de temperatura")

Label(ventana, text="Temperatura:").grid(row=0, column=0, padx=5, pady=5)
entrada = Entry(ventana, width=10)
entrada.grid(row=0, column=1, padx=5, pady=5)

modo = StringVar(value="C_F")
Radiobutton(ventana, text="°C → °F", value="C_F", variable=modo).grid(row=1, column=0)
Radiobutton(ventana, text="°F → °C", value="F_C", variable=modo).grid(row=1, column=1)

resultado = StringVar()
Label(ventana, textvariable=resultado, font=("Arial", 14), fg="blue").grid(row=3, column=0, columnspan=2, pady=10)

def convertir():
    try:
        t = float(entrada.get())
    except ValueError:
        resultado.set("Escribe un número")
        return
    if modo.get() == "C_F":
        resultado.set(f"{t} °C = {round(t * 9 / 5 + 32, 1)} °F")
    else:
        resultado.set(f"{t} °F = {round((t - 32) * 5 / 9, 1)} °C")

Button(ventana, text="Convertir", command=convertir).grid(row=2, column=0, columnspan=2)

ventana.mainloop()
