# 🧩 Trabajo Práctico Final

# Sistema de Gestión de una Veterinaria

------------------------------------------------------------------------

## 📌 Objetivo

Desarrollar una aplicación fullstack que permita gestionar las salas,
las mascotas y la agenda de turnos de una clínica veterinaria.

El sistema deberá permitir:

-   Registrar las salas de atención (consultorios generales, sala de
    diagnóstico por imágenes y quirófano) y su disponibilidad
-   Registrar dueños y sus mascotas, y su estado (dueño activo o
    bloqueado por deuda; mascota activa o dada de baja)
-   Consultar la grilla horaria de cada tipo de sala, que define
    franjas de turno de duración fija, y configurar el precio del turno
-   Reservar turnos en una franja de una sala para una fecha
    determinada
-   Dar ingreso a una mascota sin turno, asignándole automáticamente
    la próxima franja libre del día en una sala del tipo solicitado
-   Registrar la atención de cada turno (cobrando su precio en ese
    momento) o su cancelación
-   Consultar la ocupación y lo recaudado en un día determinado

------------------------------------------------------------------------

## 🛠 Tecnologías sugeridas

### Backend

-   Node.js
-   Express
-   TypeORM
-   Base de datos relacional (MySQL o PostgreSQL)
-   Arquitectura en capas:
    -   Controllers
    -   Services
    -   Repositories
-   Migraciones de base de datos con TypeORM:
    -   Las tablas deben crearse mediante migraciones, no con `synchronize: true`
    -   Scripts en package.json para generar y ejecutar migraciones:
        -   `npm run migration:generate -- src/migrations/<Nombre>` — genera una migración a partir de cambios en las entidades
        -   `npm run migration:run` — ejecuta las migraciones pendientes
        -   `npm run migration:revert` — revierte la última migración ejecutada
    -   Las migraciones deben almacenarse en `src/migrations/`
-   Script de datos de prueba (seed):
    -   `npm run seed` — ejecuta un script que inicializa la base de datos con datos de prueba
    -   Datos mínimos del seed:
        -   3 grillas horarias (una por cada `roomType`: GENERAL, IMAGING,
            SURGERY), con distinta duración de franja y precio
        -   5 salas (3 GENERAL, 1 IMAGING y 1 SURGERY; al menos una GENERAL con
            status OUT_OF_SERVICE)
        -   3 dueños (al menos uno con status BLOCKED, con una mascota activa)
        -   5 mascotas (mezclando especies; al menos una con status INACTIVE)
        -   5 turnos: uno ATTENDED de ayer, uno WALK_IN ATTENDED de hoy, uno
            CONFIRMED de hoy en la última franja del día de una sala GENERAL, uno
            CONFIRMED de mañana y uno CANCELLED de mañana en la misma franja de
            otra sala (las fechas son relativas al día en que se ejecuta el seed;
            los ATTENDED con `amountCharged` cargado)
    -   El script debe ser idempotente: si se ejecuta más de una vez, no debe duplicar datos

### Frontend

-   React
-   React Router
-   useState
-   useEffect
-   Fetch o Axios para consumir la API

------------------------------------------------------------------------

# 📚 Dominio del Problema

Una clínica veterinaria necesita un sistema para administrar:

-   Sus salas de atención (consultorios generales, sala de diagnóstico
    por imágenes y quirófano) y su disponibilidad
-   Los dueños de las mascotas (activos o bloqueados por deuda) y las
    mascotas que tienen a su cargo
-   La grilla horaria de cada tipo de sala: hora de inicio, hora de fin,
    duración fija de cada turno y su precio
-   Los turnos, ya sea reservados de antemano o asignados en el momento
    a una mascota que llega sin turno
-   La atención o cancelación de cada turno, dejando el registro de lo
    ocurrido y de lo cobrado
-   La ocupación de la agenda y lo recaudado por día

No se requiere autenticación de usuarios.

El sistema representa únicamente la gestión interna de la veterinaria.

