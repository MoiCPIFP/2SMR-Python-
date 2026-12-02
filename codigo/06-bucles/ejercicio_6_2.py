# Manual de Python 2º SMR (módulo optativo) · 6. Bucles: while y for
# Ejercicio 6.2 (solución)

inicio = int(input("Introduce el número de inicio: "))
fin = int(input("Introduce el número de fin: "))

total = 0
for n in range(inicio, fin + 1):   # fin + 1 para que fin entre
    total += n
print("El resultado es:", total)
