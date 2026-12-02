# Python de Cero a Experto · 2º SMR (módulo optativo)
# 5. Condicionales: if, elif, else · Ejercicio 5.1 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

numero = float(input("Introduce un número: "))

if numero > 0:
    print("Es un número positivo.")
elif numero == 0:
    print("Es igual a cero.")
else:
    print("Es un número negativo.")
