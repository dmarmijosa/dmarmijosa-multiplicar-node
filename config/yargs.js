const yargs = require('yargs/yargs');
const maximoFilas = 10_000;

function opcionesTabla(analizador) {
    return analizador
        .option('base', { alias: 'b', type: 'number', demandOption: true, describe: 'Número de la tabla' })
        .option('limite', { alias: 'l', type: 'number', default: 10, describe: 'Último multiplicador' })
        .check(({ base, limite }) => {
            if (!Number.isFinite(base)) throw new Error('La base debe ser un número finito');
            if (!Number.isSafeInteger(limite) || limite < 1 || limite > maximoFilas) {
                throw new Error('El límite debe ser un entero entre 1 y 10000');
            }
            if (Math.abs(base * limite) > Number.MAX_SAFE_INTEGER) {
                throw new Error('El producto máximo excede la precisión de los enteros');
            }
            return true;
        });
}

function crearAnalizador(argumentos) {
    return yargs(argumentos)
        .scriptName('node app.js')
        .command('listar', 'Imprime en consola la tabla de multiplicar', opcionesTabla)
        .command('crear', 'Crea el archivo de la tabla de multiplicar', opcionesTabla)
        .demandCommand(1)
        .strict()
        .help();
}

module.exports = { crearAnalizador };
