# Manual de Python 2º SMR (módulo optativo) · 11. Excepciones: try y except
# Ejercicio 11.1 (solución)

numeros = [6, 14, 11, 3, 2, 1, 15, 19]

try:
    posicion = int(input("Posición: "))
    print("Elemento:", numeros[posicion])
except ValueError:
    print("Debes escribir un número entero")
except IndexError:
    print(f"Esa posición no existe. Usa de 0 a {len(numeros) - 1}")
