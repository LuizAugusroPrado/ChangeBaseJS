// =========================================================================
// base
// =========================================================================

// 1. Codificador de dígito (0-9 -> 0-9, >=10 -> A, B, C...)
getCodeEnezimal = function(value, Ene) {
    if (value < 10) return value;
    else return String.fromCharCode(55 + value);
}

// 2. Conversão da Parte Inteira (Base 10 -> Base N) via Recursão Divisória
Base10toNI = function(value, Ene) {
    if (value < Ene) return getCodeEnezimal(value, Ene);
    else {
        var rrA = value % Ene;
        var rrB = (value - rrA) / Ene;
        var p1  = Base10toNI(rrB, Ene);
        var p2  = Base10toNI(rrA, Ene);
        return p1 + "" + p2;
    }
}

// 3. Conversão da Parte Fracionária (Base 10 -> Base N) por Aproximação Aditiva
Base10toNF = function(value, Ene) {
    var n        = 1 / Ene;
    var resp     = 0;
    var limite   = 0;
    var strFinal = "";

    while (resp < value && limite < 40) {
        for (var x = 1; x <= Ene; x++) {
            if (resp + x * n < value) {}
            else if (resp + x * n == value) {}
            else {
                resp += (x - 1) * n;
                strFinal += getCodeEnezimal(x - 1, Ene);
                break;
            }
        }
        n /= Ene;
        limite++;
    }
    return strFinal;
}

// 4. Orquestrador (Base 10 -> Base N)
Base10toN = function(valor, base) {
    var valores = valor.split(".");
    var p1 = Base10toNI(Number(valores[0]), base);
    var p2 = "";
    if (valores.length > 1) {
        p2 = "." + Base10toNF(Number("0." + valores[1]), base);
    }
    return p1 + p2;
}

// 5. Decodificador de caractere para valor numérico
getIntEnezimal = function(character, Ene) {
    var sub = 48;
    if (character.charCodeAt(0) - 48 < 10) {
        sub = 48;
    } else {
        sub = 55;
    }
    return (character.charCodeAt(0) - sub);
}

// 6. Conversor Reverso (Base N -> Base 10) por Expansão Polinomial
EnezimalTo10_ = function(valor, base) {
    var strValor = "" + valor;
    var valores  = strValor.split(".");
    var p1 = 0;
    var value0 = valores[0].toUpperCase();

    for (var x = 0; x < value0.length; x++) {
        p1 += getIntEnezimal(value0[x], base) * Math.pow(base, value0.length - x - 1);
    }

    var p2 = 0;
    if (valores.length > 1) {
        var value1 = valores[1].toUpperCase();
        for (var x = 0; x < value1.length; x++) {
            p2 += getIntEnezimal(value1[x], base) / Math.pow(base, x + 1);
        }
    }
    return Number(p1) + Number(p2);
}
