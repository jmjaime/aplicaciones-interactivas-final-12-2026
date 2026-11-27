// TODO: Implementar el script de seed
// Debe ser idempotente (ejecutarlo varias veces no duplica datos).
// Las fechas "ayer", "hoy" y "mañana" son relativas al día en que se ejecuta.
//
// Datos mínimos a insertar:
//
// Schedules (exactamente 3, una por roomType), por ejemplo:
//   - GENERAL: 09:00–18:00, slotMinutes 30, price 20000
//   - IMAGING: 09:00–17:00, slotMinutes 60, price 35000
//   - SURGERY: 08:00–14:00, slotMinutes 120, price 150000
//
// Rooms (mínimo 5):
//   - 3 GENERAL ("C-1", "C-2", "C-3"), con "C-3" en status OUT_OF_SERVICE
//   - 1 IMAGING ("R-1") y 1 SURGERY ("Q-1")
//
// Owners (mínimo 3):
//   - Al menos uno con status BLOCKED, con al menos una mascota ACTIVE a su nombre
//
// Pets (mínimo 5):
//   - Mezclar especies (DOG, CAT, EXOTIC)
//   - Al menos una con status INACTIVE (de un dueño ACTIVE)
//   - Al menos una ACTIVE perteneciente al dueño BLOCKED
//
// Appointments (mínimo 5), todos de mascotas ACTIVE de dueños ACTIVE:
//   - Uno ATTENDED de ayer, SCHEDULED, en "C-1" a las 10:00 (attendedAt, notes y amountCharged
//     cargados — permite consultar lo recaudado ayer)
//   - Uno ATTENDED de hoy, WALK_IN, en "R-1" a las 09:00 con amountCharged cargado (suma a lo
//     recaudado hoy)
//   - Uno CONFIRMED de hoy, SCHEDULED, en "C-2" en la última franja del día (17:30),
//     de la "mascota con turno" — se puede atender o cancelar hoy
//   - Uno CONFIRMED de mañana, SCHEDULED, en "C-1" a las 09:00 (franja ocupada)
//   - Uno CANCELLED de mañana, SCHEDULED, en "C-2" a las 09:00 (franja liberada, se
//     puede volver a reservar)
//   endTime calculado con la grilla correspondiente; amountCharged = price del tipo
//   de sala solo en los ATTENDED (null en los demás).
//
// Estrategia de idempotencia sugerida:
//   - Buscar cada registro por su clave única (roomType, number, dni) antes de
//     insertarlo. Si ya existe, saltearlo; si no, crearlo.
//   - Los turnos se identifican por sala + fecha + startTime.
//
// Inicializar AppDataSource antes de operar y cerrar la conexión al terminar.
