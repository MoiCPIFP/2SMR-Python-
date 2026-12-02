# Python de Cero a Experto · 2º SMR (módulo optativo)
# 8. Listas y tuplas · Ejercicio 8.2 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

lista1 = []
lista2 = []

for i in range(5):
    lista1.append(int(input("Número para la lista 1: ")))
for i in range(5):
    lista2.append(int(input("Número para la lista 2: ")))

comunes = []
for n in lista1:
    if n in lista2 and n not in comunes:
        comunes.append(n)
print("En común:", comunes)
