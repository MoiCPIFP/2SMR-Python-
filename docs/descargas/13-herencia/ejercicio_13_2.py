# Python de Cero a Experto · 2º SMR (módulo optativo)
# 13. Herencia · Ejercicio 13.2 (solución)

class Poligono:
    def __init__(self, color, lados):
        self.color = color
        self.lados = lados

    def perimetro(self):
        return sum(self.lados)


class Triangulo(Poligono):
    def forma(self):
        a, b, c = self.lados
        if a == b == c:
            return "Triángulo equilátero"
        elif a == b or b == c or a == c:
            return "Triángulo isósceles"
        else:
            return "Triángulo escaleno"


class Cuadrado(Poligono):
    def area(self):
        return self.lados[0] ** 2


t1 = Triangulo("rojo", [2, 5, 2])
print(f"Es un {t1.forma()} {t1.color} con {t1.perimetro()}m de perímetro.")

c1 = Cuadrado("azul", [4, 4, 4, 4])
print(f"Cuadrado {c1.color} con {c1.perimetro()}m de perímetro y {c1.area()}m² de área.")
