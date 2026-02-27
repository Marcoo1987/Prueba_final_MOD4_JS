import { GestorTareas } from './js/models/GestorTareas.js';

const gestor = new GestorTareas();

// Elementos del DOM
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const pendingCount = document.getElementById('pending-count');
const completedCount = document.getElementById('completed-count');
const notificationArea = document.getElementById('notification-area');

/**
 * Muestra una notificación visual (Asíncrono con setTimeout)
 * @param {string} mensaje 
 * @param {number} duracion 
 */
const showNotification = (mensaje, duracion = 3000) => {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = mensaje;
    notificationArea.appendChild(toast);

    // Desaparece después del tiempo indicado
    setTimeout(() => {
        toast.remove();
    }, duracion);
};

/**
 * Renderiza la lista de tareas en el DOM
 */
const renderTasks = () => {
    // Usamos destructuring y template literals
    const { tareas } = gestor;

    taskList.innerHTML = '';

    // Uso de spread para iterar si fuera necesario, aquí usamos map directamente
    tareas.forEach(tarea => {
        const item = document.createElement('div');
        item.className = `task-item ${tarea.estado === 'completado' ? 'completed' : ''}`;
        item.dataset.id = tarea.id;

        // Calculamos tiempo restante para el countdown (simulado: 60 seg desde creación)
        const deadline = new Date(tarea.fechaCreacion.getTime() + 60000);

        item.innerHTML = `
            <div class="task-checkbox" onclick="toggleTask('${tarea.id}')"></div>
            <div class="task-content">
                <div class="task-description">${tarea.descripcion}</div>
                <div class="task-meta">
                    <span>${tarea.getFormatedDate()}</span> | 
                    <span class="countdown" id="cd-${tarea.id}">Calculando...</span>
                </div>
            </div>
            <button class="delete-btn" onclick="deleteTask('${tarea.id}')">Eliminar</button>
        `;

        // Eventos adicionales (mouseover)
        item.addEventListener('mouseover', () => {
            item.style.borderColor = 'var(--primary)';
        });
        item.addEventListener('mouseout', () => {
            item.style.borderColor = 'var(--glass-border)';
        });

        taskList.appendChild(item);
        startCountdown(tarea.id, deadline);
    });

    updateStats();
};

/**
 * Implementa un contador regresivo (Requerimiento 4.3)
 */
const startCountdown = (id, deadline) => {
    const timerElement = document.getElementById(`cd-${id}`);

    const updateTimer = () => {
        const now = new Date();
        const diff = deadline - now;

        if (diff <= 0) {
            if (timerElement) { // Check if element still exists
                timerElement.textContent = "Tiempo agotado";
                timerElement.style.color = 'var(--danger)';
            }
            clearInterval(interval);
            return;
        }

        const seconds = Math.floor(diff / 1000);
        if (timerElement) { // Check if element still exists
            timerElement.textContent = `Expira en: ${seconds}s`;
        }
    };

    const interval = setInterval(updateTimer, 1000);
    updateTimer();
};


/**
 * Actualiza los contadores de estadísticas
 */
const updateStats = () => {
    const { pendientes, completadas } = gestor.getStats();
    pendingCount.textContent = pendientes;
    completedCount.textContent = completadas;
};

/**
 * Manejador de evento submit (Asíncrono para simular delay)
 */
taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const desc = taskInput.value.trim();

    if (desc) {
        // Simular retardo al agregar
        taskInput.disabled = true;
        const addBtn = document.getElementById('add-btn');
        addBtn.style.opacity = '0.5';

        // Esperamos 500ms simulados
        await new Promise(resolve => setTimeout(resolve, 500));

        gestor.agregarTarea(desc);
        taskInput.value = '';
        taskInput.disabled = false;
        addBtn.style.opacity = '1';

        renderTasks();
        showNotification(`Tarea "${desc}" agregada correctamente`);

        // Notificación tras 2 segundos (Requerimiento 4.2)
        setTimeout(() => {
            console.log("Notificación secundaria enviada tras 2 segundos");
        }, 2000);
    }
});

// Evento keyup para interactividad (Requerimiento 3.4)
taskInput.addEventListener('keyup', (e) => {
    if (e.target.value.length > 0) {
        taskInput.style.backgroundColor = 'rgba(99, 102, 241, 0.1)';
    } else {
        taskInput.style.backgroundColor = 'rgba(15, 23, 42, 0.6)';
    }
});

// Funciones globales para onclick
window.toggleTask = (id) => {
    gestor.toggleTarea(id);
    renderTasks();
};

window.deleteTask = (id) => {
    gestor.eliminarTarea(id);
    renderTasks();
    showNotification("Tarea eliminada", 2000);
};

// Inicialización asíncrona (Requerimiento 5.1 - fetch)
const initApp = async () => {
    try {
        // Simulamos el consumo de una API externa (JSONPlaceholder)
        // para traer tareas iniciales si no hay en localStorage
        if (gestor.tareas.length === 0) {
            showNotification("Cargando tareas desde la API...");
            const resp = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=3');
            if (!resp.ok) throw new Error("Error en la API");

            const data = await resp.json();
            data.forEach(item => {
                gestor.agregarTarea(item.title);
            });
        }
    } catch (error) {
        console.error("Error al cargar API:", error);
        showNotification("No se pudo conectar con la API, usando datos locales.");
    } finally {
        renderTasks();
    }
};

initApp();