------------------------------------------------------------------------

# 🗂 Modelo de Datos

## 1️⃣ Room (Sala)

### Atributos

-   id
-   number (único)
-   type (GENERAL \| IMAGING \| SURGERY)
-   status (AVAILABLE \| OUT_OF_SERVICE)

### Reglas

-   number debe ser único.
-   Una sala con status OUT_OF_SERVICE no puede recibir turnos nuevos.
-   type determina la grilla horaria de la sala (ver Schedule).

------------------------------------------------------------------------

## 2️⃣ Owner (Dueño)

### Atributos

-   id
-   fullName
-   dni (único)
-   phone
-   status (ACTIVE \| BLOCKED)

### Reglas

-   dni debe ser único.
-   Si el dueño tiene status BLOCKED (deuda impaga), ninguna de sus
    mascotas puede sacar un turno nuevo.

------------------------------------------------------------------------

## 3️⃣ Pet (Mascota)

### Atributos

-   id
-   name
-   species (DOG \| CAT \| EXOTIC)
-   status (ACTIVE \| INACTIVE)

### Relaciones

-   Pertenece a un dueño (Owner)

### Reglas

-   Una mascota con status INACTIVE (dada de baja) no puede sacar un
    turno nuevo. Su historial de turnos se conserva.

------------------------------------------------------------------------

## 4️⃣ Schedule (Grilla horaria y precio)

Define las franjas fijas en las que se pueden dar turnos en las salas
de un tipo: la primera empieza en `openingTime`, cada una dura
`slotMinutes`, y la última debe terminar antes o justo en
`closingTime`. Por ejemplo, de 09:00 a 11:00 con franjas de 30
minutos: 09:00, 09:30, 10:00 y 10:30. También define el precio de un
turno en las salas de ese tipo.

### Atributos

-   id
-   roomType (GENERAL \| IMAGING \| SURGERY, único)
-   openingTime (hora de inicio, "HH:mm")
-   closingTime (hora de fin, "HH:mm", posterior a openingTime)
-   slotMinutes (duración de cada franja en minutos, > 0)
-   price (precio de un turno, > 0)

### Reglas

-   Debe existir exactamente una grilla por roomType.
-   Las grillas las carga el seed. Desde la API solo se listan y se
    edita el precio; los horarios no se modifican.

------------------------------------------------------------------------

## 5️⃣ Appointment (Turno)

Representa un turno: ocupa una franja de una sala, en una fecha, para
una mascota. Puede ser reservado de antemano o asignado en el momento
a una mascota que llega sin turno.

### Atributos

-   id
-   date (día del turno)
-   startTime (inicio de la franja, "HH:mm")
-   endTime (fin de la franja: startTime + slotMinutes, calculado automáticamente)
-   kind (SCHEDULED \| WALK_IN, lo asigna el servidor según cómo se creó el turno)
-   status (CONFIRMED \| ATTENDED \| CANCELLED)
-   attendedAt (fecha/hora en que se atendió, null hasta entonces)
-   notes (observaciones de la atención, opcional)
-   amountCharged (monto cobrado: null hasta que el turno se atiende)
-   createdAt (fecha/hora de alta, se asigna automáticamente)

### Relaciones

-   Pertenece a una mascota (Pet)
-   Ocupa una franja de una sala (Room)

------------------------------------------------------------------------

# 📏 Reglas de Negocio

## 1️⃣ Sala fuera de servicio

Una sala con status OUT_OF_SERVICE nunca recibe turnos nuevos: la
reserva sobre esa sala debe rechazarse explícitamente y el turno
espontáneo la descarta automáticamente.

------------------------------------------------------------------------

## 2️⃣ Dueño bloqueado

Si el dueño de una mascota tiene status BLOCKED, no se puede reservar
ni asignar un turno espontáneo a ninguna de sus mascotas.

------------------------------------------------------------------------

## 3️⃣ Mascota dada de baja

Una mascota con status INACTIVE no puede reservar ni recibir un turno
espontáneo.

