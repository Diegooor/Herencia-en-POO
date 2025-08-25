class Figura {
  constructor() {}
  area() {
    return 0;
  }
  perimetro() {
    return 0;
  }
}

class Rectangulo extends Figura {
  constructor(base, altura) {
    super();
    this.base = Number(base);
    this.altura = Number(altura);
  }
  area() {
    return this.base * this.altura;
  }
  perimetro() {
    return 2 * (this.base + this.altura);
  }
}

class Circulo extends Figura {
  constructor(radio) {
    super();
    this.radio = Number(radio);
  }
  area() {
    return Math.PI * this.radio * this.radio;
  }
  perimetro() {
    return 2 * Math.PI * this.radio;
  }
}

class Triangulo extends Figura {
  constructor(base, altura) {
    super();
    this.base = Number(base);
    this.altura = Number(altura);
  }
  area() {
    return (this.base * this.altura) / 2;
  }
  perimetro() {
    // Suponiendo triángulo rectángulo
    return (
      this.base + this.altura + Math.sqrt(this.base ** 2 + this.altura ** 2)
    );
  }
}

let opcion;
do {
  alert("Bienvenido al programa de cálculo de área y perímetro");
  opcion = prompt(
    "Elige una opción:\n1. Rectángulo\n2. Círculo\n3. Triángulo\n4. Salir"
  );
  switch (opcion) {
    case "1":
      let baseRectangulo = prompt("Introduce la base del rectángulo:");
      let alturaRectangulo = prompt("Introduce la altura del rectángulo:");
      const rectangulo = new Rectangulo(baseRectangulo, alturaRectangulo);
      alert(
        "Resultados:\n" +
          "Área: " +
          rectangulo.area() +
          "\n" +
          "Perímetro: " +
          rectangulo.perimetro()
      );
      break;

    case "2":
      const radio = prompt("Introduce el radio del círculo:");
      const circulo = new Circulo(radio);
      alert(
        "Resultados:\n" +
          "Área: " +
          circulo.area() +
          "\n" +
          "Perímetro: " +
          circulo.perimetro()
      );
      break;
    case "3":
      baseTriangulo = prompt("Introduce la base del triángulo:");
      alturaTriangulo = prompt("Introduce la altura del triángulo:");
      const triangulo = new Triangulo(baseTriangulo, alturaTriangulo);
      alert(
        "Resultados:\n" +
          "Área: " +
          triangulo.area() +
          "\n" +
          "Perímetro: " +
          triangulo.perimetro()
      );
      break;
    case "4":
      alert("Has salido del programa");
      break;
    default:
      alert("Opción no válida");
  }
} while (opcion !== "4");
