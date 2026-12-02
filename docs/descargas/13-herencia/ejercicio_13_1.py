# Python de Cero a Experto · 2º SMR (módulo optativo)
# 13. Herencia · Ejercicio 13.1 (solución)

class Vehiculo:
    def __init__(self, marca):
        self.marca = marca
        self.kilometros = 0

    def sumar_km(self, km):
        self.kilometros += km


class Coche(Vehiculo):
    def __init__(self, matricula, marca):
        super().__init__(marca)
        self.matricula = matricula
        self.gasolina = 0

    def repostar(self, litros):
        self.gasolina += litros

    def avanzar(self, km):
        consumo = km * 0.1
        if consumo > self.gasolina:
            print("Es necesario repostar para recorrer la cantidad indicada de kms.")
        else:
            self.sumar_km(km)
            self.gasolina -= consumo


class Bicicleta(Vehiculo):
    def __init__(self, marca):
        super().__init__(marca)
        self.km_desde_hinchado = 0

    def hinchar_ruedas(self):
        self.km_desde_hinchado = 0

    def avanzar(self, km):
        if self.km_desde_hinchado + km > 50:
            print("Es necesario hinchar para recorrer la cantidad indicada de kms.")
        else:
            self.sumar_km(km)
            self.km_desde_hinchado += km


coche = Coche("1122PKL", "Audi")
coche.repostar(20)
coche.avanzar(120)
print(f"Total de kms coche: {coche.kilometros}. Gasolina: {coche.gasolina:.1f}")
coche.avanzar(40)
print(f"Total de kms coche: {coche.kilometros}. Gasolina: {coche.gasolina:.1f}")

bici = Bicicleta("BH")
bici.avanzar(30)
print(f"Total de kms bici: {bici.kilometros}")
bici.avanzar(25)
print(f"Total de kms bici: {bici.kilometros}")
bici.hinchar_ruedas()
bici.avanzar(25)
print(f"Total de kms bici: {bici.kilometros}")
