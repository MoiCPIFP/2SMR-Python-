# Manual de Python 2º SMR (módulo optativo) · 9. Diccionarios
# Ejercicio 9.4 (solución)

estudiantes = {}

for i in range(1, 11):
    nombre = input("Nombre del alumno (o 'fin'): ")
    if nombre == "fin":
        break
    nota = float(input("Nota: "))
    estudiantes[str(i)] = {"nombre": nombre, "nota": nota}

aprobados = []
suspensos = []
suma = 0
for datos in estudiantes.values():
    suma += datos["nota"]
    if datos["nota"] >= 5:
        aprobados.append(datos["nombre"])
    else:
        suspensos.append(datos["nombre"])

print("Aprobados:", aprobados)
print("Suspensos:", suspensos)
if len(estudiantes) > 0:
    print("Nota media:", round(suma / len(estudiantes), 2))
