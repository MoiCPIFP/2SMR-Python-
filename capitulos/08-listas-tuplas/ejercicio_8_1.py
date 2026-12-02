# Python de Cero a Experto · 2º SMR (módulo optativo)
# 8. Listas y tuplas · Ejercicio 8.1 (solución)

lista = [12, 23, 5, 29, 92, 64]

# 1. Quita el último y ponlo al principio
ultimo = lista.pop()
lista.insert(0, ultimo)
print(lista)

# 2. Mueve el segundo elemento al final
segundo = lista.pop(1)
lista.append(segundo)
print(lista)

# 3. Añade 14 al principio
lista.insert(0, 14)
print(lista)

# 4. Añade al final la suma de todos
lista.append(sum(lista))
print(lista)

# 5. Fusiona con [4, 11, 32]
lista.extend([4, 11, 32])
print(lista)

# 6. Elimina los impares (creamos una lista nueva solo con los pares)
pares = []
for n in lista:
    if n % 2 == 0:
        pares.append(n)
lista = pares
print(lista)

# 7. Ordena de menor a mayor
lista.sort()
print(lista)

# 8. Vacía la lista
lista.clear()
print(lista)
