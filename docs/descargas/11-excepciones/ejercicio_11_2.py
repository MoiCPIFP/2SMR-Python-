# Python de Cero a Experto · 2º SMR (módulo optativo)
# 11. Excepciones: try y except · Ejercicio 11.2 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

capitales = {"España": "Madrid", "Francia": "París", "Italia": "Roma"}

pais = input("País: ")
try:
    print("Capital:", capitales[pais])
except KeyError:
    print(f"No tengo la capital de {pais}")
