# Python de Cero a Experto · 2º SMR (módulo optativo)
# 12. Clases y objetos · Reto 12.2: Cuenta bancaria
#
# Completa la clase Cuenta: empieza con el titular y saldo 0. ingresar(cantidad) suma al saldo. retirar(cantidad) resta, pero si no hay saldo suficiente no resta nada y muestra Saldo insuficiente.
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

class Cuenta:
    def __init__(self, titular):
        pass  # guarda el titular y pon el saldo a 0

    # escribe aquí ingresar() y retirar()


# --- No cambies nada de aquí abajo ---
cuenta = Cuenta(input("Titular: "))
while True:
    op = input("Operación (+cantidad, -cantidad o fin): ")
    if op == "fin":
        break
    if op[0] == "+":
        cuenta.ingresar(float(op[1:]))
    else:
        cuenta.retirar(float(op[1:]))
print(cuenta.titular, "tiene", cuenta.saldo, "€")
