# Python de Cero a Experto · 2º SMR (módulo optativo)
# 3. Cadenas de texto (strings) · Ejercicio 3.3 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

frase = input("Frase: ")
vieja = input("Letra a reemplazar: ")
nueva = input("Nueva letra: ")

veces = frase.count(vieja)
print(f"{veces} apariciones. '{frase.replace(vieja, nueva)}'")
