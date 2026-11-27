// TODO: Definir la entidad Schedule con TypeORM
// Grilla horaria y precio de un tipo de sala. Define las franjas fijas en las que se pueden
// dar turnos: openingTime, openingTime + slotMinutes, ... mientras la franja
// termine antes o justo en closingTime.
//   Ej: 09:00–11:00 con slotMinutes = 30 → 09:00, 09:30, 10:00, 10:30
// Atributos:
//   id          — clave primaria generada automáticamente
//   roomType    — enum: GENERAL | IMAGING | SURGERY, único
//                 (una grilla por cada tipo de sala)
//   openingTime — string "HH:mm", no nulo — hora de inicio de la primera franja
//   closingTime — string "HH:mm", no nulo — hora límite de fin de la última franja
//                 (debe ser posterior a openingTime)
//   slotMinutes — number entero (>0), no nulo — duración fija de cada franja
//   price       — number (>0), no nulo — precio de un turno en una sala de este tipo.
//                 Se cobra una sola vez, al atender el turno (no hay seña).
//
// Las grillas las define el seed; desde la API solo se listan y se edita price
// (openingTime, closingTime y slotMinutes no se modifican).
