// TODO: Implementar AppointmentsPage
// - Usar useEffect para obtener los turnos con GET /appointments al montar el componente
// - Guardar el resultado en estado local con useState
// - Mostrar por cada turno: mascota, sala, scheduledAt, endsAt, amountDue (seña), status,
//   y si ya fue usado por una atención
// - Incluir un formulario de alta (POST /appointments) con:
//     - select de mascota (poblado con GET /pets)
//     - select de sala (poblado con GET /rooms)
//     - fecha y hora del turno (scheduledAt)
//   endsAt y amountDue NO se envían: los calcula el servidor. Mostrarlos a partir de la
//   respuesta de la API una vez creado el turno.
// - Incluir una acción de "cancelar" por fila para turnos CONFIRMED (PATCH /appointments/:id)
// - Mostrar el error que devuelva la API (sala fuera de servicio, sala ya reservada en ese
//   horario, dueño bloqueado, mascota dada de baja, turno ya usado)

export default function AppointmentsPage() {
  return <div>AppointmentsPage - TODO</div>
}
