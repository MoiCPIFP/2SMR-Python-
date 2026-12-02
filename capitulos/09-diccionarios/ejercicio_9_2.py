# Python de Cero a Experto · 2º SMR (módulo optativo)
# 9. Diccionarios · Ejercicio 9.2 (solución)

notas = {'Mikel': 3, 'Ane': 8, 'Amaia': 12, 'Unai': 5, 'Jon': 8, 'Ainhoa': 7, 'Maite': 5}
valores = []

for v in notas.values():
    if v not in valores:
        valores.append(v)

print(valores)
