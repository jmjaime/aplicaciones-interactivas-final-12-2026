# 🧩 Trabajo Práctico Final

# Sistema de Gestión de una Veterinaria

------------------------------------------------------------------------

## 📌 Objetivo

Desarrollar una aplicación fullstack que permita gestionar las salas,
los turnos y las atenciones diarias de una clínica veterinaria.

El sistema deberá permitir:

-   Registrar las salas de atención (consultorios generales, sala de
    diagnóstico por imágenes y quirófano) y su disponibilidad
-   Registrar dueños y sus mascotas, y su estado (dueño activo o
    bloqueado por deuda; mascota activa o dada de baja)
-   Configurar una tarifa por tipo de sala (precio y duración de un
    módulo de atención)
-   Dar de alta turnos, reservando una sala para una mascota en un
    horario determinado y cobrando una seña por adelantado
-   Dar ingreso a una mascota por su número de microchip: si tiene un
    turno vigente, registrar la atención asociada al turno en la sala
    reservada; si no, asignarle una sala libre del tipo solicitado y
    abrir una atención espontánea
-   Finalizar una atención y calcular el monto a cobrar
-   Llevar un historial completo de atenciones (con y sin turno)
-   Consultar el estado general de ocupación de las salas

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
        -   3 tarifas (una por cada `roomType`: GENERAL, IMAGING, SURGERY)
        -   5 salas (3 GENERAL, 1 IMAGING y 1 SURGERY; al menos una GENERAL con
            status OUT_OF_SERVICE)
        -   3 dueños (al menos uno con status BLOCKED, con una mascota activa)
        -   5 mascotas (mezclando especies; al menos una con status INACTIVE)
        -   2 turnos CONFIRMED de la misma mascota: uno de ayer (ya utilizado por
            una atención) y uno vigente, programado para unos minutos después de
            ejecutar el seed, sobre una sala GENERAL y **sin atención asociada**
        -   3 atenciones: una espontánea IN_PROGRESS, una espontánea COMPLETED de
            hoy (con `amountDue` calculado) y una COMPLETED de ayer asociada al
            turno de ayer — sin dejar una atención abierta para la mascota con
            turno vigente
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
    mascotas que tienen a su cargo, identificadas por su microchip
-   La tarifa vigente de cada tipo de sala, cobrada por módulos de
    atención de duración fija
-   Los turnos, que reservan una sala para una mascota en un horario,
    con una seña cobrada por adelantado
-   El ingreso y la finalización de cada atención, con o sin turno,
    dejando un registro de cada una
-   El estado general de ocupación de las salas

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
-   Una sala con status OUT_OF_SERVICE no puede recibir nuevas atenciones ni turnos.
-   type determina la tarifa aplicable (ver Rate) y a qué atención espontánea puede asignarse.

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
    mascotas puede iniciar una atención ni sacar un turno nuevo.

------------------------------------------------------------------------

## 3️⃣ Pet (Mascota)

### Atributos

-   id
-   name
-   species (DOG \| CAT \| EXOTIC)
-   microchip (único)
-   status (ACTIVE \| INACTIVE)

### Relaciones

-   Pertenece a un dueño (Owner)

### Reglas

-   microchip debe ser único: es el dato con el que se identifica a la
    mascota en recepción.
-   Una mascota con status INACTIVE (dada de baja) no puede iniciar una
    atención ni sacar un turno nuevo.

------------------------------------------------------------------------

## 4️⃣ Rate (Tarifa)

### Atributos

-   id
-   roomType (GENERAL \| IMAGING \| SURGERY, único)
-   baseFee (precio de un módulo de atención, > 0)
-   blockMinutes (duración de un módulo de atención en minutos, > 0)

### Reglas

-   Debe existir exactamente una tarifa por roomType.
-   baseFee y blockMinutes deben ser mayores a 0.

------------------------------------------------------------------------

## 5️⃣ Appointment (Turno)

Representa un turno: reserva una sala para una mascota durante una
ventana de tiempo, de forma exclusiva, aunque la mascota todavía no
haya llegado.

### Atributos

