function calcularConsumo(inicial, final) {
    if (inicial < final) {
        throw new Error("Valores inválidos");
    }
    return inicial - final;
}

function clasificarConsumo(consumo) {
    if (consumo > 50) return "Alto";
    if (consumo >= 20) return "Medio";
    return "Bajo";
}

function validarDatos(valor) {
    if (valor < 0) return false;
    if (valor === null || valor === undefined) return false;
    return true;
}

function login(usuario, password) {
    const usuarioCorrecto = "admin";
    const passwordCorrecto = "1234";

    if (!usuario || !password) {
        return "Campos vacíos";
    }

    if (usuario === usuarioCorrecto && password === passwordCorrecto) {
        return "Acceso concedido";
    }

    return "Credenciales incorrectas";
}

module.exports = {
    calcularConsumo,
    clasificarConsumo,
    validarDatos,
    login
};