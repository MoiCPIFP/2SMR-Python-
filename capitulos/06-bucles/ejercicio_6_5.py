# Python de Cero a Experto · 2º SMR (módulo optativo)
# 6. Bucles: while y for · Ejercicio 6.5 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

mayor = int(input("Introduce un número: "))
for i in range(4):
    n = int(input("Introduce un número: "))
    if n > mayor:
        mayor = n
print("El número más alto es:", mayor)
