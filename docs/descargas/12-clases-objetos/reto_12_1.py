# Python de Cero a Experto · 2º SMR (módulo optativo)
# 12. Clases y objetos · Reto 12.1: La clase Rectangulo
#
# Completa la clase Rectangulo: el constructor guarda base y altura, area() devuelve base × altura y perimetro() devuelve 2 × (base + altura). El programa de abajo ya la usa: no lo cambies.
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

class Rectangulo:
    def __init__(self, base, altura):
        pass  # guarda base y altura

    # escribe aquí los métodos area() y perimetro()


# --- No cambies nada de aquí abajo ---
b = float(input("Base: "))
h = float(input("Altura: "))
r = Rectangulo(b, h)
print("Área:", r.area())
print("Perímetro:", r.perimetro())
