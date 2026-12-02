# Python de Cero a Experto · 2º SMR (módulo optativo)
# 12. Clases y objetos · Ejercicio 12.2 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

class Robot:
    def __init__(self):
        self.x = 0
        self.y = 0
        self.ordenes = ""

    def mueve(self, secuencia):
        self.ordenes += secuencia
        for orden in secuencia:
            if orden == "A":
                self.x += 1
            elif orden == "R":
                self.x -= 1
            elif orden == "I":
                self.y -= 1
            elif orden == "D":
                self.y += 1

    def posicion_actual(self):
        return f"Posición actual: {self.x},{self.y}"

    def volver_al_inicio(self):
        camino = ""
        if self.x > 0:
            camino += "R" * self.x
        else:
            camino += "A" * (-self.x)
        if self.y > 0:
            camino += "I" * self.y
        else:
            camino += "D" * (-self.y)
        return camino

mi_robot = Robot()
orden = input("Introduce la orden: ")
while orden != "fin":
    mi_robot.mueve(orden)
    print(mi_robot.posicion_actual())
    orden = input("Introduce la orden: ")

print("Órdenes recibidas:", mi_robot.ordenes)
print("Secuencia para volver al inicio:", mi_robot.volver_al_inicio())
