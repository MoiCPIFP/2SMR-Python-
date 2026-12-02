# Python de Cero a Experto · 2º SMR (módulo optativo)
# 6. Bucles: while y for · Ejercicio 6.1 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

n = int(input("Introduce un número del 1 al 10: "))
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")
