# Python de Cero a Experto · 2º SMR (módulo optativo)
# 13. Herencia · Reto 13.1: Perros y gatos
#
# Completa las clases Perro y Gato, que heredan de Animal. Cada una cambia el método hablar(): el perro devuelve Guau y el gato Miau.
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

class Animal:
    def __init__(self, nombre):
        self.nombre = nombre

    def hablar(self):
        return "..."


# escribe aquí las clases Perro y Gato


# --- No cambies nada de aquí abajo ---
animales = []
for i in range(3):
    tipo = input("Tipo (perro o gato): ")
    nombre = input("Nombre: ")
    if tipo == "perro":
        animales.append(Perro(nombre))
    else:
        animales.append(Gato(nombre))
for a in animales:
    print(a.nombre, "dice", a.hablar())
