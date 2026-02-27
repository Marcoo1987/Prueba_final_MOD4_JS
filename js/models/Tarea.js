export class Tarea {
    /**
     * @param {string} descripcion 
     * @param {string} [id] 
     * @param {string} [estado='pendiente']
     * @param {Date} [fechaCreacion=new Date()]
     */
    constructor(descripcion, id = crypto.randomUUID(), estado = 'pendiente', fechaCreacion = new Date()) {
        this.id = id;
        this.descripcion = descripcion;
        this.estado = estado;
        this.fechaCreacion = new Date(fechaCreacion);
    }

    /**
     * Cambia el estado entre 'pendiente' y 'completado'
     */
    toggleEstado() {
        this.estado = this.estado === 'pendiente' ? 'completado' : 'pendiente';
    }

    /**
     * Devuelve una representación legible de la fecha
     */
    getFormatedDate() {
        return this.fechaCreacion.toLocaleString('es-ES', {
            day: '2-digit',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}
