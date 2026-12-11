const { crearArchivo, listarTabla } = require('./multiplicar/multiplicar.js');
const { crearAnalizador } = require('./config/yargs.js');

async function ejecutar(argumentos) {
    const opciones = crearAnalizador(argumentos).parse();
    const [comando] = opciones._;

    if (!comando) return; // Yargs ya mostró la ayuda o el error de uso.

    if (comando === 'listar') {
        listarTabla(opciones.base, opciones.limite);
    } else {
        const nombreArchivo = await crearArchivo(opciones.base, opciones.limite);
        console.log(`Archivo creado: ${nombreArchivo}`);
    }
}

ejecutar(process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
