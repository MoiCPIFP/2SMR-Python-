# Manual de Python 4º ESO · 7. El depurador de VS Code
# Ejercicio 7.1 (solución)

pares = 0
for n in range(1, 11):
    if n % 2 == 0:
        pares += 1
        pares += 1
print("Hay", pares, "pares")
