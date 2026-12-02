# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Reto 15.2: La lógica del semáforo
#
# En el semáforo con Radiobutton cada opción cambia el color de la etiqueta. Crea la función color_semaforo(opcion) que reciba Rojo, Ámbar o Verde y devuelva el color en inglés que entiende Tkinter: red, orange o green. Con cualquier otra cosa, gray.
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

def color_semaforo(opcion):
    pass  # devuelve "red", "orange", "green" o "gray"


# --- No cambies nada de aquí abajo ---
for i in range(4):
    print(color_semaforo(input("Opción elegida: ")))
