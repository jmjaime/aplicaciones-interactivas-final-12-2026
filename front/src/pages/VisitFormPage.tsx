// TODO: Implementar VisitFormPage — esta es la pantalla de "ingreso" en recepción
// - El formulario pide el microchip de la mascota
// - Si el microchip no existe todavía como Pet, mostrar campos adicionales (name, species
//   y un select de dueño poblado con GET /owners) para darla de alta en el mismo paso
// - Si la mascota no tiene un turno vigente, mostrar además un selector de
//   desiredRoomType (GENERAL | IMAGING | SURGERY) para la atención espontánea
// - Al hacer submit, llamar a POST /visits con
//   { microchip, name?, species?, ownerId?, desiredRoomType? }
// - La API decide automáticamente:
//     - si la mascota tiene un turno CONFIRMED vigente y sin usar → crea la atención
//       asociada al turno, en la sala reservada → mostrar "ingreso con turno" con la sala
//       asignada y la seña ya abonada
//     - si no → asigna automáticamente la primera sala disponible del desiredRoomType
//       pedido y crea una atención espontánea → mostrar sala, mascota, startTime y la
//       tarifa aplicable (baseFee por módulo de blockMinutes)
// - Manejar y mostrar errores (dueño bloqueado, mascota dada de baja, mascota que ya está
//   siendo atendida, sin salas disponibles del tipo pedido)
// - Mostrar el resultado en la misma pantalla
// - Prevenir doble submit mientras la request está en curso

export default function VisitFormPage() {
  return <div>VisitFormPage - TODO</div>
}
