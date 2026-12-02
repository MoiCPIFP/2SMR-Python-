# Python de Cero a Experto · 2º SMR (módulo optativo)
# 7. El depurador de VS Code · Ejemplo 1

notas = [7, 5, 8, 6]
total = 0
for i in range(1, len(notas)):
    total += notas[i]
media = total / len(notas)
print("Media:", media)
