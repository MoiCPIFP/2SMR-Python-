# Python de Cero a Experto · 2º SMR (módulo optativo)
# 16. Proyectos resueltos con Tkinter · Proyecto 3
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *
from tkinter import messagebox

usuarios = {
    "iperurena": {"nombre": "Iñaki", "password": "123123"},
    "fmuguruza": {"nombre": "Fermín", "password": "654321"},
}
intentos = 3

ventana = Tk()
ventana.title("Inicio de sesión")

Label(ventana, text="Usuario:").grid(row=0, column=0, padx=5, pady=5, sticky=E)
caja_usuario = Entry(ventana)
caja_usuario.grid(row=0, column=1, padx=5, pady=5)

Label(ventana, text="Contraseña:").grid(row=1, column=0, padx=5, pady=5, sticky=E)
caja_clave = Entry(ventana, show="*")
caja_clave.grid(row=1, column=1, padx=5, pady=5)

def entrar():
    global intentos
    usuario = caja_usuario.get()
    clave = caja_clave.get()
    if usuario in usuarios and usuarios[usuario]["password"] == clave:
        messagebox.showinfo("Bienvenido", "¡Hola, " + usuarios[usuario]["nombre"] + "!")
        ventana.destroy()
    else:
        intentos -= 1
        if intentos == 0:
            messagebox.showerror("Bloqueado", "Has agotado todos tus intentos.")
            ventana.destroy()
        else:
            messagebox.showwarning("Error", f"Datos incorrectos. Te quedan {intentos} intentos.")
            caja_clave.delete(0, END)

Button(ventana, text="Entrar", command=entrar).grid(row=2, column=0, columnspan=2, pady=10)

ventana.mainloop()
