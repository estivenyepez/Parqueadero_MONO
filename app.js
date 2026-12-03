const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

const USUARIO_SISTEMA = "parqueadero_MONO";
const CLAVE_SISTEMA = "Parqu@.2024+*";
const MAX_INTENTOS_ACCESO = 3;

// Parámetros operativos del parqueadero
const CAPACIDAD_TOTAL_CUPOS = 40;
const TARIFA_POR_HORA = 4500;
const RECARGO_FRACCION_HORA = 2000;
