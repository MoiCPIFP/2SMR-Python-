# Python de Cero a Experto · 2º SMR (módulo optativo)
# 9. Diccionarios · Ejercicio 9.1 (solución)

numeros = [12, 23, 5, 12, 92, 5, 12, 5, 29, 92, 64, 23]
veces = {}

for n in numeros:
    if n in veces:
        veces[n] += 1
    else:
        veces[n] = 1

print(veces)
