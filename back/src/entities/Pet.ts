// TODO: Definir la entidad Pet con TypeORM
// Representa a una mascota atendida por la veterinaria.
// Atributos:
//   id      — clave primaria generada automáticamente
//   name    — string, no nulo
//   species — enum: DOG | CAT | EXOTIC, no nulo
//   status  — enum: ACTIVE | INACTIVE, default ACTIVE
//             (INACTIVE = mascota dada de baja; nunca se borra el registro)
// Relaciones:
//   owner — ManyToOne → Owner, no nulo  (toda mascota tiene un dueño responsable)
