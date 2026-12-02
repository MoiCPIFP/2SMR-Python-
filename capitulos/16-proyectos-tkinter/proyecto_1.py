# Python de Cero a Experto · 2º SMR (módulo optativo)
# 16. Proyectos resueltos con Tkinter · Proyecto 1
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *
from tkinter import messagebox

ventana = Tk()
ventana.title("Calculadora")
ventana.resizable(False, False)

Label(ventana, text="Número 1:").grid(row=0, column=0, padx=5, pady=5, sticky=E)
num1 = Entry(ventana, width=12)
num1.grid(row=0, column=1, columnspan=3, padx=5, pady=5, sticky=W)

Label(ventana, text="Número 2:").grid(row=1, column=0, padx=5, pady=5, sticky=E)
num2 = Entry(ventana, width=12)
num2.grid(row=1, column=1, columnspan=3, padx=5, pady=5, sticky=W)

resultado = Label(ventana, text="Resultado: ", font=("Arial", 14, "bold"))
resultado.grid(row=3, column=0, columnspan=4, pady=10)

def calcular(operacion):
    try:
        a = float(num1.get())
        b = float(num2.get())
        if operacion == "+":
            r = a + b
        elif operacion == "-":
            r = a - b
        elif operacion == "*":
            r = a * b
        else:
            r = a / b
        resultado.config(text=f"Resultado: {round(r, 2)}")
    except ValueError:
        messagebox.showerror("Error", "Escribe dos números válidos")
    except ZeroDivisionError:
        messagebox.showerror("Error", "No se puede dividir entre 0")

Button(ventana, text="+", width=4, command=lambda: calcular("+")).grid(row=2, column=0, padx=3)
Button(ventana, text="−", width=4, command=lambda: calcular("-")).grid(row=2, column=1, padx=3)
Button(ventana, text="×", width=4, command=lambda: calcular("*")).grid(row=2, column=2, padx=3)
Button(ventana, text="÷", width=4, command=lambda: calcular("/")).grid(row=2, column=3, padx=3)

ventana.mainloop()
