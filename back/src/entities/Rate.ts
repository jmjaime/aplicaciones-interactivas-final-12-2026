// TODO: Definir la entidad Rate con TypeORM
// Atributos:
//   id           — clave primaria generada automáticamente
//   roomType     — enum: GENERAL | IMAGING | SURGERY, único
//                  (una tarifa por cada tipo de sala)
//   baseFee      — number (>0), no nulo — precio de un módulo de atención en una
//                  sala de este tipo. También es el valor de la seña de un turno.
//   blockMinutes — number entero (>0), no nulo — duración de un módulo de atención
//                  en minutos. Se usa para calcular Appointment.endsAt y para
//                  contar los módulos consumidos al finalizar una Visit.
