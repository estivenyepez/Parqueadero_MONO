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

async function ejecutarOperaciones() {
  let continuarEnMenu = true;

  while (continuarEnMenu) {
    const cuposLibres = calcularCuposDisponibles(
      CAPACIDAD_TOTAL_CUPOS,
      cuposOcupados
    );
    const porcentajeOcupacion = calcularPorcentajeOcupacion(
      cuposOcupados,
      CAPACIDAD_TOTAL_CUPOS
    );

    console.log("\n==========================================");
    console.log("       MENÚ OPERATIVO - PARQUEADERO");
    console.log("==========================================");
    console.log(
      `Cupos libres: ${cuposLibres}/${CAPACIDAD_TOTAL_CUPOS} (${porcentajeOcupacion}% ocupado)`
    );
    console.log("1. Registrar entrada de vehículo");
    console.log("2. Registrar salida y cobrar");
    console.log("3. Consultar cupos disponibles");
    console.log("4. Ver recaudo del día");
    console.log("5. Salir del sistema");

    const opcionTexto = (await rl.question("\nSeleccione una opción (1-5): ")).trim();
    const opcionNumero = Number(opcionTexto);

    switch (opcionNumero) {
      case 1: {
        const libresActuales = calcularCuposDisponibles(
          CAPACIDAD_TOTAL_CUPOS,
          cuposOcupados
        );

        if (libresActuales === 0) {
          console.log(
            "No hay cupos disponibles. El parqueadero está a máxima capacidad."
          );
          break;
        }

        const placa = (await rl.question("Ingrese la placa del vehículo: "))
          .trim()
          .toUpperCase();

        if (placa === "") {
          console.log("Error: La placa no puede estar vacía.");
          break;
        }

        cuposOcupados++;
        vehiculosActivos.push({ placa, registrada: true });
        console.log(
          `Entrada registrada para el vehículo [${placa}]. Cupos ocupados ahora: ${cuposOcupados}.` ); break; }  
          case 2: { if (cuposOcupados <= 0) { console.log("No hay vehículos ocupando cupos en este momento."); break; } 
          
          const placaSalida = ( await rl.question("Ingrese la placa del vehículo que sale: ") ) .trim() .toUpperCase();  
          const horasTexto = ( await rl.question("Ingrese las horas de permanencia (ej. 2 o 2.5): ") ) .trim() .replace(",", "."); 
          const horasPermanencia = Number(horasTexto); 
           if (Number.isNaN(horasPermanencia) || horasPermanencia <= 0) { 
        console.log( "Error: Ingrese un número válido de horas mayor que 0." ); break; } 
          const valorCobro = calcularCobroEstadia( horasPermanencia, TARIFA_POR_HORA, RECARGO_FRACCION_HORA ); 
           cuposOcupados--; recaudoDia += valorCobro;
        console.log(`Tiempo estacionado: ${horasPermanencia} h`); console.log(`Total a cobrar: $${valorCobro.toLocaleString("es-CO")}`);
        console.log(
          `Cupos disponibles ahora: ${calcularCuposDisponibles(
            CAPACIDAD_TOTAL_CUPOS,
            cuposOcupados
          )}`
        );
        break;
      }

      case 3: {
        const libres = calcularCuposDisponibles(
          CAPACIDAD_TOTAL_CUPOS,
          cuposOcupados
        );
        const ocupacion = calcularPorcentajeOcupacion(
          cuposOcupados,
          CAPACIDAD_TOTAL_CUPOS
        );
        console.log("\n--- ESTADO DE CUPOS ---");
        console.log(`Capacidad total: ${CAPACIDAD_TOTAL_CUPOS}`);
        console.log(`Cupos ocupados: ${cuposOcupados}`);
        console.log(`Cupos disponibles: ${libres}`);
        console.log(`Porcentaje de ocupación: ${ocupacion}\%`); break; }  case 4: { 
        console.log("\n--- RECAUDO DEL DÍA ---"); 
        console.log( `Total recaudado hasta el momento: $${recaudoDia.toLocaleString("es-CO")}`
        );
        console.log(`Vehículos en patio registrados hoy: ${vehiculosActivos.length}`); break; }  
        case 5: { continuarEnMenu = false; 
        console.log("\nCerrando sesión del control de parqueadero. ¡Hasta pronto!"); 
        break; }  
        
        default: { 
        console.log( `Opción no válida ("${opcionTexto}"). Por favor elija un número entre 1 y 5.`
        );
        break;
      }
    }
  }
}

async function iniciarSistemaParqueadero() {
  try {
    const autorizado = await validarAcceso();
    if (autorizado) {
      await ejecutarOperaciones();
    }
  } finally {
    rl.close();
  }
}

iniciarSistemaParqueadero();