# Python de Cero a Experto · 2º SMR (módulo optativo)
# 12. Clases y objetos · Ejemplo 2

class Alumno:
    centro = "IES Miguel Delibes"     # de clase: común a todos
    def __init__(self, nombre):
        self.nombre = nombre           # de instancia: propio de cada uno

a = Alumno("Lorea")
b = Alumno("Julen")
print(a.nombre, a.centro)   # Lorea IES Miguel Delibes
print(b.nombre, b.centro)   # Julen IES Miguel Delibes
