# Python de Cero a Experto · 2º SMR (módulo optativo)
# 11. Excepciones: try y except · Ejemplo 1
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

try:
    numero = int(input("Introduce un número: "))
    resultado = 150 / numero
    print(resultado)
except ValueError:
    print("Número inválido")
except ZeroDivisionError:
    print("No se puede dividir entre 0")
finally:
    print("Fin del programa")
