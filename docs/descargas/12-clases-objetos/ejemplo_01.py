# Python de Cero a Experto · 2º SMR (módulo optativo)
# 12. Clases y objetos · Ejemplo 1

class Persona:
    def __init__(self, nombre, edad):
        self.nombre = nombre
        self.edad = edad

    def camina(self):
        print(self.nombre + " está caminando")

p1 = Persona("Mike", 25)
p2 = Persona("Ane", 16)

p1.camina()
print(p2.nombre, p2.edad)
