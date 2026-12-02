# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 1
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.title("Bienvenido a mi App")
ventana.geometry("350x200")   # ancho x alto en píxeles
ventana.mainloop()
