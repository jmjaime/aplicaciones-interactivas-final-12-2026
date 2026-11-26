# Preguntas - Frontend

## Componentes y estructura

1. ¿Cómo decidiste qué separar en componentes y qué dejar en una página? ¿Qué criterio usaste?
2. ¿Tenés componentes que se reutilizan en más de una vista? ¿Cuáles y por qué?

## Estado y hooks

3. ¿Dónde guardás el estado de las listas (salas, dueños, mascotas, turnos, atenciones)? ¿En cada página o en un nivel superior? ¿Por qué?
4. Si el usuario navega a otra página y vuelve, ¿se vuelve a hacer el fetch? ¿Por qué elegiste ese comportamiento?
5. ¿Cómo manejás el estado de carga (loading) y de error al hacer requests a la API?

## Formularios

6. En `VisitFormPage`, el usuario solo ingresa el microchip. ¿Cómo mostrás la diferencia entre "ingreso con turno" y "atención espontánea asignada a una sala" en la misma pantalla?
7. Cuando el usuario ingresa un microchip que no existe todavía como `Pet`, ¿cómo mostrás los campos adicionales (nombre, especie, dueño) para darla de alta en el mismo paso? ¿Y cuándo mostrás el selector de `desiredRoomType`, si el frontend no sabe de antemano si la mascota tiene turno?
8. En `AppointmentsPage`, ¿cómo poblás los selects de mascota y sala? ¿Mostrás también las mascotas dadas de baja o las salas fuera de servicio? ¿Qué mostrás mientras cargan?
9. ¿Qué feedback le das al usuario si el ingreso falla (por ejemplo, dueño bloqueado o sin salas disponibles del tipo pedido)? ¿Cómo mostrás el error que devuelve la API?
10. ¿Qué pasa si el usuario hace doble click en el botón de submit del ingreso? ¿Lo prevenís de alguna forma?

## Comunicación con la API y Ruteo

11. ¿Cómo manejás los errores HTTP en el frontend? ¿Diferenciás entre un 400 (validación) y un 500 (error interno)?
12. Después de finalizar una atención desde `VisitsPage`, ¿cómo actualizás la lista? ¿Volvés a hacer fetch o actualizás el estado local?
13. ¿Cómo decidiste la estructura de rutas? ¿Por qué esas URLs?
14. ¿Qué pasa si el usuario accede a una ruta que no existe? ¿Lo manejaste?