------------------------------------------------------------------------

## 4️⃣ Franjas válidas

El `startTime` de un turno debe coincidir con el inicio de una franja
de la grilla del tipo de la sala: tiene que ser `openingTime + k ×
slotMinutes` y la franja debe terminar antes o justo en `closingTime`.
Un horario que no cumple esto (por ejemplo, 09:10 en una grilla de 30
minutos que arranca a las 09:00) debe rechazarse. `endTime` se calcula
siempre en el servidor.

------------------------------------------------------------------------

## 5️⃣ Una franja, un turno

No puede haber dos turnos CONFIRMED o ATTENDED en la misma sala, fecha
y `startTime`. Un turno CANCELLED no ocupa la franja: esa franja puede
volver a reservarse.

------------------------------------------------------------------------

## 6️⃣ Un turno pendiente por mascota por día

Una mascota no puede tener más de un turno CONFIRMED en la misma
fecha. Esto aplica tanto a las reservas como a los turnos espontáneos:
si la mascota ya tiene un turno pendiente hoy, debe usar ese.

------------------------------------------------------------------------

## 7️⃣ Reserva de turno

Reservar un turno (`POST /appointments`) recibe `petId`, `roomId`,
`date` y `startTime`, y debe rechazarse si la franja ya comenzó o es
pasada, o si viola alguna de las reglas 1 a 6. El turno se crea con
`kind = SCHEDULED` y `status = CONFIRMED`; el cliente no puede enviar
`endTime` ni `kind`.

------------------------------------------------------------------------

## 8️⃣ Turno espontáneo

Cuando llega una mascota sin turno (`POST /walk-ins`), el cliente
envía `petId` y `roomType`, y el sistema debe asignarle
automáticamente **la próxima franja de hoy que todavía no haya
comenzado** y que esté libre, en cualquier sala de ese tipo con status
AVAILABLE. Si hay varias candidatas, se elige la de `startTime` más
temprano y, ante un empate, la sala con menor `number`. El turno se
crea con `kind = WALK_IN` y `status = CONFIRMED`. Si no queda ninguna
franja libre hoy para ese tipo de sala, debe rechazarse la operación.

------------------------------------------------------------------------

## 9️⃣ Atención de un turno

Marcar un turno como atendido (`PATCH /appointments/:id` con `status =
ATTENDED`) solo es posible si el turno está CONFIRMED y es de hoy, y
debe, de forma atómica:

-   Cambiar el status a ATTENDED.
-   Asignar la fecha/hora actual a `attendedAt`.
-   Guardar `notes`, si se envían.
-   Fijar `amountCharged` con el `price` vigente del tipo de sala.

El turno se cobra una sola vez, completo, al atenderlo: no hay seña
ni pago previo al reservar. Un turno cancelado no se cobra.

------------------------------------------------------------------------

## 🔟 Cancelación de un turno

Cancelar un turno (`PATCH /appointments/:id` con `status = CANCELLED`)
solo es posible si está CONFIRMED. La franja queda libre de inmediato
para otra reserva o turno espontáneo.

------------------------------------------------------------------------

## 1️⃣1️⃣ Estados finales

Un turno ATTENDED o CANCELLED no puede volver a cambiar de estado.

------------------------------------------------------------------------

## 1️⃣2️⃣ Unicidad

`Room.number`, `Owner.dni` y `Schedule.roomType` no pueden repetirse.

------------------------------------------------------------------------

## 1️⃣3️⃣ Sin borrados físicos

Ninguna entidad se elimina de la base de datos: las salas se ponen
fuera de servicio, los dueños se bloquean, las mascotas se dan de baja
(INACTIVE) y los turnos se atienden o se cancelan. Así se preserva el
historial completo.

------------------------------------------------------------------------

# 🔌 API mínima requerida

## Salas (/rooms) endpoints

-   Creación
-   Listado
-   Actualización (status)

## Dueños (/owners) endpoints

