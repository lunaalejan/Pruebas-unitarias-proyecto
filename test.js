const {
    calcularConsumo,
    clasificarConsumo,
    validarDatos,
    login
} = require('./app');

describe('Pruebas AquaSmart', () => {

    test('calcula consumo correctamente', () => {
        expect(calcularConsumo(100, 60)).toBe(40);
    });

    test('lanza error si valores inválidos', () => {
        expect(() => calcularConsumo(50, 100)).toThrow();
    });

    test('consumo alto', () => {
        expect(clasificarConsumo(80)).toBe("Alto");
    });

    test('consumo medio', () => {
        expect(clasificarConsumo(30)).toBe("Medio");
    });

    test('consumo bajo', () => {
        expect(clasificarConsumo(10)).toBe("Bajo");
    });

    test('rechaza valores negativos', () => {
        expect(validarDatos(-5)).toBe(false);
    });

    test('acepta valores válidos', () => {
        expect(validarDatos(20)).toBe(true);
    });

    test('rechaza valores nulos', () => {
        expect(validarDatos(null)).toBe(false);
    });

    test('login exitoso', () => {
        expect(login("admin", "1234")).toBe("Acceso concedido");
    });

    test('login incorrecto', () => {
        expect(login("admin", "wrong")).toBe("Credenciales incorrectas");
    });

    test('login con campos vacíos', () => {
        expect(login("", "")).toBe("Campos vacíos");
    });
});