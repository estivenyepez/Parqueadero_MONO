const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

const USUARIO_SISTEMA = "parqueadero_MONO";
const CLAVE_SISTEMA = "Parqu@.2024+*";
const MAX_INTENTOS_ACCESO = 3;

// Parámetros operativos del parqueadero
const CAPACIDAD_TOTAL_CUPOS = 40;
const TARIFA_POR_HORA = 4500;
const RECARGO_FRACCION_HORA = 2000;

let cuposOcupados = 12;
let recaudoDia = 0;
let vehiculosActivos = [];

const rl = readline.createInterface({ input, output });

const calcularCuposDisponibles = (capacidad, ocupados) => {
  const disponibles = capacidad - ocupados;
  return disponibles < 0 ? 0 : disponibles;
};
const calcularCobroEstadia = (horasIngresadas, tarifaHora, recargoFraccion) => {
  const horasCompletas = Math.floor(horasIngresadas);
  const tieneFraccion = horasIngresadas - horasCompletas > 0;
  const subtotalHoras = horasCompletas * tarifaHora;
  const valorRecargo = tieneFraccion ? recargoFraccion : 0;
  return subtotalHoras + valorRecargo;
};
const calcularPorcentajeOcupacion = (ocupados, capacidad) => {
  if (capacidad <= 0) {
    return 0;
  }
  return Number(((ocupados / capacidad) * 100).toFixed(1));
};

async function validarAcceso() {
  let intentosRealizados = 0;
  let accesoConcedido = false;

  console.log("\n=== CONTROL DE PARQUEADERO - INICIO DE SESIÓN ===");

  while (intentosRealizados < MAX_INTENTOS_ACCESO && !accesoConcedido) {
    const usuarioIngresado = (await rl.question("\nUsuario del sistema: ")).trim();
    const claveIngresada = (await rl.question("Contraseña: ")).trim();

intentosRealizados++;

const credencialesValidas =
      usuarioIngresado === USUARIO_SISTEMA && claveIngresada === CLAVE_SISTEMA;

    if (credencialesValidas) {
      accesoConcedido = true;
      console.log(`\nAcceso concedido. Bienvenido, ${USUARIO_SISTEMA}.`);
    } else {
      const intentosRestantes = MAX_INTENTOS_ACCESO - intentosRealizados;

      if (usuarioIngresado === "" || claveIngresada === "") {
        console.log("Aviso: No puedes dejar el usuario o la contraseña vacíos.");
      } else {
        console.log("Credenciales incorrectas para el control del parqueadero.");
      }

      if (intentosRestantes > 0) {
        console.log(`Te quedan ${intentosRestantes} intento(s) disponible(s).`);
      }
    }
  }

  if (!accesoConcedido) {
    console.log(
      `\nAcceso bloqueado: se agotaron los ${MAX_INTENTOS_ACCESO} intentos permitidos.`
    );
    return false;
  }

  return true;
}
