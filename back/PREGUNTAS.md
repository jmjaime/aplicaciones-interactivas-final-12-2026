# Preguntas - Backend

## Arquitectura y capas

1. ¿Qué responsabilidad tiene cada capa (Controller, Service, Repository)? ¿Qué ocurre si ponés lógica de negocio en el Controller?
2. ¿Por qué el turno se modeló como una entidad `Appointment` separada de `Visit`, en lugar de crear directamente una atención "pendiente" al sacar el turno? ¿Qué problema resuelve esa separación?

## Códigos HTTP y manejo de errores

3. ¿Qué código HTTP devolvés cuando se intenta iniciar una atención para una mascota cuyo dueño está BLOCKED? ¿Por qué ese y no un 404?
4. ¿Qué diferencia hay entre un 400 (Bad Request) y un 409 (Conflict)? Dá un ejemplo concreto de cada uno en esta aplicación.
5. Si el cliente hace `POST /visits` con un microchip que no existe y sin `name`, `species` u `ownerId`, ¿qué código devolvés y qué mensaje? ¿Y si el `ownerId` enviado no existe?
6. ¿Cómo manejás los errores inesperados (por ejemplo, la base de datos se cae)? ¿Exponés el stack trace al cliente?

## Validaciones y reglas de negocio

7. ¿Dónde validás que no haya más de una atención IN_PROGRESS simultánea para la misma mascota o la misma sala? ¿En el Controller, en el Service o en la entidad? ¿Por qué ahí?
8. Explicá paso a paso la lógica de `POST /visits`: dado un `microchip`, ¿cómo decidís si la mascota tiene un turno vigente sin usar o si hay que asignarle una sala para una atención espontánea? ¿En qué orden aplicás las validaciones (dueño bloqueado, mascota dada de baja, atención en curso)?
9. Una sala reservada por un turno que empieza en 10 minutos, ¿puede asignarse a una atención espontánea ahora mismo si está vacía? ¿Dónde impedís eso?
10. `Room` no tiene ningún campo que indique que está "reservada" — su `status` solo distingue AVAILABLE de OUT_OF_SERVICE. ¿Cómo resolviste, entonces, la exclusión de las salas con turno? Mostrá o describí la query/lógica concreta que usás para detectar la superposición de ventanas de tiempo.
11. ¿Qué pasa si dos mascotas sin turno intentan ocupar la última sala GENERAL disponible al mismo tiempo? ¿Y si se sacan dos turnos superpuestos para la misma sala al mismo tiempo? ¿Cómo prevenís esas condiciones de carrera?
12. ¿Cómo calculás `amountDue` al finalizar una `Visit`? ¿Por qué una atención asociada a un turno cobra un módulo menos? ¿Qué tarifa usás si `baseFee` cambió entre el alta del turno y la finalización?

## ORM y base de datos

13. ¿Qué relaciones definiste entre `Visit` y `Pet`, `Room` y `Appointment`? ¿Por qué la relación con `Appointment` es nullable? ¿Cómo garantizás que un turno se use para una sola atención?
14. ¿Qué es `synchronize: true` en TypeORM y por qué no se recomienda en producción?
15. ¿Qué pasa si ejecutás `migration:run` dos veces seguidas?

## Seed

16. ¿Cómo lograste que el seed sea idempotente? ¿Usaste `upsert`, verificación previa u otra estrategia? ¿Cómo identificás un turno o una atención, que no tienen una clave única natural?
17. El turno vigente del seed se programa relativo a la hora de ejecución y la mascota con turno no tiene ninguna atención abierta. ¿Por qué ambas decisiones? ¿Qué reglas de negocio quedarían difíciles de probar si el turno tuviera una fecha fija o si la mascota quedara con una atención IN_PROGRESS?
