# Manual de Python 2º SMR (módulo optativo) · 6. Bucles: while y for
# Ejercicio 6.5 (solución)

mayor = int(input("Introduce un número: "))
for i in range(4):
    n = int(input("Introduce un número: "))
    if n > mayor:
        mayor = n
print("El número más alto es:", mayor)
