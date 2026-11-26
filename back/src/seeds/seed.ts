// TODO: Implementar el script de seed
// Debe ser idempotente (ejecutarlo varias veces no duplica datos).
//
// Datos mínimos a insertar:
//
// Rates (exactamente 3, una por roomType):
//   - GENERAL, IMAGING, SURGERY, cada una con baseFee y blockMinutes propios
//     (ej. GENERAL: 30 min, IMAGING: 30 min, SURGERY: 120 min)
//
// Rooms (mínimo 5):
//   - 3 GENERAL (ej. "C-1", "C-2", "C-3"), con "C-3" en status OUT_OF_SERVICE
//   - 1 IMAGING y 1 SURGERY
//
// Owners (mínimo 3):
//   - Al menos uno con status BLOCKED, con al menos una mascota ACTIVE a su nombre
//
// Pets (mínimo 5):
//   - Mezclar especies (DOG, CAT, EXOTIC)
//   - Al menos una con status INACTIVE (de un dueño ACTIVE)
//   - Al menos una ACTIVE perteneciente al dueño BLOCKED
//
// Appointments (mínimo 2, de la misma mascota — la "mascota con turno"):
//   - Uno CONFIRMED de ayer (scheduledAt ayer a la mañana), sobre una sala GENERAL,
//     ya usado por la atención del historial (ver Visits)
//   - Uno CONFIRMED "vigente", sobre la otra sala GENERAL disponible ("C-2"), con
//     scheduledAt = momento de ejecución del seed + 5 minutos (endsAt y amountDue
//     calculados), SIN ninguna atención asociada todavía
//
// Visits (mínimo 3):
//   - Una espontánea (appointment = null) IN_PROGRESS en "C-1", iniciada hace unos
//     minutos, de una mascota distinta a la mascota con turno
//   - Una espontánea COMPLETED de hoy (startTime y endTime de hoy más temprano,
//     amountDue calculado), en la sala IMAGING
//   - Una COMPLETED de ayer asociada al turno de ayer (amountDue calculado según
//     la regla de módulos adicionales)
//   - Importante: NO dejar una Visit IN_PROGRESS para la mascota con turno. Esto es
//     a propósito: la sala "C-2" queda vacía pero reservada por el turno vigente,
//     así se puede probar que la atención espontánea la excluye (regla 6), y que el
//     ingreso de la mascota con turno crea una atención asociada al turno (regla 4)
//     sin chocar con la regla de una atención en curso por mascota (regla 7).
//
// Estrategia de idempotencia sugerida:
//   - Buscar cada registro por su clave única (roomType, number, dni, microchip)
//     antes de insertarlo. Si ya existe, saltearlo; si no, crearlo.
//   - Los turnos y atenciones no tienen clave única natural: identificarlos por
//     mascota + sala (+ fecha para los de ayer).
//   - El turno "vigente" es relativo a la hora de ejecución: si ya existe pero su
//     ventana ya terminó, actualizar su scheduledAt/endsAt (sin crear otro), para
//     que volver a correr el seed deje los datos listos para probar.
//
// Inicializar AppDataSource antes de operar y cerrar la conexión al terminar.
