// TODO: Definir la entidad Room con TypeORM
// Representa una sala física de la veterinaria (consultorio general, sala de
// diagnóstico por imágenes o quirófano).
// Atributos:
//   id     — clave primaria generada automáticamente
//   number — string, único, no nulo (identificador físico, ej. "C-1")
//   type   — enum: GENERAL | IMAGING | SURGERY, no nulo.
//            Determina la grilla de turnos de la sala (ver Schedule).
//   status — enum: AVAILABLE | OUT_OF_SERVICE, default AVAILABLE
