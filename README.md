# Tablas de multiplicar

Requiere Node.js 22.13+ (rama 22) o Node.js 24+.

```sh
npm ci
npm test
node app.js listar -b 7
node app.js crear --base 7 --limite 12
```

`listar` imprime la tabla. `crear` crea el directorio `tablas/` si no existe y
guarda un archivo como `tablas/tabla-7-al-12.txt`. Las opciones `--base` (`-b`)
y `--limite` (`-l`) controlan la tabla. La base admite cero, números negativos
y decimales; el límite es un entero de 1 a 10 000 y por defecto es 10. Los argumentos inválidos y
los errores de escritura producen un código de salida distinto de cero.
