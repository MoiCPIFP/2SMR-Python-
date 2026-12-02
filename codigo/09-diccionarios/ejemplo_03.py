# Manual de Python 4º ESO · 9. Diccionarios

edades = {"Ane": 22, "Jokin": 27, "Aitor": 15}

for nombre in edades:                  # recorre las claves
    print(nombre)

for nombre, edad in edades.items():    # claves y valores a la vez
    print(f"{nombre} tiene {edad} años")
