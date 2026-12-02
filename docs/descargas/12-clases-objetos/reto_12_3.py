# Python de Cero a Experto · 2º SMR (módulo optativo)
# 12. Clases y objetos · Reto 12.3: La clase Alumno
#
# Completa la clase Alumno: guarda el nombre y una lista de notas vacía. añadir_nota(nota) la añade a la lista, media() devuelve la media y aprobado() devuelve True si la media es 5 o más.
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

class Alumno:
    def __init__(self, nombre):
        pass  # guarda el nombre y crea la lista de notas

    # escribe aquí añadir_nota(), media() y aprobado()


# --- No cambies nada de aquí abajo ---
alumno = Alumno(input("Nombre: "))
for i in range(3):
    alumno.añadir_nota(float(input("Nota: ")))
print(alumno.nombre, "tiene de media", round(alumno.media(), 2))
if alumno.aprobado():
    print("Aprobado")
else:
    print("Suspenso")
