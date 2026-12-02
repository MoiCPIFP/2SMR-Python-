# Python de Cero a Experto · 2º SMR (módulo optativo)
# 3. Cadenas de texto (strings) · Ejercicio 3.2 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

posicion = int(input("Posición: "))
longitud = int(input("Longitud: "))
frase = input("Frase: ")

trozo = frase[posicion:posicion + longitud]
print(f'"{trozo}"')
