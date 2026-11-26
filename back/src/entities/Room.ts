// TODO: Definir la entidad Room con TypeORM
// Representa un consultorio o sala física de la veterinaria (consultorio general,
// sala de diagnóstico por imágenes o quirófano).
// Atributos:
//   id     — clave primaria generada automáticamente
//   number — string, único, no nulo (identificador físico, ej. "C-1")
//   type   — enum: GENERAL | IMAGING | SURGERY, no nulo.
//            Determina la tarifa y la duración del módulo de atención (ver Rate),
//            y a qué atenciones espontáneas puede asignarse esta sala.
//   status — enum: AVAILABLE | OUT_OF_SERVICE, default AVAILABLE
