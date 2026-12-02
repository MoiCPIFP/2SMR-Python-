# Python de Cero a Experto · 2º SMR (módulo optativo)
# 16. Proyectos resueltos con Tkinter · Reto 16.2: La lógica del login
#
# Crea la función comprobar_login(usuarios, usuario, clave), donde usuarios es un diccionario usuario → contraseña. Debe devolver:
#
# - Bienvenido, ane si usuario y contraseña son correctos
# - Contraseña incorrecta si el usuario existe pero la contraseña no
# - Usuario desconocido si el usuario no está
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

def comprobar_login(usuarios, usuario, clave):
    pass  # devuelve el mensaje adecuado


# --- No cambies nada de aquí abajo ---
usuarios = {"ane": "1234", "jon": "python"}
for i in range(3):
    print(comprobar_login(usuarios, input("Usuario: "), input("Contraseña: ")))
