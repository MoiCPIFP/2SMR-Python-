# Python de Cero a Experto · 2º SMR (módulo optativo)
# 12. Clases y objetos · Ejemplo 3

class Cuenta:
    def __init__(self, titular):
        self.titular = titular   # público
        self.__saldo = 0         # privado
