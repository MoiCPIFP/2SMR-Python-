# Manual de Python 2º SMR (módulo optativo) · 15. Interfaces gráficas con Tkinter

def salir():
    if messagebox.askyesno("Salir", "¿Quieres cerrar el programa?"):
        ventana.destroy()   # cierra la ventana
