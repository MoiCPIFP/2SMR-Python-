# Python de Cero a Experto · 2º SMR (módulo optativo)
# 14. Módulos y paquetes · Ejemplo 1

import math
print(math.sqrt(16))    # 4.0  (raíz cuadrada)
print(math.pi)          # 3.141592653589793

from random import randint, choice
print(randint(1, 6))                     # un dado: número al azar del 1 al 6
print(choice(["piedra", "papel", "tijera"]))   # elige uno al azar
