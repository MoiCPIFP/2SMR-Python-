# Python de Cero a Experto · 2º SMR (módulo optativo)
# 13. Herencia · Reto 13.3: Figuras
#
# Completa Cuadrado(lado) y Circulo(radio), que heredan de Figura. Cada una devuelve su area() y su nombre() (Cuadrado o Círculo). Usa 3.14159 como π.
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

class Figura:
    def area(self):
        return 0

    def nombre(self):
        return "Figura"


# escribe aquí las clases Cuadrado y Circulo


# --- No cambies nada de aquí abajo ---
figuras = [Cuadrado(float(input("Lado del cuadrado: "))), Circulo(float(input("Radio del círculo: ")))]
for f in figuras:
    print(f.nombre(), "de área", round(f.area(), 2))
