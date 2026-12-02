# Python de Cero a Experto · 2º SMR (módulo optativo)
# 12. Clases y objetos · Ejercicio 12.3 (solución)

class Triangulo:
    def __init__(self, a, b, c):
        self.a = a
        self.b = b
        self.c = c

    def perimetro(self):
        return self.a + self.b + self.c

    def area(self):
        # Fórmula de Herón
        s = self.perimetro() / 2
        return (s * (s - self.a) * (s - self.b) * (s - self.c)) ** 0.5

    def forma(self):
        if self.a == self.b == self.c:
            return "equilátero"
        elif self.a == self.b or self.b == self.c or self.a == self.c:
            return "isósceles"
        else:
            return "escaleno"

t = Triangulo(3, 4, 5)
print("Perímetro:", t.perimetro())
print("Área:", t.area())
print("Forma:", t.forma())
