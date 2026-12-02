# Manual de Python 4º ESO · 11. Excepciones: try y except
# Ejercicio 11.2 (solución)

capitales = {"España": "Madrid", "Francia": "París", "Italia": "Roma"}

pais = input("País: ")
try:
    print("Capital:", capitales[pais])
except KeyError:
    print(f"No tengo la capital de {pais}")
