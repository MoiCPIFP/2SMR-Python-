# Python de Cero a Experto · 2º SMR (módulo optativo)
# 13. Herencia · Reto 13.2: Empleados y gerentes
#
# Empleado tiene nombre y sueldo mensual, y salario_anual() devuelve sueldo × 12. Completa Gerente, que hereda de Empleado, recibe además un bonus y su salario_anual() es el de un empleado más el bonus. Usa super().
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

class Empleado:
    def __init__(self, nombre, sueldo):
        self.nombre = nombre
        self.sueldo = sueldo

    def salario_anual(self):
        return self.sueldo * 12


# escribe aquí la clase Gerente


# --- No cambies nada de aquí abajo ---
e = Empleado(input("Empleado: "), float(input("Sueldo mensual: ")))
g = Gerente(input("Gerente: "), float(input("Sueldo mensual: ")), float(input("Bonus anual: ")))
for p in (e, g):
    print(p.nombre, "cobra al año", p.salario_anual(), "€")
