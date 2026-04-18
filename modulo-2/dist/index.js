"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generarReporte = generarReporte;
function generarReporte(estado) {
    switch (estado.tipo) {
        case "ACTIVA":
            return `Matrícula activa con ${estado.asignaturas.length} asignaturas`;
        case "SUSPENDIDA":
            return `Matrícula suspendida: ${estado.motivo}`;
        case "FINALIZADA":
            return `Matrícula finalizada con nota media ${estado.notaMedia}`;
        default:
            const exhaustivo = estado;
            throw new Error(`Estado no manejado: ${exhaustivo}`);
    }
}
// prueba
const ejemplo = {
    tipo: "ACTIVA",
    asignaturas: [
        { id: "1", nombre: "Matemáticas", creditos: 6 }
    ]
};
console.log(generarReporte(ejemplo));
