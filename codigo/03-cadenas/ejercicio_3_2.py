# Manual de Python 2º SMR (módulo optativo) · 3. Cadenas de texto (strings)
# Ejercicio 3.2 (solución)

posicion = int(input("Posición: "))
longitud = int(input("Longitud: "))
frase = input("Frase: ")

trozo = frase[posicion:posicion + longitud]
print(f'"{trozo}"')
