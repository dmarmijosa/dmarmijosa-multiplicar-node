const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');

const rutaCli = join(__dirname, '..', 'app.js');

function ejecutar(argumentos, directorio) {
    return spawnSync(process.execPath, [rutaCli, ...argumentos], {
        cwd: directorio, encoding: 'utf8', env: { ...process.env, NO_COLOR: '1' },
    });
}

function directorioTemporal(contextoPrueba) {
    const directorio = mkdtempSync(join(tmpdir(), 'multiplicar-cli-'));
    contextoPrueba.after(() => rmSync(directorio, { recursive: true, force: true }));
    return directorio;
}

test('muestra la ayuda y sus dos comandos', () => {
    const resultado = ejecutar(['--help']);
    assert.equal(resultado.status, 0, resultado.stderr);
    assert.match(resultado.stdout, /listar/);
    assert.match(resultado.stdout, /crear/);
});

test('lista la tabla con alias y acepta una base negativa', () => {
    const resultado = ejecutar(['listar', '-b', '-3', '-l', '2']);
    assert.equal(resultado.status, 0, resultado.stderr);
    assert.match(resultado.stdout, /-3 \* 1 = -3/);
    assert.match(resultado.stdout, /-3 \* 2 = -6/);
    assert.doesNotMatch(resultado.stdout, /-3 \* 3/);
});

test('crea el directorio y escribe los productos de la base cero', (contextoPrueba) => {
    const directorio = directorioTemporal(contextoPrueba);
    const resultado = ejecutar(['crear', '--base', '0', '--limite', '2'], directorio);
    assert.equal(resultado.status, 0, resultado.stderr);
    assert.match(resultado.stdout, /Archivo creado: tabla-0-al-2\.txt/);
    assert.equal(readFileSync(join(directorio, 'tablas', 'tabla-0-al-2.txt'), 'utf8'), '0 * 1 = 0\n0 * 2 = 0\n');
});

test('mantiene el soporte para bases decimales', () => {
    const resultado = ejecutar(['listar', '--base', '4.5', '--limite', '2']);
    assert.equal(resultado.status, 0, resultado.stderr);
    assert.match(resultado.stdout, /4\.5 \* 2 = 9/);
});

test('aplica el límite predeterminado de diez filas', () => {
    const resultado = ejecutar(['listar', '--base=8']);
    assert.equal(resultado.status, 0, resultado.stderr);
    assert.match(resultado.stdout, /8 \* 10 = 80/);
    assert.doesNotMatch(resultado.stdout, /8 \* 11/);
});

test('rechaza argumentos inválidos sin crear archivos', (contextoPrueba) => {
    const directorio = directorioTemporal(contextoPrueba);
    for (const argumentos of [
        ['crear', '--base', 'hola'], ['crear', '--base', '1e100'],
        ['crear', '-b', '2', '-l', '0'], ['crear', '-b', '2', '-l', '10001'],
        ['crear'], ['desconocido', '-b', '2'],
    ]) {
        const resultado = ejecutar(argumentos, directorio);
        assert.equal(resultado.status, 1, JSON.stringify(argumentos));
        assert.notEqual(resultado.stderr, '');
    }
    assert.equal(existsSync(join(directorio, 'tablas')), false);
});

test('informa los errores de escritura con un código de salida no cero', (contextoPrueba) => {
    const directorio = directorioTemporal(contextoPrueba);
    writeFileSync(join(directorio, 'tablas'), 'no es un directorio');
    const resultado = ejecutar(['crear', '--base', '5'], directorio);
    assert.equal(resultado.status, 1);
    assert.match(resultado.stderr, /tablas/);
    assert.doesNotMatch(resultado.stdout, /Archivo creado/);
});
