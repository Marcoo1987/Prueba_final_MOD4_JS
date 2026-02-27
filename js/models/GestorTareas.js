import { Tarea } from './Tarea.js';

export class GestorTareas {
    constructor() {
        this.tareas = this.loadFromLocalStorage();
    }

    /**
     * Agrega una nueva tarea a la lista
     * @param {string} descripcion 
     */
    agregarTarea(descripcion) {
        const nuevaTarea = new Tarea(descripcion);
        this.tareas.push(nuevaTarea);
        this.saveToLocalStorage();
        return nuevaTarea;
    }

    /**
     * Elimina una tarea por ID
     * @param {string} id 
     */
    eliminarTarea(id) {
        this.tareas = this.tareas.filter(t => t.id !== id);
        this.saveToLocalStorage();
    }

    /**
     * Alterna el estado de una tarea
     * @param {string} id 
     */
    toggleTarea(id) {
        const tarea = this.tareas.find(t => t.id === id);
        if (tarea) {
            tarea.toggleEstado();
            this.saveToLocalStorage();
        }
        return tarea;
    }

    /**
     * Guarda la lista actual en localStorage
     */
    saveToLocalStorage() {
        localStorage.setItem('taskflow_tasks', JSON.stringify(this.tareas));
    }

    /**
     * Recupera las tareas de localStorage
     */
    loadFromLocalStorage() {
        const data = localStorage.getItem('taskflow_tasks');
        if (!data) return [];

        try {
            const parsed = JSON.parse(data);
            return parsed.map(t => new Tarea(t.descripcion, t.id, t.estado, t.fechaCreacion));
        } catch (e) {
            console.error("Error al cargar localStorage", e);
            return [];
        }
    }

    /**
     * Obtiene estadísticas de las tareas
     */
    getStats() {
        const pendientes = this.tareas.filter(t => t.estado === 'pendiente').length;
        const completadas = this.tareas.length - pendientes;
        return { pendientes, completadas };
    }
}
