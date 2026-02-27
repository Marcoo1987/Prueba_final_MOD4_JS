# TaskFlow - Gestion de Tareas Moderna

Aplicacion web para gestionar tareas utilizando JavaScript moderno (ES6+), programacion orientada a objetos (POO) y procesos asincronos.

**Instrucciones de Activacion**

1. Descarga los archivos manteniendo su estructura.
2. Abre index.html en tu navegador.
3. Nota: Se recomienda usar un servidor local (como Live Server en VS Code) para que los modulos ES6 funcionen correctamente.

**Funciones Principales**

Logica y Datos (POO)
* Tarea.toggleEstado(): Cambia la tarea entre pendiente y completada.
* GestorTareas.saveToLocalStorage() / loadFromLocalStorage(): Guarda y recupera las tareas del navegador para que no se pierdan.
* GestorTareas.getStats(): Calcula el total de tareas segun su estado.

Interfaz (DOM)
* renderTasks(): dibuja o crea la lista de tareas en pantalla de forma dinamica.
* startCountdown(): Activa un contador de 60 segundos por cada tarea nueva.

Procesos Asincronos
* initApp(): Carga tareas iniciales desde una API externa (JSONPlaceholder).
* showNotification(): Muestra avisos temporales al agregar o eliminar tareas.

**Diseño UX/UI**

* Interfaz moderna con estilo Glassmorphism y fondo animado.
* Feedback inmediato mediante notificaciones y estados de carga.
* Diseño responsivo adaptado a dispositivos moviles.


                    MUCHAS GRACIAS POR SU ATENCION!!!
