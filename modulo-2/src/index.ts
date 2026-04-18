import { EstadoMatricula } from "./domain/types/matricula";

export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `Matrícula activa con ${estado.asignaturas.length} asignaturas`;

    case "SUSPENDIDA":
      return `Matrícula suspendida: ${estado.motivo}`;

    case "FINALIZADA":
      return `Matrícula finalizada con nota media ${estado.notaMedia}`;

    default:
      const exhaustivo: never = estado;
      throw new Error(`Estado no manejado: ${exhaustivo}`);
  }
}

// prueba
const ejemplo: EstadoMatricula = {
  tipo: "ACTIVA",
  asignaturas: [
    { id: "1", nombre: "Matemáticas", creditos: 6 }
  ]
};

console.log(generarReporte(ejemplo));

