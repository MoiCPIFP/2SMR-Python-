# Manual de Python 4º ESO · 3. Cadenas de texto (strings)
# Ejercicio 3.3 (solución)

frase = input("Frase: ")
vieja = input("Letra a reemplazar: ")
nueva = input("Nueva letra: ")

veces = frase.count(vieja)
print(f"{veces} apariciones. '{frase.replace(vieja, nueva)}'")
