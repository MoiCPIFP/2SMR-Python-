# Python de Cero a Experto · 2º SMR (módulo optativo)
# 16. Proyectos resueltos con Tkinter · Reto 16.1: El cerebro de la calculadora
#
# Crea la función calcular(a, op, b) que haga la operación op (+, -, * o /) y devuelva el resultado. Si se divide entre 0 debe devolver el texto Error: división entre cero. Es la parte que usaría el botón = de la calculadora con Tkinter.
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

def calcular(a, op, b):
    pass  # haz la operación y devuelve el resultado


# --- No cambies nada de aquí abajo ---
for i in range(3):
    a = float(input("Primer número: "))
    op = input("Operación (+ - * /): ")
    b = float(input("Segundo número: "))
    print(calcular(a, op, b))
