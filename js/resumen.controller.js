document.addEventListener('alpine:init', () => {
    Alpine.data('resumenController', (_sesionesService) => ({
        resumen: null,
        estado: 'cargando',

        async init() {
            await this.cargarResumen();
        },

        async cargarResumen() {
            this.estado = 'cargando';
            try {
                const token = localStorage.getItem('token');
                const respuesta = await fetch('/api/resumen', {
                    headers: token ? { 'Authorization': `Bearer ${token}` } : {}
                });
                const datos = await respuesta.json().catch(() => null);
                if (!respuesta.ok) {
                    throw new Error((datos && datos.error) || 'Error al cargar el resumen');
                }
                this.resumen = datos;
                this.estado = !this.resumen ? 'vacio' : 'normal';
            } catch (error) {
                this.estado = 'error';
            }
        }
    }));
});