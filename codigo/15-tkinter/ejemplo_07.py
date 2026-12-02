# Manual de Python 4º ESO · 15. Interfaces gráficas con Tkinter

def salir():
    if messagebox.askyesno("Salir", "¿Quieres cerrar el programa?"):
        ventana.destroy()   # cierra la ventana
