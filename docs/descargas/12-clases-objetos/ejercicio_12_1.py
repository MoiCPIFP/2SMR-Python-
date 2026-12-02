# Python de Cero a Experto · 2º SMR (módulo optativo)
# 12. Clases y objetos · Ejercicio 12.1 (solución)

class Coche:
    def __init__(self, matricula, marca):
        self.matricula = matricula
        self.marca = marca
        self.kilometros_recorridos = 0.0
        self.gasolina = 0.0

    def repostar(self, litros):
        self.gasolina += litros

    def avanzar(self, km):
        consumo = km * 0.1
        if consumo > self.gasolina:
            print("Es necesario repostar para recorrer la cantidad indicada de kilómetros")
        else:
            self.kilometros_recorridos += km
            self.gasolina -= consumo

coche = Coche("1122PKL", "Audi")
coche.repostar(20)
coche.avanzar(120)
print(f"Km: {coche.kilometros_recorridos}. Gasolina: {coche.gasolina:.1f}")
coche.avanzar(150)
