# Python de Cero a Experto · 2º SMR (módulo optativo)
# 10. Funciones · Ejemplo 4

def suma_todo(*numeros):
    total = 0
    for n in numeros:
        total += n
    return total

print(suma_todo(5, 2, 12, 6, 9))   # 34
