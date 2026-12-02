# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Ejemplo 7
# Ejecútalo en VS Code: Tkinter abre una ventana de escritorio.

from tkinter import *

ventana = Tk()
ventana.title("Estilos")

lbl = Label(ventana, text="Texto con estilo")
lbl.config(bg="lightblue", fg="darkgreen", font=("Arial", 18, "bold"),
           bd=4, relief="ridge", padx=10, pady=5, cursor="hand2")
lbl.pack(pady=10)

boton = Button(ventana, text="No disponible", state="disabled")
boton.pack(pady=5)

ventana.mainloop()
