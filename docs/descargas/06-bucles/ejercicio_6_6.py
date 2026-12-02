# Python de Cero a Experto · 2º SMR (módulo optativo)
# 6. Bucles: while y for · Ejercicio 6.6 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

mayor = None
while True:
    dato = input("Introduce un número: ")
    if dato == "fin":
        break
    n = int(dato)
    if mayor is None or n > mayor:
        mayor = n
print("El número más alto es:", mayor)
