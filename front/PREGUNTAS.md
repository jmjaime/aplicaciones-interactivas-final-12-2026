# Preguntas - Frontend

## Componentes y estructura

1. ¿Cómo decidiste qué separar en componentes y qué dejar en una página? ¿Qué criterio usaste?
2. ¿Tenés componentes que se reutilizan en más de una vista? ¿Cuáles y por qué?

## Estado y hooks

3. ¿Dónde guardás el estado de las listas (turnos, salas, dueños, mascotas, grillas)? ¿En cada página o en un nivel superior? ¿Por qué?
4. Si el usuario navega a otra página y vuelve, ¿se vuelve a hacer el fetch? ¿Por qué elegiste ese comportamiento?
5. ¿Cómo manejás el estado de carga (loading) y de error al hacer requests a la API?

## Formularios

6. En `AppointmentsPage`, ¿cómo armás las opciones del select de horario? ¿Qué pasa con esas opciones cuando el usuario cambia la sala elegida?
7. En `WalkInFormPage`, el usuario no elige horario ni sala. ¿Cómo le mostrás qué turno le asignó el servidor?
8. ¿Cómo poblás los selects de mascota y sala? ¿Mostrás también las mascotas dadas de baja o las salas fuera de servicio? ¿Qué mostrás mientras cargan?
9. ¿Qué feedback le das al usuario si el turno espontáneo falla (por ejemplo, dueño bloqueado o no quedan franjas libres hoy)? ¿Cómo mostrás el error que devuelve la API?
10. ¿Qué pasa si el usuario hace doble click en el botón de submit del turno espontáneo? ¿Lo prevenís de alguna forma?

## Comunicación con la API y Ruteo

11. ¿Cómo manejás los errores HTTP en el frontend? ¿Diferenciás entre un 400 (validación) y un 500 (error interno)?
12. Después de atender o cancelar un turno desde `AppointmentsPage`, ¿cómo actualizás la lista? ¿Volvés a hacer fetch o actualizás el estado local?
13. En `DailyReportPage`, ¿cómo hacés que el reporte se vuelva a pedir al cambiar la fecha? ¿Qué dependencias tiene tu `useEffect`?
14. ¿Qué pasa si el usuario accede a una ruta que no existe? ¿Lo manejaste?
