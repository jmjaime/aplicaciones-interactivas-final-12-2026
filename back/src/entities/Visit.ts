// TODO: Definir la entidad Visit con TypeORM
// Representa una atención puntual: el ingreso de una mascota a una sala y su
// finalización. Se crea una fila por cada atención, tanto con turno como
// espontánea — esto es lo que constituye el historial clínico/operativo.
// Atributos:
//   id        — clave primaria generada automáticamente
//   startTime — Date, se asigna automáticamente al crear (default: now)
//   endTime   — Date | null, null hasta que se finalice la atención
//   notes     — string | null, observaciones/diagnóstico cargados al finalizar (opcional)
//   amountDue — number | null. Null hasta la finalización.
//               Se calcula en la finalización a partir de la tarifa vigente en Rate:
//                 módulos = ceil(minutos transcurridos / blockMinutes(room.type)), mínimo 1
//               Si la atención NO está asociada a un turno (appointment = null):
//                 amountDue = baseFee × módulos
//               Si la atención SÍ está asociada a un turno:
//                 amountDue = baseFee × (módulos − 1)  (el primer módulo ya fue
//                 cobrado como seña del turno)
//   status    — enum: IN_PROGRESS | COMPLETED, default IN_PROGRESS
// Relaciones:
//   pet         — ManyToOne → Pet           (la mascota atendida)
//   room        — ManyToOne → Room          (la sala ocupada durante la atención)
//   appointment — ManyToOne → Appointment, nullable (el turno que se usó para
//                 esta atención; null si es una atención espontánea sin turno).
//                 Un turno puede usarse para una sola atención.
