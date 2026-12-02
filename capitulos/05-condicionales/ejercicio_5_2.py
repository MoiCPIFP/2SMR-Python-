# Python de Cero a Experto · 2º SMR (módulo optativo)
# 5. Condicionales: if, elif, else · Ejercicio 5.2 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

usuario = input("Introduce el nombre de usuario: ")
clave = input("Introduce la contraseña: ")

if usuario == "root" and clave == "toor":
    print("¡Bienvenido!")
else:
    print("Acceso fallido")
