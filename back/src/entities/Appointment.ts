// TODO: Definir la entidad Appointment con TypeORM
// Representa un turno: ocupa una franja fija (ver Schedule) de una sala, en una
// fecha, para una mascota. Puede ser reservado de antemano (SCHEDULED) o espontáneo
// (WALK_IN, asignado automáticamente a la próxima franja libre de hoy).
// Atributos:
//   id         — clave primaria generada automáticamente
//   date       — date (día del turno), no nulo
//   startTime  — string "HH:mm", no nulo. Debe coincidir con el inicio de una franja
//                válida de la grilla del tipo de sala.
//   endTime    — string "HH:mm", calculado como startTime + slotMinutes(room.type)
//                (no lo envía el cliente)
//   kind       — enum: SCHEDULED | WALK_IN, lo asigna el servidor según el endpoint
//                usado para crear el turno (no lo envía el cliente)
//   status     — enum: CONFIRMED | ATTENDED | CANCELLED, default CONFIRMED
//   attendedAt — Date | null, null hasta que el turno se marca como ATTENDED
//   amountCharged — number | null, null hasta que el turno se atiende. Al marcarlo
//                ATTENDED se fija con el price(room.type) vigente en ese momento
//                (no lo envía el cliente). Un turno CANCELLED nunca se cobra.
//   notes      — string | null, observaciones de la atención (opcional, al atender)
//   createdAt  — Date, se asigna automáticamente al crear (default: now)
// Relaciones:
//   pet  — ManyToOne → Pet   (el turno es para una mascota)
//   room — ManyToOne → Room  (el turno ocupa una franja de una sala)
