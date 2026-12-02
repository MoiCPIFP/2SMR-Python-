# Python de Cero a Experto · 2º SMR (módulo optativo)
# 9. Diccionarios · Ejemplo 2

estudiante = {"nombre": "Iñaki", "edad": 15, "nota_media": 7.25, "repetidor": False}

estudiante["edad"] = 16          # cambia un valor existente
estudiante["suspensos"] = 1      # añade una pareja nueva
del estudiante["repetidor"]      # borra una pareja
print(estudiante)
