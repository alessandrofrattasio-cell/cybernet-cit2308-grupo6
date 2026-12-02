document.addEventListener('alpine:init', () => {
    Alpine.data('historialController', (_sesionesService) => ({
        sesiones: [],
        estado: 'cargando',

        async init() {
            await this.cargarDatos();
        },

        async cargarDatos() {
            this.estado = 'cargando';
            try {
                const token = localStorage.getItem('token');
                const respuesta = await fetch('/api/historial', {
                    headers: token ? { 'Authorization': `Bearer ${token}` } : {}
                });
                const datos = await respuesta.json().catch(() => null);
                if (!respuesta.ok) {
                    throw new Error((datos && datos.error) || 'Error al cargar el historial');
                }
                this.sesiones = Array.isArray(datos) ? datos : [];
                this.estado = this.sesiones.length === 0 ? 'vacio' : 'normal';
            } catch (error) {
                this.estado = 'error';
            }
        },

        formatearHora(milisegundos) {
            let fecha = new Date(milisegundos);
            let hora = fecha.getHours();
            let minutos = fecha.getMinutes();
            if (hora < 10) {
                hora = '0' + hora;
            }
            if (minutos < 10) {
                minutos = '0' + minutos;
            }
            return hora + ':' + minutos;
        },

        describir(sesion) {
            return sesion.clienteNombre + ' - ' + sesion.computador + ' - ' +
                this.formatearHora(sesion.horaInicio) + ' a ' +
                this.formatearHora(sesion.horaFin) + ' - $' + sesion.monto;
        }
    }));
});