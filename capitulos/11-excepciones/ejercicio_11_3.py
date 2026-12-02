# Python de Cero a Experto · 2º SMR (módulo optativo)
# 11. Excepciones: try y except · Ejercicio 11.3 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

while True:
    try:
        n = int(input("Escribe un número entero: "))
        break
    except ValueError:
        print("Eso no es un número entero. Prueba otra vez.")
print("Has escrito", n)
