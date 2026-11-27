// TODO: Implementar AppointmentsPage — la agenda de turnos de la veterinaria
// - Usar useEffect para obtener los turnos con GET /appointments al montar el componente
//   (permitir filtrar por fecha, por ejemplo con GET /appointments?date=YYYY-MM-DD)
// - Guardar el resultado en estado local con useState
// - Mostrar por cada turno: date, startTime, endTime, sala, mascota, kind
//   (SCHEDULED | WALK_IN), status, attendedAt, notes y amountCharged
// - Incluir un formulario para reservar un turno (POST /appointments) con:
//     - select de mascota (poblado con GET /pets)
//     - select de sala (poblado con GET /rooms)
//     - fecha
//     - select de horario de inicio, con las franjas de la grilla del tipo de la sala
//       elegida (GET /schedules)
//   endTime y kind NO se envían: los asigna el servidor. Mostrar el precio del tipo de
//   sala como referencia (se cobra al atender).
// - Incluir por fila, para turnos CONFIRMED, las acciones "atender" (con notes
//   opcionales) y "cancelar" (PATCH /appointments/:id)
// - Mostrar el error que devuelva la API (franja ocupada, franja inválida o pasada,
//   sala fuera de servicio, dueño bloqueado, mascota dada de baja, turno ya finalizado)

export default function AppointmentsPage() {
  return <div>AppointmentsPage - TODO</div>
}
