# Manual de Python 2º SMR (módulo optativo) · 5. Condicionales: if, elif, else
# Ejercicio 5.2 (solución)

usuario = input("Introduce el nombre de usuario: ")
clave = input("Introduce la contraseña: ")

if usuario == "root" and clave == "toor":
    print("¡Bienvenido!")
else:
    print("Acceso fallido")
