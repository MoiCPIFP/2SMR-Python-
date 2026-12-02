# Python de Cero a Experto · 2º SMR (módulo optativo)
# 6. Bucles: while y for · Ejercicio 6.4 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

intentos = 3
while intentos > 0:
    usuario = input("Introduce el nombre de usuario: ")
    clave = input("Introduce la contraseña: ")
    if usuario == "root" and clave == "toor":
        print("¡Bienvenido!")
        break
    intentos -= 1
    print(f"Datos incorrectos. Le quedan {intentos} intentos.")
else:
    print("Has agotado todos tus intentos.")
