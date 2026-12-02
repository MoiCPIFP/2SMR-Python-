# Manual de Python 2º SMR (módulo optativo) · 10. Funciones
# Ejercicio 10.1 (solución)

def es_primo(n):
    if n < 2:
        return False
    for divisor in range(2, n):
        if n % divisor == 0:
            return False      # tiene un divisor: no es primo
    return True

numero = int(input("Número: "))
if es_primo(numero):
    print(numero, "es primo")
else:
    print(numero, "no es primo")
