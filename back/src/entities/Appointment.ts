// TODO: Definir la entidad Appointment con TypeORM
// Representa un turno: reserva una sala para una mascota durante una ventana de
// tiempo [scheduledAt, endsAt), de forma exclusiva, aunque la mascota todavía no
// haya llegado. Al sacar el turno se cobra una seña por adelantado.
// Atributos:
//   id          — clave primaria generada automáticamente
//   scheduledAt — Date, no nulo, lo envía el cliente (debe ser una fecha futura)
//   endsAt      — Date, calculado como scheduledAt + blockMinutes(room.type)
//                 (no lo envía el cliente)
//   amountDue   — number, calculado automáticamente como baseFee(room.type):
//                 la seña, cobrada al crear el turno (no lo envía el cliente).
//                 No se reintegra si el turno se cancela.
//   createdAt   — Date, se asigna automáticamente al crear (default: now).
//                 Se usa en el reporte para sumar las señas cobradas hoy.
//   status      — enum: CONFIRMED | CANCELLED, default CONFIRMED
// Relaciones:
//   pet  — ManyToOne → Pet   (el turno es para una mascota)
//   room — ManyToOne → Room  (el turno reserva una sala)
