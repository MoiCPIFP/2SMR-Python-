# Manual de Python 4º ESO · 12. Clases y objetos

class Cuenta:
    def __init__(self, titular):
        self.titular = titular   # público
        self.__saldo = 0         # privado
