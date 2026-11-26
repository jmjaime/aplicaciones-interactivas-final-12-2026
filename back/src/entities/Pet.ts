// TODO: Definir la entidad Pet con TypeORM
// Representa a una mascota atendida por la veterinaria. Se identifica en
// recepción por su número de microchip.
// Atributos:
//   id        — clave primaria generada automáticamente
//   name      — string, no nulo
//   species   — enum: DOG | CAT | EXOTIC, no nulo
//   microchip — string, único, no nulo (clave natural usada en recepción)
//   status    — enum: ACTIVE | INACTIVE, default ACTIVE
//               (INACTIVE = mascota dada de baja; nunca se borra el registro)
// Relaciones:
//   owner — ManyToOne → Owner, no nulo  (toda mascota tiene un dueño responsable)
