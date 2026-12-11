const { mkdir, writeFile } = require('node:fs/promises');
const { join } = require('node:path');
const { styleText } = require('node:util');

function generarFilas(base, limite) {
    return Array.from({ length: limite }, (_valor, indiceFila) => {
        const multiplicador = indiceFila + 1;
        return `${base} * ${multiplicador} = ${base * multiplicador}`;
    });
}

function listarTabla(base, limite = 10) {
    console.log(styleText('green', `================\ntabla de ${base}\n================`));
    console.log(generarFilas(base, limite).join('\n\n'));
}

async function crearArchivo(base, limite = 10) {
    const directorioTablas = 'tablas';
    const nombreArchivo = `tabla-${base}-al-${limite}.txt`;
    const contenidoTabla = generarFilas(base, limite).join('\n') + '\n';

    await mkdir(directorioTablas, { recursive: true });
    await writeFile(join(directorioTablas, nombreArchivo), contenidoTabla, 'utf8');
    return nombreArchivo;
}

module.exports = { crearArchivo, listarTabla };
