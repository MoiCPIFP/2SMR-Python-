# Python de Cero a Experto · 2º SMR (módulo optativo)
# 10. Funciones · Ejercicio 10.2 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

from random import randint

def comprobar(intento, secreto):
    if intento < secreto:
        print("El número es más alto")
        return False
    elif intento > secreto:
        print("El número es más bajo")
        return False
    else:
        print("¡Has acertado!")
        return True

secreto = randint(1, 10)
acertado = False
while not acertado:
    intento = int(input("Adivina el número (1-10): "))
    acertado = comprobar(intento, secreto)
