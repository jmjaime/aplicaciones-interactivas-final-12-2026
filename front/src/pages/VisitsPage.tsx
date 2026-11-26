// TODO: Implementar VisitsPage — el historial de atenciones de la veterinaria
// - Usar useEffect para obtener todas las atenciones con GET /visits al montar el componente
// - Guardar el resultado en estado local con useState
// - Mostrar por cada atención: mascota, sala, startTime, endTime, notes, amountDue, status,
//   y si está asociada a un turno o fue espontánea
// - Incluir una acción de "finalizar" por fila para atenciones IN_PROGRESS
//   (PATCH /visits/:id), permitiendo cargar notes (observaciones) opcionales
// - Al finalizar una atención, actualizar la lista (decidir si haciendo fetch de nuevo o
//   actualizando el estado local con la respuesta de la API)

export default function VisitsPage() {
  return <div>VisitsPage - TODO</div>
}
