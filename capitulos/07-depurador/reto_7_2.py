# Python de Cero a Experto · 2º SMR (módulo optativo)
# 7. El depurador de VS Code · Reto 7.2: Arregla el contador de vocales
#
# Este programa cuenta las vocales de una frase, pero con Hola Amigo dice 3 en vez de 4. Encuentra el fallo y arréglalo.
#
# Para que cuente en tu nota, resuélvelo en la web y pulsa «Ejecutar y comprobar».

# Este programa tiene un error: encuéntralo y arréglalo
frase = input("Frase: ")
vocales = 0
for letra in frase:
    if letra in "aeiou":
        vocales = vocales + 1
print("Vocales:", vocales)