-   Creación
-   Listado
-   Actualización (phone, status)

## Mascotas (/pets) endpoints

-   Creación: recibe `name`, `species` y `ownerId`
-   Listado
-   Actualización (status)

## Grillas horarias (/schedules) endpoints

-   Listado
-   Actualización (price)

## Turnos (/appointments) endpoints

-   Creación (reserva): recibe `petId`, `roomId`, `date` y `startTime`
-   Listado (con filtro opcional por fecha: `?date=YYYY-MM-DD`)
-   Actualización de estado (PATCH /appointments/:id → `ATTENDED` con
    `notes` opcional, o `CANCELLED`)

## Turnos espontáneos (/walk-ins) endpoints

-   Creación: recibe `petId` y `roomType`. El servidor busca la
    próxima franja libre de hoy y crea un turno (Appointment) con
    `kind = WALK_IN`, que devuelve en la respuesta

## Reporte

-   `GET /reports/daily?date=YYYY-MM-DD` (si no se envía `date`, se usa hoy)

Debe devolver, para la fecha consultada:

-   date
-   totalSlots (cantidad de franjas del día, sumando las de todas las salas AVAILABLE según su grilla)
-   bookedSlots (turnos del día CONFIRMED o ATTENDED en esas salas)
-   freeSlots (totalSlots − bookedSlots)
-   occupancyPercentage (bookedSlots / totalSlots × 100)
-   attendedCount (turnos del día con status ATTENDED)
-   revenue (suma de `amountCharged` de los turnos del día con status ATTENDED)

------------------------------------------------------------------------

# 🎨 Frontend

## Vistas mínimas

1.  Agenda de turnos (listado por fecha, reserva, atención y
    cancelación)
2.  Ingreso sin turno (formulario de turno espontáneo)
3.  Listado de salas
4.  Listado de dueños
5.  Listado de mascotas
6.  Grillas horarias (ver y editar el precio)
7.  Reporte diario (ocupación y recaudación de una fecha)

## Componentes mínimos

-   Navbar
-   AppointmentsPage
-   WalkInFormPage
-   RoomsPage
-   OwnersPage
-   PetsPage
-   SchedulesPage
-   DailyReportPage

Debe existir separación clara entre componentes.

------------------------------------------------------------------------

# ✅ Criterios generales de evaluación

Además del cumplimiento de las reglas de negocio y los endpoints
mínimos, se evaluará transversalmente:

-   **Adherencia a REST**: uso correcto de métodos HTTP (GET, POST,
    PATCH), códigos de estado apropiados (200/201/400/404/409/422) y
    nombres de recursos/URLs coherentes con las convenciones REST.
-   **Validaciones de entrada**: que el backend valide los datos
    recibidos (tipos, campos requeridos, formatos) antes de aplicar
    lógica de negocio, y que devuelva errores claros ante datos
    inválidos.
-   **Componentes reutilizables**: en el frontend, identificar
    oportunidades de reutilización (por ejemplo, un componente de
    tabla, de formulario o de mensaje de error compartido entre
    vistas) en lugar de duplicar código entre páginas.

------------------------------------------------------------------------

# 📂 Entregables

Repositorio con: - /back - /front - README con instrucciones de
ejecución

------------------------------------------------------------------------

# ❓ Preguntas de defensa

Cada proyecto incluye un archivo `PREGUNTAS.md` con preguntas sobre las
decisiones técnicas tomadas durante la implementación:

-   [`/back/PREGUNTAS.md`](back/PREGUNTAS.md) — Preguntas sobre arquitectura, manejo de
    errores HTTP, validaciones, TypeORM y migraciones.
-   [`/front/PREGUNTAS.md`](front/PREGUNTAS.md) — Preguntas sobre componentes, estado,
    formularios, comunicación con la API y ruteo.

**El alumno debe responder todas las preguntas en el mismo archivo**,
debajo de cada pregunta. Las respuestas deben ser breves, concretas y
hacer referencia al código propio cuando corresponda.
