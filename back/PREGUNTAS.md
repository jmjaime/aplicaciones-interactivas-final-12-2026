# Preguntas - Backend

## Arquitectura y capas

1. ¿Qué responsabilidad tiene cada capa (Controller, Service, Repository)? ¿Qué ocurre si ponés lógica de negocio en el Controller?
2. Las franjas horarias no se guardan como filas en la base de datos: se derivan de `Schedule`. ¿Dónde pusiste la lógica que calcula las franjas de un día? ¿La reutilizás en la reserva, en el turno espontáneo y en el reporte?

## Códigos HTTP y manejo de errores

3. ¿Qué código HTTP devolvés cuando se intenta reservar un turno para una mascota cuyo dueño está BLOCKED? ¿Por qué ese y no un 404?
4. ¿Qué diferencia hay entre un 400 (Bad Request) y un 409 (Conflict)? Dá un ejemplo concreto de cada uno en esta aplicación.
5. Si el cliente hace `POST /appointments` con `startTime = "09:10"` en una grilla de 30 minutos que arranca a las 09:00, ¿qué código devolvés y qué mensaje? ¿Y si envía `"9hs"`?
6. ¿Cómo manejás los errores inesperados (por ejemplo, la base de datos se cae)? ¿Exponés el stack trace al cliente?

## Validaciones y reglas de negocio

7. ¿Dónde validás que una franja no tenga dos turnos activos? ¿Lo resolviste solo en el Service, o también con una restricción en la base de datos? ¿Cómo hacés para que un turno CANCELLED no bloquee la franja?
8. Explicá paso a paso la lógica de `POST /walk-ins`: dado un `petId` y un `roomType`, ¿cómo encontrás la próxima franja libre de hoy? ¿En qué orden aplicás las validaciones (dueño bloqueado, mascota dada de baja, turno pendiente ese día)?
9. Si son las 10:10, ¿qué franja le asignás a un turno espontáneo de tipo GENERAL: la de 10:00 o la de 10:30? ¿Cómo comparás la hora actual con el `startTime` de cada franja?
10. ¿Por qué `kind` lo asigna el servidor y no lo envía el cliente? ¿Qué pasaría si el cliente pudiera mandar `kind = WALK_IN` en `POST /appointments`?
11. ¿Qué pasa si dos recepcionistas registran al mismo tiempo un turno espontáneo para la última franja libre del día? ¿Cómo prevenís esa condición de carrera?
12. ¿Por qué `amountCharged` se fija al atender el turno y no al reservarlo? Si el precio de GENERAL cambia entre la reserva y la atención, ¿qué monto se cobra?

## ORM y base de datos

13. ¿Qué relaciones definiste entre `Appointment`, `Pet` y `Room`? ¿Cómo guardaste `date` y `startTime` (tipos de columna) y por qué?
14. ¿Qué es `synchronize: true` en TypeORM y por qué no se recomienda en producción?
15. ¿Qué pasa si ejecutás `migration:run` dos veces seguidas?

## Seed

16. ¿Cómo lograste que el seed sea idempotente? ¿Usaste `upsert`, verificación previa u otra estrategia? ¿Cómo identificás un turno, que no tiene una clave única natural propia?
17. El seed crea turnos de ayer, hoy y mañana relativos al día de ejecución. ¿Qué pasa si lo volvés a correr al día siguiente? ¿Qué reglas de negocio quedarían difíciles de probar si los turnos tuvieran fechas fijas?