-   id
-   scheduledAt (fecha/hora del turno, la envía el cliente)
-   endsAt (fin del turno: scheduledAt + blockMinutes del tipo de sala, calculado automáticamente)
-   amountDue (seña cobrada por adelantado: baseFee del tipo de sala, calculada automáticamente)
-   createdAt (fecha/hora de alta del turno, se asigna automáticamente)
-   status (CONFIRMED \| CANCELLED)

### Relaciones

-   Pertenece a una mascota (Pet)
-   Reserva una sala (Room)

------------------------------------------------------------------------

## 6️⃣ Visit (Atención)

Representa una atención puntual: el ingreso de una mascota a una sala
y su finalización. Se crea una fila por cada atención, tanto con turno
como espontánea — esto es lo que constituye el historial de la
veterinaria.

### Atributos

-   id
-   startTime (fecha/hora de ingreso, se asigna automáticamente)
-   endTime (fecha/hora de finalización, null hasta que se finaliza)
-   notes (observaciones de la atención, opcional, se cargan al finalizar)
-   amountDue (monto a cobrar: null hasta la finalización; se calcula
    por módulos de atención consumidos — ver regla 8)
-   status (IN_PROGRESS \| COMPLETED)

### Relaciones

-   Pertenece a una mascota (Pet)
-   Ocupa una sala (Room)
-   Puede estar asociada a un turno (Appointment), si la mascota
    ingresó con un turno vigente. Un turno puede usarse para una sola
    atención.

------------------------------------------------------------------------

# 📏 Reglas de Negocio

## 1️⃣ Sala fuera de servicio

Una sala con status OUT_OF_SERVICE nunca puede asignarse: la atención
espontánea la descarta automáticamente y el alta de un turno sobre esa
sala debe rechazarse explícitamente.

------------------------------------------------------------------------

## 2️⃣ Dueño bloqueado

Si el dueño de una mascota tiene status BLOCKED, no se puede iniciar
ninguna atención (con o sin turno) ni sacar un turno nuevo para
ninguna de sus mascotas.

------------------------------------------------------------------------

## 3️⃣ Mascota dada de baja

Una mascota con status INACTIVE no puede iniciar ninguna atención ni
sacar un turno nuevo. Su historial de atenciones se conserva.

------------------------------------------------------------------------

## 4️⃣ Ingreso con turno

Al recibir el microchip de una mascota que tiene un turno CONFIRMED
**vigente** — es decir, la hora actual está entre 15 minutos antes de
`scheduledAt` y `endsAt` — y que todavía no fue usado por ninguna
atención, el sistema debe crear una Visit asociada a ese turno, en la
sala reservada por el mismo. El cliente no indica si tiene turno: lo
determina el servidor.

------------------------------------------------------------------------

## 5️⃣ Atención espontánea

Si la mascota no tiene un turno vigente sin usar, el cliente debe
enviar un `desiredRoomType` (tipo de sala solicitado) y el sistema
debe asignar automáticamente la primera sala de ese tipo con status
AVAILABLE, sin una atención IN_PROGRESS y que no esté reservada por un
turno (ver regla 6). Si no hay salas disponibles de ese tipo, debe
rechazarse la operación.

------------------------------------------------------------------------

## 6️⃣ Exclusividad de la sala reservada por un turno

Una sala con un turno CONFIRMED cuya ventana `[scheduledAt, endsAt)`
se superpone con `[ahora, ahora + blockMinutes del tipo de sala)` queda
excluida de la asignación espontánea, **incluso si en este momento está
vacía**: atender ahí a otra mascota pisaría el turno reservado.

------------------------------------------------------------------------

## 7️⃣ Una atención en curso por sala y por mascota

No puede haber más de una Visit con status IN_PROGRESS en la misma
sala, ni más de una para la misma mascota, al mismo tiempo.

------------------------------------------------------------------------

## 8️⃣ Finalización de una atención

Finalizar una atención (`PATCH /visits/:id`) debe, de forma atómica:

-   Cambiar el status de la atención a COMPLETED.
-   Asignar la fecha/hora actual a `endTime` (y guardar `notes`, si se
    envían).
