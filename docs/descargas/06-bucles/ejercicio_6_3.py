# Python de Cero a Experto · 2º SMR (módulo optativo)
# 6. Bucles: while y for · Ejercicio 6.3 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

inicio = int(input("Introduce el número de inicio: "))
fin = int(input("Introduce el número de fin: "))

pares = 0
impares = 0
for n in range(inicio, fin + 1):
    if n % 2 == 0:
        pares += n
    else:
        impares += n
print(f"Los pares suman {pares} y los impares {impares}")
