# Python de Cero a Experto · 2º SMR (módulo optativo)
# 9. Diccionarios · Ejercicio 9.3 (solución)
# Este programa pide datos por teclado: ejecútalo y escribe las respuestas en la terminal.

usuarios = {
    "iperurena": {"nombre": "Iñaki", "apellido": "Perurena", "password": "123123"},
    "fmuguruza": {"nombre": "Fermín", "apellido": "Muguruza", "password": "654321"},
    "aolaizola": {"nombre": "Aimar", "apellido": "Olaizola", "password": "123456"}
}

intentos = 3
while intentos > 0:
    usuario = input("Usuario: ")
    clave = input("Contraseña: ")
    if usuario in usuarios and usuarios[usuario]["password"] == clave:
        datos = usuarios[usuario]
        print(f"Bienvenido, {datos['nombre']} {datos['apellido']}")
        break
    intentos -= 1
    print(f"Datos incorrectos. Te quedan {intentos} intentos.")
else:
    print("Has agotado todos tus intentos.")
