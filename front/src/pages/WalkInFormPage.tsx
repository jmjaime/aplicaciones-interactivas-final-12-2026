// TODO: Implementar WalkInFormPage — el ingreso espontáneo en recepción
// - El formulario pide la mascota (select poblado con GET /pets) y el tipo de sala
//   (GENERAL | IMAGING | SURGERY)
// - Al hacer submit, llamar a POST /walk-ins con { petId, roomType }
// - La API busca automáticamente la próxima franja libre de hoy (que todavía no haya
//   comenzado) en alguna sala disponible de ese tipo y crea el turno WALK_IN
// - Mostrar el turno asignado en la misma pantalla: sala, startTime, endTime y el
//   precio que se cobrará al atenderlo
// - Manejar y mostrar errores (dueño bloqueado, mascota dada de baja, mascota que ya
//   tiene un turno pendiente hoy, no quedan franjas libres hoy para ese tipo de sala)
// - Prevenir doble submit mientras la request está en curso

export default function WalkInFormPage() {
  return <div>WalkInFormPage - TODO</div>
}
