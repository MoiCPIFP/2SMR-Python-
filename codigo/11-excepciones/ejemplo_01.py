# Manual de Python 2º SMR (módulo optativo) · 11. Excepciones: try y except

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
