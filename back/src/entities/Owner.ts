// TODO: Definir la entidad Owner con TypeORM
// Representa al dueño/responsable de una o más mascotas.
// Atributos:
//   id       — clave primaria generada automáticamente
//   fullName — string, no nulo
//   dni      — string, único, no nulo
//   phone    — string, no nulo
//   status   — enum: ACTIVE | BLOCKED, default ACTIVE
//              (BLOCKED = dueño con deuda impaga)
// Relaciones:
//   pets — OneToMany → Pet  (un dueño puede tener varias mascotas)
//
// Reglas:
//   Si el dueño está BLOCKED, ninguna de sus mascotas puede iniciar una atención
//   ni sacar un turno (Appointment).
