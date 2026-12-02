# Python de Cero a Experto · 2º SMR (módulo optativo)
# 10. Funciones · Ejercicio 10.3 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

def en_rango(n, minimo, maximo):
    return minimo <= n <= maximo

def esta_en_lista(n, lista):
    return n in lista

NUMEROS = [6, 14, 11, 3, 2, 1, 15, 19]

n = int(input("Número del 1 al 20: "))
while not en_rango(n, 1, 20):
    n = int(input("Fuera de rango. Otro número del 1 al 20: "))

if esta_en_lista(n, NUMEROS):
    print(n, "está en la lista")
else:
    print(n, "no está en la lista")
