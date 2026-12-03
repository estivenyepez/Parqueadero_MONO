Aplicación de consola desarrollada en JavaScript puro (app.js) con el módulo nativo readline de Node.js para gestionar las operaciones diarias de un parqueadero.

Funcionalidades principales:

Control de acceso: Inicio de sesión protegido mediante validación de credenciales personalizadas con un máximo de 3 intentos y bloqueo automático tras agotar las oportunidades.

Gestión de vehículos: Registro de ingreso por placa con control de capacidad máxima y registro de salida con liberación de cupo.

Cálculo de tarifas: Liquidación automática del valor a cobrar según las horas de permanencia, aplicando recargo adicional cuando existe fracción de hora.

Consultas en tiempo real: Visualización de cupos disponibles, porcentaje de ocupación y total de recaudo acumulado en la jornada.