-   Calcular `amountDue` usando la tarifa vigente en `Rate` del tipo de
    sala: primero se calculan los módulos consumidos como `minutos
    transcurridos / blockMinutes`, redondeado hacia arriba (mínimo 1).
    -   Si la atención no está asociada a un turno: `baseFee × módulos`.
    -   Si está asociada a un turno: `baseFee × (módulos − 1)`, porque
        el primer módulo ya fue cobrado como seña.

No se elimina el registro de la atención.

------------------------------------------------------------------------

## 9️⃣ Finalización duplicada

Una atención que ya está COMPLETED no puede volver a finalizarse.

------------------------------------------------------------------------

## 🔟 Alta de turno

Crear un turno (`POST /appointments`) debe rechazarse si `scheduledAt`
no es una fecha futura, si la sala está OUT_OF_SERVICE, si la sala ya
tiene otro turno CONFIRMED cuya ventana se superpone con la del nuevo
turno, si el dueño de la mascota está BLOCKED o si la mascota está
INACTIVE. `endsAt` se calcula automáticamente como `scheduledAt +
blockMinutes(type)` y `amountDue` como `baseFee(type)`, cobrado como
seña. El cliente no debe poder enviar ninguno de los dos valores
directamente.

------------------------------------------------------------------------

## 1️⃣1️⃣ Cancelación de turno

Cancelar un turno (`PATCH /appointments/:id`) solo es posible si está
CONFIRMED y no tiene ninguna atención asociada (si la mascota ya
ingresó con ese turno, no puede cancelarse). Al cancelarlo, la sala
queda libre de inmediato. La seña no se reintegra ni se recalcula.

------------------------------------------------------------------------

## 1️⃣2️⃣ Unicidad

`Room.number`, `Owner.dni`, `Pet.microchip` y `Rate.roomType` no
pueden repetirse.

------------------------------------------------------------------------

## 1️⃣3️⃣ Sin borrados físicos

Ninguna entidad se elimina de la base de datos: las salas se ponen
fuera de servicio, los dueños se bloquean, las mascotas se dan de baja
(INACTIVE), los turnos se cancelan y las atenciones se finalizan. Así
se preserva el historial completo.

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

-   Creación: recibe `name`, `species`, `microchip` y `ownerId`
-   Listado
-   Actualización (status)

## Tarifas (/rates) endpoints

-   Listado
-   Actualización (baseFee, blockMinutes)

## Turnos (/appointments) endpoints

-   Creación: recibe `petId`, `roomId` y `scheduledAt`
-   Listado
-   Cancelación (PATCH /appointments/:id)

## Atenciones (/visits) endpoints

-   Creación (ingreso en recepción): recibe `microchip` (+ `name`,
    `species` y `ownerId` si el microchip es nuevo, y `desiredRoomType`
    si la mascota no tiene un turno vigente). El servidor decide
    automáticamente si corresponde asociarla a un turno o asignar una
    sala para una atención espontánea
-   Listado
-   Finalización (PATCH /visits/:id → recibe `notes` opcional)

## Reporte

-   `GET /reports/occupancy`

Debe devolver:

-   totalRooms (salas con status AVAILABLE)
-   occupiedRooms (salas con una atención en curso o con un turno CONFIRMED cuya ventana incluye la hora actual)
-   availableRooms
-   occupancyPercentage
-   revenueToday (suma de `amountDue` de atenciones finalizadas hoy + `amountDue` de turnos dados de alta hoy, incluidos los cancelados)

------------------------------------------------------------------------

# 🎨 Frontend

## Vistas mínimas

1.  Listado de salas
2.  Listado de dueños
3.  Listado de mascotas
4.  Tarifas (ver y editar)
5.  Turnos (listado, alta y cancelación)
6.  Ingreso de recepción (formulario de atención)
7.  Listado de atenciones (con acción de finalizar) — el historial de
    la veterinaria
8.  Reporte de ocupación

## Componentes mínimos

-   Navbar
-   RoomsPage
-   OwnersPage
-   PetsPage
-   RatesPage
-   AppointmentsPage
-   VisitFormPage
-   VisitsPage
-   OccupancyReportPage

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
