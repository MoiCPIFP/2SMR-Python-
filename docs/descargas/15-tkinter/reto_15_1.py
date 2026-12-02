# Python de Cero a Experto · 2º SMR (módulo optativo)
# 15. Interfaces gráficas con Tkinter · Reto 15.1: La lógica del conversor
#
# Antes de hacer una ventana conviene separar la lógica. Crea la función convertir(celsius) que devuelva un texto como 25.0 °C = 77.0 °F (F = C × 9 / 5 + 32). Después podrías llamarla desde el botón de una ventana Tkinter.
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

def convertir(celsius):
    pass  # calcula los grados Fahrenheit y devuelve el texto


# --- No cambies nada de aquí abajo ---
# (en la app de verdad, esto lo haría el botón "Convertir")
for i in range(3):
    print(convertir(float(input("Grados Celsius: "))))
