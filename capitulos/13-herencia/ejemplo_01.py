# Python de Cero a Experto · 2º SMR (módulo optativo)
# 13. Herencia · Ejemplo 1

class Dispositivo:
    def __init__(self, identificador, marca):
        self.identificador = identificador
        self.marca = marca

    def conectar(self):
        print("¡Conectado!")

class Teclado(Dispositivo):            # Teclado hereda de Dispositivo
    def __init__(self, identificador, marca, tipo):
        super().__init__(identificador, marca)
        self.tipo = tipo

    def pulsar_tecla(self, tecla):
        print("Has pulsado", tecla)

t1 = Teclado("0001", "Logitech", "QWERTY")
print(t1.marca, t1.tipo)
t1.conectar()          # método heredado del padre
t1.pulsar_tecla("a")   # método propio
