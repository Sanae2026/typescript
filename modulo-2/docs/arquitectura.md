# Arquitectura Módulo 2

Se han utilizado interfaces para modelar entidades del dominio (Estudiante, Asignatura).

La unión discriminada EstadoMatricula garantiza que solo existen estados válidos del sistema.

El uso de genéricos (RespuestaAPI<T>) permite reutilizar la lógica de acceso a datos sin perder seguridad de tipos.

